export type ThemePreference = "light" | "dark";
export type SelectionMode = "single-section" | "single-group" | "multiple" | "exclusive";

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
  imageryAsset?: string;
  graphicTreatment?: "none" | "cutout" | "annotation" | "diagram" | "halftone" | "soft-3d" | "full-bleed" | "line";
  mood?: string;
  motionScene?: "cards" | "underline" | "reveal" | "drift" | "shared" | "none";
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
  groupId: string;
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
  beginnerStep?: "look" | "colors" | "type" | "layout" | "writing";
  optionGroups: DesignOptionGroup[];
}

export interface DesignOptionGroup {
  id: string;
  name: string;
  guidance: string;
  selectionMode: SelectionMode;
  options: DesignOption[];
}

export interface BriefContext {
  product: string;
  audience: string;
  platform: string;
  goal: string;
  constraints: string;
}

export interface DesignBriefResult {
  brief: string;
  advancedPrompt: string;
}

export interface PreviewPanelState {
  open: boolean;
  minimized: boolean;
  expanded: boolean;
  dock: "left" | "right" | "free";
  x: number;
  y: number;
  mobileSnap: "peek" | "half" | "full";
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
  version: 3;
  selectedIds: string[];
  appliedPreviewIds: string[];
  appliedCompanyThemeId: string | null;
  activeCompanyThemeId: string | null;
  editablePrompt: string;
  editableBrief: string;
  briefContext: BriefContext;
  exploreAll: boolean;
  walkthroughSeen: boolean;
  previewPanel: PreviewPanelState;
  themePreference: ThemePreference;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  creator?: { name: string; url?: string };
}
