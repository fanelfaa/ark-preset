import { test, expect } from "@playwright/test";

test.describe("Framework Routing", () => {
  test("framework selector exists and defaults to solid", async ({ page }) => {
    await page.goto("/solid/components/button");

    const selector = page.locator('[data-testid="framework-selector"]');
    await expect(selector).toHaveValue("solid");
    await expect(selector.locator("option")).toHaveCount(2);
  });

  test("switches 1-to-1 when component exists in target framework", async ({ page }) => {
    await page.goto("/solid/components/dialog");

    const selector = page.locator('[data-testid="framework-selector"]');
    await selector.selectOption("react");
    await page.waitForURL("**/react/components/dialog");

    await expect(page.locator("main h1")).toContainText("Dialog");
    await expect(page.locator('[data-testid="framework-selector"]')).toHaveValue("react");
  });

  test("falls back to /react/components/button for unimplemented React components", async ({
    page,
  }) => {
    await page.goto("/solid/components/accordion");

    const selector = page.locator('[data-testid="framework-selector"]');
    await selector.selectOption("react");
    await page.waitForURL("**/react/components/button");
  });

  test("sidebar links filter to implemented React components", async ({ page }) => {
    await page.goto("/react/components/button");
    await page.waitForTimeout(500);

    const sidebar = page.locator('[data-testid="docs-sidebar"]');
    await expect(sidebar.locator('a[href="/react/components/select"]')).toBeVisible();
    await expect(sidebar.locator('a[href="/react/components/accordion"]')).toHaveCount(0);
  });

  test("homepage renders with solid framework", async ({ page }) => {
    await page.goto("/");

    const browseBtn = page.getByRole("link", { name: "Browse Components" });
    await expect(browseBtn).toHaveAttribute("href", "/solid/components/button");

    const accordionLink = page.locator("a", { hasText: "Accordion" }).first();
    await expect(accordionLink).toHaveAttribute("href", "/solid/components/accordion");
  });

  test("quickstart page renders correctly", async ({ page }) => {
    await page.goto("/docs/quickstart");

    await expect(page.locator("main h1")).toContainText("Quickstart");
    await expect(page.getByText("Prerequisites")).toBeVisible();
  });
});
