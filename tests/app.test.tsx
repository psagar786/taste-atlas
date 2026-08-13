import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { TasteAtlasApp } from "@/components/taste-atlas-app";

describe("Taste Atlas app", () => {
  beforeEach(() => window.localStorage.clear());

  it("introduces the collect, preview, and apply workflow in the hero", async () => {
    render(<TasteAtlasApp />);
    expect(await screen.findByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("Pick a look");
    expect(screen.getByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("See it live");
    expect(screen.getByRole("region", { name: /How Taste Atlas works/i })).toHaveTextContent("Apply and copy");
  });

  it("selects an ingredient and opens an editable prompt", async () => {
    const user = userEvent.setup();
    render(<TasteAtlasApp />);
    const option = await screen.findByRole("radio", { name: /Quiet minimal/i });
    await user.click(option);
    expect(screen.getByText("1", { selector: ".trayCount strong" })).toBeInTheDocument();
    expect(screen.getByText(/Quiet minimal in practice/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Apply to Atlas/i }));
    expect(screen.getAllByText(/Applied to Atlas/i).length).toBeGreaterThan(0);
    await user.click(screen.getByRole("button", { name: /Review my brief/i }));
    const textarea = screen.getByRole("textbox", { name: /Design brief/i });
    expect((textarea as HTMLTextAreaElement).value).toContain("Quiet minimal");
  });

  it("applies and customizes a Company DNA theme", async () => {
    const user = userEvent.setup();
    render(<TasteAtlasApp />);
    await user.click(screen.getAllByRole("button", { name: /Explore all options/i })[0]);
    const card = screen.getByRole("heading", { name: "Microsoft UI" }).closest("article");
    expect(card).not.toBeNull();
    await user.click(within(card!).getByRole("button", { name: /Preview this study/i }));
    expect(within(card!).getByText("Previewing")).toBeInTheDocument();
    const color = screen.getByRole("radio", { name: /Cool neutral blue/i });
    expect(color).toBeChecked();
    await user.click(screen.getByRole("radio", { name: /Cream plum coral/i }));
    await waitFor(() => expect(within(card!).getByText("Customized")).toBeInTheDocument());
  });
});
