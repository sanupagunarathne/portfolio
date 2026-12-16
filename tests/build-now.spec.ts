import { expect, test } from "@playwright/test";

test("Work leads to How I build, which leads to Now and then Contact", async ({ page }) => {
  await page.goto("/build");
  await expect(page.locator(".build-system")).toHaveCount(4);
  await expect(page.locator("#paddock-labs .build-evidence")).toHaveText("Proposed design");
  await expect(page.locator("#eatwhat .build-evidence")).toHaveText("Documented in README");
  await expect(page.locator(".build-next a")).toHaveAttribute("href", "/now");
  await page.goto("/now");
  await expect(page.locator(".now-signal a")).toHaveAttribute("href", "/contact");
  await expect(page.locator(".now-lab li")).toHaveCount(4);
  await expect(page.getByText("Learning", { exact: true })).toHaveCount(0);
});

test("the build trace marks the stage nearest the viewport centre", async ({ page }) => {
  await page.goto("/build");
  const stage = page.locator("#eatwhat .build-trace > li").nth(2);
  await stage.scrollIntoViewIfNeeded();
  await page.evaluate(() => { const el = document.querySelectorAll("#eatwhat .build-trace > li")[2]; const box = el.getBoundingClientRect(); window.scrollBy(0, box.top + 28 - innerHeight / 2); });
  await expect(stage).toHaveAttribute("data-active", "true");
  await expect(page.locator("#eatwhat .build-trace > li[data-active]")).toHaveCount(1);
});

test("without JavaScript every stage stays readable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/build");
  await expect(page.locator(".build-trace > li")).toHaveCount(20);
  await expect(page.locator(".build-trace > li[data-active]")).toHaveCount(0);
  await context.close();
});
