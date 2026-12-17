/* Bobin giriş animasyonları (anim.js)
   Uygulama açılışında, son günlerine girmiş film/dizi varsa oynar. index.html'i küçük tutmak için ayrı dosyadadır
   ve yalnızca animasyon oynayacağı zaman yüklenir (Cache Storage'da saklanır).
   Yeni animasyon eklemek: aşağıdaki gibi bir sahne tanımlayıp KH.reg('ad', {...}) ile kaydet; görselleri gorseller/ klasörüne koy.
   Sahne tanımı: sprite sayfası (sheet, cols×rows kare, her kare cw×ch px), saniyedeki kare (fps),
   afişin ruloya bindiği kareler (poster.boxes: kare -> [x0,y0,x1,y1,açı], kare içindeki px) ve liste panelinin zamanlaması. */
(function(){
'use strict';
if(window.KH) return;
const KH=window.KH={ v:1, scenes:{}, reg(id,def){ this.scenes[id]=def; }, cur:null };

/* ---------- Sahne: Halat çeken kahraman (64 kare) ---------- */
KH.reg('halat',{
  sheet:'gorseller/kh_sheet.webp', cols:8, rows:8, frames:64, cw:216, ch:256, fps:20,
  lead:300,            // ilk karenin başlama gecikmesi (ms) — o sırada arka plan kararır
  panelFrame:56, panelGap:150, tail:1400,   // liste paneli bu karede açılmaya başlar
  posterFrom:33,
  // afiş kutusu: kare -> [x0,y0,x1,y1,açı°] (kırpılmış kare koordinatları)
  boxes:{
    33:[95,92,157,113,-2.4],34:[94,98,157,135,-2.4],35:[94,104,156,146,-2.4],36:[95,113,158,152,-2.35],37:[95,116,158,154,-2.12],
    38:[95,119,159,160,-1.77],39:[97,120,160,167,-1.83],40:[98,122,163,176,-1.79],41:[98,121,163,178,-1.75],42:[100,122,165,183,-1.43],
    43:[101,122,166,188,-1.62],44:[101,123,167,193,-1.85],45:[102,123,168,198,-2.09],46:[103,123,169,200,-2.09],47:[104,123,170,202,-2.06],
    48:[106,123,173,203,-2.05],49:[105,123,172,203,-2.09],50:[108,122,174,203,-2.04],51:[111,121,176,203,-2.11],52:[113,119,179,201,-1.88],
    53:[117,113,184,198,-1.65],54:[121,105,186,193,-1.23],55:[124,101,189,192,-1.06],56:[125,100,191,192,-0.83],57:[125,99,191,191,-0.87],
    58:[126,97,192,190,-0.97],59:[127,97,194,189,-1.08],60:[128,95,195,188,-0.96],61:[129,95,196,188,-0.65],62:[130,94,197,188,-0.55],
    63:[132,93,199,187,-0.32],64:[133,93,199,187,-0.26]
  }
});

/* ---------- Yardımcılar ---------- */
const clamp=x=>Math.max(0,Math.min(1,x)), out3=x=>1-Math.pow(1-x,3);
const CACHE='bobin-gorseller-v1';
function h(tag,cls,txt){ const e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
const hue=s=>{ let n=0; s=String(s||''); for(let i=0;i<s.length;i++) n=(n*31+s.charCodeAt(i))%360; return n; };

// Sprite sayfası: önbellekte varsa oradan (internetsiz), yoksa indirip önbelleğe yazar. Olmazsa düz adresi döndürür.
KH.sheetURL=async function(def,net){
  const u=def.sheet;
  try{
    if('caches' in window&&window.URL&&URL.createObjectURL){
      const c=await caches.open(CACHE); let r=await c.match(u);
      if(!r&&net!==false&&navigator.onLine!==false){ const f=await fetch(u); if(f&&f.ok&&/^image\//.test(f.headers.get('content-type')||'')){ await c.put(u,f.clone()); r=f; } }
      if(r) return URL.createObjectURL(await r.blob());
    }
  }catch(e){}
  return u;
};
// Arka planda önbelleğe al (animasyon günü gelmeden hazır olsun)
KH.warm=async function(id){
  const def=KH.scenes[id||'halat']; if(!def) return false;
  try{
    if(!('caches' in window)||navigator.onLine===false) return false;
    const c=await caches.open(CACHE); if(await c.match(def.sheet)) return true;
    const f=await fetch(def.sheet);
    if(f&&f.ok&&/^image\//.test(f.headers.get('content-type')||'')){ await c.put(def.sheet,f.clone()); return true; }
  }catch(e){}
  return false;
};

let css=false;
function addCss(){
  if(css) return; css=true;
  const s=document.createElement('style');
  s.textContent=`
#khIntro{position:fixed;inset:0;z-index:1200;overflow:hidden;color:var(--text,#ede4d3);font-family:var(--font,'DM Sans',sans-serif);touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#khIntro .kh-dim{position:absolute;inset:0;background:#06080d;opacity:0}
#khIntro .kh-st{position:absolute;left:50%;top:0;height:100%;transform:translateX(-50%)}
#khIntro .kh-sp{position:absolute;top:0;overflow:hidden;opacity:0}
#khIntro .kh-sp img{position:absolute;left:0;top:0;max-width:none;will-change:transform;-webkit-user-drag:none;user-select:none}
#khIntro .kh-ov{position:absolute;left:0;top:0;overflow:hidden;background:#1c2838;opacity:0;pointer-events:none;border:0;padding:0;margin:0;cursor:pointer}
#khIntro .kh-ov.on{pointer-events:auto}
#khIntro .kh-pf{position:absolute;left:0;top:0;width:100%;aspect-ratio:2/3;transition:opacity .22s}
#khIntro .kh-pf img{width:100%;height:100%;object-fit:cover;display:block}
#khIntro .kh-ph{width:100%;height:100%;box-sizing:border-box;display:flex;align-items:flex-end;justify-content:center;padding:0 6px 10%;text-align:center;font-family:var(--fd,'Bebas Neue',sans-serif);letter-spacing:.03em;line-height:1.05;color:#fff;font-size:15px}
#khIntro .kh-pn{position:absolute;left:0;right:0;display:flex;flex-direction:column;border-radius:22px 22px 0 0;background:rgba(22,18,16,.97);border-top:1px solid var(--cb,rgba(237,228,211,.09));box-shadow:0 -10px 40px rgba(0,0,0,.5);will-change:transform}
#khIntro .kh-hd{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px 4px 18px;min-height:60px;box-sizing:border-box}
#khIntro .kh-hd h2{margin:0;font-family:var(--fd,'Bebas Neue',sans-serif);font-weight:400;font-size:26px;letter-spacing:.05em;line-height:1.1;color:var(--text,#ede4d3)}
#khIntro .kh-hd p{margin:1px 0 0;font-size:12px;line-height:1.3;color:var(--text2,#a89a83)}
#khIntro .kh-cl{flex:none;min-width:88px;height:44px;padding:0 20px;border-radius:22px;border:0;background:var(--a,#d4a24e);color:#17110a;font:600 15px var(--font,'DM Sans',sans-serif);cursor:pointer}
#khIntro .kh-ls{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 12px calc(env(safe-area-inset-bottom,0px) + 14px)}
#khIntro .kh-cd{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;width:100%;min-height:76px;box-sizing:border-box;padding:7px 12px;margin:0 0 8px;border-radius:12px;background:rgba(237,228,211,.06);border:1px solid rgba(237,228,211,.16);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:border-color .25s}
#khIntro .kh-cd.on{border-color:var(--a,#d4a24e)}
#khIntro .kh-th{width:44px;height:62px;border-radius:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:22px}
#khIntro .kh-th img{width:100%;height:100%;object-fit:cover;display:block}
#khIntro .kh-tx{min-width:0}
#khIntro .kh-tx b{display:block;font-size:15px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#khIntro .kh-tx i{display:block;margin-top:3px;font-style:normal;font-size:12px;line-height:1.3;color:var(--text2,#a89a83)}
#khIntro .kh-dy{display:flex;flex-direction:column;align-items:flex-end;gap:4px}
#khIntro .kh-dy u{text-decoration:none;display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:11px;background:var(--a,#d4a24e);color:#17110a;font-size:12px;font-weight:700}
#khIntro .kh-dy em{font-style:normal;font-size:11px;color:var(--text2,#a89a83)}
#khIntro .kh-sk{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;min-width:64px;height:44px;padding:0 16px;border-radius:22px;border:1px solid rgba(255,255,255,.55);background:rgba(10,12,18,.6);color:#fff;font:500 14px var(--font,'DM Sans',sans-serif);cursor:pointer}
#khIntro button:focus-visible{outline:3px solid var(--a2,#e8bc6e);outline-offset:2px}
`;
  document.head.appendChild(s);
}

/* ---------- Oynatıcı ---------- */
// items: [{id,title,poster,emoji,color,days,sub,date}]  opts: {scene,title,sub,onOpen(id),onClose()}
KH.play=async function(items,opts){
  opts=opts||{};
  if(KH.cur||!items||!items.length) return false;
  const def=KH.scenes[opts.scene||'halat']; if(!def) return false;
  KH.cur=true;
  const reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  // 1) sprite sayfası hazır olsun (en fazla ~8 sn); olmazsa hiç oynatma
  let url, ok=false;
  const img=new Image();
  try{
    url=await Promise.race([KH.sheetURL(def,true),new Promise(r=>setTimeout(()=>r(def.sheet),8000))]);
    ok=await Promise.race([new Promise(r=>{ img.onload=()=>r(true); img.onerror=()=>r(false); img.src=url; }),new Promise(r=>setTimeout(()=>r(false),8000))]);
  }catch(e){ ok=false; }
  if(!ok){ KH.cur=null; return false; }
  try{ if(img.decode) await img.decode(); }catch(e){}
  addCss();

  // 2) DOM
  const root=h('div'); root.id='khIntro'; root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true'); root.setAttribute('aria-label',opts.title||'Son günler');
  const dim=h('div','kh-dim'), st=h('div','kh-st'), sp=h('div','kh-sp');
  img.alt=''; img.draggable=false; sp.appendChild(img);
  const ov=h('button','kh-ov'); ov.type='button'; ov.setAttribute('aria-label','Detayı aç');
  const pf=h('div','kh-pf'); ov.appendChild(pf);
  const pn=h('div','kh-pn'), hd=h('div','kh-hd'), hw=h('div'), ttl=h('h2',null,opts.title||'Son günler'), cnt=h('p',null,items.length+' yapım yaklaşıyor');
  hw.appendChild(ttl); hw.appendChild(cnt);
  const cl=h('button','kh-cl','Kapat'); cl.type='button'; cl.style.opacity='0'; cl.style.pointerEvents='none';
  hd.appendChild(hw); hd.appendChild(cl);
  const ls=h('div','kh-ls'); const cards=[];
  items.forEach((it,i)=>{
    const c=h('button','kh-cd'); c.type='button'; c.style.opacity='0'; c.setAttribute('aria-label',it.title+', '+(it.dayText||'')+'. Detayını aç');
    const th=h('span','kh-th'); fillPoster(th,it,false);
    const tx=h('span','kh-tx'); tx.appendChild(h('b',null,it.title)); if(it.sub) tx.appendChild(h('i',null,it.sub));
    const dy=h('span','kh-dy'); dy.appendChild(h('u',null,it.dayText||'')); if(it.date) dy.appendChild(h('em',null,it.date));
    c.appendChild(th); c.appendChild(tx); c.appendChild(dy);
    c.onclick=()=>{ close(); try{ opts.onOpen&&opts.onOpen(it.id); }catch(e){} };
    ls.appendChild(c); cards.push(c);
  });
  pn.appendChild(hd); pn.appendChild(ls);
  const sk=h('button','kh-sk','Atla'); sk.type='button'; sk.setAttribute('aria-label','Animasyonu atla');
  st.appendChild(sp); st.appendChild(ov); st.appendChild(pn); st.appendChild(sk);
  root.appendChild(dim); root.appendChild(st);
  document.body.appendChild(root);
  const prevOv=document.documentElement.style.overflow; document.documentElement.style.overflow='hidden';
  const prevFocus=document.activeElement;

  function fillPoster(el,it,big){
    el.textContent='';
    const fb=()=>{ el.textContent=''; const p=h('div','kh-ph'); p.style.background='hsl('+hue(it.title)+' 32% 26%)'; if(big){ p.textContent=it.title; } else { p.style.fontSize='22px'; p.style.padding='0'; p.style.alignItems='center'; p.textContent=it.emoji||'🎬'; } el.appendChild(p); };
    if(it.poster){ const im=new Image(); im.alt=''; im.decoding='async'; im.onerror=fb; im.src=it.poster; el.appendChild(im); } else fb();
  }

  // 3) ölçüler
  const T0=def.lead, panelStart=T0+def.panelFrame*1000/def.fps+def.panelGap, END=panelStart+def.tail;
  let S=1, offX=0, panelH=300, lastT=0;
  function layout(){
    const vw=window.innerWidth, vh=window.innerHeight, W=Math.min(vw,460);
    S=Math.max(0.9,Math.min(W*0.94/def.cw,vh*0.52/def.ch));
    const sw=def.cw*S, sh=def.ch*S; offX=(W-sw)/2;
    st.style.width=W+'px';
    sp.style.cssText='left:'+offX+'px;width:'+sw+'px;height:'+sh+'px;opacity:'+sp.style.opacity;
    img.style.width=def.cols*def.cw*S+'px'; img.style.height=def.rows*def.ch*S+'px';
    const top=Math.round(sh-12); panelH=Math.max(220,vh-top);
    pn.style.top=top+'px'; pn.style.height=panelH+'px';
    draw(lastT);
  }
  let curFi=-1, curI=0;
  function draw(t){
    lastT=t;
    const seg=(a,b)=>clamp((t-a)/(b-a));
    dim.style.opacity=(0.86*out3(seg(0,350))).toFixed(3);
    sp.style.opacity=seg(0,T0).toFixed(2);
    const raw=Math.floor((t-T0)*def.fps/1000)+1, fi=Math.max(1,Math.min(def.frames,raw));
    const col=(fi-1)%def.cols, row=Math.floor((fi-1)/def.cols);
    img.style.transform='translate3d('+(-col*def.cw*S).toFixed(1)+'px,'+(-row*def.ch*S).toFixed(1)+'px,0)';
    const b=def.boxes[fi];
    if(b&&raw>=def.posterFrom){
      ov.style.opacity='1';
      ov.style.left=(b[0]*S+offX-1).toFixed(1)+'px'; ov.style.top=(b[1]*S-1).toFixed(1)+'px';
      ov.style.width=((b[2]-b[0])*S+2).toFixed(1)+'px'; ov.style.height=((b[3]-b[1])*S+2).toFixed(1)+'px';
      ov.style.transform='rotate('+b[4]+'deg)';
      if(curFi<0){ fillPoster(pf,items[curI],true); }
      curFi=fi;
    } else ov.style.opacity='0';
    const pp=out3(seg(panelStart,panelStart+600));
    pn.style.transform='translateY('+((1-pp)*(panelH+16)).toFixed(1)+'px)';
    cards.forEach((c,i)=>{ const p=out3(seg(panelStart+250+Math.min(i,5)*170,panelStart+250+Math.min(i,5)*170+420)); c.style.opacity=p.toFixed(2); c.style.transform='translateY('+((1-p)*14).toFixed(1)+'px)'; });
    const kp=seg(panelStart+500,panelStart+800);
    cl.style.opacity=kp.toFixed(2); cl.style.pointerEvents=kp>0.5?'auto':'none';
    sk.style.visibility=t>=panelStart+300?'hidden':'visible';
    ov.classList.toggle('on',t>=END);
  }

  // 4) zaman çizgisi
  let t0=performance.now()-(reduce?END:0), raf=0, done=false, cycT=0, closed=false;
  function finish(){
    if(done) return; done=true;
    try{ cl.focus({preventScroll:true}); }catch(e){}
    if(items.length>1&&!reduce){
      cards[0].classList.add('on');
      cycT=setInterval(()=>{
        curI=(curI+1)%items.length;
        pf.style.opacity='0';
        setTimeout(()=>{ if(closed) return; fillPoster(pf,items[curI],true); pf.style.opacity='1'; },230);
        cards.forEach((c,i)=>c.classList.toggle('on',i===curI));
      },2800);
    }
  }
  function loop(now){
    if(closed) return;
    const t=Math.min(END,now-t0);
    draw(t);
    if(t>=END){ finish(); return; }
    raf=requestAnimationFrame(loop);
  }
  function skip(){ if(done||closed) return; t0=performance.now()-END; }
  function close(){
    if(closed) return; closed=true;
    cancelAnimationFrame(raf); clearInterval(cycT);
    window.removeEventListener('resize',layout); document.removeEventListener('keydown',onKey,true);
    root.style.transition='opacity .2s'; root.style.opacity='0';
    setTimeout(()=>{ root.remove(); document.documentElement.style.overflow=prevOv; KH.cur=null; try{ prevFocus&&prevFocus.focus&&prevFocus.focus({preventScroll:true}); }catch(e){} try{ opts.onClose&&opts.onClose(); }catch(e){} },210);
  }
  function onKey(e){
    if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); if(done) close(); else skip(); return; }
    if(e.key==='Tab'){
      const f=[...root.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&getComputedStyle(b).pointerEvents!=='none'&&getComputedStyle(b).visibility!=='hidden');
      if(!f.length){ e.preventDefault(); return; }
      const i=f.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){ e.preventDefault(); f[f.length-1].focus(); }
      else if(!e.shiftKey&&(i===-1||i===f.length-1)){ e.preventDefault(); f[0].focus(); }
    }
  }
  sk.onclick=skip; cl.onclick=close;
  ov.onclick=()=>{ close(); try{ opts.onOpen&&opts.onOpen(items[curI].id); }catch(e){} };
  st.addEventListener('click',e=>{ if(!done&&e.target!==sk) skip(); });
  dim.addEventListener('click',()=>{ if(!done) skip(); else close(); });
  window.addEventListener('resize',layout); document.addEventListener('keydown',onKey,true);
  layout();
  if(!reduce){ try{ sk.focus({preventScroll:true}); }catch(e){} }
  t0=performance.now(); if(reduce) t0-=END;
  raf=requestAnimationFrame(loop);
  KH.close=close; KH.skip=skip; KH._st=()=>({done,closed,t:lastT,END,panelStart,fi:curFi,cur:curI});
  return true;
};
})();
//# khEnd
