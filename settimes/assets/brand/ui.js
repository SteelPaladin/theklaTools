/* Thekla fonts: Garage Gothic and Gotham from the Thekla Adobe Fonts web project (kit bzx4iqd).
   Tools call TheklaKit.fill() when they set their fonts; when the kit is live it replaces every font role. */
window.TheklaKit=(()=>{const R={display:['garage-gothic',800],ultra:['gotham',900],names:['gotham',900],body:['gotham',500],medium:['gotham',500],bold:['gotham',700]};let ready=false;
  const has=f=>[...document.fonts].some(x=>x.family.replace(/["']/g,'')===f&&x.status==='loaded');
  try{const l=document.createElement('link');l.rel='stylesheet';l.href='https://use.typekit.net/bzx4iqd.css';
    l.onload=async()=>{try{await Promise.all(['800 40px garage-gothic','900 40px gotham','700 40px gotham','500 40px gotham','400 40px gotham'].map(f=>document.fonts.load(f)));
      ready=has('garage-gothic')&&has('gotham');if(ready){document.documentElement.classList.add('kit');dispatchEvent(new Event('thekla-kit'))}}catch(e){}};
    document.head.append(l)}catch(e){}
  return{fill(nf,W){if(!ready)return;for(const k in nf){const r=R[k];if(r){nf[k]=r[0];W[k]=r[1]}}},get ready(){return ready}}})();
/* Garage Gothic has no × sign: set it in the body font inside headings */
(()=>{const fix=()=>{for(const el of document.querySelectorAll('h1,h2,h3,h4,.tabs button,.brandbar p')){for(const n of [...el.childNodes]){if(n.nodeType!==3||!n.data.includes('×'))continue;
  const f=document.createDocumentFragment();n.data.split('×').forEach((t,i)=>{if(i){const s=document.createElement('span');s.textContent='×';s.style.fontFamily='Inter,Arial,sans-serif';s.style.fontWeight='600';f.append(s)}f.append(t)});n.replaceWith(f)}}};
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',fix);else fix()})();
/* Thekla branding layer: Garage Gothic for headings and the link home on the tools site */
(async()=>{
  const bar=document.querySelector('.brandbar');
  if(bar&&/github\.io$/i.test(location.hostname)){const a=document.createElement('a');a.className='home';a.href='../';a.textContent='All tools';bar.append(a)}
  const use=async buf=>{const f=new FontFace('GarageLoaded',buf,{weight:'100 900'});await f.load();document.fonts.add(f)};
  try{const r=await fetch('assets/fonts/GarageGothic-Black.otf');if(r.ok){await use(await r.arrayBuffer());return}}catch(e){}
})();
