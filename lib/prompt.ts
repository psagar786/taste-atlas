import { catalogOptions, designSections, optionById } from "@/data/catalog";
import { companyThemeById } from "@/data/company-themes";
import type { BriefContext, DesignBriefResult } from "@/types/design";

export const buildDesignPrompt = (
  selectedIds: Iterable<string>,
  activeCompanyThemeId: string | null = null,
  briefContext: BriefContext = { product: "", audience: "", platform: "Responsive website", goal: "", constraints: "" },
): DesignBriefResult => {
  const selected = new Set(selectedIds);
  const contextLead = briefContext.product.trim()
    ? `Create ${briefContext.product.trim()}${briefContext.audience.trim() ? ` for ${briefContext.audience.trim()}` : ""}.`
    : "Create a clear, polished digital product.";
  const briefLines: string[] = [contextLead];
  if (briefContext.platform.trim()) briefLines.push(`Platform: ${briefContext.platform.trim()}.`);
  if (briefContext.goal.trim()) briefLines.push(`The main user outcome is to ${briefContext.goal.trim().replace(/[.]$/, "")}.`);
  const advancedLines: string[] = [contextLead];

  if (activeCompanyThemeId) {
    const companyTheme = companyThemeById.get(activeCompanyThemeId);
    if (companyTheme) {
      briefLines.push(`Use ${companyTheme.displayName} only as a loose, unofficial inspiration reference; keep the final result original.`);
      advancedLines.push(
        `Inspiration reference: ${companyTheme.displayName} — use its general product-design signals as an unofficial study, without copying brand assets or proprietary screens.`,
      );
    }
  }

  for (const section of designSections) {
    const picked = catalogOptions.filter(
      (option) => option.sectionId === section.id && selected.has(option.id),
    );
    if (picked.length) {
      briefLines.push(`${section.eyebrow}: ${picked.map((option) => option.title).join(", ")}.`);
      advancedLines.push(`${section.title}: ${picked.map((option) => option.promptFragment).join("; ")}.`);
    }
  }

  if (briefContext.constraints.trim()) {
    briefLines.push(`Constraints: ${briefContext.constraints.trim()}.`);
    advancedLines.push(`Constraints: ${briefContext.constraints.trim()}.`);
  }
  advancedLines.push(
    "Keep hierarchy obvious, contrast accessible, focus states visible, and the mobile layout intentional. Avoid generic stock visuals, decorative clutter, and conflicting style systems.",
  );
  if (selected.size === 0 && !briefContext.product.trim()) {
    return {
      brief: "Tell us what you are building, then choose a few visual directions. Taste Atlas will turn them into a readable design brief.",
      advancedPrompt: "Choose a few visual ingredients and Taste Atlas will shape them into a clear AI design prompt.",
    };
  }
  return { brief: briefLines.join("\n\n"), advancedPrompt: advancedLines.join("\n\n") };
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
