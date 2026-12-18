(()=>{
const ORTE=['Fenster Wohnzimmer','Fenster Esszimmer','Fenster Schlafzimmer','Growlight','Badezimmer','Wohnzimmer','Schlafzimmer'];const ANDERE='__andere__';
const key=s=>'standort:'+s;
const load=s=>{try{const a=JSON.parse(localStorage.getItem(key(s)));return Array.isArray(a)?a:[]}catch(e){return[]}};
const save=(s,a)=>{try{localStorage.setItem(key(s),JSON.stringify(a));return true}catch(e){alert('Speichern nicht möglich. Bitte im normalen Browser öffnen (nicht privat).');return false}};
const datum=t=>new Date(t).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'});
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const giessen=document.getElementById('giessen');
if(giessen){
  const s=giessen.dataset.plant,box=el('div'),label=el('label','📍 Standort '),sel=el('select'),seit=el('p'),titel=el('h2','Standort-Verlauf'),list=el('ul');
  box.id='standort';
  sel.append(new Option('Bitte wählen',''),...ORTE.map(o=>new Option(o,o)),new Option('✏️ Anderer Ort …',ANDERE));
  sel.style.cssText='font-size:1.1rem;padding:8px;border-radius:8px';
  list.style.cssText='list-style:none;padding:0';
  label.append(sel);box.append(label,seit,titel,list);giessen.before(box);
  const draw=()=>{const a=load(s);if(a.length&&!ORTE.includes(a[0].ort)){let o=[...sel.options].find(x=>x.dataset.custom);if(!o){o=new Option('','');o.dataset.custom=1;sel.insertBefore(o,sel.lastChild)}o.value=o.textContent=a[0].ort}sel.value=a.length?a[0].ort:'';seit.textContent=a.length?'Seit '+datum(a[0].t):'';titel.hidden=!a.length;list.replaceChildren();
    a.forEach((e,i)=>{const li=el('li',datum(e.t)+' · '+e.ort+' '),x=el('button','✕');x.setAttribute('aria-label','Eintrag löschen');x.style.cssText='background:none;border:0;color:#8a3b2a;padding:6px 12px';
      x.onclick=()=>{if(confirm('Eintrag löschen?')){const b=load(s);b.splice(i,1);if(save(s,b))draw()}};li.append(x);list.append(li)})};
  sel.onchange=()=>{if(sel.value===ANDERE){const v=(prompt('Eigener Standort:')||'').trim().slice(0,40);if(!v){draw();return}const a0=load(s);if(!a0.length||a0[0].ort!==v){a0.unshift({ort:v,t:Date.now()});save(s,a0)}draw();return}const a=load(s);if(sel.value&&(!a.length||a[0].ort!==sel.value)){a.unshift({ort:sel.value,t:Date.now()});save(s,a)}draw()};
  draw();addEventListener('pageshow',draw);
}
const overview=()=>document.querySelectorAll('[data-last]').forEach(e=>{let o=e.nextElementSibling;if(!o||!o.classList.contains('ort')){o=el('div');o.className='ort';e.after(o)}const a=load(e.dataset.last);o.textContent='📍 '+(a.length?a[0].ort:'noch offen')});
overview();addEventListener('pageshow',overview);
})();
