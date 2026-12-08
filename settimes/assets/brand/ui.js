/* Thekla branding layer: loads Garage Gothic for headings and adds the link home on the tools site */
(async()=>{
  const bar=document.querySelector('.brandbar');
  if(bar&&/github\.io$/i.test(location.hostname)){const a=document.createElement('a');a.className='home';a.href='../';a.textContent='All tools';bar.append(a)}
  const use=async buf=>{const f=new FontFace('GarageLoaded',buf,{weight:'100 900'});await f.load();document.fonts.add(f)};
  try{const r=await fetch('assets/fonts/GarageGothic-Black.otf');if(r.ok){await use(await r.arrayBuffer());return}}catch(e){}
  if(!window.indexedDB)return;
  const get=(db,key)=>new Promise(res=>{let r;try{r=indexedDB.open(db,1)}catch(e){return res(null)}r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onerror=()=>res(null);
    r.onsuccess=()=>{try{const q=r.result.transaction('files').objectStore('files').get(key);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}}});
  for(const [db,key] of [['thekla-listings','fonts/display'],['thekla-statement','fonts/display'],['thekla-qr','fonts/display']]){const bl=await get(db,key);if(!bl)continue;try{await use(await bl.arrayBuffer());return}catch(e){}}
})();
