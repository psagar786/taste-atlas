import { catalogOptions } from "@/data/catalog";
import { companyThemeById } from "@/data/company-themes";
import type { CSSProperties } from "react";
import type { PreviewDirection, PreviewEffect } from "@/types/design";

const defaultDirection: PreviewDirection = {
  palette: ["#fffaf3", "#2f0b2f", "#c94332", "#c8b5df"],
  displayFont: '"Bricolage Grotesque Variable", sans-serif',
  bodyFont: '"DM Sans Variable", sans-serif',
  baseTypeSize: 16,
  controlHeight: 44,
  radius: 12,
  spacing: 1,
  density: "balanced",
  surface: "paper",
  layout: "sidebar",
  imagery: "collage",
  imageryAsset: "/images/hero-collage.png",
  graphicTreatment: "cutout",
  mood: "Curious studio",
  motionScene: "cards",
  voice: "warm",
  motion: "quiet",
  title: "A direction taking shape",
  activeOptionTitles: [],
};

const companyEffect = (themeId: string | null): PreviewEffect => {
  if (!themeId) return {};
  const theme = companyThemeById.get(themeId);
  if (!theme) return {};
  return {
    palette: theme.preview.colors,
    displayFont: theme.preview.fontStack,
    bodyFont: theme.preview.fontStack,
    baseTypeSize: theme.preview.baseTypeSize,
    controlHeight: theme.preview.controlHeight,
    radius: theme.preview.radius,
    spacing: theme.preview.spacing === "compact" ? .78 : theme.preview.spacing === "spacious" ? 1.25 : 1,
    density: theme.preview.density === "structured" ? "balanced" : theme.preview.density,
  };
};

/** Resolves a visual direction without changing the prompt's inclusive selection model. */
export const resolvePreviewDirection = (
  selectedIds: Iterable<string>,
  activeCompanyThemeId: string | null = null,
): PreviewDirection => {
  const selected = Array.from(selectedIds);
  const optionById = new Map(catalogOptions.map((option) => [option.id, option]));
  const activeOptions = selected.flatMap((id) => {
    const option = optionById.get(id);
    return option ? [option] : [];
  });
  const direction = activeOptions.reduce<PreviewDirection>(
    (current, option) => ({ ...current, ...option.previewEffect }),
    { ...defaultDirection, ...companyEffect(activeCompanyThemeId) },
  );
  const lead = activeOptions.at(-1)?.title;
  return {
    ...direction,
    title: lead ? `${lead} in practice` : defaultDirection.title,
    activeOptionTitles: activeOptions.map((option) => option.title),
  };
};

export const previewStyle = (direction: PreviewDirection): CSSProperties => ({
  "--preview-paper": direction.palette[0],
  "--preview-ink": direction.palette[1],
  "--preview-accent": direction.palette[2],
  "--preview-support": direction.palette[3],
  "--preview-display": direction.displayFont,
  "--preview-body": direction.bodyFont,
  "--preview-size": `${direction.baseTypeSize}px`,
  "--preview-control-height": `${direction.controlHeight}px`,
  "--preview-radius": `${direction.radius}px`,
  "--preview-space": String(direction.spacing),
} as CSSProperties);

export const appliedAtlasStyle = (direction: PreviewDirection): CSSProperties => ({
  "--atlas-paper": direction.palette[0],
  "--atlas-ink": direction.palette[1],
  "--atlas-coral": direction.palette[2],
  "--atlas-lavender": direction.palette[3],
  "--atlas-display": direction.displayFont,
  "--atlas-body": direction.bodyFont,
  "--atlas-base-size": `${direction.baseTypeSize}px`,
  "--atlas-control-height": `${direction.controlHeight}px`,
  "--atlas-radius": `${direction.radius}px`,
  "--atlas-space": String(direction.spacing),
} as CSSProperties);
