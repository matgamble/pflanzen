(()=>{
const names=[...document.querySelectorAll('[data-last]')].map(e=>e.dataset.last);
const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch(e){return[]}};
const nice=s=>s.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');
const fmt=t=>new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).replace(',','');
const btn=document.createElement('button');btn.textContent='📥 Einträge für Excel sichern';
btn.style.cssText='font-size:1.1rem;padding:12px 20px;border:0;border-radius:12px;background:#2f6b25;color:#fff';
btn.onclick=()=>{const rows=[];for(const s of names){read('giessen:'+s).forEach(t=>rows.push([t,nice(s),'Gegossen','']));read('standort:'+s).forEach(e=>rows.push([e.t,nice(s),'Standort',e.ort]))}
  if(!rows.length){alert('Noch keine Einträge vorhanden.');return}
  const csv='﻿'+['Pflanze;Art;Datum;Standort',...rows.sort((a,b)=>a[0]-b[0]).map(r=>[r[1],r[2],fmt(r[0]),r[3]].join(';'))].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='pflanzen-eintraege-'+new Date().toISOString().slice(0,10)+'.csv';document.body.append(a);a.click();a.remove()};
document.querySelector('h1').after(btn);
})();
