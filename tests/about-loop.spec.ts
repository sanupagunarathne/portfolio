import {test,expect} from '@playwright/test';
test('About has concise linked copy, a larger right portrait and no bird',async({page,isMobile})=>{await page.goto('/about');await expect(page.locator('.about-editorial-copy')).toContainText('Express APIs');await expect(page.getByRole('link',{name:'Express APIs'})).toHaveAttribute('href','https://expressjs.com/');await expect(page.getByRole('img',{name:/redesigned personal signature/})).toBeVisible();await expect(page.locator('.about-bird,.home-bird')).toHaveCount(0);if(!isMobile){const copy=(await page.locator('.about-editorial-copy').boundingBox())!;const photo=(await page.locator('.portrait-composition').boundingBox())!;expect(photo.x).toBeGreaterThan(copy.x);expect(photo.height).toBeGreaterThanOrEqual(600);}});
test('repeated route headers, numbered travel buttons and footer arrows are gone',async({page})=>{await page.goto('/work');await expect(page.locator('.route-heading,.route-file')).toHaveCount(0);const entry=(await page.getByRole('button',{name:'Enter my workspace'}).boundingBox())!;expect(Math.abs(entry.x+entry.width/2-(await page.evaluate(()=>innerWidth))/2)).toBeLessThan(2);await expect(page.getByRole('button',{name:/Travel to/})).toHaveCount(0);await expect(page.locator('.compact-footer')).toHaveCount(1);await expect(page.locator('.compact-footer .social-links a')).toHaveCount(3);await expect(page.locator('.compact-footer .social-links')).not.toContainText('↗');});

test("Home has only the sky canvas and no bird controls or fallback", async ({page}) => {
  await page.goto("/");
  await expect(page.locator(".home-sky")).toHaveAttribute("data-ready","true");
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({reducedMotion});
    await expect(page.locator("main canvas")).toHaveCount(1);
    await expect(page.locator(".home-flock, .home-bird")).toHaveCount(0);
    await expect(page.getByRole("button", {name:/bird/i})).toHaveCount(0);
    await expect(page.locator(".home-intro p")).toHaveCSS("font-family", /Doto/);
    expect(parseFloat(await page.locator(".home-intro p").evaluate(e=>getComputedStyle(e).fontSize))).toBeLessThan(20);
  }
});
