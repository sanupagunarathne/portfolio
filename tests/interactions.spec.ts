import { expect, test } from "@playwright/test";

test("reduced motion keeps content available and glass has an opaque fallback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".work-row")).toHaveCount(5);
  await expect(page.locator(".site-header")).toHaveCSS("backdrop-filter", "blur(20px)");
  // Simulate a browser without backdrop-filter support by removing the @supports rule.
  await page.evaluate(() => {
    for (const sheet of document.styleSheets) {
      try { for (let i = sheet.cssRules.length - 1; i >= 0; i--) {
        if (sheet.cssRules[i] instanceof CSSSupportsRule) sheet.deleteRule(i);
      } } catch { /* Cross-origin font stylesheets need no modification. */ }
    }
  });
  await expect(page.locator(".site-header")).toHaveCSS("background-color", "rgb(0, 0, 0)");
});
