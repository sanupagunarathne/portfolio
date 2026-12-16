import { expect, test, type Page } from "@playwright/test";

/** Count pixels that differ from the first pixel: a blank canvas returns 0. */
async function inkedPixels(page: Page, selector: string) {
  return page.locator(selector).evaluate((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d")!, { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let count = 0;
    for (let i = 0; i < data.length; i += 16) if (data[i + 3] > 0 && (data[i] !== data[0] || data[i + 1] !== data[1] || data[i + 2] !== data[2])) count++;
    return count;
  });
}

test("Work lists every project with honest labels and returns to a requested project", async ({ page, isMobile }) => {
  await page.goto("/work?project=cse-analyzer");
  await expect(page.locator(".work-row")).toHaveCount(5);
  await expect(page.locator("#work-cse-analyzer")).toHaveAttribute("data-requested", "true");
  await expect(page.locator("#work-paddock-labs .work-role")).toHaveText("AI & ML lead");
  await expect(page.locator("#work-cse-analyzer .work-evidence")).toHaveText("From the specification");
  if (!isMobile) {
    await page.locator("#work-eatwhat .work-title").hover();
    await expect(page.locator(".work-preview")).toHaveAttribute("data-visible", "true");
  }
  await page.locator("#work-eatwhat .work-link").click();
  await expect(page).toHaveURL(/\/projects\/eatwhat$/);
});

test("CSE analyzer case study says it is local-only and sourced from its specification", async ({ page }) => {
  await page.goto("/projects/cse-analyzer");
  await expect(page.locator(".project-site-visit")).toContainText("no public website");
  await expect(page.locator(".proposal-source")).toContainText("specification");
  await expect(page.locator("#features")).toContainText("Graham");
  await expect(page.getByRole("link", { name: /Visit/ })).toHaveCount(0);
});

test("Expertise map traces a technology to its projects", async ({ page }) => {
  await page.goto("/expertise");
  await page.locator(".stack-index").getByRole("button", { name: "Node.js" }).click();
  const detail = page.locator("#stack-detail");
  await expect(detail.getByRole("heading")).toHaveText("Node.js");
  await expect(detail.getByRole("link", { name: /EatWhat/ })).toBeVisible();
  await expect(detail.getByRole("link", { name: /CSE Intelligent Analyzer/ })).toBeVisible();
  await expect(detail).toContainText("Not yet confirmed");
  await page.getByRole("button", { name: "Databases", exact: true }).click();
  await expect(page.locator(".stack-index button")).toHaveCount(2);
  await expect(page.locator('.stack-edge[data-on]').first()).toBeAttached();
});

test("Journey stops are keyboard navigable without dates", async ({ page }) => {
  await page.goto("/journey");
  const current = page.getByRole("tab", { selected: true });
  await expect(current).toContainText("Software Engineering at IIT");
  await current.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tab", { selected: true })).toContainText("Foundation studies");
  await page.keyboard.press("End");
  await expect(page.getByRole("tabpanel")).toContainText("No destination is guessed");
  await expect(page.locator(".transit")).not.toContainText(/\b(19|20)\d{2}\b/);
});

test("Playground experiments render and respond to input", async ({ page }) => {
  await page.goto("/playground");
  await expect(page.getByRole("tab")).toHaveCount(4);
  const canvas = ".lab-canvas[data-ready]";
  await expect(page.locator(canvas)).toBeVisible();
  await expect.poll(() => inkedPixels(page, canvas)).toBeGreaterThan(50);
  await page.getByRole("button", { name: "Heart" }).click();
  await page.getByRole("tab", { name: /Racing line lab/ }).click();
  await page.getByRole("button", { name: "Drive the centre line" }).click();
  await expect(page.locator(".lab-telemetry")).toContainText(/\d:\d\d\.\d\d/);
  const centre = await page.locator(".lab-telemetry dd").nth(1).textContent();
  await page.getByRole("button", { name: "Compute a smoother line" }).click();
  await expect(page.locator(".lab-telemetry dd").nth(0)).toHaveText("Smoothed line");
  const smooth = await page.locator(".lab-telemetry dd").nth(1).textContent();
  const seconds = (text: string | null) => { const [m, s] = text!.split(":"); return Number(m) * 60 + Number(s); };
  expect(seconds(smooth)).toBeLessThan(seconds(centre));
  await page.getByRole("tab", { name: /Tearable cloth/ }).click();
  await expect.poll(() => inkedPixels(page, canvas)).toBeGreaterThan(50);
  await page.getByRole("tab", { name: /Living patterns/ }).click();
  await expect.poll(() => inkedPixels(page, canvas)).toBeGreaterThan(50);
  await page.getByRole("button", { name: "Maze" }).click();
  await expect(page.locator(".lab-readout")).toContainText("feed 0.029");
});

test("reduced motion starts experiments paused but still drawn", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/playground");
  await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
  await expect.poll(() => inkedPixels(page, ".lab-canvas[data-ready]")).toBeGreaterThan(50);
});

test("Beyond toys respond and no photos are faked", async ({ page }) => {
  await page.goto("/beyond");
  await expect(page.locator(".beyond-chapter")).toHaveCount(4);
  await page.locator(".beyond-chapter").first().locator("input[type=range]").focus();
  await page.keyboard.press("End");
  await expect(page.locator(".beyond-control output").first()).toHaveText("f/16");
  await page.getByRole("button", { name: "Recompose" }).click();
  await page.getByRole("button", { name: "Hit the ball" }).click();
  await expect(page.locator(".beyond-photo-note")).toHaveCount(4);
  await expect(page.locator(".beyond-chapters img")).toHaveCount(0);
});
