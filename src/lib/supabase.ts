import { createClient } from '@supabase/supabase-js';
import type { SiteConfig } from '../types/site';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

const CONFIG_ROW_ID = 'main';

export async function fetchSiteConfigFromSupabase(): Promise<SiteConfig | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('site_config')
    .select('data')
    .eq('id', CONFIG_ROW_ID)
    .maybeSingle();

  if (error) {
    console.error('Failed to load site config from Supabase:', error.message);
    return null;
  }

  return (data?.data as SiteConfig) ?? null;
}

export async function saveSiteConfigToSupabase(config: SiteConfig): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase
    .from('site_config')
    .upsert(
      {
        id: CONFIG_ROW_ID,
        data: config,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );

  if (error) {
    console.error('Failed to save site config to Supabase:', error.message);
  }
}

const MEDIA_BUCKET = 'site-media';

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads a file directly to the Supabase Storage bucket (so only a short
 * public URL is stored in site_config, instead of a huge base64 string).
 * Returns null if Supabase isn't configured or the upload failed.
 */
export async function uploadImageToSupabase(
  file: File,
  folder: string = 'uploads'
): Promise<string | null> {
  if (!supabase) return null;

  try {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const filePath = `${folder}/${safeName}`;

    const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || undefined,
    });

    if (error) {
      console.error('Failed to upload image to Supabase Storage:', error.message);
      return null;
    }

    const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath);
    return data.publicUrl;
  } catch (err) {
    console.error('Unexpected error uploading image to Supabase Storage:', err);
    return null;
  }
}

/**
 * Tries to upload the image to Supabase Storage first (best, keeps the
 * database small and photos visible to every visitor). If Supabase isn't
 * configured or the upload fails for any reason (missing bucket, no
 * internet, etc.), it safely falls back to a local base64 data URL so the
 * photo still shows up for the admin instead of silently disappearing.
 */
export async function uploadImageSmart(
  file: File,
  folder: string = 'uploads'
): Promise<{ url: string; warning?: string }> {
  if (isSupabaseConfigured) {
    const publicUrl = await uploadImageToSupabase(file, folder);
    if (publicUrl) {
      return { url: publicUrl };
    }
    const fallback = await fileToDataUrl(file);
    return {
      url: fallback,
      warning:
        'Cloud storage upload failed (check that the "site-media" bucket exists & is public). Photo saved locally only — it may not appear for other visitors until this is fixed.',
    };
  }

  const fallback = await fileToDataUrl(file);
  return { url: fallback };
}