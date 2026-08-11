import { catalogOptions } from "@/data/catalog";
import { companyThemeById } from "@/data/company-themes";
import type { SelectionState } from "@/types/design";

export const STORAGE_KEY = "taste-atlas:selection-state";

export const defaultSelectionState: SelectionState = {
  version: 2,
  selectedIds: [],
  appliedPreviewIds: [],
  appliedCompanyThemeId: null,
  activeCompanyThemeId: null,
  editablePrompt: "",
  themePreference: "light",
};

const validOptionIds = new Set(catalogOptions.map((option) => option.id));

export const restoreSelectionState = (serializedState: string | null): SelectionState => {
  if (!serializedState) return defaultSelectionState;
  try {
    const value = JSON.parse(serializedState) as Omit<Partial<SelectionState>, "version"> & { version?: number };
    if ((value.version !== 1 && value.version !== 2) || !Array.isArray(value.selectedIds)) return defaultSelectionState;
    const selectedIds = value.selectedIds.filter(
      (id): id is string => typeof id === "string" && validOptionIds.has(id),
    );
    const activeCompanyThemeId =
      typeof value.activeCompanyThemeId === "string" && companyThemeById.has(value.activeCompanyThemeId)
        ? value.activeCompanyThemeId
        : null;
    const appliedPreviewIds = value.version === 2 && Array.isArray(value.appliedPreviewIds)
      ? value.appliedPreviewIds.filter((id): id is string => typeof id === "string" && validOptionIds.has(id))
      : [];
    const appliedCompanyThemeId = value.version === 2 && typeof value.appliedCompanyThemeId === "string" && companyThemeById.has(value.appliedCompanyThemeId)
      ? value.appliedCompanyThemeId
      : null;
    return {
      version: 2,
      selectedIds: Array.from(new Set(selectedIds)),
      appliedPreviewIds: Array.from(new Set(appliedPreviewIds)),
      appliedCompanyThemeId,
      activeCompanyThemeId,
      editablePrompt: typeof value.editablePrompt === "string" ? value.editablePrompt : "",
      themePreference: value.themePreference === "dark" ? "dark" : "light",
    };
  } catch {
    return defaultSelectionState;
  }
};
