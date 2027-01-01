import { test, expect, type Page } from "@playwright/test";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const day = (page: Page, n: number) =>
  page.getByRole("button", { name: new RegExp("^" + n + " Baisakh 2083") });
const output = (page: Page) => page.locator("output");
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Baisakh 2083", { exact: true })).toBeVisible();
  await expect(page.locator(".nc-today")).toBeVisible();
});
test("events, disabled dates, keyboard navigation and month jump", async ({
  page,
}) => {
  await expect(day(page, 1)).toHaveAccessibleName(/Nepali New Year/);
  await expect(day(page, 3)).toHaveAccessibleName(/Design review/);
  await expect(day(page, 7)).toBeDisabled();
  await day(page, 6).focus();
  await page.keyboard.press("ArrowRight");
  await expect(day(page, 8)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(output(page)).toHaveText("8 Baisakh 2083");
  await day(page, 31).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("button", { name: /^1 Jestha 2083/ }),
  ).toBeFocused();
  await page.locator(".nc-head button").nth(1).click();
  await page.getByLabel("Year", { exact: true }).selectOption("2079");
  await button(page, "Kartik").click();
  await expect(page.getByText("Kartik 2079", { exact: true })).toBeVisible();
});
test("reverse cross-month range, reset and multi-selection", async ({
  page,
}) => {
  await button(page, "Range").click();
  await day(page, 4).click();
  await button(page, "Previous month").click();
  await page.getByRole("button", { name: /^28 Chaitra 2082/ }).click();
  await expect(output(page)).toHaveText("28 Chaitra 2082 → 4 Baisakh 2083");
  await expect(page.locator("[data-range]").first()).toBeVisible();
  await button(page, "Next month").click();
  await day(page, 2).click();
  await expect(output(page)).toHaveText("2 Baisakh 2083");
  await button(page, "Multiple").click();
  for (const n of [4, 1, 4]) await day(page, n).click();
  await expect(output(page)).toHaveText("1 Baisakh 2083");
});
test("input validation, Nepali digits and popup focus", async ({ page }) => {
  await button(page, "Input").click();
  const input = page.getByRole("textbox");
  for (const value of ["2083-01-32", "2083-01-07"]) {
    await input.fill(value);
    await input.press("Enter");
    await expect(
      page.getByText("Invalid or unavailable BS date", { exact: true }),
    ).toBeVisible();
  }
  await input.fill("२०८३-०१-०२");
  await input.press("Enter");
  await expect(output(page)).toHaveText("2 Baisakh 2083");
  await button(page, "Date picker").click();
  await button(page, "Select date").click();
  await day(page, 3).click();
  await expect(page.locator(".nc-trigger")).toBeFocused();
  await expect(output(page)).toHaveText("3 Baisakh 2083");
});
test("sheet closes on selection and Escape", async ({ page }) => {
  await button(page, "Sheet").click();
  await button(page, "Open calendar").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await day(page, 2).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(output(page)).toHaveText("2 Baisakh 2083");
  await button(page, "Open calendar").click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
test("responsive week view, swipe, labels and custom day cells", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await button(page, "Week").click();
  await expect(page.locator(".nc-day")).toHaveCount(7);
  const box = (await page.locator(".nc-panel").boundingBox())!;
  await page.mouse.move(box.x + box.width - 15, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 15, box.y + 20, { steps: 8 });
  await page.mouse.up();
  await expect(day(page, 8)).toBeVisible();
  await page.getByLabel("Language").selectOption("ne");
  await expect(page.getByText("वैशाख २०८३", { exact: true })).toBeVisible();
  await page.getByLabel("Dark mode").check();
  await expect(page.locator(".nc-calendar")).toHaveAttribute(
    "data-theme",
    "dark",
  );
  await page.getByLabel("Custom day cells").check();
  await expect(page.getByText("8 ✦")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("Next.js server HTML and hydration", async ({
  page,
  request,
}, testInfo) => {
  test.skip(testInfo.project.name !== "Next");
  const html = await (await request.get("/server")).text();
  expect(html).toContain('aria-label="1 Baisakh 2083');
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/server");
  await expect(page.locator(".nc-today")).toBeVisible();
  await day(page, 2).click();
  await expect(day(page, 2)).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});
test("choose BS year, month and day independently", async ({ page }) => {
  await button(page, "Year · month · day").click();
  const field = (name: string) =>
    page.getByRole("combobox", { name, exact: true });
  await expect(field("Day").locator('option[value="7"]')).toBeDisabled();
  await field("Year").selectOption("2082");
  await field("Month").selectOption("12");
  await field("Day").selectOption("15");
  await expect(output(page)).toHaveText("15 Chaitra 2082");
  await field("Year").selectOption("2083");
  await field("Month").selectOption("3");
  await field("Day").selectOption("32");
  await expect(output(page)).toHaveText("32 Asar 2083");
  await field("Month").selectOption("4");
  await expect(field("Day").locator('option[value="32"]')).toHaveCount(0);
});
test("year and month controls reach the last supported day", async ({
  page,
}) => {
  await page.locator(".nc-head button").nth(1).click();
  await page.getByLabel("Year", { exact: true }).selectOption("2100");
  await button(page, "Chaitra").click();
  await page.getByRole("button", { name: /^31 Chaitra 2100/ }).click();
  await expect(output(page)).toHaveText("31 Chaitra 2100");
  await expect(button(page, "Next month")).toBeDisabled();
});
test("AD modal and cross-calendar range sheet", async ({ page }) => {
  await button(page, "AD picker").click();
  await button(page, "Select date").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: /^2026-04-14/ }).click();
  await expect(output(page)).toHaveText("1 Baisakh 2083");
  await button(page, "BS and AD").click();
  await button(page, "Select date").click();
  await day(page, 3).click();
  await button(page, "AD").click();
  await expect(
    page.getByRole("dialog").getByRole("button", { name: /^2026-04-16/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /^2026-04-14/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(output(page)).toContainText("1 Baisakh 2083 · 3 Baisakh 2083");
});
