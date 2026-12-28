import { chromium } from "playwright-core";
import test from "node:test";
import assert from "node:assert/strict";

const url = process.env.TEST_URL || "http://localhost:4000";
test("Portfolio on desktop, mobile and short screens", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.setDefaultTimeout(6500);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://api.open-meteo.com/**", (route) =>
    route.fulfill({
      json: [3, 61, 95, 0].map((weather_code, i) => ({
        current: {
          time: Math.floor(Date.now() / 1000),
          temperature_2m: [17, 13, 30, 21][i],
          weather_code,
          is_day: 1,
        },
      })),
    })
  );
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".weather-caption strong", { state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  const trigger = page.locator(".ask-trigger"),
    chat = page.locator(".ask-panel");
  const shot = async (locator, name) => {
    if (process.env.SHOTS) await locator.screenshot({ path: process.env.SHOTS + "/" + name + ".png" });
  };
  const current = page.locator(".story[aria-hidden=false] h3");
  assert.equal(await current.innerText(), "MAQ Software");
  assert.equal(await page.locator(".hero .status").getAttribute("href"), "https://maqsoftware.com/");
  assert.match(await page.locator(".hero [aria-label=LinkedIn]").getAttribute("href"), /linkedin.com/);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await trigger.click();
  await page.waitForTimeout(650);
  await shot(chat, "ask");
  await page.keyboard.press("Escape");
  await page.locator(".journey-index").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.locator(".journey-play").click();
  assert.equal(
    await page.locator(".journey-progress i").evaluate((e) => getComputedStyle(e).animationPlayState),
    "paused"
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [
    [1200, 900],
    [961, 760],
    [768, 1024],
    [740, 360],
    [390, 844],
    [360, 640],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    const overflow = await page.evaluate(() =>
      ["html", ".nav-in", ".facts", ".journey-index", ".journey-card", ".hero-copy"].filter((s) => {
        let e = document.querySelector(s);
        return e.scrollWidth > e.clientWidth + 1;
      })
    );
    assert.deepEqual(overflow, [], String(width) + "px overflow " + overflow.join(" "));
    await shot(page.locator("#journey"), "journey-" + width);
    await shot(page.locator("#hero"), "intro-" + width);
    if (width <= 740) await page.locator(".mobile-menu").click();
    await trigger.click();
    await chat.waitFor();
    assert.equal(await page.locator(".nav-links.expanded").count(), 0);
    assert.equal(
      await chat.locator(".ask-footer a[href^='tel:']").getAttribute("href"),
      "tel:+916386845325"
    );
    await shot(chat, "chat-" + width);
    for (const el of [chat, chat.locator("input"), chat.locator('[aria-label="Close chat"]')]) {
      const b = await el.boundingBox();
      assert(
        b && b.x >= 0 && b.y >= 0 && b.x + b.width <= width + 1 && b.y + b.height <= height + 1,
        JSON.stringify({ width, height, b })
      );
    }
    await page.keyboard.press("Escape");
    assert.equal(await trigger.evaluate((e) => e === document.activeElement), true);
    for (const id of ["shipgoods", "ultrasound", "bidkaro", "ticketing-app", "ai-blog"]) {
      await page.locator("#" + id + " .actions button").click();
      assert(
        await page.locator(".project-dialog[open]").evaluate((e) => e.scrollWidth <= e.clientWidth + 1)
      );
      await page.locator(".dismiss").click();
    }
    t.diagnostic("Checked viewport " + width + "x" + height);
  }
  for (const [i, name] of ["IIIT Una", "Nixon Bit", "MobiGuest", "MAQ Software", "Freelancing"].entries()) {
    await page.locator(".journey-index button").nth(i).click();
    assert.equal(await current.innerText(), name);
    assert.match(
      await page.locator(".weather-caption").innerText(),
      new RegExp([17, 13, 30, 21, 21][i] + "°C")
    );
    if (i === 0) assert.equal(await page.locator(".snowfall").count(), 1);
  }
  await trigger.click();
  const input = chat.locator("input");
  const send = chat.locator('[aria-label="Send question"]');
  await input.fill("    ");
  assert(await send.isDisabled());
  await input.fill("x".repeat(620));
  assert.equal((await input.inputValue()).length, 600);
  await input.fill("");
  await page.route(
    "**/api/ask",
    (route) => route.fulfill({ json: { answer: "Call Himanshu at +91 63868 45325.", source: "gemini" } }),
    { times: 1 }
  );
  await input.fill("What is his phone number?");
  await input.press("Enter");
  await chat.locator('.ask-message[data-role="assistant"]').waitFor();
  assert.equal(await chat.locator('.ask-message a[href="tel:+916386845325"]').count(), 1);
  assert.match(await chat.locator(".ask-message small").innerText(), /Gemini/);
  await shot(chat, "answer");
  await chat.getByLabel("New conversation").click();
  let calls = 0;
  await page.route("**/api/ask", async (route) => {
    calls++;
    if (calls === 1) return route.abort();
    await new Promise((resolve) => setTimeout(resolve, 150));
    return route.fulfill({ json: { answer: "<script>hello</script>" + "a".repeat(500), source: "groq" } });
  });
  await input.fill("What about his projects?");
  await input.press("Enter");
  await chat.getByRole("alert").waitFor();
  assert.equal(await input.inputValue(), "What about his projects?");
  await input.press("Enter");
  await input.press("Enter");
  await chat.locator('.ask-message[data-role="assistant"]').waitFor();
  assert.equal(calls, 2);
  assert.equal(await chat.locator("script").count(), 0);
  assert(await chat.locator(".ask-body").evaluate((el) => el.scrollWidth <= el.clientWidth));
  await input.fill("cancel");
  await input.press("Enter");
  await chat.getByLabel("New conversation").click();
  await page.waitForTimeout(350);
  assert.equal(await chat.locator(".ask-message").count(), 0);
  assert.deepEqual(errors, []);
});
