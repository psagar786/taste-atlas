import { expect, test } from "@playwright/test";

test("select, persist, and generate a prompt", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("checkbox", { name: /Quiet minimal/i }).check();
  await expect(page.locator(".trayCount strong")).toHaveText("1");
  await expect(page.getByText(/Quiet minimal in practice/i)).toBeVisible();
  await page.getByRole("button", { name: /Apply to Atlas/i }).click();
  await expect(page.locator(".siteShell")).toHaveAttribute("style", /--atlas-paper/);
  await page.reload();
  await expect(page.getByRole("checkbox", { name: /Quiet minimal/i })).toBeChecked();
  await page.getByRole("button", { name: /Shape my prompt/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("textbox", { name: /Generated design prompt/i })).toHaveValue(/quiet minimal/);
});

test("apply then refine a company theme", async ({ page }) => {
  await page.goto("/#company-dna");
  const microsoft = page.locator(".companyCard").filter({ hasText: "Microsoft UI" });
  await microsoft.getByRole("button", { name: "Preview study" }).click();
  await expect(microsoft).toContainText("Applied");
  await page.getByRole("checkbox", { name: /Cool neutral blue/i }).uncheck();
  await expect(microsoft).toContainText("Customized");
});

test("mobile layout has no horizontal page overflow", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile-only assertion");
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await expect(page.locator(".promptTray")).toBeVisible();
});
