import { expect, test, type Page } from "@playwright/test";

// Count synthesizer voices so the tests can tell whether a sound was actually scheduled.
async function countVoices(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { voices: number };
    w.voices = 0;
    for (const name of ["createOscillator", "createBufferSource"] as const) {
      const proto = AudioContext.prototype as unknown as Record<string, (this: AudioContext) => unknown>;
      const original = proto[name];
      proto[name] = function (this: AudioContext) { w.voices++; return original.call(this); };
    }
  });
}
const voices = (page: Page) => page.evaluate(() => (window as unknown as { voices: number }).voices);

async function enableSound(page: Page) {
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Enable interface sounds" }).click();
  await expect(page.getByRole("button", { name: "Mute interface sounds" })).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
}

test("Home has no pause control and stays silent until sound is enabled", async ({ page }) => {
  await countVoices(page);
  await page.goto("/");
  await expect(page.locator(".home-sky")).toHaveAttribute("data-ready", "true");
  await expect(page.getByRole("button", { name: /starfield/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  expect(await voices(page)).toBe(0);
});

test("enabled sound plays for interface controls and Playground events", async ({ page }) => {
  await countVoices(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/playground");
  await enableSound(page);
  expect(await page.evaluate(() => localStorage.getItem("portfolio-sound"))).toBe("on");
  const before = await voices(page);
  await page.getByRole("tab", { name: /Sorting race/ }).click();
  await expect(page.getByRole("tab", { name: /Sorting race/ })).toHaveAttribute("aria-selected", "true");
  // Experiments only run on screen.
  await page.locator(".lab-canvas[data-ready]").scrollIntoViewIfNeeded();
  // The race ticks while it runs and chimes as each algorithm finishes.
  await expect.poll(() => voices(page), { timeout: 8000 }).toBeGreaterThan(before + 20);
  await page.getByRole("tab", { name: /Ripple tank/ }).click();
  const calm = await voices(page);
  const canvas = page.locator(".lab-canvas[data-ready]");
  await expect(canvas).toHaveCount(1);
  await canvas.click({ position: { x: 120, y: 120 } });
  await expect.poll(() => voices(page)).toBeGreaterThan(calm);
});

test("experiment list sits inside the card and supports arrow keys", async ({ page }) => {
  await page.goto("/playground");
  await expect(page.locator(".lab-card .lab-picker [role=tab]")).toHaveCount(13);
  await expect(page.locator(".lab-card #lab-stage")).toBeVisible();
  const first = page.getByRole("tab", { name: /Circles that draw/ });
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tab", { name: /Racing line lab/ })).toBeFocused();
  await expect(page.getByRole("tab", { name: /Racing line lab/ })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: /Living patterns/ })).toHaveAttribute("aria-selected", "true");
  // Without reduced motion there is no Play/Pause button; experiments pause off screen by themselves.
  await expect(page.locator(".lab-buttons").getByRole("button", { name: /^(Play|Pause)$/ })).toHaveCount(0);
});

test("a Home star flash plays a lightning thunderclap when sound is on", async ({ page }) => {
  await countVoices(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await enableSound(page);
  const before = await voices(page);
  // The shake marks the moment of impact.
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".home-sky")!).translate !== "none", null, { timeout: 20000 });
  // The thunderclap layers a crack, sizzle, body, rolling rumble and sub-bass.
  expect(await voices(page)).toBeGreaterThan(before + 10);
});
