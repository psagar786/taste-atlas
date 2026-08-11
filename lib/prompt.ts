import { catalogOptions, designSections, optionById } from "@/data/catalog";
import { companyThemeById } from "@/data/company-themes";

export const buildDesignPrompt = (
  selectedIds: Iterable<string>,
  activeCompanyThemeId: string | null = null,
) => {
  const selected = new Set(selectedIds);
  const lines: string[] = [
    "Design a polished, responsive interface using the following direction.",
  ];

  if (activeCompanyThemeId) {
    const companyTheme = companyThemeById.get(activeCompanyThemeId);
    if (companyTheme) {
      lines.push(
        `Inspiration reference: ${companyTheme.displayName} — use its general product-design signals as an unofficial study, without copying brand assets or proprietary screens.`,
      );
    }
  }

  for (const section of designSections) {
    const picked = catalogOptions.filter(
      (option) => option.sectionId === section.id && selected.has(option.id),
    );
    if (picked.length) {
      lines.push(`${section.title}: ${picked.map((option) => option.promptFragment).join("; ")}.`);
    }
  }

  if (lines.length === 1) {
    return "Choose a few visual ingredients and Taste Atlas will shape them into a clear design prompt.";
  }

  lines.push(
    "Keep hierarchy obvious, contrast accessible, focus states visible, and the mobile layout intentional. Avoid generic stock visuals, decorative clutter, and conflicting style systems.",
  );
  return lines.join("\n\n");
};

export const applyCompanyTheme = (themeId: string, currentSelections: Iterable<string>) => {
  const companyTheme = companyThemeById.get(themeId);
  if (!companyTheme) return Array.from(currentSelections).filter((id) => optionById.has(id));

  const kept = Array.from(currentSelections).filter((id) => {
    const option = optionById.get(id);
    return option && !companyTheme.ownedSectionIds.includes(option.sectionId);
  });

  return Array.from(new Set([...kept, ...companyTheme.optionIds]));
};

export const isCompanyThemeCustomized = (themeId: string | null, selectedIds: Iterable<string>) => {
  if (!themeId) return false;
  const companyTheme = companyThemeById.get(themeId);
  if (!companyTheme) return false;
  const selected = new Set(selectedIds);
  const baselineMissing = companyTheme.optionIds.some((id) => !selected.has(id));
  const extraOwnedSelection = Array.from(selected).some((id) => {
    const option = optionById.get(id);
    return Boolean(
      option &&
        companyTheme.ownedSectionIds.includes(option.sectionId) &&
        !companyTheme.optionIds.includes(id),
    );
  });
  return baselineMissing || extraOwnedSelection;
};
