import { catalogOptions } from "@/data/catalog";
import { companyThemeById } from "@/data/company-themes";
import type { BriefContext, SelectionState } from "@/types/design";
import { normalizeSelections } from "@/lib/selection";

export const STORAGE_KEY = "taste-atlas:v2:state";

export const defaultBriefContext: BriefContext = {
  product: "",
  audience: "",
  platform: "Responsive website",
  goal: "",
  constraints: "",
};

export const defaultSelectionState: SelectionState = {
  version: 3,
  selectedIds: [],
  appliedPreviewIds: [],
  appliedCompanyThemeId: null,
  activeCompanyThemeId: null,
  editablePrompt: "",
  editableBrief: "",
  briefContext: defaultBriefContext,
  exploreAll: false,
  walkthroughSeen: false,
  previewPanel: { open: true, minimized: false, expanded: false, dock: "right", x: 24, y: 90, mobileSnap: "peek" },
  themePreference: "light",
};

const validOptionIds = new Set(catalogOptions.map((option) => option.id));

export const restoreSelectionState = (serializedState: string | null): SelectionState => {
  if (!serializedState) return defaultSelectionState;
  try {
    const value = JSON.parse(serializedState) as Omit<Partial<SelectionState>, "version"> & { version?: number };
    if (value.version !== 3 || !Array.isArray(value.selectedIds)) return defaultSelectionState;
    const selectedIds = value.selectedIds.filter(
      (id): id is string => typeof id === "string" && validOptionIds.has(id),
    );
    const activeCompanyThemeId =
      typeof value.activeCompanyThemeId === "string" && companyThemeById.has(value.activeCompanyThemeId)
        ? value.activeCompanyThemeId
        : null;
    const appliedPreviewIds = Array.isArray(value.appliedPreviewIds)
      ? value.appliedPreviewIds.filter((id): id is string => typeof id === "string" && validOptionIds.has(id))
      : [];
    const appliedCompanyThemeId = typeof value.appliedCompanyThemeId === "string" && companyThemeById.has(value.appliedCompanyThemeId)
      ? value.appliedCompanyThemeId
      : null;
    return {
      version: 3,
      selectedIds: normalizeSelections(selectedIds),
      appliedPreviewIds: normalizeSelections(appliedPreviewIds),
      appliedCompanyThemeId,
      activeCompanyThemeId,
      editablePrompt: typeof value.editablePrompt === "string" ? value.editablePrompt : "",
      editableBrief: typeof value.editableBrief === "string" ? value.editableBrief : "",
      briefContext: {
        product: typeof value.briefContext?.product === "string" ? value.briefContext.product : "",
        audience: typeof value.briefContext?.audience === "string" ? value.briefContext.audience : "",
        platform: typeof value.briefContext?.platform === "string" ? value.briefContext.platform : "Responsive website",
        goal: typeof value.briefContext?.goal === "string" ? value.briefContext.goal : "",
        constraints: typeof value.briefContext?.constraints === "string" ? value.briefContext.constraints : "",
      },
      exploreAll: value.exploreAll === true,
      walkthroughSeen: value.walkthroughSeen === true,
      previewPanel: {
        open: value.previewPanel?.open !== false,
        minimized: value.previewPanel?.minimized === true,
        expanded: value.previewPanel?.expanded === true,
        dock: value.previewPanel?.dock === "left" || value.previewPanel?.dock === "free" ? value.previewPanel.dock : "right",
        x: typeof value.previewPanel?.x === "number" ? Math.max(0, value.previewPanel.x) : 24,
        y: typeof value.previewPanel?.y === "number" ? Math.max(68, value.previewPanel.y) : 90,
        mobileSnap: value.previewPanel?.mobileSnap === "half" || value.previewPanel?.mobileSnap === "full" ? value.previewPanel.mobileSnap : "peek",
      },
      themePreference: value.themePreference === "dark" ? "dark" : "light",
    };
  } catch {
    return defaultSelectionState;
  }
};
