import { test, expect } from "@playwright/test";

const REACT_MVP = [
  "badge",
  "button",
  "card",
  "checkbox",
  "dialog",
  "input",
  "scroll-area",
  "select",
  "tabs",
  "toast",
];

// Pure HTML/CSS components (shadcn parity) have no Ark UI docs page to link to.
const NO_ARK_DOCS = new Set(["badge", "button", "card"]);

test.describe("React Docs Islands", () => {
  for (const slug of REACT_MVP) {
    test(`/react/components/${slug} renders without console or page errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      const response = await page.goto(`/react/components/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("main h1")).toBeVisible();
      if (!NO_ARK_DOCS.has(slug)) {
        await expect(
          page.locator("main").getByRole("link", { name: "Docs", exact: true }),
        ).toBeVisible();
      }
      await expect(page.locator('[data-testid="framework-selector"]')).toContainText("React");
      expect(errors).toEqual([]);
    });
  }

  test("React Dialog demo opens and closes interactively", async ({ page }) => {
    await page.goto("/react/components/dialog");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

    const openBtn = page.getByRole("button", { name: "About Ark UI" }).first();
    await openBtn.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Ark UI is a headless, accessible component library");

    await dialog.getByRole("button", { name: "Close", exact: true }).first().click();
    await expect(dialog).toBeHidden();
  });

  test("React Select demo opens and selects an item", async ({ page }) => {
    await page.goto("/react/components/select");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

    const trigger = page.getByRole("combobox", { name: "Framework" }).first();
    await trigger.click();

    const option = page.getByRole("option", { name: "Solid.js" }).first();
    await expect(option).toBeVisible();
    await option.click();
    await expect(trigger).toContainText("Solid.js");
  });

  test("React Tabs demo switches tab panels", async ({ page }) => {
    await page.goto("/react/components/tabs");
    await expect(page.locator("astro-island[ssr]")).toHaveCount(0);

    const passwordTab = page.getByRole("tab", { name: "Password" }).first();
    await passwordTab.click();
    await expect(passwordTab).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByText("Change your password here. After saving, you'll be logged out.").first(),
    ).toBeVisible();
  });

  test("React Toast demo creates a live toast notification", async ({ page }) => {
    await page.goto("/react/components/toast");

    await page.getByRole("button", { name: "Show Toast" }).first().click();
    await expect(page.getByText("World").first()).toBeVisible();
  });

  test("React Checkbox demo toggles checked state", async ({ page }) => {
    await page.goto("/react/components/checkbox");

    const checkbox = page.getByRole("checkbox").first();
    await expect(checkbox).toBeChecked();
    await checkbox.click({ force: true });
    await expect(checkbox).not.toBeChecked();
  });
});
