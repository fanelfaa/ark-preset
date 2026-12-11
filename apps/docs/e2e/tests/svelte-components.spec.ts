import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { test, expect } from "@playwright/test";

const here = fileURLToPath(new URL(".", import.meta.url));

const SVELTE_COMPONENTS = readdirSync(resolve(here, "../../src/content/svelte/components"), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

// Spot-check that the Ark UI docs link renders for components that have one.
const ARK_DOCS_LINK = new Set(["dialog", "input", "select"]);

test.describe("Svelte Docs Islands", () => {
  for (const slug of SVELTE_COMPONENTS) {
    test(`/svelte/components/${slug} renders without console or page errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      const response = await page.goto(`/svelte/components/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("main h1").first()).toBeVisible();
      if (ARK_DOCS_LINK.has(slug)) {
        await expect(
          page.locator("main").getByRole("link", { name: "Docs", exact: true }),
        ).toBeVisible();
      }
      await expect(page.locator('[data-testid="framework-selector"]')).toContainText("Svelte");
      expect(errors).toEqual([]);
    });
  }

  test("Svelte TanStack Form page renders and submit validates", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const response = await page.goto("/svelte/integrations/form");
    expect(response?.status()).toBe(200);
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);
    await page.getByRole("button", { name: "Submit" }).first().click();
    await expect(page.getByText("You must accept the terms").first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Svelte Dialog demo opens and closes interactively", async ({ page }) => {
    await page.goto("/svelte/components/dialog");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

    await page.getByRole("button", { name: "About Ark UI" }).first().click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Ark UI is a headless, accessible component library");

    await dialog.getByRole("button", { name: "Close", exact: true }).first().click();
    await expect(dialog).toBeHidden();
  });

  test("Svelte Select demo opens and selects an item", async ({ page }) => {
    await page.goto("/svelte/components/select");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

    const trigger = page.getByRole("combobox", { name: "Framework" }).first();
    await trigger.click();

    const option = page.getByRole("option", { name: "Solid.js" }).first();
    await expect(option).toBeVisible();
    await option.click();
    await expect(trigger).toContainText("Solid.js");
  });

  test("sidebar links Svelte components and the form integration", async ({ page }) => {
    await page.goto("/svelte/components/button");
    await page.waitForTimeout(500);

    const sidebar = page.locator('[data-testid="docs-sidebar"]');
    await expect(sidebar.locator('a[href="/svelte/components/select"]')).toBeVisible();
    await expect(sidebar.locator('a[href="/svelte/components/accordion"]')).toBeVisible();
    await expect(sidebar.locator('a[href="/svelte/integrations/form"]')).toBeVisible();
  });
});
