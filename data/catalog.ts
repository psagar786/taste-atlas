import type { DesignOption, DesignSection, PreviewEffect, PreviewVariant } from "@/types/design";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/\//g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const optionId = (sectionId: string, title: string) => `${sectionId}-${slugify(title)}`;

const definitions = [
  {
    id: "styles",
    eyebrow: "Visual character",
    title: "Choose the energy of the room",
    introduction: "Style sets the emotional temperature. Pick one lead direction, then use the rest as supporting notes.",
    preview: "style" as PreviewVariant,
    groups: ["Core directions", "Expressive directions"],
    titles: [
      "Quiet minimal", "Neo editorial", "Soft brutalism", "Paper collage", "Gallery modern", "Tactile craft",
      "Luxury restraint", "Playful geometry", "Archival modernism", "Chromatic grid", "Digital zen",
      "Retro future", "Organic utility", "Cinematic dark", "Optimistic tech", "Warm modernist", "Experimental type",
    ],
  },
  {
    id: "color",
    eyebrow: "Palette logic",
    title: "Pick a color story, not random swatches",
    introduction: "A useful palette assigns jobs: background, ink, action, support, and signal.",
    preview: "color" as PreviewVariant,
    groups: ["Brand palettes", "Mood palettes"],
    titles: [
      "Cream plum coral", "Cool neutral blue", "Orange red bright", "Warm cream clay", "Monochrome ink",
      "Material spectrum", "White graphite blue", "Graphite violet", "Ink coral lilac", "Commerce green",
      "Warm coral", "Sage peach lavender", "Jewel dusk", "Ocean glass", "Sunwashed earth", "Candy muted", "High contrast mono",
    ],
  },
  {
    id: "typography",
    eyebrow: "Type personality",
    title: "Give the words a point of view",
    introduction: "Type can feel formal, friendly, technical, fashionable, or quietly invisible before anyone reads a sentence.",
    preview: "type" as PreviewVariant,
    groups: ["Interface families", "Display pairings"],
    titles: [
      "Segoe system", "Reddit Sans", "Humanist serif sans", "Fashion didone", "Roboto Flex", "SF system",
      "Inter compact", "Editorial grotesk serif", "Commerce sans", "Friendly rounded", "Bricolage display",
      "Monospace utility", "Soft geometric", "News serif", "Condensed impact", "Literary serif", "Neutral neo grotesk",
    ],
  },
  {
    id: "themes",
    eyebrow: "Atmosphere",
    title: "Name the world your product lives in",
    introduction: "A theme connects palette, type, imagery, and tone into one memorable place.",
    preview: "surface" as PreviewVariant,
    groups: ["Product moods", "Editorial moods"],
    titles: [
      "Curious studio", "Calm intelligence", "Community energy", "Fashion restraint", "Helpful optimism",
      "Premium precision", "Human warmth", "Maker workshop", "Night research", "Playful learning", "Quiet finance",
      "Culture magazine", "Future archive", "Natural wellness", "Bold campaign", "Civic clarity", "Creative utility",
    ],
  },
  {
    id: "layout",
    eyebrow: "Composition",
    title: "Decide how the eye travels",
    introduction: "Layout is choreography. It tells people what matters first and what is worth exploring next.",
    preview: "layout" as PreviewVariant,
    groups: ["Page structures", "Product structures"],
    titles: [
      "Sidebar shell", "Card grid", "Magazine columns", "Split screen", "Full bleed hero", "Masonry discovery",
      "Bento rhythm", "Longform rail", "Asymmetric collage", "Centered narrative", "Dashboard bands", "Compact list",
      "Layered canvas", "Sticky chapters", "Comparison table", "Timeline flow", "Gallery strip",
    ],
  },
  {
    id: "components",
    eyebrow: "Action language",
    title: "Make controls feel like they belong",
    introduction: "Buttons, surfaces, and states are small decisions users touch all day.",
    preview: "button" as PreviewVariant,
    groups: ["Calls to action", "Surfaces and states"],
    titles: [
      "Rectangular compact CTA", "Rounded community CTA", "Restrained CTA", "Sharp fashion CTA", "Expressive material CTA",
      "Refined pill CTA", "Compact dev CTA", "Arrow led CTA", "Bold commerce CTA", "Generous pill CTA",
      "Hairline cards", "Paper panels", "Soft elevation", "Hard offset", "Tinted fields", "Visible focus", "Inline actions",
    ],
  },
  {
    id: "motion",
    eyebrow: "Temporal feel",
    title: "Choose how the interface moves",
    introduction: "Motion should clarify cause and effect before it tries to entertain.",
    preview: "motion" as PreviewVariant,
    groups: ["Interaction motion", "Page motion"],
    titles: [
      "Quiet functional", "Springy feedback", "Gentle fade", "Instant editorial", "Expressive spring", "Fluid spatial",
      "Fast precise", "Confident reveal", "Bold commerce motion", "Warm easing", "Hover lift", "Underline sweep",
      "Staggered cards", "Slow drift", "Shared element", "Reduced motion first", "No decorative motion",
    ],
  },
  {
    id: "spacing",
    eyebrow: "Density and scale",
    title: "Set the breathing pattern",
    introduction: "Spacing determines whether a screen feels generous, efficient, dramatic, or conversational.",
    preview: "space" as PreviewVariant,
    groups: ["Density", "Sizing systems"],
    titles: [
      "Compact utility", "Friendly rhythm", "Spacious reading", "Editorial air", "Balanced system", "Product calm",
      "Dense precision", "Content led", "Commerce confidence", "Human generous", "Eight point grid", "Twelve column grid",
      "Large touch targets", "Tight data rows", "Wide margins", "Responsive clamp scale", "Whitespace separators",
    ],
  },
  {
    id: "imagery",
    eyebrow: "Image language",
    title: "Choose what the pictures believe",
    introduction: "One consistent image philosophy is more powerful than a folder of unrelated beautiful pictures.",
    preview: "image" as PreviewVariant,
    groups: ["Photography", "Graphics"],
    titles: [
      "Mixed media editorial", "Documentary hands", "Object still life", "Natural candid", "High fashion crop",
      "Duotone portrait", "Architectural quiet", "Macro material", "Studio process", "Paper cutout", "Ink annotation",
      "Geometric diagrams", "Soft three dimensional", "Halftone texture", "Full bleed photography", "No imagery type led", "Consistent line icons",
    ],
  },
  {
    id: "voice",
    eyebrow: "Product voice",
    title: "Write like the same person designed it",
    introduction: "Microcopy carries the product personality into every button, empty state, and moment of uncertainty.",
    preview: "voice" as PreviewVariant,
    groups: ["Tone", "Writing principles"],
    titles: [
      "Plain direct", "Warm expert", "Curious editorial", "Technical precise", "Premium reserved", "Community casual",
      "Helpful optimistic", "Bold concise", "Fashion minimal", "Calm reassuring", "Action first labels", "Sentence case",
      "Specific empty states", "Useful errors", "No jargon", "Short confirmations", "Inclusive language",
    ],
  },
] as const;

const descriptions: Record<string, string> = {
  styles: "A complete visual direction with a distinct rhythm, surface, and attitude.",
  color: "A role-based palette that keeps contrast and emphasis intentional.",
  typography: "A type personality for clear hierarchy and a recognizable voice.",
  themes: "A cohesive atmosphere that guides every downstream decision.",
  layout: "A composition pattern for arranging content with purpose.",
  components: "A tactile control treatment with legible interactive states.",
  motion: "A movement rule that makes changes feel understandable.",
  spacing: "A density and scale rule for consistent visual rhythm.",
  imagery: "An image treatment that stays coherent across the product.",
  voice: "A writing principle for clear, characterful product language.",
};

const sectionPreviewDefaults: Record<string, PreviewEffect> = {
  styles: { surface: "paper" },
  color: { palette: ["#fffaf3", "#2f0b2f", "#c94332", "#c8b5df"] },
  typography: { displayFont: '"Bricolage Grotesque Variable", sans-serif', bodyFont: '"DM Sans Variable", sans-serif' },
  themes: { surface: "tint" },
  layout: { layout: "sidebar" },
  components: { controlHeight: 44, radius: 10 },
  motion: { motion: "quiet" },
  spacing: { spacing: 1, density: "balanced" },
  imagery: { imagery: "collage" },
  voice: { voice: "warm" },
};

const paletteEffects: Record<string, PreviewEffect> = {
  "Cream plum coral": { palette: ["#fffaf3", "#2f0b2f", "#c94332", "#c8b5df"] },
  "Cool neutral blue": { palette: ["#f7f8fa", "#242424", "#0f6cbd", "#dbeafe"] },
  "Orange red bright": { palette: ["#f7f5f2", "#0f1a2b", "#ff4500", "#5b8def"] },
  "Warm cream clay": { palette: ["#f7f0e8", "#2f2a26", "#d97757", "#c8c2b8"] },
  "Monochrome ink": { palette: ["#ffffff", "#000000", "#222222", "#d9d4cd"] },
  "Material spectrum": { palette: ["#fef7ff", "#1d1b20", "#1a73e8", "#fbbc04"] },
  "White graphite blue": { palette: ["#ffffff", "#1d1d1f", "#0071e3", "#f5f5f7"] },
  "Graphite violet": { palette: ["#111113", "#f5f3ff", "#5e6ad2", "#2a2a2e"] },
  "Ink coral lilac": { palette: ["#f7f6ff", "#0a2540", "#635bff", "#ff6b6b"] },
  "Commerce green": { palette: ["#f3fcf4", "#1a1a1a", "#008060", "#d9f0e4"] },
  "Warm coral": { palette: ["#ffffff", "#222222", "#ff385c", "#f7f7f7"] },
  "Sage peach lavender": { palette: ["#fff8ef", "#3a3040", "#b97763", "#b9c9af"] },
  "Jewel dusk": { palette: ["#201531", "#fff3e7", "#e76f51", "#5f6caf"] },
  "Ocean glass": { palette: ["#effcff", "#123047", "#127d9a", "#9ed9d2"] },
  "Sunwashed earth": { palette: ["#fff6e8", "#3a2a1e", "#b76038", "#ddbb7c"] },
  "Candy muted": { palette: ["#fff7fb", "#3f3040", "#d0688d", "#c9b6dc"] },
  "High contrast mono": { palette: ["#ffffff", "#101010", "#101010", "#d7d7d7"] },
};

const typeEffects: Record<string, PreviewEffect> = {
  "Segoe system": { displayFont: '"Segoe UI", Arial, sans-serif', bodyFont: '"Segoe UI", Arial, sans-serif', baseTypeSize: 14 },
  "Reddit Sans": { displayFont: '"Reddit Sans Variable", Arial, sans-serif', bodyFont: '"Reddit Sans Variable", Arial, sans-serif', baseTypeSize: 16 },
  "Humanist serif sans": { displayFont: '"Source Serif 4", Georgia, serif', bodyFont: '"DM Sans Variable", sans-serif', baseTypeSize: 16 },
  "Fashion didone": { displayFont: '"Bodoni Moda", Didot, serif', bodyFont: 'Arial, sans-serif', baseTypeSize: 15 },
  "Roboto Flex": { displayFont: '"Roboto Flex Variable", Roboto, sans-serif', bodyFont: '"Roboto Flex Variable", Roboto, sans-serif', baseTypeSize: 16 },
  "SF system": { displayFont: '-apple-system, BlinkMacSystemFont, sans-serif', bodyFont: '-apple-system, BlinkMacSystemFont, sans-serif', baseTypeSize: 17 },
  "Inter compact": { displayFont: '"Inter Variable", Arial, sans-serif', bodyFont: '"Inter Variable", Arial, sans-serif', baseTypeSize: 14 },
  "Editorial grotesk serif": { displayFont: '"Source Serif 4", Georgia, serif', bodyFont: '"Inter Variable", Arial, sans-serif', baseTypeSize: 16 },
  "Commerce sans": { displayFont: '"Inter Variable", Arial, sans-serif', bodyFont: '"Inter Variable", Arial, sans-serif', baseTypeSize: 16 },
  "Friendly rounded": { displayFont: '"Nunito Sans Variable", Arial, sans-serif', bodyFont: '"Nunito Sans Variable", Arial, sans-serif', baseTypeSize: 16 },
  "Bricolage display": { displayFont: '"Bricolage Grotesque Variable", sans-serif', bodyFont: '"DM Sans Variable", sans-serif', baseTypeSize: 16 },
  "Monospace utility": { displayFont: 'ui-monospace, SFMono-Regular, monospace', bodyFont: 'ui-monospace, SFMono-Regular, monospace', baseTypeSize: 14 },
  "Soft geometric": { displayFont: '"Nunito Sans Variable", Arial, sans-serif', bodyFont: '"DM Sans Variable", sans-serif', baseTypeSize: 16 },
  "News serif": { displayFont: 'Georgia, serif', bodyFont: 'Georgia, serif', baseTypeSize: 17 },
  "Condensed impact": { displayFont: 'Arial Narrow, Arial, sans-serif', bodyFont: '"DM Sans Variable", sans-serif', baseTypeSize: 15 },
  "Literary serif": { displayFont: '"Source Serif 4", Georgia, serif', bodyFont: '"Source Serif 4", Georgia, serif', baseTypeSize: 17 },
  "Neutral neo grotesk": { displayFont: 'Arial, sans-serif', bodyFont: 'Arial, sans-serif', baseTypeSize: 16 },
};

const fallbackEffectFor = (sectionId: string, title: string): PreviewEffect => {
  if (sectionId === "color") return paletteEffects[title] ?? sectionPreviewDefaults.color;
  if (sectionId === "typography") return typeEffects[title] ?? sectionPreviewDefaults.typography;
  if (sectionId === "styles") {
    if (title === "Quiet minimal") return { surface: "soft", layout: "narrative", motion: "quiet" };
    if (title === "Neo editorial") return { surface: "paper", layout: "editorial", voice: "editorial" };
    if (title.includes("collage")) return { surface: "paper", imagery: "collage", layout: "gallery" };
    if (title.includes("brutal")) return { surface: "grid", radius: 0, layout: "sidebar" };
    if (title.includes("Cinematic")) return { surface: "ink", imagery: "fashion", motion: "fade" };
    return { ...sectionPreviewDefaults.styles, spacing: title.length % 2 ? 1.14 : .9 };
  }
  if (sectionId === "themes") {
    if (title.includes("Fashion")) return { surface: "paper", layout: "editorial", voice: "premium" };
    if (title.includes("Community")) return { surface: "tint", voice: "community", density: "dense" };
    if (title.includes("Night")) return { surface: "ink", motion: "fade" };
    return { surface: title.includes("Playful") || title.includes("optimism") ? "tint" : "soft" };
  }
  if (sectionId === "layout") {
    const layouts: Record<string, PreviewEffect["layout"]> = { "Sidebar shell": "sidebar", "Magazine columns": "editorial", "Split screen": "split", "Bento rhythm": "bento", "Masonry discovery": "gallery", "Gallery strip": "gallery", "Centered narrative": "narrative", "Longform rail": "narrative" };
    return { layout: layouts[title] ?? (title.includes("Grid") ? "bento" : "sidebar") };
  }
  if (sectionId === "components") {
    if (title.includes("Sharp")) return { radius: 0, controlHeight: 44 };
    if (title.includes("pill")) return { radius: 999, controlHeight: title.includes("Generous") ? 48 : 44 };
    if (title.includes("compact") || title.includes("Compact")) return { radius: 5, controlHeight: 36, density: "dense" };
    if (title.includes("Expressive")) return { radius: 22, controlHeight: 46 };
    return { radius: title.includes("Hairline") ? 4 : 12, controlHeight: 44 };
  }
  if (sectionId === "motion") {
    if (title.includes("Reduced") || title.includes("No decorative")) return { motion: "none" };
    if (title.includes("Spring")) return { motion: "spring" };
    if (title.includes("fade") || title.includes("reveal")) return { motion: "fade" };
    if (title.includes("Instant") || title.includes("Fast")) return { motion: "instant" };
    if (title.includes("Fluid") || title.includes("drift")) return { motion: "fluid" };
    return { motion: "quiet" };
  }
  if (sectionId === "spacing") {
    if (title.includes("Compact") || title.includes("Dense") || title.includes("Tight")) return { spacing: .72, density: "dense", baseTypeSize: 14 };
    if (title.includes("Spacious") || title.includes("air") || title.includes("Wide") || title.includes("generous")) return { spacing: 1.28, density: "relaxed" };
    return { spacing: title.includes("Eight") ? .88 : 1, density: "balanced" };
  }
  if (sectionId === "imagery") {
    if (title.includes("hands")) return { imagery: "hands" };
    if (title.includes("still life") || title.includes("material")) return { imagery: "still-life" };
    if (title.includes("fashion")) return { imagery: "fashion" };
    if (title.includes("diagram") || title.includes("annotation") || title.includes("icons")) return { imagery: "diagram" };
    if (title.includes("No imagery")) return { imagery: "type-led" };
    return { imagery: "collage" };
  }
  if (sectionId === "voice") {
    if (title.includes("Plain") || title.includes("Action") || title.includes("No jargon")) return { voice: "plain" };
    if (title.includes("editorial")) return { voice: "editorial" };
    if (title.includes("Technical") || title.includes("Specific")) return { voice: "precise" };
    if (title.includes("Premium") || title.includes("Fashion")) return { voice: "premium" };
    if (title.includes("Community") || title.includes("Inclusive")) return { voice: "community" };
    return { voice: "warm" };
  }
  return sectionPreviewDefaults[sectionId];
};

const groupSpecs: Record<string, Array<{ id: string; name: string; guidance: string; selectionMode: "single-section" | "single-group" | "multiple" | "exclusive"; members: string[] }>> = {
  styles: [{ id: "visual-direction", name: "Visual direction", guidance: "Choose one look to lead the whole product.", selectionMode: "single-section", members: [...definitions[0].titles] }],
  color: [
    { id: "brand-palette", name: "Brand palette", guidance: "Choose one dependable color system.", selectionMode: "single-group", members: [...definitions[1].titles.slice(0, 11)] },
    { id: "mood-palette", name: "Mood palette", guidance: "Choose one optional mood modifier.", selectionMode: "single-group", members: [...definitions[1].titles.slice(11)] },
  ],
  typography: [
    { id: "interface-font", name: "Interface font", guidance: "Choose one family for everyday reading and controls.", selectionMode: "single-group", members: [...definitions[2].titles.slice(0, 10)] },
    { id: "display-pairing", name: "Display pairing", guidance: "Choose one optional headline personality.", selectionMode: "single-group", members: [...definitions[2].titles.slice(10)] },
  ],
  themes: [
    { id: "product-mood", name: "Overall mood", guidance: "Choose one world for the product to live in.", selectionMode: "single-group", members: [...definitions[3].titles.slice(0, 10)] },
    { id: "editorial-mood", name: "Editorial mood", guidance: "Choose one optional storytelling layer.", selectionMode: "single-group", members: [...definitions[3].titles.slice(10)] },
  ],
  layout: [
    { id: "page-structure", name: "Page structure", guidance: "Choose one overall page arrangement.", selectionMode: "single-group", members: [...definitions[4].titles.slice(0, 9)] },
    { id: "product-structure", name: "Product structure", guidance: "Choose one way to organize the product journey.", selectionMode: "single-group", members: [...definitions[4].titles.slice(9)] },
  ],
  components: [
    { id: "primary-cta", name: "Primary button", guidance: "Choose one main action style.", selectionMode: "single-group", members: [...definitions[5].titles.slice(0, 10)] },
    { id: "surface-treatment", name: "Surface treatment", guidance: "Choose one card and field treatment.", selectionMode: "single-group", members: [...definitions[5].titles.slice(10, 15)] },
    { id: "interaction-principles", name: "Useful interaction details", guidance: "Choose any that make controls easier to use.", selectionMode: "multiple", members: [...definitions[5].titles.slice(15)] },
  ],
  motion: [
    { id: "interaction-motion", name: "Interaction motion", guidance: "Choose one response for taps and hovers.", selectionMode: "single-group", members: [...definitions[6].titles.slice(0, 10)] },
    { id: "page-motion", name: "Page motion", guidance: "Choose one transition style between areas.", selectionMode: "single-group", members: [...definitions[6].titles.slice(10, 15)] },
    { id: "motion-accessibility", name: "Motion accessibility", guidance: "Reduced-motion support is always included.", selectionMode: "multiple", members: [...definitions[6].titles.slice(15)] },
  ],
  spacing: [
    { id: "density", name: "Density", guidance: "Choose one overall breathing pattern.", selectionMode: "single-group", members: [...definitions[7].titles.slice(0, 10)] },
    { id: "spacing-grid", name: "Spacing grid", guidance: "Choose one alignment system.", selectionMode: "single-group", members: [...definitions[7].titles.slice(10, 12)] },
    { id: "responsive-sizing", name: "Responsive sizing", guidance: "Choose any principles that help across devices.", selectionMode: "multiple", members: [...definitions[7].titles.slice(12)] },
  ],
  imagery: [
    { id: "photography-style", name: "Photography style", guidance: "Choose one photographic point of view.", selectionMode: "single-group", members: [...definitions[8].titles.slice(0, 9)] },
    { id: "graphic-accent", name: "Graphic accent", guidance: "Choose one visual accent to layer over photography.", selectionMode: "single-group", members: [...definitions[8].titles.slice(9, 15), definitions[8].titles[16]] },
    { id: "type-led", name: "No-image direction", guidance: "Choose this to make typography the only image language.", selectionMode: "exclusive", members: [definitions[8].titles[15]] },
  ],
  voice: [
    { id: "voice-tone", name: "Voice tone", guidance: "Choose one personality for product writing.", selectionMode: "single-group", members: [...definitions[9].titles.slice(0, 10)] },
    { id: "writing-principles", name: "Writing principles", guidance: "Choose any rules that make the writing clearer.", selectionMode: "multiple", members: [...definitions[9].titles.slice(10)] },
  ],
};

const layouts: PreviewEffect["layout"][] = ["sidebar", "bento", "editorial", "split", "gallery", "gallery", "bento", "narrative", "editorial", "narrative", "sidebar", "sidebar", "gallery", "narrative", "bento", "narrative", "gallery"];
const surfaces: NonNullable<PreviewEffect["surface"]>[] = ["soft", "paper", "grid", "paper", "tint", "paper", "soft", "tint", "grid", "tint", "soft", "ink", "paper", "ink", "tint", "paper", "grid"];
const voices: NonNullable<PreviewEffect["voice"]>[] = ["warm", "editorial", "precise", "editorial", "premium", "warm", "premium", "community", "precise", "warm", "precise", "editorial", "premium", "warm", "community", "plain", "editorial"];
const motions: NonNullable<PreviewEffect["motion"]>[] = ["quiet", "spring", "fade", "instant", "spring", "fluid", "precise", "fade", "spring", "quiet", "spring", "precise", "fade", "fluid", "fluid", "none", "none"];

const explicitEffectFor = (sectionId: string, title: string, index: number): PreviewEffect => {
  if (sectionId === "color") return paletteEffects[title]!;
  if (sectionId === "typography") return typeEffects[title]!;
  if (sectionId === "styles") return { surface: surfaces[index], layout: layouts[index], voice: voices[index], motion: motions[index], mood: title };
  if (sectionId === "themes") return { surface: surfaces[(index + 3) % surfaces.length], layout: layouts[(index + 5) % layouts.length], voice: voices[index], mood: title };
  if (sectionId === "layout") return { layout: layouts[index], mood: title };
  if (sectionId === "components") {
    const radii = [4, 999, 8, 0, 22, 999, 6, 8, 10, 999, 3, 12, 16, 0, 9, 8, 5];
    const heights = [34, 44, 44, 44, 46, 44, 36, 44, 48, 48, 42, 44, 44, 44, 44, 44, 40];
    return { radius: radii[index], controlHeight: heights[index], surface: surfaces[(index + 1) % surfaces.length], mood: title };
  }
  if (sectionId === "motion") return { motion: motions[index], motionScene: index < 10 ? "cards" : index === 10 ? "cards" : index === 11 ? "underline" : index === 12 ? "reveal" : index === 13 ? "drift" : index === 14 ? "shared" : "none", mood: title };
  if (sectionId === "spacing") {
    const scales = [.72, .94, 1.25, 1.35, 1, 1.12, .68, .9, 1.05, 1.3, .88, 1, 1.08, .7, 1.28, 1.15, 1.2];
    return { spacing: scales[index], density: scales[index] < .85 ? "dense" : scales[index] > 1.18 ? "relaxed" : "balanced", mood: title };
  }
  if (sectionId === "imagery") {
    const treatments: NonNullable<PreviewEffect["graphicTreatment"]>[] = ["cutout", "none", "none", "none", "full-bleed", "halftone", "none", "none", "annotation", "cutout", "annotation", "diagram", "soft-3d", "halftone", "full-bleed", "none", "line"];
    return { imagery: index === 15 ? "type-led" : index === 1 ? "hands" : index === 2 ? "still-life" : index === 4 ? "fashion" : index >= 9 ? "diagram" : "collage", imageryAsset: `/images/imagery/${String(index + 1).padStart(2, "0")}.jpg`, graphicTreatment: treatments[index], mood: title };
  }
  if (sectionId === "voice") return { voice: voices[index], mood: title };
  return fallbackEffectFor(sectionId, title);
};

const makeOption = (
  sectionId: string,
  title: string,
  group: string,
  groupId: string,
  preview: PreviewVariant,
  index: number,
): DesignOption => ({
  id: optionId(sectionId, title),
  sectionId,
  group,
  groupId,
  title,
  description: descriptions[sectionId],
  promptFragment: `${title.toLowerCase()} — ${descriptions[sectionId].toLowerCase()}`,
  preview,
  previewEffect: explicitEffectFor(sectionId, title, index),
});

export const designSections: DesignSection[] = definitions.map((section, index) => {
  const groups = groupSpecs[section.id].map((group) => ({
    ...group,
    options: group.members.map((title) => makeOption(section.id, title, group.name, group.id, section.preview, section.titles.indexOf(title as never))),
  }));

  return {
    id: section.id,
    order: index + 1,
    eyebrow: section.eyebrow,
    title: section.title,
    introduction: section.introduction,
    beginnerStep: ({ styles: "look", color: "colors", typography: "type", layout: "layout", voice: "writing" } as const)[section.id as "styles" | "color" | "typography" | "layout" | "voice"],
    optionGroups: groups,
  };
});

export const catalogOptions = designSections.flatMap((section) =>
  section.optionGroups.flatMap((group) => group.options),
);

export const optionById = new Map(catalogOptions.map((option) => [option.id, option]));

export const catalogSectionIds = designSections.map((section) => section.id);
