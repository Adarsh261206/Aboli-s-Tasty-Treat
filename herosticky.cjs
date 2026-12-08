const { chromium } = require('playwright');
const fs=require('node:fs'); fs.mkdirSync('/tmp/finalhero',{recursive:true});
(async()=>{
 const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1440,height:900}});
 const errors=[]; p.on('pageerror',e=>errors.push(e.message)); p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3200);
 await p.screenshot({path:'/tmp/finalhero/hero.jpg',type:'jpeg',quality:74});
 // story sticky test
 await p.evaluate(()=>{const s=document.querySelector('.story--curated');window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY + 100)});
 await p.waitForTimeout(800);
 const a=await p.evaluate(()=>{const v=document.querySelector('.story__visual');const r=v.getBoundingClientRect();return {top:r.top,bottom:r.bottom,sticky:getComputedStyle(v).position}});
 await p.screenshot({path:'/tmp/finalhero/story-a.jpg',type:'jpeg',quality:74});
 await p.mouse.wheel(0,700); await p.waitForTimeout(1000);
 const b1=await p.evaluate(()=>{const v=document.querySelector('.story__visual');const r=v.getBoundingClientRect();const active=[...document.querySelectorAll('.story__chapter')].findIndex(c=>c.classList.contains('is-active'));return {top:r.top,bottom:r.bottom,sticky:getComputedStyle(v).position,active}});
 await p.screenshot({path:'/tmp/finalhero/story-b.jpg',type:'jpeg',quality:74});
 console.log('story sticky before',a,'after',b1);
 // house index sticky
 await p.evaluate(()=>{const s=document.querySelector('.house-index');window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY + 100)});
 await p.waitForTimeout(700);
 const h1=await p.evaluate(()=>{const v=document.querySelector('.index-preview');const r=v.getBoundingClientRect();return {top:r.top,sticky:getComputedStyle(v).position}});
 await p.mouse.wheel(0,500); await p.waitForTimeout(900);
 const h2=await p.evaluate(()=>{const v=document.querySelector('.index-preview');const r=v.getBoundingClientRect();return {top:r.top,sticky:getComputedStyle(v).position}});
 console.log('index sticky before',h1,'after',h2);
 // mobile hero
 const m=await b.newPage({viewport:{width:390,height:844}});
 await m.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await m.waitForTimeout(3200);
 await m.screenshot({path:'/tmp/finalhero/m-hero.jpg',type:'jpeg',quality:74});
 await m.evaluate(()=>{const s=document.querySelector('.hero-min__visual');window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - 80)});
 await m.waitForTimeout(800); await m.screenshot({path:'/tmp/finalhero/m-hero-visual.jpg',type:'jpeg',quality:74});
 // tablet
 const t=await b.newPage({viewport:{width:1024,height:768}});
 await t.goto('http://localhost:5173/',{waitUntil:'domcontentloaded'}); await t.waitForTimeout(3200);
 await t.screenshot({path:'/tmp/finalhero/t-hero.jpg',type:'jpeg',quality:74});
 console.log('errors:', errors.length?errors.join(' | '):'none');
 await b.close();
})();
