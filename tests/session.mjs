import {createServer} from "vite"
import {chromium} from "playwright"
import assert from "node:assert/strict"

const server=await createServer({server:{host:"127.0.0.1",port:5188}})
await server.listen()
let browser
try {
 browser=await chromium.launch({channel:process.env.PARITY_BROWSER || "chrome"})
 const page=await browser.newPage({serviceWorkers:"block"})
 const url=server.resolvedUrls.local[0]
 const errors=[]
 const user={_id:"123",role:"staff",name:"Sample Staff",token:"test-token"}
 const credentials={email:"staff@example.org",password:"dummy-password"}
 let expired=false,loginRequest,authorized=false
 page.on("pageerror",e=>errors.push(e.message))
 await page.route("**/*",route=>{
   const request=route.request()
   const path=new URL(request.url()).pathname
   if(path==="/api/auth/login"){
     loginRequest=request.postDataJSON()
     return route.fulfill({json:user})
   }
   if(path.startsWith("/api/")){
     if(request.headers().authorization==="Bearer "+user.token)authorized=true
     return route.fulfill({status:expired?401:path==="/api/notifications"?200:503,json:[]})
   }
   return request.url().startsWith(url)&&request.method()==="GET"?route.continue():route.abort()
 })
 await page.goto(url+"dashboard/staff",{timeout:90000})
 await page.waitForURL("**/login")
 await page.locator("input[type=email]").fill(credentials.email)
 await page.locator("input[type=password]").fill(credentials.password)
 await page.locator("button[type=submit]").click()
 await page.waitForURL("**/dashboard/stats")
 assert.deepEqual(loginRequest,credentials)
 assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.userInfo)),user)
 await page.goto(url+"dashboard/staff")
 await page.waitForURL("**/dashboard/stats")
 await page.waitForLoadState("networkidle")
 assert.ok(authorized)
 expired=true
 await page.goto(url+"dashboard/stats")
 await page.waitForURL("**/login")
 assert.equal(await page.evaluate(()=>localStorage.getItem("userInfo")),null)
 assert.deepEqual(errors,[])
 console.log("Login, persisted session, role guard, bearer token and 401 logout passed")
} finally {
 await browser?.close()
 await server.close()
}
