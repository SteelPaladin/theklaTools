/* Fills every [data-flash] element with a shuffled flash band drawn from the vector artwork.
   data-flash="bands" (default) or "edges"; data-color, data-ground; data-seed (random per visit if missing).
   The element's own background stays as the fallback until the vectors are drawn. */
(()=>{const els=[...document.querySelectorAll('[data-flash]')];if(!els.length||!window.TheklaFlash)return;
  const src=document.currentScript&&document.currentScript.src.replace(/strips\.js(\?.*)?$/,'flash.json');
  const base=Math.floor(Math.random()*1e9);
  const paint=()=>els.forEach((el,i)=>{const r=el.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height);if(W<8||H<8)return;
    const dpr=Math.min(2,devicePixelRatio||1);let c=el.querySelector('canvas.flashc');if(!c){c=document.createElement('canvas');c.className='flashc';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';if(getComputedStyle(el).position==='static')el.style.position='relative';el.append(c)}
    c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
    const seed=+el.dataset.seed||base+i*7919,style=el.dataset.flash||'bands',color=el.dataset.color||'#BD1212',ground=el.dataset.ground||'#F7F7F7';
    // a strip is one band filling the element: draw a page twice as wide and keep the left band
    const band=Math.min(W,260),k=W/band;x.save();x.scale(k,k);
    TheklaFlash.draw(x,{W:band*2.5,H:H/k,style,seed,color,ground,band:{width:band},edge:{side:band}});x.restore();el.style.backgroundImage='none'});
  TheklaFlash.load(src).then(()=>{paint();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(paint,200)})}).catch(()=>{});
})();
