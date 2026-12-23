export type Language = 'en' | 'si' | 'ta';

export type AdminRole = 'admin' | 'super_admin';

export interface AdminAccount {
  id: string;
  username: string;
  passwordHash: string;
  salt: string;
  displayName: string;
  role: AdminRole;
}

export interface LocalizedText {
  en: string;
  si: string;
  ta: string;
}

export type HeadingFontOption = 'Plus Jakarta Sans' | 'Outfit' | 'Poppins' | 'Inter';
export type BodyFontOption = 'Plus Jakarta Sans' | 'Inter' | 'Poppins' | 'Outfit';
export type RadiusStyle = 'rounded' | 'sharp' | 'pill';
export type SiteTemplateId =
  | 'royal-executive'
  | 'pearl-editorial'
  | 'emerald-trust'
  | 'midnight-luxury';
export type Logo3DStyle = 'medallion' | 'orbit' | 'coin';

export interface ThemeConfig {
  brandName: string;
  taglineSinhala: string;
  templateId: SiteTemplateId;
  logo3DStyle: Logo3DStyle;
  primaryColor: string;
  accentColor: string;
  secondaryAccent: string;
  surfaceColor: string;
  headingFont: HeadingFontOption;
  bodyFont: BodyFontOption;
  borderRadius: RadiusStyle;
  logoDataUrl: string;
  animateLogo: boolean;
  christmasSnow?: boolean;
  showBrandTextWithLogo: boolean;
}

export interface SecurityNoticeConfig {
  enabled: boolean;
  title: LocalizedText;
  message: LocalizedText;
  posterImageUrl: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: LocalizedText;
}

export interface HeroConfig {
  badge: LocalizedText;
  headline: LocalizedText;
  subheadline: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  heroImageUrl: string;
  stats: StatItem[];
}

export interface LoanProduct {
  id: string;
  icon: 'car' | 'briefcase' | 'home' | 'coins';
  title: LocalizedText;
  summary: LocalizedText;
  minAmountLkr: number;
  maxAmountLkr: number;
  minMonths: number;
  maxMonths: number;
  defaultRateAnnual: number;
  highlights: LocalizedText[];
  requiredDocuments: LocalizedText[];
}

export interface OfferBanner {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  badge: LocalizedText;
  imageUrl: string;
  active: boolean;
}

export interface NewsItem {
  id: string;
  category: LocalizedText;
  date: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  fullText: LocalizedText;
  coverImage: string;
  gallery: string[];
}

export interface DirectorMember {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  bio: LocalizedText;
  photoUrl: string;
}

export interface ManagerMember {
  id: string;
  name: LocalizedText;
  designation: LocalizedText;
  photoUrl: string;
}

export interface VideoAdItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  videoUrl: string;
  active: boolean;
}

export interface GalleryPhotoItem {
  id: string;
  caption: LocalizedText;
  category: LocalizedText;
  imageUrl: string;
}

export interface AdBannerItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  imageUrl: string;
  linkUrl: string;
  active: boolean;
}

export interface BranchLocation {
  id: string;
  name: LocalizedText;
  isHeadOffice: boolean;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
}

export interface WhyChooseItem {
  id: string;
  title: LocalizedText;
  desc: LocalizedText;
}

export interface AboutConfig {
  intro: LocalizedText;
  mission: LocalizedText;
  vision: LocalizedText;
  whyChoose: WhyChooseItem[];
}

export interface ContactConfig {
  primaryPhone: string;
  whatsappNumber: string;
  email: string;
  facebookUrl: string;
  weekdayHours: string;
  saturdayHours: string;
  sundayHours: string;
}

export interface SiteConfig {
  theme: ThemeConfig;
  securityNotice: SecurityNoticeConfig;
  hero: HeroConfig;
  loanProducts: LoanProduct[];
  offers: OfferBanner[];
  about: AboutConfig;
  news: NewsItem[];
  branches: BranchLocation[];
  directors: DirectorMember[];
  managers: ManagerMember[];
  videoAds: VideoAdItem[];
  photoGallery: GalleryPhotoItem[];
  advertisingBanners: AdBannerItem[];
  contact: ContactConfig;
  adminAccounts: AdminAccount[];
}
