import type { Recipe } from "@/types/design";

export const recipes: Recipe[] = [
  { id: "calm-ai", title: "The thoughtful AI tool", description: "Warm intelligence without the usual neon futurism.", optionIds: ["styles-quiet-minimal", "color-warm-cream-clay", "typography-humanist-serif-sans", "layout-split-screen", "components-restrained-cta", "motion-gentle-fade", "spacing-spacious-reading", "imagery-mixed-media-editorial", "voice-warm-expert"] },
  { id: "culture-mag", title: "The culture journal", description: "A visual story with strong type and generous pacing.", optionIds: ["styles-neo-editorial", "color-cream-plum-coral", "typography-news-serif", "layout-magazine-columns", "components-hairline-cards", "motion-instant-editorial", "spacing-editorial-air", "imagery-documentary-hands", "voice-curious-editorial"] },
  { id: "maker-tool", title: "The maker workspace", description: "Tactile, useful, and built for active exploration.", optionIds: ["styles-tactile-craft", "color-sage-peach-lavender", "typography-bricolage-display", "layout-sidebar-shell", "components-paper-panels", "motion-hover-lift", "spacing-balanced-system", "imagery-studio-process", "voice-plain-direct"] },
  { id: "sharp-commerce", title: "The editorial storefront", description: "Fashion restraint with decisive product actions.", optionIds: ["styles-gallery-modern", "color-monochrome-ink", "typography-fashion-didone", "layout-full-bleed-hero", "components-sharp-fashion-cta", "motion-instant-editorial", "spacing-wide-margins", "imagery-high-fashion-crop", "voice-fashion-minimal"] },
];
