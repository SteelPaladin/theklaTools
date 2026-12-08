/* Thekla quick print: browser print dialog on the tools site, a print-ready PDF where printing is blocked (inside Claude) */
window.TheklaPrint=(()=>{
  const PAPER={A4:[210,297],A3:[297,420]};
  const canPrint=()=>!(window.claude&&window.claude.use)&&typeof window.print==='function';
  async function print(o){
    const land=o.w>o.h;let [pw,ph]=PAPER[o.paper]||PAPER.A4;if(land)[pw,ph]=[ph,pw];
    const m=o.margin==null?6:o.margin;let iw=pw-2*m,ih=iw*o.h/o.w;if(ih>ph-2*m){ih=ph-2*m;iw=ih*o.w/o.h}
    if(o.widthMM&&o.widthMM<iw){iw=o.widthMM;ih=iw*o.h/o.w}
    const msg=t=>o.msg&&o.msg(t);
    if(canPrint()){
      const url=URL.createObjectURL(new Blob([o.bytes],{type:o.mime||'image/jpeg'}));
      document.getElementById('tkPrint')?.remove();
      const box=document.createElement('div');box.id='tkPrint';const img=new Image();img.src=url;await img.decode();
      img.style.cssText=`width:${iw}mm;height:${ih}mm;display:block`;box.append(img);document.body.append(box);
      let st=document.getElementById('tkPrintStyle');if(!st){st=document.createElement('style');st.id='tkPrintStyle';document.head.append(st)}
      st.textContent=`#tkPrint{display:none}@media print{@page{size:${o.paper} ${land?'landscape':'portrait'};margin:0}html,body{background:#fff!important;margin:0!important;padding:0!important;min-height:0!important}body>*:not(#tkPrint){display:none!important}#tkPrint{display:flex!important;align-items:center;justify-content:center;width:${pw}mm;height:${ph-.5}mm;overflow:hidden}}`;
      const done=()=>{box.remove();URL.revokeObjectURL(url);removeEventListener('afterprint',done)};addEventListener('afterprint',done);
      msg('Opening the print dialog… For exact sizing, print at 100% / actual size.');
      await new Promise(r=>setTimeout(r,80));window.print();return 'print'}
    if(!window.jspdf)throw new Error('the PDF maker is still loading, try again in a moment');
    const doc=new window.jspdf.jsPDF({unit:'mm',format:o.paper.toLowerCase(),orientation:land?'landscape':'portrait',compress:true});
    doc.addImage(o.bytes,o.mime==='image/png'?'PNG':'JPEG',(pw-iw)/2,(ph-ih)/2,iw,ih);
    await o.save(o.name,doc.output('blob'));
    msg('Printing isn’t allowed inside Claude, so this is a print-ready '+o.paper+' PDF: open it and print at 100%.');return 'pdf'}
  return{print,canPrint}})();
