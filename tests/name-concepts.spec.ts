import{test,expect}from'@playwright/test';
test("English name stays visible and the starfield shakes only during impact", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  const sky = page.locator(".home-sky");
  await expect(heading).toHaveText("Sanupa Gunarathne");
  await expect(sky).toHaveAttribute("data-ready", "true");
  const dock = await page.locator(".compact-dock").boundingBox();
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".home-sky")!).translate !== "none", null, {timeout: 20000});
  await expect(sky).toHaveCSS("translate", "none");
  expect(await page.locator(".compact-dock").boundingBox()).toEqual(dock);
  await page.getByRole("button", {name: "Pause starfield"}).click();
  const pixels = () => sky.evaluate(el => (el as HTMLCanvasElement).toDataURL());
  const frozen = await pixels();
  await page.waitForTimeout(250);
  expect(await pixels() === frozen).toBe(true);
  await page.getByRole("button", {name: "Resume starfield"}).click();
  await expect.poll(async () => (await pixels()) !== frozen).toBe(true);
  await expect(heading).toHaveText("Sanupa Gunarathne");
  await expect(heading).toHaveAttribute("lang", "en");
});

test("reduced motion gives a static starfield and English name", async ({page}) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.clock.install();
  await page.goto("/");
  await expect(page.locator(".home-sky")).toHaveAttribute("data-ready", "true");
  await page.clock.fastForward(20000);
  await expect(page.locator(".sky-toggle")).toBeHidden();
  await expect(page.locator(".home-sky")).toHaveCSS("translate", "none");
  await expect(page.getByRole("heading", {level:1})).toHaveText("Sanupa Gunarathne");
});
test('preview gallery offers eight Expertise and thirty Playground concepts',async({page})=>{await page.goto('/concepts');await expect(page.locator('.concept-options button')).toHaveCount(8);await page.getByRole('button',{name:'Living blueprint',exact:false}).click();await expect(page.locator('.concept-gallery h2')).toHaveText('Living blueprint');await page.getByRole('button',{name:'Playground / 30'}).click();await expect(page.locator('.concept-options button')).toHaveCount(30);await page.getByRole('button',{name:'Physics',exact:true}).click();await expect(page.locator('.concept-options button')).toHaveCount(5);});
test("English name fits a narrow layout and portrait has no scaled crown crop", async ({page}) => {
  await page.setViewportSize({width:320, height:844});
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.goto("/about");
  await expect(page.locator(".hero-photo")).toHaveCSS("transform","none");
  await expect(page.locator(".portrait-placeholder")).toHaveCSS("overflow","visible");
});
test('concepts pass the accessibility scan',async({page})=>{const{default:AxeBuilder}=await import('@axe-core/playwright');await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/concepts');const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();expect(audit.violations).toEqual([]);});
