import { test, expect } from "@playwright/test";

test.describe("Custom Code Block", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/solid/components/button");
  });

  test("should render custom-code-block elements on component pages", async ({ page }) => {
    const count = await page.locator("custom-code-block").count();
    expect(count).toBeGreaterThan(0);
  });

  test("long code should open as scrollable view via View Code button", async ({ page }) => {
    await page.waitForFunction(() => customElements.get("custom-code-block") !== undefined);

    const btns = page.locator("custom-code-block .expand-btn");
    const before = await btns.count();
    expect(before).toBeGreaterThan(0);
    await expect(btns.first()).toHaveText("View Code");
    // The block is the button's parent; keep a handle because the locator moves on after removal.
    const block = await btns.first().evaluateHandle((b) => b.parentElement!);
    const pre = (await block.asElement()!.$("pre"))!;
    expect((await pre.boundingBox())!.height).toBeLessThanOrEqual(101);

    await btns.first().click();
    await expect(btns).toHaveCount(before - 1);
    expect(await pre.evaluate((e) => getComputedStyle(e).overflowY)).toBe("auto");
    expect((await pre.boundingBox())!.height).toBeLessThanOrEqual(401);
  });

  test("copy button should copy code to clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    // Wait for copy button to appear (it gets added by connectedCallback after hydration)
    const codeBlock = page.locator("custom-code-block").first();
    // Copy button has aria-label="Copy code" (class is "absolute", not "copy-btn")
    const copyBtn = codeBlock.locator('[aria-label="Copy code"]');
    await copyBtn.waitFor({ state: "attached", timeout: 10000 });

    // Click the copy button
    await copyBtn.click({ force: true });

    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    const codeText = await codeBlock.locator("pre").textContent();
    expect(clipboardText.trim()).toBe(codeText?.trim());
  });
});
