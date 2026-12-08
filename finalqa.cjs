const { chromium } = require('playwright');
(async()=>{
 const b=await chromium.launch();
 const errors=[];
 for (const width of [1440,1024,768,390,320]) {
  const p=await b.newPage({viewport:{width,height:900}});
  p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(3000);
  const o=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,hero:document.querySelector('.hero-portal').getBoundingClientRect().height,win:document.querySelector('.hero-portal__window').getBoundingClientRect().toJSON(),stage:document.querySelector('.hero-portal__stage').getBoundingClientRect().height}));
  if(o.sw>o.iw+1) console.log('OVERFLOW',width,o);
  console.log('width',width,'hero',o.hero,'stage',o.stage,'win',o.win.width,'scrollW',o.sw);
  await p.close();
 }
 // reduced motion
 const rm=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 await rm.goto('http://localhost:5173/',{waitUntil:'networkidle'}); await rm.waitForTimeout(800);
 console.log('reduced loader',await rm.locator('.loader').count(),'window visible',await rm.locator('.hero-portal__window').isVisible());
 // story + other interactions
 const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3000);
 await p.evaluate(()=>{const el=document.querySelector('.story--curated');window.scrollTo(0, el.getBoundingClientRect().top+window.scrollY-90)}); await p.waitForTimeout(600);
 const s1=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top,active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
 await p.mouse.wheel(0,900); await p.waitForTimeout(900);
 const s2=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top,active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
 console.log('story sticky', s1, s2);
 console.log('errors', errors.length?errors.join(' | '):'none');
 await b.close();
})();
