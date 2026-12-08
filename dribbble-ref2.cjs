const { chromium } = require('playwright');
const fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({headless:true});
 const ctx=await b.newContext({viewport:{width:1600,height:1200}, userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'});
 const p=await ctx.newPage();
 await p.goto('https://dribbble.com/shots/26093644-Cake-Website-UI-UX-Design-for-a-Boutique-Bakery',{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForTimeout(5000);
 const imgs=await p.evaluate(()=>[...document.images].map(i=>({src:i.currentSrc||i.src,w:i.naturalWidth,h:i.naturalHeight,alt:i.alt,cls:i.className})).filter(i=>i.w>300));
 console.log(JSON.stringify(imgs,null,2).slice(0,6000));
 // try screenshot full page
 await p.screenshot({path:'/tmp/dribbble-page.png',fullPage:false});
 // download largest image
 const best=imgs.sort((a,b)=>b.w*b.h-a.w*a.h)[0];
 if(best){ const resp=await ctx.request.get(best.src); fs.writeFileSync('/tmp/dribbble-shot.png', await resp.body()); console.log('downloaded', best.src, best.w,best.h); }
 await b.close();
})();
