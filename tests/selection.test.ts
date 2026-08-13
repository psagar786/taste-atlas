import { describe, expect, it } from "vitest";
import { selectDesignOption } from "@/lib/selection";

describe("group-aware selection", () => {
  it("replaces the visual direction", () => {
    const result = selectDesignOption("styles-neo-editorial", ["styles-quiet-minimal"]);
    expect(result.selectedIds).toEqual(["styles-neo-editorial"]);
    expect(result.removedTitles).toEqual(["Quiet minimal"]);
  });

  it("keeps one choice per palette group", () => {
    const result = selectDesignOption("color-cool-neutral-blue", ["color-cream-plum-coral", "color-sage-peach-lavender"]);
    expect(result.selectedIds).toEqual(["color-sage-peach-lavender", "color-cool-neutral-blue"]);
  });

  it("keeps additive writing principles", () => {
    const first = selectDesignOption("voice-action-first-labels", []);
    const second = selectDesignOption("voice-no-jargon", first.selectedIds);
    expect(second.selectedIds).toEqual(["voice-action-first-labels", "voice-no-jargon"]);
  });

  it("makes the type-led image direction exclusive", () => {
    const result = selectDesignOption("imagery-no-imagery-type-led", ["imagery-documentary-hands", "imagery-ink-annotation"]);
    expect(result.selectedIds).toEqual(["imagery-no-imagery-type-led"]);
  });
});
