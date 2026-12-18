import { chromium } from "playwright"
import { createServer } from "node:http"
import { readFile, access, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { resolve, extname, sep } from "node:path"
import assert from "node:assert/strict"

const servers = []
async function serve(directory) {
  const root = resolve(import.meta.dirname, directory)
  await access(resolve(root, "index.html"))
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, "http://localhost").pathname
    const file = resolve(root, extname(path) ? "." + path : "index.html")
    try {
      if (!file.startsWith(root + sep)) throw Error()
      const bytes = await readFile(file)
      response.setHeader("Content-Type", ({
        ".js": "text/javascript", ".html": "text/html", ".css": "text/css",
        ".png": "image/png", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
        ".woff2": "font/woff2"
      })[extname(file)] || "application/octet-stream")
      response.end(bytes)
    } catch {
      response.writeHead(404).end()
    }
  })
  servers.push(server)
  await new Promise(done => server.listen(0, "127.0.0.1", done))
  return "http://127.0.0.1:" + server.address().port
}

async function snapshot(base, route, width) {
  const page = await browser.newPage({ viewport: {width, height: 850}, serviceWorkers: "block" })
  try {
    const api = [], errors = []
    page.on("pageerror", e => errors.push(e.message))
    await page.route("**/*", requestRoute => {
      const request = requestRoute.request()
      const url = new URL(request.url())
      if (url.pathname.startsWith("/api/")) {
        api.push([request.method(), url.href, request.headers().authorization, request.postData()])
        if (url.pathname === "/api/staff/analytics" && !process.env.MOCK_ANALYTICS_FAILURE) {
          return requestRoute.fulfill({json:[{_id:"001",name:"Sample Agent",email:"staff@example.org",role:"staff",totalAssigned:8,conversionRate:25,hotLeadsCount:3,statusCounts:{Converted:2,Pending:6}}]})
        }
        if (/^\/api\/(notifications|leads|product-prices|staff|quotations|invoices)$/.test(url.pathname)) {
          return requestRoute.fulfill({json: []})
        }
        return requestRoute.fulfill({ status: 503, json: {message:"Offline fixture"} })
      }
      return url.origin === base && request.method() === "GET" ? requestRoute.continue() : requestRoute.abort()
    })
    await page.routeWebSocket("**/*", socket => socket.close())
    await page.clock.setFixedTime(new Date("2026-05-12T12:00:00Z"))
    if (route.startsWith("/dashboard/")) {
      await page.addInitScript(() => localStorage.setItem("userInfo", JSON.stringify({
        name:"Test Admin", _id:"123", role:"admin", token:"fixture", email:"test@example.org"
      })))
    }
    const ready = route.startsWith("/dashboard/")
      ? page.waitForResponse("**/api/notifications")
      : Promise.resolve()
    await Promise.all([page.goto(base + route), ready])
    await page.addStyleTag({content:"*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}"})
    await page.locator("#root").filter({hasText:/\S/}).waitFor()
    await page.waitForLoadState("networkidle")
    // Allow JS-driven spring animations to settle before capturing the viewport.
    if (route.startsWith("/dashboard/")) await page.waitForTimeout(1600)
    const content = await page.evaluate(() => ({
      path: location.pathname,
      text: document.body.innerText,
      inputs: Array.from(document.querySelectorAll("input,textarea,select"), e => [e.type, e.placeholder, e.value]),
    }))
    assert.ok(content.text.length, "Empty render " + route)
    assert.deepEqual(errors, [])
    const pixels = await page.screenshot({fullPage:true, animations:"disabled"})
    if (route === "/login") {
      await page.locator("input").first().fill("test@example.org",{timeout:2000})
      await page.locator('input[type=password]').fill("dummy-password")
      await Promise.all([page.waitForResponse("**/api/auth/login"), page.locator('input[type=password]').press("Enter")])
      assert.ok(api.some(([method,url]) => method === "POST" && url.endsWith("/api/auth/login")))
    }
    return {pixels, content, api:api.sort()}
  } finally { await page.close() }
}

// Chromium rounds composited shadow channels differently across paint passes.
async function maxDifference(expected, actual) {
  if (expected.equals(actual)) return 0
  const page = await browser.newPage()
  try {
    return await page.evaluate(async sources => {
      const [a,b] = await Promise.all(sources.map(async src => {
        const image = new Image()
        image.src = "data:image/png;base64," + src
        await image.decode()
        const canvas = document.createElement("canvas")
        canvas.width = image.width
        canvas.height = image.height
        const ctx = canvas.getContext("2d")
        ctx.drawImage(image,0,0)
        return ctx.getImageData(0,0,image.width,image.height)
      }))
      if (a.width !== b.width || a.height !== b.height) return Infinity
      let max = 0
      for (let i=0; i<a.data.length; i++) max = Math.max(max, Math.abs(a.data[i]-b.data[i]))
      return max
    }, [expected,actual].map(buffer => buffer.toString("base64")))
  } finally { await page.close() }
}

const browser = await chromium.launch({channel:process.env.PARITY_BROWSER || "chrome"})
try {
  const original = await serve("../../primesolar")
  const rebuilt = await serve(process.env.PARITY_DIST || "../dist")
  const routes = ["/", "/login", "/register", "/referral",
    ..."stats leads quotations quotations/create invoices staff staff-analytics product-prices contacts inventory estimations orders payments settings".split(" ").map(name => "/dashboard/" + name)]
  for (const width of [1366,390]) {
    for (const route of routes.filter(path => !process.argv[2] || new RegExp(process.argv[2]).test(path))) {
      try {
        const [expected, actual] = await Promise.all([original, rebuilt].map(base => snapshot(base, route, width)))
        assert.deepEqual(actual.content, expected.content)
        assert.deepEqual(actual.api, expected.api)
        const delta = await maxDifference(expected.pixels, actual.pixels)
        if (delta > 1) {
          const prefix = resolve(tmpdir(), "solar-" + width + route.replaceAll("/", "-"))
          await writeFile(prefix + "-expected.png", expected.pixels)
          await writeFile(prefix + "-actual.png", actual.pixels)
          assert.fail("Screenshot differs. See " + prefix + "-{expected,actual}.png")
        }
        console.log(width,route,"matched",actual.api.length,"API requests, max channel difference", delta)
      } catch (e) {
        process.exitCode = 1
        console.error(width,route,e.message.slice(0,500))
      }
    }
  }
} finally {
  await browser.close()
  servers.forEach(server => server.close())
}



