(()=>{
const box=document.getElementById('slideshow');if(!box)return;
const f=JSON.parse(box.dataset.fotos);let i=f.length-1;
const el=(t,x)=>{const e=document.createElement(t);if(x)e.textContent=x;return e};
const img=el('img');img.style.cssText='width:100%;border-radius:16px;touch-action:pan-y';img.alt=document.querySelector('h1').textContent;
const cap=el('p'),prev=el('button','‹'),next=el('button','›'),nav=el('div');
for(const b of [prev,next]){b.style.cssText='font-size:1.6rem;padding:4px 18px;border:0;border-radius:10px;background:#2f6b25;color:#fff';}
prev.setAttribute('aria-label','Vorheriges Foto');next.setAttribute('aria-label','Nächstes Foto');
nav.style.cssText='display:flex;justify-content:center;align-items:center;gap:16px';nav.append(prev,cap,next);
const show=n=>{i=(n+f.length)%f.length;img.src=f[i][0];cap.textContent=f[i][1]+'  ('+(i+1)+'/'+f.length+')'};
prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);
let x0=null;img.ontouchstart=e=>x0=e.touches[0].clientX;
img.ontouchend=e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>40)show(d<0?i+1:i-1)};
box.replaceChildren(img,nav);f.length<2&&nav.setAttribute('hidden','');show(i);
})();
