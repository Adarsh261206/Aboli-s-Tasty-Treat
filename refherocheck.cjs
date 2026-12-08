const { chromium } = require('playwright');
const fs=require('node:fs'); fs.mkdirSync('/tmp/refhero',{recursive:true});
(async()=>{
 const b=await chromium.launch();
 const errors=[];
 for (const [w,h,tag] of [[1440,900,'d'],[1024,768,'t'],[768,1024,'p'],[390,844,'m']]) {
  const p=await b.newPage({viewport:{width:w,height:h}});
  p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3200);
  await p.screenshot({path:`/tmp/refhero/${tag}-hero.jpg`,type:'jpeg',quality:74});
  const info=await p.evaluate(()=>{const r=document.querySelector('.hero-ref').getBoundingClientRect();const panel=document.querySelector('.hero-ref__panel').getBoundingClientRect();const vis=document.querySelector('.hero-ref__visual').getBoundingClientRect();const arch=document.querySelector('.hero-ref__arch').getBoundingClientRect();return {heroH:r.height,panel:panel.toJSON(),visual:{w:vis.width,h:vis.height},arch:{w:arch.width,h:arch.height},sw:document.documentElement.scrollWidth,iw:innerWidth,ih:innerHeight};});
  console.log(tag, JSON.stringify(info));
  if(tag==='d') {
    await p.screenshot({path:'/tmp/refhero/d-full.jpg',type:'jpeg',quality:74,fullPage:false});
    await p.evaluate(()=>{const el=document.querySelector('.story--curated');window.scrollTo(0, el.getBoundingClientRect().top+window.scrollY-90)}); await p.waitForTimeout(600);
    const s1=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top,active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
    await p.mouse.wheel(0,900); await p.waitForTimeout(900);
    const s2=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top,active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
    console.log('story',s1,s2);
  }
  await p.close();
 }
 console.log('errors:', errors.length?errors.join(' | '):'none');
 await b.close();
})();
