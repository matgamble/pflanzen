(()=>{
const names=[...document.querySelectorAll('[data-last]')].map(e=>e.dataset.last);
const slug=n=>n.trim().toLowerCase().replace(/ /g,'-');
const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch(e){return[]}};
const min=t=>Math.floor(t/6e4);
const input=document.createElement('input');input.type='file';input.accept='.csv,text/csv,text/comma-separated-values';input.hidden=true;
const btn=document.createElement('button');btn.textContent='📤 Sicherung einspielen';
btn.style.cssText='display:block;margin:12px auto;font-size:1.1rem;padding:12px 20px;border:2px solid #2f6b25;border-radius:12px;background:none;color:#2f6b25';
btn.onclick=()=>input.click();
input.onchange=async()=>{const f=input.files[0];if(!f)return;const text=(await f.text()).replace(/^﻿/,'');input.value='';
  let neu=0,skip=0;const data={};
  for(const line of text.split(/\r?\n/).slice(1).reverse()){if(!line.replace(/;/g,'').trim())continue;
    const [p,art,datum,ort='']=line.split(';').map(x=>x.trim()),s=slug(p||''),m=/^(\d{1,2})\.(\d{1,2})\.(\d{4}),? (\d{1,2}):(\d{2})/.exec(datum||'');
    const kind=art==='Gegossen'?'giessen':art==='Standort'&&ort?'standort':'';
    if(!names.includes(s)||!m||!kind){skip++;continue}
    const t=new Date(+m[3],m[2]-1,+m[1],+m[4],+m[5]).getTime(),k=kind+':'+s,a=data[k]||(data[k]=read(k));
    if(kind==='giessen'){if(!a.some(x=>min(x)===min(t))){a.push(t);neu++}}
    else if(!a.some(x=>min(x.t)===min(t)&&x.ort===ort)){a.push({ort,t});neu++}}
  try{for(const k in data)localStorage.setItem(k,JSON.stringify(data[k].sort((a,b)=>(b.t??b)-(a.t??a))))}catch(e){alert('Speichern nicht möglich.');return}
  alert(neu+' Einträge eingespielt.'+(skip?' '+skip+' Zeilen nicht erkannt.':''));location.reload()};
document.querySelector('h1').nextElementSibling.after(btn,input);
})();
