import { designSections, optionById } from "@/data/catalog";

const groupById = new Map(
  designSections.flatMap((section) =>
    section.optionGroups.map((group) => [group.id, { section, group }] as const),
  ),
);

export interface SelectionResult {
  selectedIds: string[];
  removedTitles: string[];
}

/** Enforces the catalog's explicit choice rules while preserving selection order. */
export const selectDesignOption = (
  optionId: string,
  currentSelections: Iterable<string>,
): SelectionResult => {
  const option = optionById.get(optionId);
  if (!option) return { selectedIds: Array.from(currentSelections), removedTitles: [] };

  const current = Array.from(currentSelections).filter((id) => optionById.has(id));
  if (current.includes(optionId)) {
    return { selectedIds: current.filter((id) => id !== optionId), removedTitles: [] };
  }

  const rule = groupById.get(option.groupId)?.group.selectionMode ?? "multiple";
  const shouldRemove = (id: string) => {
    const picked = optionById.get(id);
    if (!picked) return false;
    if (rule === "single-section") return picked.sectionId === option.sectionId;
    if (rule === "single-group") return picked.groupId === option.groupId;
    if (rule === "exclusive") return picked.sectionId === option.sectionId;
    if (option.sectionId === "imagery" && option.groupId !== "type-led") return picked.groupId === "type-led";
    return false;
  };

  const removed = current.filter(shouldRemove);
  return {
    selectedIds: [...current.filter((id) => !shouldRemove(id)), optionId],
    removedTitles: removed.flatMap((id) => {
      const removedOption = optionById.get(id);
      return removedOption ? [removedOption.title] : [];
    }),
  };
};

export const normalizeSelections = (optionIds: Iterable<string>) =>
  Array.from(optionIds).reduce<string[]>((selectedIds, id) => selectDesignOption(id, selectedIds).selectedIds, []);
