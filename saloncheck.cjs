const { chromium } = require('playwright');
const fs=require('node:fs'); fs.mkdirSync('/tmp/salon',{recursive:true});
(async()=>{
 const b=await chromium.launch();
 const errors=[];
 for (const [w,h,tag] of [[1440,900,'d'],[1024,768,'t'],[768,1024,'p'],[390,844,'m']]) {
  const p=await b.newPage({viewport:{width:w,height:h}});
  p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3200);
  await p.screenshot({path:`/tmp/salon/${tag}-hero.jpg`,type:'jpeg',quality:74});
  const info=await p.evaluate(()=>{const s=document.querySelector('.hero-salon');const r=s.getBoundingClientRect();const fan=document.querySelector('.hero-salon__fan').getBoundingClientRect();const base=document.querySelector('.hero-salon__base').getBoundingClientRect();return {h:r.height, fanW:fan.width, fanH:fan.height, baseTop:base.top, baseBottom:base.bottom, sw:document.documentElement.scrollWidth, iw:innerWidth, ih:innerHeight};});
  console.log(tag, info);
  if(tag==='d') {
   // story sticky + active change
   await p.evaluate(()=>{const el=document.querySelector('.story--curated');window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90)});
   await p.waitForTimeout(700);
   const a=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top, active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
   await p.mouse.wheel(0,800); await p.waitForTimeout(900);
   const c=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top, active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
   console.log('story', a, c);
   await p.screenshot({path:'/tmp/salon/story.jpg',type:'jpeg',quality:74});
  }
  await p.close();
 }
 console.log('errors:', errors.length?errors.join(' | '):'none');
 await b.close();
})();
