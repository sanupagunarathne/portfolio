import { expect, test } from "@playwright/test";

test("compact dock stays centered and whole pages fade on navigation", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({width, height:900});
    const box = (await page.locator(".compact-dock").boundingBox())!;
    expect(box.width).toBeLessThanOrEqual(352);
    expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThan(1);
  }
  await expect(page.locator(".page-fade")).toHaveCSS("animation-name", "page-arrive");
  await page.getByRole("button", {name:"Open menu"}).click();
  await page.locator("#dock-navigation").getByRole("link", {name:"Journey",exact:true}).click();
  await expect(page.locator(".dock-current")).toHaveText("Home");
  await expect(page.locator(".page-fade")).toHaveCSS("animation-name", "page-arrive");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator(".page-fade")).toHaveCSS("animation-name", "none");
});

