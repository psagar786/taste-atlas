import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { TasteAtlasApp } from "@/components/taste-atlas-app";

describe("Taste Atlas app", () => {
  beforeEach(() => window.localStorage.clear());

  it("introduces the collect, preview, and apply workflow in the hero", async () => {
    render(<TasteAtlasApp />);
    expect(await screen.findByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("Collect");
    expect(screen.getByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("Preview");
    expect(screen.getByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("Apply");
  });

  it("selects an ingredient and opens an editable prompt", async () => {
    const user = userEvent.setup();
    render(<TasteAtlasApp />);
    const option = await screen.findByRole("checkbox", { name: /Quiet minimal/i });
    await user.click(option);
    expect(screen.getByText("1", { selector: ".trayCount strong" })).toBeInTheDocument();
    expect(screen.getByText(/Quiet minimal in practice/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Apply to Atlas/i }));
    expect(screen.getByText(/Applied to Atlas/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Shape my prompt/i }));
    const textarea = screen.getByRole("textbox", { name: /Generated design prompt/i });
    expect((textarea as HTMLTextAreaElement).value).toContain("quiet minimal");
  });

  it("applies and customizes a Company DNA theme", async () => {
    const user = userEvent.setup();
    render(<TasteAtlasApp />);
    const card = screen.getByRole("heading", { name: "Microsoft UI" }).closest("article");
    expect(card).not.toBeNull();
    await user.click(within(card!).getByRole("button", { name: "Preview study" }));
    expect(within(card!).getByText("Applied")).toBeInTheDocument();
    const color = screen.getByRole("checkbox", { name: /Cool neutral blue/i });
    expect(color).toBeChecked();
    await user.click(color);
    await waitFor(() => expect(within(card!).getByText("Customized")).toBeInTheDocument());
  });
});
