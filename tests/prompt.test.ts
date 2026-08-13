import { describe, expect, it } from "vitest";
import { applyCompanyTheme, buildDesignPrompt, isCompanyThemeCustomized } from "@/lib/prompt";
import { resolvePreviewDirection } from "@/lib/preview";
import { defaultSelectionState, restoreSelectionState } from "@/lib/state";

describe("prompt and theme behavior", () => {
  it("groups selected ingredients in deterministic section order", () => {
    const prompt = buildDesignPrompt(["voice-plain-direct", "styles-quiet-minimal", "color-cream-plum-coral"]);
    expect(prompt.advancedPrompt.indexOf("Choose the energy")).toBeLessThan(prompt.advancedPrompt.indexOf("Pick a color"));
    expect(prompt.advancedPrompt.indexOf("Pick a color")).toBeLessThan(prompt.advancedPrompt.indexOf("Write like"));
  });

  it("applies a company theme while preserving unrelated picks", () => {
    const result = applyCompanyTheme("microsoft-ui", ["styles-paper-collage", "color-jewel-dusk"]);
    expect(result).toContain("styles-paper-collage");
    expect(result).not.toContain("color-jewel-dusk");
    expect(result).toContain("color-cool-neutral-blue");
    expect(result).toContain("typography-segoe-system");
  });

  it("detects manual company-theme refinement", () => {
    const applied = applyCompanyTheme("reddit", []);
    expect(isCompanyThemeCustomized("reddit", applied)).toBe(false);
    expect(isCompanyThemeCustomized("reddit", applied.filter((id) => id !== "color-orange-red-bright"))).toBe(true);
  });

  it("resolves latest compatible choices over a company study", () => {
    const resolved = resolvePreviewDirection(["color-cool-neutral-blue", "color-warm-coral", "typography-fashion-didone"], "microsoft-ui");
    expect(resolved.palette[2]).toBe("#ff385c");
    expect(resolved.displayFont).toContain("Bodoni");
    expect(resolved.activeOptionTitles).toEqual(["Cool neutral blue", "Warm coral", "Fashion didone"]);
  });

  it("restores valid V2 state and rejects malformed or obsolete values", () => {
    expect(restoreSelectionState("not-json")).toEqual(defaultSelectionState);
    expect(restoreSelectionState(JSON.stringify({ version: 0, selectedIds: [] }))).toEqual(defaultSelectionState);
    const restored = restoreSelectionState(JSON.stringify({ ...defaultSelectionState, version: 3, selectedIds: ["styles-paper-collage", "bad"], activeCompanyThemeId: "reddit", editablePrompt: "Custom", themePreference: "dark" }));
    expect(restored.selectedIds).toEqual(["styles-paper-collage"]);
    expect(restored.appliedPreviewIds).toEqual([]);
    expect(restored.activeCompanyThemeId).toBe("reddit");
    expect(restored.themePreference).toBe("dark");
  });
});
