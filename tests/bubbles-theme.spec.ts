import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("dark theme persists, is accessible and can return to light", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/expertise");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
  await page.reload();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/projects/nex-installer");
  const nested = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(nested.violations).toEqual([]);
  await page.goto("/expertise");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("case-study sidebar clears header and phrases type on entry", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/contact");
  await page.locator("#contact-title").scrollIntoViewIfNeeded();
  await expect(page.locator("#contact-title")).toHaveAttribute("data-typed", "true");
  await expect(page.locator("#contact-title .type-character").first()).toHaveCSS("animation-name", "character-in");
  await page.goto("/projects/nex-installer#stack");
  if (!isMobile) {
    await page.locator("#stack").scrollIntoViewIfNeeded();
    await expect.poll(async () => page.locator(".case-contents").evaluate(element => element.getBoundingClientRect().top - document.querySelector(".site-header")!.getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(20);
    await expect.poll(async () => page.locator(".case-contents").evaluate(element => element.getBoundingClientRect().top - document.querySelector(".site-header")!.getBoundingClientRect().bottom)).toBeLessThanOrEqual(26);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
