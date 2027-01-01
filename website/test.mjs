import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const local = "http://127.0.0.1:4317/nepali-calendar/";
const base = process.env.SITE || local;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(7500);
  let errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const go = async (path) => {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200, path);
    await page.waitForSelector("h1");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    assert.ok(overflow <= 1, path + " overflow " + overflow);
  };
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  // It is already Tuesday in Nepal, but still Monday in UTC.
  await page.clock.setFixedTime(new Date("2026-12-21T18:15:00Z"));
  await go("");
  await page.waitForSelector(
    '.nc-day[aria-current="date"][aria-pressed="true"]',
  );
  assert.match(await page.locator(".today-line").innerText(), /७ पुस २०८३/);
  assert.equal(
    await page.locator(".today-line > time").getAttribute("datetime"),
    "2026-12-22",
  );
  assert.match(await page.locator(".output").innerText(), /2026-12-22/);
  const clock = page.locator(".nepal-clock");
  assert.equal(await clock.innerText(), "00:00:00");
  await page.clock.setFixedTime(new Date("2026-12-21T18:15:01Z"));
  await page.getByText("00:00:01", { exact: true }).waitFor();
  await page.clock.setFixedTime(new Date("2026-12-21T18:15:00Z"));
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/home.png" });
  const footer = page.locator("footer");
  assert.match(await footer.innerText(), /© 2027 Jiban Budhathoki/);
  assert.doesNotMatch(await footer.innerText(), /Credits/);
  assert.ok(
    (await footer.getByText("MIT License").getAttribute("href")).endsWith(
      "/blob/master/LICENSE",
    ),
  );
  await footer.getByText("About Us").click();
  await page.waitForURL("**/v2.0.2/about/");
  assert.equal(await page.locator("h1").innerText(), "About Us");
  const checkCreator = async () => {
    const card = page.locator(".creator");
    assert.match(await card.innerText(), /Jiban Budhathoki/);
    assert.match(await card.innerText(), /Senior Software Engineer/);
    const author = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    ).mainEntity.creator;
    assert.equal(author.name, "Jiban Budhathoki");
    const avatar = card.getByRole("img", { name: author.name });
    await avatar.evaluate((img) => img.decode());
    assert.ok(await avatar.evaluate((img) => img.naturalWidth >= 96));
    const portfolio = card.getByRole("link", { name: "Portfolio" });
    await portfolio.waitFor();
    assert.ok(
      await portfolio.evaluate((link) => {
        const style = getComputedStyle(link);
        return style.color !== style.backgroundColor;
      }),
      "Portfolio label must be visible against the button background",
    );
    assert.equal(author.url, "https://jibanbudhathoki.com.np");
    assert.equal(await portfolio.getAttribute("href"), author.url);
    assert.equal(
      await card.getByRole("link", { name: "GitHub" }).getAttribute("href"),
      "https://github.com/jibanbudhathoki",
    );
  };
  await checkCreator();
  await page.getByLabel("Documentation version").selectOption("1.0.0");
  await page.waitForURL("**/v1.0.0/about/");
  assert.match(await footer.innerText(), /v1.0.0/);
  await checkCreator();
  await go("");
  await click("English (AD)");
  assert.match(await page.locator(".nc-head").innerText(), /December 2026/);
  assert.equal(await page.locator(".nc-day").count(), 31);
  assert.match(await page.locator(".nc-today").innerText(), /2026-12-22/);
  await page.getByRole("button", { name: /^2026-12-31,/ }).click();
  await click("Nepali (BS)");
  const chosen = page.locator('.nc-day[aria-pressed="true"]');
  assert.match(await chosen.getAttribute("aria-label"), /2026-12-31/);
  await go("v2.0.2/?calendar=ad");
  await page.waitForSelector(
    '.calendar-switch button:nth-child(2)[aria-pressed="true"]',
  );
  await click("Nepali");
  assert.match(await page.locator(".nc-head").innerText(), /डिसेम्बर २०२६/);
  await click("Nepali (BS)");
  await page.locator(".nc-day").nth(1).click();
  assert.match(await page.locator(".output").innerText(), /2026-12-17/);
  assert.match(await page.locator(".today-line").innerText(), /७ पुस २०८३/);
  await click("Toggle light and dark theme");
  await page.getByRole("link", { name: "Get started", exact: true }).click();
  await page.waitForURL("**/v2.0.2/installation/");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.locator("article .icon").first().click();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "npm i np-calendar",
  );
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/guide.png" });
  const version = async (v) =>
    page.getByLabel("Documentation version").selectOption(v);
  await version("1.0.0");
  await page.waitForURL("**/v1.0.0/installation/");
  assert.equal(await page.locator('.left a[href*="flutter"]').count(), 0);
  assert.match(await page.locator("pre").first().innerText(), /@1.0.0/);
  await click("Search guides");
  await page.getByLabel("Search documentation").fill("Expo");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/v1.0.0/expo/");
  await go("core/");
  await page.getByLabel("Nepali date").fill("२०८३-०१-०१");
  assert.match(await page.locator("output").innerText(), /2026-04-14/);
  await click("AD → BS");
  assert.match(await page.locator("output").innerText(), /2083-01-01/);
  await page.getByLabel("Gregorian date").fill("2026-02-30");
  assert.match(await page.locator("output").innerText(), /Invalid/);
  await go("flutter/");
  await version("1.0.0");
  await page.waitForURL("**/v1.0.0/guides/");
  await go("playground/");
  await click("Range");
  const days = page.locator(".nc-day");
  await days.nth(3).click();
  await click("English (AD)");
  assert.equal(await page.locator(".output div").count(), 1);
  await click("Nepali (BS)");
  await days.nth(7).click();
  assert.equal(await page.locator(".output div").count(), 2);
  await click("Multiple");
  await days.nth(2).click();
  await days.nth(5).click();
  assert.equal(await page.locator(".output div").count(), 2);
  await click("Week");
  assert.equal(await days.count(), 7);
  await click("Fields");
  assert.equal(await page.locator(".nc select").count(), 3);
  await click("Input");
  await page.locator(".nc input").fill("२०८३-०१-०१");
  await page.locator(".nc input").press("Enter");
  assert.match(await page.locator(".output").innerText(), /2026-04-14/);
  await page.setViewportSize({ width: 360, height: 800 });
  await go("");
  await click("Toggle light and dark theme");
  const head = page.locator(".nc-head");
  const jump = head.locator("button[aria-expanded]");
  await jump.waitFor();
  for (const width of [320, 360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    if (width <= 840) {
      const gap = await page.evaluate(
        () =>
          document.querySelector(".visual .frame").getBoundingClientRect().top -
          document.querySelector(".today-line").getBoundingClientRect().bottom,
      );
      assert.ok(gap >= 0 && gap <= 20, "mobile date gap: " + gap);
    }
    await click("English (AD)");
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    );
    await click("Nepali (BS)");
    const { left, right, center, buttons } = await head.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const buttons = Array.from(el.querySelectorAll("button"), (b) =>
        b.getBoundingClientRect().toJSON(),
      );
      return {
        left: rect.left,
        right: rect.right,
        center: rect.left + rect.width / 2,
        buttons,
      };
    });
    assert.ok(left >= 0 && right <= width && buttons.length === 3);
    assert.ok(buttons.every((b) => b.width >= 44 && b.height >= 44));
    assert.ok(Math.abs(buttons[1].x + buttons[1].width / 2 - center) < 1);
  }
  await page.setViewportSize({ width: 360, height: 800 });
  const original = await jump.innerText();
  await head.getByRole("button").last().click();
  assert.notEqual(await jump.innerText(), original);
  await head.getByRole("button").first().click();
  assert.equal(await jump.innerText(), original);
  await jump.click();
  assert.equal(await jump.getAttribute("aria-expanded"), "true");
  await jump.click();
  if (process.env.CAPTURE) await page.screenshot({ path: "/tmp/phone.png" });
  await click("Open navigation");
  await page.getByRole("dialog").getByText("Guides", { exact: true }).click();
  await page.waitForURL("**/v2.0.2/guides/");
  for (const [path, count, width] of [
    ["v1.0.0/", 3, 1440],
    ["", 9, 320],
  ]) {
    await page.setViewportSize({ width, height: 800 });
    await page.mouse.move(0, 0);
    await go(path);
    const strip = page.locator(".platforms");
    const links = strip.getByRole("link");
    assert.equal(await links.count(), count);
    assert.equal(await links.locator("svg:first-child").count(), count);
    const track = strip.locator("div:has(>div>a)").first();
    await page.waitForFunction(() =>
      document
        .querySelector(".platforms")
        .getAnimations({ subtree: true })
        .some((a) => a.currentTime > 0),
    );
    assert.ok(
      await track.evaluate((el) => {
        const animation = el.getAnimations()[0];
        const group = el.firstElementChild;
        return (
          animation.effect.getTiming().iterations === Infinity &&
          el.offsetWidth - group.offsetWidth >= el.parentElement.offsetWidth
        );
      }),
    );
    await click("Pause platform scrolling");
    await strip
      .locator('[aria-hidden="true"] > a')
      .first()
      .waitFor({ state: "hidden" });
    await click("Resume platform scrolling");
    await page.keyboard.press("Tab");
    assert.ok(
      await links.first().evaluate((el) => el === document.activeElement),
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.keyboard.press("Shift+Tab");
    assert.equal(await strip.getByRole("button").count(), 0);
    assert.equal(await strip.locator("a:visible").count(), count);
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
  await go("v2.0.0/installation/#check-the-installation");
  await page.locator(".language-link").click();
  await page.waitForURL("**/ne/v2.0.0/installation/#check-the-installation");
  assert.equal(await page.locator("h1").innerText(), "स्थापना");
  await page.getByLabel("निर्देशिकाको संस्करण").selectOption("1.0.0");
  await page.waitForURL("**/ne/v1.0.0/installation/");
  assert.match(await page.locator("pre").first().innerText(), /@1.0.0/);
  await click("निर्देशिका खोज्नुहोस्");
  await page.getByLabel("दस्तावेज खोज्नुहोस्").fill("रूपान्तरण");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/ne/v1.0.0/core/");
  await page.getByLabel("नेपाली मिति").fill("२०८३-०१-०१");
  assert.match(await page.locator("output").innerText(), /2026-04-14/);
  await click("ई.सं. → वि.सं.");
  await page.getByLabel("इस्वी मिति").fill("२०२६-०४-१४");
  assert.match(await page.locator("output").innerText(), /2083-01-01/);
  await page.locator(".language-link").click();
  await page.waitForURL("**/v1.0.0/core/");
  await go("ne/");
  await page.getByText("००:००:००", { exact: true }).waitFor();
  await page.waitForSelector('.nc-day[aria-current="date"]');
  assert.match(await page.locator(".nc-head").innerText(), /२०८३/);
  assert.match(
    await page.locator(".today-line").innerText(),
    /२२ डिसेम्बर २०२६/,
  );
  await page
    .getByRole("link", { name: "प्रयोग गरेर हेर्नुहोस्", exact: true })
    .click();
  await page.waitForURL("**/ne/v2.0.2/playground/");
  await click("अवधि");
  await page.locator(".nc-day").nth(2).click();
  await page.locator(".nc-day").nth(6).click();
  assert.equal(await page.locator(".output div").count(), 2);
  if (base === local) {
    await go("v2.0.2/playground/");
    await click("Choose a date");
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "BS", exact: true }).click();
    await dialog.locator(".nc-day[aria-current=date]").click();
    await page.locator(".language-link").click();
    await page.waitForURL("**/ne/v2.0.2/playground/");
    await click("मिति छान्नुहोस्");
    assert.match(
      await dialog.locator(".nc-calendar .nc-head").innerText(),
      /डिसेम्बर/,
    );
    await page.keyboard.press("Escape");
  }
  const paths =
    base === local
      ? fs
          .readdirSync("out", { recursive: true })
          .filter((f) => f.endsWith("index.html") && f !== "404/index.html")
          .map((f) => f.replace("index.html", ""))
      : [
          "",
          "guides/",
          "installation/",
          "v1.0.0/guides/",
          "v2.0.0/flutter/",
          "nextjs/",
        ];
  for (const path of [...paths, ...(base === local ? ["404.html"] : [])]) {
    await go(path);
    const lang = path.startsWith("ne/") ? "ne" : "en";
    assert.equal(await page.locator("html").getAttribute("lang"), lang, path);
    if (path !== "404.html") {
      assert.equal(
        await page.locator('link[rel="alternate"][hreflang]').count(),
        3,
      );
      const other = await page.locator(".language-link").getAttribute("href");
      assert.equal(
        other,
        "/nepali-calendar/" + (lang === "ne" ? path.slice(3) : "ne/" + path),
      );
    }
    const brand = page.locator(".brand img");
    await brand.evaluate((img) => img.decode());
    const logo = await brand.getAttribute("src");
    assert.equal(logo, "/nepali-calendar/icon.svg?v=mountain");
    assert.equal(
      await page.locator('link[rel="icon"][sizes="any"]').getAttribute("href"),
      logo,
    );
    assert.equal(
      await page.locator('link[rel="icon"][sizes="32x32"]').count(),
      1,
    );
    assert.equal(await page.locator('link[rel="apple-touch-icon"]').count(), 1);
    for (const theme of ["light", "dark"]) {
      if ((await page.locator("html").getAttribute("data-theme")) !== theme)
        await click(
          lang === "ne"
            ? "उज्यालो वा अँध्यारो मोड बदल्नुहोस्"
            : "Toggle light and dark theme",
        );
      const colors = await page.evaluate(() => {
        const artwork = document.querySelector(".summit, .landscape");
        return [
          getComputedStyle(document.body).backgroundColor,
          getComputedStyle(artwork.querySelector("circle")).fill,
          getComputedStyle(document.body).getPropertyValue("--accent").trim(),
        ];
      });
      assert.equal(
        colors[0],
        theme === "dark" ? "rgb(16, 23, 44)" : "rgb(255, 255, 255)",
        path,
      );
      assert.match(colors[1], /sunset/);
      assert.equal(colors[2], theme === "dark" ? "#a6b8ff" : "#384ed1", path);
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "Passed interactions, theme, versions and mobile widths:",
    paths.length,
    "pages",
  );
} finally {
  await browser.close();
}
