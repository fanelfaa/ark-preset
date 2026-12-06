import { test, expect, type Page } from "@playwright/test";

// Clicks before client:load hydration are lost, so retry until the menu opens.
async function openFrameworkMenu(page: Page) {
  await expect(async () => {
    await page.locator('[data-testid="framework-selector"]').click();
    await expect(page.getByRole("option").first()).toBeVisible({ timeout: 1_000 });
  }).toPass();
}

test.describe("Framework Routing", () => {
  test("framework selector exists and defaults to solid", async ({ page }) => {
    await page.goto("/solid/components/button");

    const trigger = page.locator('[data-testid="framework-selector"]');
    await expect(trigger).toContainText("Solid");
    await openFrameworkMenu(page);
    await expect(page.getByRole("option")).toHaveCount(2);
  });

  test("switches 1-to-1 when component exists in target framework", async ({ page }) => {
    await page.goto("/solid/components/dialog");

    await openFrameworkMenu(page);
    await page.getByRole("option", { name: "React" }).click();
    await page.waitForURL("**/react/components/dialog");

    await expect(page.locator("main h1")).toContainText("Dialog");
    await expect(page.locator('[data-testid="framework-selector"]')).toContainText("React");
  });

  test("sidebar links list implemented React components", async ({ page }) => {
    await page.goto("/react/components/button");
    await page.waitForTimeout(500);

    const sidebar = page.locator('[data-testid="docs-sidebar"]');
    await expect(sidebar.locator('a[href="/react/components/select"]')).toBeVisible();
    await expect(sidebar.locator('a[href="/react/components/accordion"]')).toBeVisible();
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
