import { expect, test } from "@playwright/test";

test("guided selection replaces conflicts, persists, applies, and builds a brief", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start choosing" }).click();
  await page.getByRole("radio", { name: /Quiet minimal/i }).check();
  await page.getByRole("radio", { name: /Neo editorial/i }).check();
  await expect(page.getByRole("radio", { name: /Quiet minimal/i })).not.toBeChecked();
  await expect(page.locator(".trayCount strong")).toHaveText("1");
  await expect(page.getByText(/Neo editorial in practice/i)).toBeVisible();
  await page.getByRole("button", { name: /Apply to Atlas/i }).click();
  await expect(page.locator(".siteShell")).toHaveAttribute("style", /--atlas-paper/);
  await page.reload();
  await expect(page.getByRole("radio", { name: /Neo editorial/i })).toBeChecked();
  await page.getByRole("button", { name: /Review my brief/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByLabel("What are you building?").fill("a local events app");
  await expect(page.getByRole("textbox", { name: "Design brief" })).toHaveValue(/local events app/);
});

test("apply then refine a company theme", async ({ page }) => {
  await page.goto("/#company-dna");
  await page.getByRole("button", { name: "Start choosing" }).click();
  await page.getByRole("button", { name: /Explore all options/i }).first().click();
  const microsoft = page.locator(".companyCard").filter({ hasText: "Microsoft UI" });
  await microsoft.getByRole("button", { name: /Preview this study/ }).click();
  await expect(microsoft).toContainText("Previewing");
  await page.getByRole("radio", { name: /Cream plum coral/i }).check();
  await expect(microsoft).toContainText("Customized");
});

test("mobile layout has no horizontal page overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-only assertion");
  await page.goto("/");
  await page.getByRole("button", { name: "Start choosing" }).click();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await expect(page.locator(".promptTray")).toBeVisible();
  await expect(page.getByRole("button", { name: /Apply to Atlas/i })).toBeVisible();
});
