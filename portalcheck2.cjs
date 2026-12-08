const { chromium } = require('playwright');
const fs=require('node:fs'); fs.mkdirSync('/tmp/portal2',{recursive:true});
(async()=>{
 const b=await chromium.launch();
 const errors=[];
 const p=await b.newPage({viewport:{width:1440,height:900}});
 p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3200);
 await p.screenshot({path:'/tmp/portal2/hero-default.jpg',type:'jpeg',quality:74});
 const m=await p.evaluate(()=>{const st=document.querySelector('.hero-portal__stage').getBoundingClientRect();const w=document.querySelector('.hero-portal__window').getBoundingClientRect();return {stage:st.toJSON(),win:w.toJSON()}});
 console.log('metrics', m);
 await p.mouse.move(1100,500); await p.waitForTimeout(1000);
 await p.screenshot({path:'/tmp/portal2/hero-moved.jpg',type:'jpeg',quality:74});
 for (const [width,height,tag] of [[1024,768,'t'],[768,1024,'p'],[390,844,'m']]) {
  const q=await b.newPage({viewport:{width,height}});
  await q.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await q.waitForTimeout(3200);
  await q.screenshot({path:`/tmp/portal2/${tag}-hero.jpg`,type:'jpeg',quality:74});
  await q.close();
 }
 // story sticky
 await p.evaluate(()=>{const el=document.querySelector('.story--curated');window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90)});
 await p.waitForTimeout(600);
 const s1=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top, active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
 await p.mouse.wheel(0,900); await p.waitForTimeout(1000);
 const s2=await p.evaluate(()=>({top:document.querySelector('.story__visual').getBoundingClientRect().top, active:[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'))}));
 console.log('story',s1,s2);
 console.log('errors:',errors.length?errors.join(' | '):'none');
 await b.close();
})();
