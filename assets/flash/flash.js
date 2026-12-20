/* Thekla flash: Jamie Muck's flash artwork as vectors, laid out from a seed.
   TheklaFlash.load(url)  -> Promise, loads flash.json (motif name -> [w, h, potrace path])
   TheklaFlash.draw(ctx, {W, H, style, seed, color, ground, band, edge})
     style 'bands': dense two-column side bands (the light templates)
     style 'edges': big motifs bleeding off the sides (the red templates); edge.top / edge.bottom add rows
   TheklaFlash.motifs, TheklaFlash.motif(ctx, name, x, y, w, {color, rot, flip}) for single pieces. */
window.TheklaFlash=(()=>{
  let DATA=null,P={},loading=null;
  const POOL=['crab','swallow','wine-glass','captain','rope-knot','praying-hands','anchor','microphone','pint','dj-hand','dog','pigeon','fish','reaper','anglerfish'];
  const rng=seed=>{let a=(seed>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
  const bag=r=>{let b=[];return()=>{if(!b.length){b=POOL.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}}return b.pop()}};
  function load(url){if(DATA)return Promise.resolve(DATA);if(loading)return loading;
    loading=fetch(url).then(r=>{if(!r.ok)throw new Error('flash '+r.status);return r.json()}).then(j=>{DATA=j;return j});return loading}
  const path=n=>P[n]||(P[n]=new Path2D(DATA[n][2]));
  const aspect=n=>DATA[n][1]/DATA[n][0];
  function motif(ctx,n,x,y,w,o={}){if(!DATA||!DATA[n])return;const [mw,mh]=DATA[n],s=w/mw,h=mh*s;ctx.save();ctx.translate(x+w/2,y+h/2);if(o.rot)ctx.rotate(o.rot);if(o.flip)ctx.scale(-1,1);
    ctx.translate(-w/2,-h/2);ctx.scale(s,s);ctx.translate(0,mh);ctx.scale(.1,-.1);ctx.fillStyle=o.color||'#BD1212';ctx.fill(path(n));ctx.restore();return h}
  /* light templates: two loose columns of small motifs with flower fillers, bleeding off top and bottom */
  function band(ctx,r,next,x0,bw,H,color){const cw=bw/2;let y=-r()*cw*.6;const gap=cw*.05;
    while(y<H){const row=r()<.14?1:2;let rowH=0;const items=[];
      if(row===1){const n=next();const w=bw*(.7+r()*.2),h=Math.min(w*aspect(n),bw*.95),ww=h/aspect(n);items.push([n,x0+(bw-ww)/2+(r()-.5)*bw*.12,ww,h]);rowH=h}
      else for(let i=0;i<2;i++){const n=next();let w=cw*(.9+r()*.1),h=w*aspect(n);if(h>cw*1.3){h=cw*1.3;w=h/aspect(n)}items.push([n,x0+i*cw+(cw-w)/2+(r()-.5)*cw*.08,w,h]);rowH=Math.max(rowH,h)}
      for(const [n,x,w,h] of items)motif(ctx,n,x,y+(rowH-h)*r(),w,{color,rot:(r()-.5)*.16});
      y+=rowH+gap;if(r()<.4){const fw=cw*(.18+r()*.08);motif(ctx,'flower',x0+r()*(bw-fw),y-gap*.2,fw,{color,rot:r()*6.28});y+=fw*.5}
    }}
  /* red templates: one column of large motifs per side, half off the edge */
  function edgeCol(ctx,r,next,side,thick,H,W,color,y0=0,y1=H){let y=y0-r()*thick*.5;
    while(y<y1){const n=next();let w=thick*(1.25+r()*.35),h=w*aspect(n);if(h>thick*1.9){h=thick*1.9;w=h/aspect(n)}
      const out=w*(.3+r()*.14),x=side<0?-out:W-w+out;motif(ctx,n,x,y,w,{color,rot:(r()-.5)*.3,flip:side>0&&r()<.5});
      y+=h*(.98+r()*.1);if(r()<.35){const fw=thick*.22;motif(ctx,'flower',side<0?thick*.35:W-thick*.35-fw,y-h*.1,fw,{color,rot:r()*6.28})}}}
  function edgeRow(ctx,r,next,side,thick,W,H,color,x0,x1){let x=x0-r()*thick*.3;
    while(x<x1){const n=next();let h=thick*(1.2+r()*.3),w=h/aspect(n);if(w>thick*1.9){w=thick*1.9;h=w*aspect(n)}
      const out=h*(.3+r()*.12),y=side<0?-out:H-h+out;motif(ctx,n,x,y,w,{color,rot:(r()-.5)*.25});x+=w*(1.02+r()*.1)}}
  const cache=new Map();
  function draw(ctx,o){if(!DATA)return false;const {W,H}=o,k=ctx.getTransform().a;const key=[W,H,o.style,o.seed,o.color,o.ground,JSON.stringify(o.band||o.edge),Math.round(k*100)].join('|');
    let c=cache.get(key);
    if(!c){c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);const x=c.getContext('2d');x.scale(k,k);if(o.ground){x.fillStyle=o.ground;x.fillRect(0,0,W,H)}
      const r=rng(o.seed),next=bag(r);
      if(o.style==='edges'){const e=o.edge||{};const top=e.top||0,bot=e.bottom||0;
        const sd=e.side||180;if(top)edgeRow(x,rng(o.seed+11),bag(rng(o.seed+12)),-1,top,W,H,o.color,sd*.55,W-sd*.55);if(bot)edgeRow(x,rng(o.seed+13),bag(rng(o.seed+14)),1,bot,W,H,o.color,sd*.55,W-sd*.55);
        edgeCol(x,rng(o.seed+1),next,-1,e.side||180,H,W,o.color,top*.95,H-bot*1.05);edgeCol(x,rng(o.seed+2),bag(rng(o.seed+3)),1,e.side||180,H,W,o.color,top*.95,H-bot*1.05)}
      else{const b=o.band||{};const bw=b.width||200,inset=b.inset||0;band(x,rng(o.seed+1),next,inset,bw,H,o.color);band(x,rng(o.seed+2),bag(rng(o.seed+3)),W-inset-bw,bw,H,o.color)}
      if(cache.size>24)cache.delete(cache.keys().next().value);cache.set(key,c)}
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c,0,0);ctx.restore();return true}
  return{load,draw,motif,get ready(){return!!DATA},motifs:POOL.concat(['flower','forty','thekla','jamie-muck'])}})();
