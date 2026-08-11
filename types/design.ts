export type ThemePreference = "light" | "dark";

export type PreviewVariant =
  | "layout"
  | "color"
  | "type"
  | "surface"
  | "button"
  | "motion"
  | "space"
  | "image"
  | "voice"
  | "style";

export type PreviewLayout = "sidebar" | "editorial" | "split" | "bento" | "gallery" | "narrative";
export type PreviewImagery = "collage" | "hands" | "still-life" | "fashion" | "diagram" | "type-led";
export type PreviewVoice = "plain" | "warm" | "editorial" | "precise" | "premium" | "community";

export interface PreviewEffect {
  palette?: [string, string, string, string];
  displayFont?: string;
  bodyFont?: string;
  baseTypeSize?: number;
  controlHeight?: number;
  radius?: number;
  spacing?: number;
  density?: "dense" | "balanced" | "relaxed";
  surface?: "paper" | "ink" | "tint" | "grid" | "soft";
  layout?: PreviewLayout;
  imagery?: PreviewImagery;
  voice?: PreviewVoice;
  motion?: "quiet" | "spring" | "fade" | "instant" | "fluid" | "precise" | "none";
}

export interface PreviewDirection extends Required<Omit<PreviewEffect, "density">> {
  density: "dense" | "balanced" | "relaxed";
  title: string;
  activeOptionTitles: string[];
}

export interface DesignOption {
  id: string;
  sectionId: string;
  group: string;
  title: string;
  description: string;
  promptFragment: string;
  preview: PreviewVariant;
  previewEffect: PreviewEffect;
}

export interface DesignSection {
  id: string;
  order: number;
  eyebrow: string;
  title: string;
  introduction: string;
  optionGroups: Array<{ name: string; options: DesignOption[] }>;
}

export interface CompanyThemePreview {
  fontStack: string;
  colors: [string, string, string, string];
  ctaStyle: "compact" | "rounded" | "restrained" | "sharp" | "expressive" | "pill" | "arrow" | "bold";
  baseTypeSize: number;
  controlHeight: number;
  radius: number;
  spacing: "compact" | "balanced" | "spacious";
  density: "dense" | "structured" | "relaxed";
}

export interface CompanyTheme {
  id: string;
  displayName: string;
  summary: string;
  disclaimer: string;
  inspirationUrl: string;
  preview: CompanyThemePreview;
  ownedSectionIds: string[];
  optionIds: string[];
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  optionIds: string[];
}

export interface SelectionState {
  version: 2;
  selectedIds: string[];
  appliedPreviewIds: string[];
  appliedCompanyThemeId: string | null;
  activeCompanyThemeId: string | null;
  editablePrompt: string;
  themePreference: ThemePreference;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  creator?: { name: string; url?: string };
}
