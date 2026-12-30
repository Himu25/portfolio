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
  const resume = page.locator(".nav-resume");
  assert.equal(await resume.getAttribute("href"), "/Himanshu_Singh_Resume.pdf");
  const pdf = await page.request.get(url + "/Himanshu_Singh_Resume.pdf");
  assert.equal(pdf.headers()["content-type"], "application/pdf");
  await page.locator(".journey-index button").first().click();
  await page.locator("#story-una[aria-hidden=false]").waitFor();
  assert.equal(await current.innerText(), "IIIT Una");
  await page.locator(".journey-index button").nth(3).click();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert(await page.locator(".motion-toggle").isVisible());
  assert(await trigger.locator("span").first().isVisible());
  assert.equal(await trigger.locator(".chat-icon").isVisible(), false);
  await trigger.click();
  await page.waitForTimeout(650);
  await shot(chat, "ask");
  await page.keyboard.press("Escape");
  await page.locator(".journey-index").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const journeyPlayback = page.locator("#journey .work-play");
  const journeyProgress = page.locator("#journey .work-progress");
  await journeyPlayback.click();
  assert.equal(await journeyProgress.evaluate((el) => getComputedStyle(el).animationPlayState), "running");
  await journeyProgress.evaluate((el) =>
    el
      .getAnimations()
      .find((animation) => animation.animationName === "project-time")
      .finish()
  );
  await page.locator("#story-freelance").waitFor();
  await journeyPlayback.click();
  assert.equal(await journeyProgress.evaluate((e) => getComputedStyle(e).animationPlayState), "paused");
  await page.locator("#stop-freelance").press("ArrowUp");
  assert.equal(await current.innerText(), "MAQ Software");
  const ids = ["shipgoods", "ultrasound", "bidkaro", "ticketing-app", "ai-blog"];
  const showcase = page.locator("#projects .work-index");
  const progress = page.locator("#projects .work-progress");
  const playback = page.locator("#projects .work-play");
  await page.mouse.move(0, 0);
  await showcase.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
  await page.waitForSelector('#projects .work-index[data-visible="true"]');
  const playState = () => progress.evaluate((el) => getComputedStyle(el).animationPlayState);
  for (const id of [...ids.slice(1), ids[0]]) {
    assert.equal(await playState(), "running");
    await progress.evaluate((el) =>
      el
        .getAnimations()
        .find((a) => a.animationName === "project-time")
        .finish()
    );
    await page.locator("#work-" + id).waitFor();
  }
  await playback.click();
  assert.equal(await playState(), "paused");
  await playback.click();
  assert.equal(await playState(), "running");
  await page.locator("#ultrasound").click();
  assert.equal(await playState(), "paused");
  await playback.click();
  assert.equal(await playState(), "running");
  await page.locator(".motion-toggle").click();
  assert.equal(await playback.isVisible(), false);
  assert.equal(await progress.evaluate((el) => el.getAnimations().length), 0);
  await page.locator(".motion-toggle").click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await playback.isVisible(), false);
  assert.equal(await progress.evaluate((el) => el.getAnimations().length), 0);
  assert.deepEqual(
    await page.locator("#contact a").evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
    [
      "mailto:Himanshu638684@gmail.com",
      "tel:+916386845325",
      "https://linkedin.com/in/Himanshu255",
      "https://github.com/Himu25",
      "https://codolio.com/profile/Himanshu638684",
      "#top",
    ]
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.copiedText = text;
        },
      },
    })
  );
  await page.getByRole("button", { name: "Copy email address" }).click();
  assert.equal(await page.evaluate(() => window.copiedText), "Himanshu638684@gmail.com");
  assert.equal(await page.locator(".contact-direct [role=status]").textContent(), "Copied");
  for (const [width, height] of [
    [1200, 900],
    [961, 760],
    [768, 1024],
    [740, 360],
    [430, 932],
    [390, 844],
    [375, 667],
    [360, 640],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    const overflow = await page.evaluate(() =>
      [
        "html",
        ".nav-in",
        ".facts",
        ".journey-index",
        ".journey-card",
        ".hero-copy",
        ".contact-content",
        ".work-index",
        ".work-list",
      ].filter((s) => {
        let e = document.querySelector(s);
        return e.scrollWidth > e.clientWidth + 1;
      })
    );
    assert.deepEqual(overflow, [], String(width) + "px overflow " + overflow.join(" "));
    await shot(page.locator("#journey"), "journey-" + width);
    await shot(page.locator("#hero"), "intro-" + width);
    assert.equal(await page.locator(".journey-index button:visible").count(), 5);
    assert.equal(await page.locator(".hero-photo").count(), 0);
    assert(await resume.isVisible());
    assert.equal(await page.locator("header .ask-trigger").count(), width <= 740 ? 0 : 1);
    assert.equal(await page.locator("header + .floating-chat").count(), width <= 740 ? 1 : 0);
    if (width <= 740) {
      assert.equal(await trigger.textContent(), "");
      assert.equal(await page.locator(".hero .social:visible").count(), 3);
      assert.equal(await page.locator(".motion-toggle").isVisible(), false);
      assert.equal(await trigger.locator("span").first().isVisible(), false);
      assert(await trigger.locator(".chat-icon").isVisible());
      const launcher = await trigger.boundingBox();
      assert(launcher.width >= 48 && launcher.height >= 48);
      assert.equal(launcher.y + launcher.height, height - 16);
      assert(width - launcher.x - launcher.width >= 12 && width - launcher.x - launcher.width <= 24);
      await page.locator("footer").scrollIntoViewIfNeeded();
      assert.deepEqual(await trigger.boundingBox(), launcher);
      assert((await page.locator("footer").boundingBox()).y < launcher.y);
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      const boxes = await page.evaluate(() => {
        const bounds = (selector) => document.querySelector(selector).getBoundingClientRect();
        return {
          starts: [".hero .status", ".hero h1", ".role", ".about", ".hero-email"].map(
            (selector) => bounds(selector).x
          ),
          lastSocial: bounds(".hero .social:last-child").right,
          badge: bounds(".hero .status").height,
          inset: bounds(".hero .actions").left,
          headings: Array.from(
            document.querySelectorAll(".mobile-heading"),
            (el) => el.getBoundingClientRect().left
          ),
          rows: Array.from(document.querySelectorAll(".hero .actions"), (el) =>
            Array.from(el.querySelectorAll(".button"), (button) => button.getBoundingClientRect().toJSON())
          ),
        };
      });
      for (const x of boxes.starts) assert.equal(x, boxes.inset);
      assert(boxes.lastSocial <= width - boxes.inset + 1);
      assert(boxes.badge < 43, "Wrapped status at " + width);
      for (const left of boxes.headings) assert.equal(left, boxes.inset);
      for (const row of boxes.rows) {
        for (const button of row) {
          assert(button.y === row[0].y && button.height >= 44);
        }
        assert.equal(row[0].left, boxes.inset);
      }
      const menu = page.getByRole("button", { name: "Menu", exact: true });
      await menu.focus();
      await menu.press("Enter");
      await page.waitForSelector("#section-nav a:focus");
      await page.keyboard.press("Escape");
      assert(await menu.evaluate((e) => e === document.activeElement));
      await menu.click();
    }
    await trigger.click();
    await chat.waitFor();
    if (width <= 740)
      await page.waitForFunction(
        () => getComputedStyle(document.querySelector(".ask-trigger")).opacity === "0"
      );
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
    assert.equal(await page.locator("#projects .work-name:visible").count(), ids.length);
    const initialHeight = (await showcase.boundingBox()).height;
    for (const id of ids) {
      const toggle = page.locator("#" + id);
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-selected"), "true");
      assert.equal((await showcase.boundingBox()).height, initialHeight);
      const panel = page.locator("#work-" + id);
      await panel.waitFor();
      assert.equal(await page.locator(".work-story:visible").count(), 1);
      assert.equal(await panel.locator(".work-art").getAttribute("data-scene"), id);
      assert.match(await panel.locator("p").innerText(), /^I /);
      assert.match(
        await panel.locator("a").first().getAttribute("href"),
        /^https:\/\/github.com\/Himu25\//
      );
      const story = await panel.boundingBox(),
        heading = await toggle.boundingBox();
      assert(
        width <= 740 ? story.y >= heading.y + heading.height - 1 : story.x >= heading.x + heading.width
      );
      assert(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      await panel.locator(".work-links button").click();
      assert(
        await page.locator(".project-dialog[open]").evaluate((e) => e.scrollWidth <= e.clientWidth + 1)
      );
      if (id === "shipgoods" && [1200, 390].includes(width)) {
        const dialog = page.locator(".project-dialog");
        const action = (name) => dialog.getByRole("button", { name, exact: true }).click();
        assert.match(await dialog.locator(".agent-title").innerText(), /Shubh/);
        await action("Skip ahead");
        await action("Move my pickup");
        await action("Keep Gate 2");
        await action("Move my pickup");
        await action("Verify sample code");
        await action("Confirm Gate 3");
        assert.match(await dialog.locator(".d-bar").innerText(), /Gate 3/);
        await action("Arrive");
        assert.match(await dialog.locator(".tr-eta").innerText(), /Gate 3/);
        await action("Replay");
        assert.match(await dialog.locator(".d-bar").innerText(), /Gate 2/);
        await action("Skip ahead");
        await action("Arrive");
        await action("Move my pickup");
        assert.match(await dialog.locator(".tr-log").innerText(), /already arrived/);
      }
      await page.locator(".dismiss").click();
    }
    await page.locator("#ai-blog").press("ArrowDown");
    await page.locator("#work-shipgoods").waitFor();
    await page.locator("#shipgoods").press("End");
    await page.locator("#work-ai-blog").waitFor();
    if (height >= 568) {
      const contact = await page.locator("#contact").boundingBox();
      assert(
        contact.height <= height - (width <= 740 ? 62 : 74) + 1,
        "Contact height " + contact.height + " at width " + width
      );
    }
    t.diagnostic("Checked viewport " + width + "x" + height);
  }
  for (const [i, name] of ["IIIT Una", "Nixon Bit", "MobiGuest", "MAQ Software", "Freelancing"].entries()) {
    await page.locator(".journey-index button").nth(i).click();
    await current.filter({ hasText: name }).waitFor();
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
    if (calls <= 3) return route.abort();
    await new Promise((resolve) => setTimeout(resolve, 150));
    return route.fulfill({ json: { answer: "<script>hello</script>" + "a".repeat(500), source: "groq" } });
  });
  const replies = chat.locator('.ask-message[data-role="assistant"]');
  await input.fill("How does BidKaro work?");
  await input.press("Enter");
  await replies.first().waitFor();
  assert.match(await replies.first().innerText(), /Redis lock/);
  await input.fill("Where is its source code?");
  await input.press("Enter");
  await replies.nth(1).locator('a[href="https://github.com/Himu25/BidKaro"]').waitFor();
  await input.fill("Can I download his CV?");
  await input.press("Enter");
  await replies.nth(2).locator('a[href="/Himanshu_Singh_Resume.pdf"]').waitFor();
  await input.fill("What about his projects?");
  await input.press("Enter");
  await input.press("Enter");
  await replies.nth(3).waitFor();
  assert.equal(calls, 4);
  const answerBox = await replies.nth(3).boundingBox();
  const bodyBox = await chat.locator(".ask-body").boundingBox();
  assert(answerBox.y >= bodyBox.y && answerBox.y < bodyBox.y + 30);
  assert.equal(await chat.locator("script").count(), 0);
  assert(await chat.locator(".ask-body").evaluate((el) => el.scrollWidth <= el.clientWidth));
  await input.fill("cancel");
  await input.press("Enter");
  await chat.getByLabel("New conversation").click();
  await page.waitForTimeout(350);
  assert.equal(await chat.locator(".ask-message").count(), 0);
  await input.fill("More about ShipGoods");
  await input.press("Enter");
  await chat.getByLabel("Stop answer").click();
  await page.waitForTimeout(200);
  assert.equal(await input.inputValue(), "More about ShipGoods");
  assert.equal(await replies.count(), 0);
  await input.press("Enter");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);
  await trigger.click();
  assert.equal(await input.inputValue(), "More about ShipGoods");
  assert.equal(await replies.count(), 0);
  await input.fill("api_key=example-only");
  await input.press("Enter");
  assert.match(await chat.locator(".ask-notice").innerText(), /remove any keys/);
  assert.equal(await replies.count(), 0);
  let attempts = 0;
  await page.route("**/api/ask", (route) => {
    attempts++;
    return route.fulfill({ status: 429, headers: { "Retry-After": "30" } });
  });
  await input.fill("What is BidKaro?");
  await input.press("Enter");
  await replies.first().waitFor();
  await input.fill("What's its tech stack?");
  await input.press("Enter");
  await replies.nth(1).waitFor();
  assert.match(await replies.nth(1).innerText(), /Svelte/);
  assert.equal(attempts, 1);

  const phone = await browser.newPage({
    viewport: { width: 320, height: 568 },
    isMobile: true,
    hasTouch: true,
  });
  phone.setDefaultTimeout(5000);
  phone.on("pageerror", (e) => errors.push(e.message));
  await phone.route("https://api.open-meteo.com/**", (r) => r.abort());
  await phone.goto(url, { waitUntil: "domcontentloaded" });
  await phone.waitForSelector(".reveal.pending, .reveal.in", { state: "attached" });
  await phone.evaluate(() => document.fonts.ready);
  assert(await phone.locator(".nav-in").evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
  assert.equal(await phone.locator(".motion-toggle").isVisible(), false);
  await phone.locator(".ask-trigger").tap();
  await phone.locator(".ask-panel").waitFor();
  await phone.locator(".ask-compose input").fill("Tell me about ShipGoods");
  await phone.setViewportSize({ width: 844, height: 390 });
  assert.equal(await phone.locator(".ask-compose input").inputValue(), "Tell me about ShipGoods");
  await phone.getByLabel("Close chat").tap();
  await phone.locator("header + .floating-chat").waitFor();
  assert.equal(await phone.locator("header .ask-trigger").count(), 0);
  assert.equal(await phone.locator(".motion-toggle").isVisible(), false);
  const rotated = await phone.locator(".floating-chat").boundingBox();
  assert(rotated.x > 760 && rotated.y + rotated.height === 374);
  await phone.setViewportSize({ width: 320, height: 568 });
  await phone.locator(".mobile-menu").tap();
  await phone.locator(".nav-links a[href='#journey']").tap();
  await phone.waitForURL("**/#journey");
  assert.equal(await phone.locator(".nav-links").isVisible(), false);
  const card = phone.locator(".journey-card");
  const swipe = (dx, dy) =>
    card.evaluate(
      (target, [x, y]) => {
        const touch = (clientX, clientY) => new Touch({ identifier: 1, target, clientX, clientY });
        target.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [touch(155, 245)] }));
        target.dispatchEvent(
          new TouchEvent("touchend", { bubbles: true, changedTouches: [touch(155 + x, 245 + y)] })
        );
      },
      [dx, dy]
    );
  const activeStop = phone.locator(".story[aria-hidden=false] h3");
  await swipe(70, -155);
  assert.equal(await activeStop.innerText(), "MAQ Software");
  await swipe(-120, 5);
  assert.equal(await activeStop.innerText(), "Freelancing");
  await swipe(120, 5);
  assert.equal(await activeStop.innerText(), "MAQ Software");
  await phone.locator("#stop-una").tap();
  await phone.locator('.story[aria-hidden=false] a[href="#ticketing-app"]').tap();
  await phone.locator("#work-ticketing-app").waitFor();
  await phone.waitForURL("**/#ticketing-app");
  await phone.reload();
  await phone.locator("#work-ticketing-app").waitFor();
  await phone.locator("#bidkaro").tap();
  await phone.locator("#work-bidkaro").waitFor();
  assert.equal(new URL(phone.url()).hash, "#bidkaro");
  assert.deepEqual(errors, []);
});
