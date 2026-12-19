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