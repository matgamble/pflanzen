(()=>{
const key=s=>'giessen:'+s;
const load=s=>{try{const a=JSON.parse(localStorage.getItem(key(s)));return Array.isArray(a)?a:[]}catch(e){return[]}};
const save=(s,a)=>{try{localStorage.setItem(key(s),JSON.stringify(a));return true}catch(e){alert('Speichern nicht möglich. Bitte im normalen Browser öffnen (nicht privat).');return false}};
const fmt=t=>new Date(t).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const ago=t=>{const day=x=>new Date(x).setHours(0,0,0,0),n=Math.round((day(Date.now())-day(t))/864e5);return n===0?'heute':n===1?'gestern':'vor '+n+' Tagen'};
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const box=document.getElementById('giessen');
if(box){
  const s=box.dataset.plant,btn=el('button','💧 Gegossen'),last=el('p'),list=el('ul');
  const cal=el('a','📅 In Kalender eintragen');cal.target='_blank';cal.rel='noopener';
  const utc=t=>new Date(t).toISOString().replace(/[-:]|\.\d{3}/g,'');
  box.append(btn,last,cal,el('h2','Gießtagebuch'),list);
  const draw=()=>{const a=load(s);list.replaceChildren();
    last.textContent=a.length?'Zuletzt gegossen: '+ago(a[0]):'Noch kein Eintrag.';
    cal.hidden=!a.length;
    if(a.length)cal.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'💧 '+document.querySelector('h1').textContent+' gegossen',dates:utc(a[0])+'/'+utc(a[0]+9e5),details:location.href});
    a.forEach((t,i)=>{const li=el('li'),x=el('button','✕');li.append(el('span',fmt(t)),x);x.className='del';x.setAttribute('aria-label','Eintrag löschen');
      x.onclick=()=>{if(confirm('Eintrag löschen?')){const b=load(s);b.splice(i,1);if(save(s,b))draw()}};list.append(li)})};
  btn.onclick=()=>{const a=load(s);if(a.length&&Date.now()-a[0]<6e4)return;a.unshift(Date.now());if(save(s,a))draw()};
  draw();addEventListener('pageshow',draw);
}
const overview=()=>document.querySelectorAll('[data-last]').forEach(e=>{const a=load(e.dataset.last);e.textContent=a.length?'💧 '+ago(a[0]):'💧 noch nie'});
overview();addEventListener('pageshow',overview);
})();
