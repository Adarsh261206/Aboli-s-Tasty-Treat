const { chromium } = require('playwright');
(async()=>{
 const b=await chromium.launch({headless:true});
 const ctx=await b.newContext({viewport:{width:1440,height:1100}, userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'});
 const p=await ctx.newPage();
 p.on('console',m=>console.log('console',m.type(),m.text().slice(0,200)));
 await p.goto('https://dribbble.com/shots/26093644-Cake-Website-UI-UX-Design-for-a-Boutique-Bakery',{waitUntil:'domcontentloaded',timeout:60000}).catch(e=>console.log('nav',e.message));
 for (let i=0;i<6;i++){ await p.waitForTimeout(3000); console.log(i,'url',p.url(),'title',await p.title().catch(()=>'')); const html=await p.content(); console.log('len',html.length); if(html.includes('shot-media')||html.includes('og:image')) { await p.screenshot({path:'/tmp/dribbble.png',fullPage:false}); break; } }
 console.log((await p.content()).slice(0,1000));
 await b.close();
})();
