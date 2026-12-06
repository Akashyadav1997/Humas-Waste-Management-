// Run with Node 22+ after starting the site and an isolated Chrome instance:
// google-chrome --headless --remote-debugging-port=9227 --user-data-dir=/tmp/humus-qa
// node scripts/verify-browser.mjs
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const tabs = await (await fetch("http://127.0.0.1:9227/json/list")).json();
const tab = tabs.find((item) => item.type === "page");
assert(tab, "Chrome must expose a page on port 9227");
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener("open", resolve); socket.addEventListener("error", reject); });
let nextId = 0;
const pending = new Map();
const errors = [];
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
  if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") errors.push(message.params.args.map(arg => arg.value).join(" "));
  if (message.method === "Log.entryAdded" && message.params.entry.level === "error") errors.push(message.params.entry.text);
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => { const id = ++nextId; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params })); });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const delay = (time) => new Promise(resolve => setTimeout(resolve, time));
async function screenshot(name, fullPage = true) {
  const { cssContentSize } = await send("Page.getLayoutMetrics");
  const capture = await send("Page.captureScreenshot", {
    format: "png", captureBeyondViewport: fullPage,
    ...(fullPage ? { clip: { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 } } : {}),
  });
  await writeFile(`qa/corrections/${name}.png`, Buffer.from(capture.data, "base64"));
}

const origin = process.env.CORRECTIONS_QA_URL || "http://127.0.0.1:3000";
try {
  await mkdir("qa/corrections", { recursive: true });
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const checks = [];
  for (const width of [1440, 1051, 1050, 1024, 900, 769, 768, 390, 320]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: false });
    const routes = [1440, 390, 320].includes(width) ? ["/", "/about", "/project", "/process", "/partners", "/digital-infrastructure"] : ["/digital-infrastructure"];
    for (const route of routes) {
      await send("Page.navigate", { url: origin + route });
      for (let attempt = 0; attempt < 120; attempt++) {
        if (await evaluate(`location.pathname === ${JSON.stringify(route)} && document.readyState === "complete" && Boolean(document.querySelector("h1"))`)) break;
        await delay(150);
      }
      await evaluate('document.fonts.ready.then(() => Promise.all([...document.images].map(image => { image.loading = "eager"; return image.decode().catch(() => {}); })))');
      await delay(200);
      const result = await evaluate(`({
        viewport: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        h1Count: document.querySelectorAll('h1').length,
        imageFailures: [...document.images].filter(image => !image.complete || !image.naturalWidth).map(image => image.src),
        brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash),
        staleCopy: /Ghitorni|3 TPD/i.test(document.body.innerText),
        navigation: [...document.querySelectorAll('.nav-links a')].map(a => ({text: a.textContent, href: a.getAttribute('href')})),
        gameLinks: [...document.querySelectorAll('a[href="https://game.hwaem.com/"]')].length,
        previews: document.querySelectorAll('.digital-preview').length,
        navOverflow: document.querySelector('.nav-inner').scrollWidth > document.querySelector('.nav-inner').clientWidth
      })`);
      checks.push({ route, ...result });
      if ([1440, 390].includes(width) && ["/", "/about", "/digital-infrastructure"].includes(route)) await screenshot(`${route === "/" ? "home" : route.slice(1)}-${width}`);
      console.log(JSON.stringify({ route, ...result }));
      assert.equal(result.documentWidth, width, `Horizontal overflow on ${route} at ${width}px`);
      assert.equal(result.navOverflow, false, `Navigation overflow at ${width}px`);
      assert.equal(result.h1Count, 1);
      assert.equal(result.imageFailures.length, 0, "Images must load");
      assert.equal(result.brokenAnchors.length, 0, "Anchor targets must exist");
      assert.equal(result.staleCopy, false, "Old location and capacity must be removed");
      assert(result.navigation.some(a => a.text === "Digital Infrastructure" && a.href === "/digital-infrastructure"));
      assert(!result.navigation.some(a => a.text === "Partners"));
      if (route === "/digital-infrastructure") {
        assert.equal(result.previews, 5);
        assert.equal(result.gameLinks, 1);
        assert.equal(await evaluate(`document.querySelector('.nav-links a[aria-current="page"]').getAttribute('href')`), route);
      }
    }
  }
  await evaluate('document.querySelector(".hamburger").focus()');
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", text: "\r", windowsVirtualKeyCode: 13 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
  await delay(100);
  assert.equal(await evaluate('document.querySelector(".hamburger").getAttribute("aria-expanded")'), "true");
  assert.equal(await evaluate(`document.querySelector('#mobile-navigation a[href="/digital-infrastructure"]').textContent.includes("Digital Infrastructure")`), true);
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await delay(100);
  assert.equal(await evaluate('document.querySelector(".hamburger").getAttribute("aria-expanded")'), "false");
  assert.equal(await evaluate('document.activeElement === document.querySelector(".hamburger")'), true);
  await evaluate('document.querySelector(".hamburger").click()');
  await delay(100);
  await evaluate(`document.querySelector('#mobile-navigation a[href="/about"]').click()`);
  await delay(1000);
  assert.equal(await evaluate('location.pathname'), "/about");
  assert.equal(await evaluate('document.querySelector(".hamburger").getAttribute("aria-expanded")'), "false");
  assert.equal(errors.length, 0, errors.join("; "));
  await writeFile("qa/corrections/results.json", JSON.stringify({ status: "passed", checks, consoleErrors: errors, mobileMenu: "Enter opens, Escape restores focus, navigation closes menu" }, null, 2));
  console.log("All correction checks passed");
} finally { socket.close(); }
