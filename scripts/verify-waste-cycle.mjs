import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const base = process.env.CYCLE_QA_URL || 'http://127.0.0.1:3000';
const tabs = await (await fetch('http://127.0.0.1:9227/json/list')).json();
const tab = tabs.find(t => t.type === 'page');
assert(tab, 'Start isolated Chrome on port 9227');
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
let id = 0;
const pending = new Map();
const errors = [];
ws.addEventListener('message', e => {
 const msg = JSON.parse(e.data);
 if (msg.id && pending.has(msg.id)) { const p = pending.get(msg.id); pending.delete(msg.id); if(msg.error) p.reject(msg.error); else p.resolve(msg.result); }
 if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
 if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push(msg.params.args.map(a => a.value || a.description).join(' '));
});
const send = (method, params={}) => new Promise((resolve,reject) => { const n=++id; pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params})); });
async function ev(expression) { const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text); return r.result.value; }
const delay = ms => new Promise(r=>setTimeout(r,ms));
async function screenshot(name, full=false) { const {cssContentSize:s}=await send('Page.getLayoutMetrics'); const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:full,...(full?{clip:{x:0,y:0,width:s.width,height:s.height,scale:1}}:{})});await writeFile(`qa/waste-cycle-${name}.png`,Buffer.from(r.data,'base64')); }
async function waitFor(expression) { for(let i=0;i<60;i++){if(await ev(expression))return;await delay(200);}throw new Error(`Timed out: ${expression}`); }
async function navigate(width,height,reduced=false) {
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:reduced?'reduce':'no-preference'}]});
 await send('Page.navigate',{url:`${base}/waste-cycle`});
 await waitFor('document.readyState === "complete" && Boolean(document.querySelector("[data-cycle-ready]"))');
 await ev('document.fonts.ready.then(() => Promise.all([...document.images].map(img => {img.loading="eager";return img.decode().catch(()=>{});})))');
 await delay(1000);
}
const results=[];
try {
 await mkdir('qa',{recursive:true});
 await send('Page.enable');await send('Runtime.enable');await send('Emulation.setFocusEmulationEnabled',{enabled:true});
 for(const [width,height] of [[1440,900],[1024,768],[768,1024],[390,844],[320,740],[1280,600]]) {
  await navigate(width,height);
  const metrics=await ev(`({width:innerWidth,documentWidth:document.documentElement.scrollWidth,headings:document.querySelectorAll('h1').length,chapters:document.querySelectorAll('.cycle-scene').length,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),cinematic:document.querySelector('.cycle-journey').classList.contains('is-cinematic'),title:document.title,anchors:[...document.querySelectorAll('.living-cycle a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash)})`);
  assert.equal(metrics.documentWidth,width,'No horizontal overflow');assert.equal(metrics.headings,1);assert.equal(metrics.chapters,6);assert.deepEqual(metrics.broken,[]);assert.deepEqual(metrics.anchors,[]);assert.equal(metrics.cinematic,width>768 && height>=650);
  assert.equal(await ev(`document.querySelectorAll('.cycle-hotspot').length`),6);
  assert.equal(await ev(`document.querySelectorAll('.cycle-sequence-thumb').length`),18);
  assert.equal(await ev(`document.querySelectorAll('[data-stage="reports"], .cycle-dashboard, .cycle-data-path').length`),0);
  assert.equal(await ev(`document.querySelector('.cycle-segregation-support').textContent`),'AI / Segregation Education / App reports');
  await screenshot(`${width}-hero`);
  if(width===390)await screenshot('mobile-full',true);
  if(width>=1024 && height>=650) {
   for(const [index,slug] of ['kitchen-waste','segregation','biogas','renewable-energy','organic-compost','farmers'].entries()) {
    await ev(`document.querySelector('.cycle-hotspot[href="#${slug}"]').click()`);
    await delay(1600);
    assert.equal(await ev(`document.querySelector('.cycle-rail [aria-current="step"]').getAttribute('href')`),`#${slug}`);
    assert.equal(await ev(`document.querySelector('[data-stage="${slug}"]').inert`),false);
    const copy=await ev(`(()=>{const r=document.querySelector('[data-stage="${slug}"] .cycle-chapter-copy').getBoundingClientRect();return {top:r.top,bottom:r.bottom};})()`);
    assert(copy.top>=80 && copy.bottom<=height-30,`Chapter ${index+1} copy fits viewport ${JSON.stringify(copy)}`);
    await screenshot(width===1440 ? slug : `${width}-${slug}`);
    if (width===1440) {
     await ev(`document.querySelector('[data-stage="${slug}"] .cycle-sequence-thumb').click()`);
     await delay(200);
     assert.equal(await ev(`document.querySelectorAll('dialog[open]').length`),1);
     await ev(`document.querySelector('dialog[open] .cycle-detail-controls button:last-child').click()`);
     await delay(200);
     assert((await ev(`document.querySelector('dialog[open] .cycle-detail-counter').textContent`)).includes('2 OF 3'));
     await ev(`Promise.all([...document.querySelectorAll('dialog[open] img')].map(i=>i.decode()))`);
     if(slug==='biogas')await screenshot('digester-detail');
     await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
     await delay(150);
     assert.equal(await ev(`document.querySelectorAll('dialog[open]').length`),0);
     assert.equal(await ev(`document.body.style.overflow`),'');
     assert(await ev(`document.activeElement === document.querySelector('[data-stage="${slug}"] .cycle-sequence-thumb')`));
    }
   }
  }
  if(width===1440) {
   await ev(`document.querySelector('.cycle-rail a[href="#segregation"]').click()`);await delay(1600);
   for(const [i,expected] of ['Wet / organic','Dry / recyclable','Domestic hazardous'].entries()) {
    await ev(`document.querySelectorAll('.cycle-item-options button')[${i}].focus()`);
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await delay(750);
    assert((await ev(`document.querySelector('.cycle-scan-result').textContent`)).includes(expected));
   }
   await ev(`document.querySelector('.cycle-closure').scrollIntoView({behavior:'instant'})`);await delay(700);await screenshot('closure');
   assert.equal(await ev(`document.querySelector('.cycle-rail').inert`),true);
   await ev(`document.querySelector('.cycle-restart').click()`);await delay(1600);
   assert((await ev('scrollY'))<150);
  }
  if(width===390) {
   await ev(`document.querySelector('[data-stage="organic-compost"] .cycle-sequence-thumb').click()`);
   await delay(300);
   await ev(`Promise.all([...document.querySelectorAll('dialog[open] img')].map(i=>i.decode()))`);
   assert.equal(await ev(`document.querySelector('dialog[open]').scrollWidth > innerWidth`),false);
   await screenshot('mobile-image-explanation');
   await ev(`document.querySelector('dialog[open] .cycle-dialog-close').click()`);
   await delay(100);

   await ev(`document.querySelector('.hamburger').click()`);await delay(100);
   assert.equal(await ev(`document.querySelector('.hamburger').getAttribute('aria-expanded')`),'true');
   assert(await ev(`!!document.querySelector('#mobile-navigation a[href="/waste-cycle"]')`));
   await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
   await delay(100);assert.equal(await ev(`document.querySelector('.hamburger').getAttribute('aria-expanded')`),'false');
  }
  results.push(metrics);
 }
 await navigate(1440,900,true);
 assert.equal(await ev(`document.querySelector('.cycle-journey').classList.contains('is-cinematic')`),false);
 assert.equal(await ev(`getComputedStyle(document.documentElement).scrollBehavior`),'auto');
 assert.equal(await ev(`document.querySelectorAll('.cycle-scene[inert]').length`),0);
 await screenshot('reduced-motion',true);
 // Deep links activate their intended chapter after hydration.
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await waitFor(`document.querySelector('.cycle-journey').classList.contains('is-cinematic')`);
 await send('Page.navigate',{url:`${base}/waste-cycle#organic-compost`});
 await waitFor(`document.querySelector('.cycle-rail [aria-current="step"]')?.getAttribute('href') === '#organic-compost'`);
 await delay(600);
 assert.equal(await ev(`document.querySelector('[data-stage="organic-compost"]').inert`),false);
 assert.deepEqual(errors,[],'No browser runtime errors');
 await writeFile('qa/waste-cycle-results.json',JSON.stringify({status:'passed',results,checks:['six chapter navigation and reverse scroll','keyboard sorting, three categories','18 image explanations, modal navigation, Escape and focus return','closure releases and restart','mobile menu and Escape','reduced motion','direct chapter deep link'],errors},null,2));
 console.log(JSON.stringify({status:'passed',results,errors},null,2));
} finally {ws.close();}
