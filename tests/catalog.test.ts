import { describe, expect, it } from "vitest";
import { catalogOptions, designSections, optionById } from "@/data/catalog";
import { companyThemes } from "@/data/company-themes";

describe("catalog integrity", () => {
  it("contains exactly 170 original base choices with unique IDs", () => {
    expect(catalogOptions).toHaveLength(170);
    expect(new Set(catalogOptions.map((option) => option.id)).size).toBe(170);
  });

  it("gives every option usable prompt content", () => {
    expect(catalogOptions.every((option) => option.promptFragment.trim().length > 20)).toBe(true);
  });

  it("defines explicit group rules and intentional preview effects", () => {
    for (const section of designSections) {
      for (const group of section.optionGroups) {
        expect(group.id).toBeTruthy();
        expect(group.guidance).toBeTruthy();
        expect(["single-section", "single-group", "multiple", "exclusive"]).toContain(group.selectionMode);
        expect(group.options.every((option) => Object.keys(option.previewEffect).length > 0)).toBe(true);
      }
    }
    const imagery = catalogOptions.filter((option) => option.sectionId === "imagery");
    expect(new Set(imagery.map((option) => option.previewEffect.imageryAsset)).size).toBe(17);
  });

  it("defines complete, valid company themes", () => {
    expect(companyThemes).toHaveLength(10);
    for (const theme of companyThemes) {
      expect(theme.preview.fontStack).toBeTruthy();
      expect(theme.preview.colors).toHaveLength(4);
      expect(theme.preview.baseTypeSize).toBeGreaterThanOrEqual(14);
      expect(theme.preview.controlHeight).toBeGreaterThanOrEqual(32);
      expect(theme.optionIds.every((id) => optionById.has(id))).toBe(true);
      expect(theme.disclaimer).toContain("not affiliated");
    }
  });
});
