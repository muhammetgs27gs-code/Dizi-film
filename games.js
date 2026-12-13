// Bobin — Oyunlar: tüm oyun kodu ve CSS'i (index.html tarafından oyunlar ilk açıldığında yüklenir).
// index.html ile BİRLİKTE yüklenmeli; bu dosya değişirse index.html içindeki GM_VER güncellenmelidir.
(()=>{ const st=document.createElement('style'); st.id='gamesCss'; st.textContent=String.raw`/* ===== OYUNLAR: Bu mu, O mu? ===== */
.gm-hero{display:flex;gap:16px;align-items:center;padding:18px;border-radius:20px;background:linear-gradient(135deg,rgba(212,162,78,.18),rgba(212,162,78,.04));border:1px solid rgba(212,162,78,.3);margin-bottom:6px;}
.gm-hero-ico{font-size:44px;line-height:1;flex-shrink:0;}
.gm-hero h2{font-family:var(--fd);font-size:26px;margin:0 0 4px;letter-spacing:.5px;font-weight:400;}
.gm-hero p{font-size:12.5px;color:var(--text2);line-height:1.55;margin:0;}
.gm-lbl{font-size:12px;font-weight:700;color:var(--text2);margin:18px 0 8px;letter-spacing:.3px;}
.gm-chips{display:flex;gap:8px;flex-wrap:wrap;}
.gm-chips .mv-filter-btn:disabled{opacity:.3;cursor:not-allowed;}
.gm-info-line{margin:16px 0 14px;font-size:12.5px;color:var(--text2);line-height:1.55;}
.gm-start{width:100%;padding:14px;font-size:15px;font-weight:800;border-radius:14px;}
.gm-start:disabled{opacity:.4;cursor:not-allowed;}
.gm-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;}
.gm-round{font-family:var(--fd);font-size:28px;letter-spacing:1.4px;line-height:1;color:var(--a);}
.gm-count{font-size:12px;color:var(--text2);margin-top:4px;}
.gm-tools{display:flex;gap:8px;flex-shrink:0;}
.gm-bar{height:5px;border-radius:5px;background:var(--bg3);overflow:hidden;margin-bottom:18px;}
.gm-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--a),var(--a2));border-radius:5px;transition:width .4s;}
.gm-arena{position:relative;display:flex;gap:14px;justify-content:center;align-items:stretch;animation:gmIn .32s ease both;}
@keyframes gmIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}
.gm-card,.gm-champ{--gm-acc:var(--a);position:relative;overflow:hidden;isolation:isolate;box-sizing:border-box;aspect-ratio:2/3;border-radius:20px;border:1px solid rgba(255,255,255,.1);border-top:4px solid var(--gm-acc);padding:0;color:#fff;cursor:pointer;background:#000;text-align:left;font-family:inherit;box-shadow:0 10px 30px rgba(0,0,0,.5);-webkit-tap-highlight-color:transparent;}
.gm-card{flex:1 1 0;min-width:0;max-width:340px;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .3s,box-shadow .25s;}
@media (hover:hover){.gm-card:hover{transform:translateY(-6px) scale(1.015);box-shadow:0 16px 40px rgba(0,0,0,.6);}}
.gm-card .mv-poster-img,.gm-champ .mv-poster-img{z-index:0;}
.gm-card.win{transform:scale(1.05);box-shadow:0 0 0 3px var(--gm-acc),0 0 40px var(--gm-acc);z-index:3;}
.gm-card.lose{opacity:.2;transform:scale(.94);}
.gm-emoji{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:84px;opacity:.35;z-index:0;}
.gm-scrim{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,transparent 30%,rgba(0,0,0,.55) 62%,rgba(0,0,0,.94) 100%);}
.gm-badge{position:absolute;top:10px;left:10px;z-index:2;font-size:9.5px;font-weight:800;letter-spacing:1px;padding:3px 9px;border-radius:20px;background:rgba(0,0,0,.5);}
.gm-info{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:14px 14px 16px;}
.gm-title{font-family:var(--fd);font-size:26px;line-height:1.05;letter-spacing:.4px;text-shadow:0 2px 10px rgba(0,0,0,.85);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}
.gm-meta{margin-top:5px;font-size:11.5px;font-weight:600;opacity:.85;}
.gm-vs{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-size:20px;letter-spacing:1px;color:#fff;background:linear-gradient(135deg,var(--a),var(--a2));box-shadow:0 0 0 5px var(--bg),0 6px 20px rgba(0,0,0,.6);pointer-events:none;}
.gm-hint{text-align:center;font-size:11.5px;color:var(--text3);margin-top:18px;}
.gm-result{display:flex;flex-direction:column;align-items:center;text-align:center;}
.gm-crown{font-family:var(--fd);font-size:32px;letter-spacing:2px;color:var(--a);margin:4px 0 14px;text-shadow:0 0 24px rgba(212,162,78,.5);}
.gm-champ{width:min(300px,72vw);animation:gmGlow 2.4s ease-in-out infinite alternate;}
@keyframes gmGlow{from{box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 0 0 var(--gm-acc);}to{box-shadow:0 10px 40px rgba(0,0,0,.5),0 0 34px 2px var(--gm-acc);}}
@media (prefers-reduced-motion:reduce){.gm-champ{animation:none;}.gm-arena{animation:none;}}
.gm-actions{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:22px 0 4px;}
.gm-rank{width:100%;max-width:680px;display:flex;flex-direction:column;gap:8px;text-align:left;}
.gm-rrow{--cd-acc:var(--a);display:flex;align-items:center;gap:12px;padding:8px 14px 8px 8px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);border-left:3px solid var(--cd-acc);cursor:pointer;}
.gm-rrow:first-child{border-color:var(--a);background:rgba(212,162,78,.08);}
.gm-rn{width:30px;text-align:center;font-family:var(--fd);font-size:22px;color:var(--text2);flex-shrink:0;}
.gm-rrow:first-child .gm-rn{color:var(--a);}
@media (max-width:520px){
  .gm-arena{gap:10px;}
  .gm-card{border-radius:16px;}
  .gm-title{font-size:19px;}
  .gm-info{padding:10px 10px 12px;}
  .gm-badge{font-size:8.5px;top:8px;left:8px;padding:2px 7px;}
  .gm-vs{width:44px;height:44px;font-size:16px;box-shadow:0 0 0 4px var(--bg),0 6px 20px rgba(0,0,0,.6);}
  .gm-round{font-size:24px;}
  #gamesPageBody{padding:10px 14px 60px!important;}
}

/* ===== OYUNLAR: oyun seçim ekranı + Tier Listesi ===== */
.gm-hub-t{font-family:var(--fd);font-size:22px;letter-spacing:.6px;margin:2px 0 12px;}
.gm-gcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;}
.gm-gcard{--g:212,162,78;display:flex;gap:16px;align-items:center;text-align:left;padding:20px;border-radius:20px;border:1px solid rgba(var(--g),.38);background:linear-gradient(135deg,rgba(var(--g),.2),rgba(var(--g),.04));color:var(--text);cursor:pointer;font-family:inherit;transition:transform .2s,border-color .2s;-webkit-tap-highlight-color:transparent;}
@media (hover:hover){.gm-gcard:hover{transform:translateY(-3px);border-color:rgba(var(--g),.85);}}
.gm-gico{font-size:46px;line-height:1;flex-shrink:0;}
.gm-gtxt{min-width:0;}
.gm-gtxt h3{font-family:var(--fd);font-size:25px;font-weight:400;letter-spacing:.5px;margin:0 0 4px;}
.gm-gtxt p{font-size:12.5px;color:var(--text2);line-height:1.5;margin:0 0 10px;}
.gm-gtag{display:inline-block;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;background:rgba(var(--g),.2);color:rgb(var(--g));}
.gm-gtag.live{background:rgba(76,183,130,.2);color:#4cb782;}
.mv-hbtn.on{border-color:var(--a);color:var(--a);background:rgba(212,162,78,.12);}
.mv-hbtn.danger{color:#e5484d;}
/* yeni liste formu + şablon düğmeleri */
.gt-new{padding:16px;border-radius:16px;border:1px solid rgba(212,162,78,.35);background:var(--bg2);margin:16px 0 4px;}
.gt-tpls{display:flex;flex-wrap:wrap;gap:8px;}
.gt-tpl{display:flex;flex-direction:column;gap:5px;align-items:flex-start;padding:9px 12px;border-radius:12px;border:1px solid var(--cb);background:var(--bg3);color:var(--text);cursor:pointer;font-family:var(--font);text-align:left;min-width:112px;-webkit-tap-highlight-color:transparent;}
.gt-tpl.on{border-color:var(--a);background:rgba(212,162,78,.12);}
.gt-tpl b{font-size:12.5px;}
.gt-tpl small{font-size:10.5px;color:var(--text3);}
.gt-tstripes{display:flex;width:100%;height:10px;border-radius:5px;overflow:hidden;gap:1px;}
.gt-tstripes i{flex:1;display:block;}
/* kayıtlı listeler */
.gt-lcards{display:flex;flex-direction:column;gap:10px;}
.gt-lcard{display:flex;align-items:stretch;border-radius:16px;overflow:hidden;background:var(--bg2);border:1px solid var(--cb);cursor:pointer;-webkit-tap-highlight-color:transparent;}
@media (hover:hover){.gt-lcard:hover{border-color:var(--a);}}
.gt-lstripes{width:9px;display:flex;flex-direction:column;flex-shrink:0;}
.gt-lstripes i{flex:1;display:block;}
.gt-lbody{flex:1;min-width:0;padding:12px 14px;}
.gt-lname{font-family:var(--fd);font-size:21px;letter-spacing:.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.gt-lmeta{font-size:11.5px;color:var(--text2);margin-top:3px;}
.gt-minis{display:flex;gap:4px;margin-top:9px;overflow:hidden;}
.gt-mini{position:relative;overflow:hidden;width:34px;height:51px;flex-shrink:0;border-radius:5px;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:15px;}
.gt-lact{display:flex;flex-direction:column;justify-content:center;gap:6px;padding:8px 10px;}
.gt-ib{width:34px;height:34px;border-radius:9px;border:1px solid var(--cb);background:var(--card);color:var(--text);cursor:pointer;font-size:13px;font-family:var(--font);-webkit-tap-highlight-color:transparent;}
.gt-ib.del:hover{border-color:#e5484d;}
.gt-ib:disabled{opacity:.3;cursor:not-allowed;}
/* tahta */
.gt-board{--gt-w:78px;}
.gt-top{display:flex;align-items:center;gap:12px;margin-bottom:10px;}
.gt-name{flex:1;min-width:0;font-family:var(--fd);font-size:20px;letter-spacing:.4px;padding:7px 12px;}
.gt-progwrap{display:flex;align-items:center;gap:8px;flex-shrink:0;font-size:12px;color:var(--text2);}
.gt-prog{width:90px;height:5px;border-radius:5px;background:var(--bg3);overflow:hidden;}
.gt-prog i{display:block;height:100%;background:linear-gradient(90deg,var(--a),var(--a2));transition:width .3s;}
.gt-tools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;}
.gt-hint{font-size:12px;color:var(--text2);line-height:1.55;padding:9px 12px;border-radius:10px;background:var(--bg2);border:1px dashed var(--cb);margin-bottom:12px;}
.gt-rows{border-radius:14px;overflow:hidden;border:1px solid var(--cb);}
.gt-row{display:flex;align-items:stretch;border-bottom:2px solid var(--bg);background:var(--bg2);min-height:calc(var(--gt-w)*1.5 + 14px);}
.gt-row:last-child{border-bottom:0;}
.gt-row.over{background:rgba(212,162,78,.16);}
.gt-lbl{width:100px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:8px 6px;text-align:center;font-weight:800;font-size:15px;line-height:1.15;word-break:break-word;}
.gt-lbl small{font-size:10px;font-weight:700;opacity:.65;}
.gt-drop{flex:1;min-width:0;display:flex;flex-wrap:wrap;align-content:flex-start;gap:6px;padding:6px 8px;}
.gt-empty{align-self:center;font-size:11.5px;color:var(--text3);padding:0 6px;}
.gt-item{position:relative;width:var(--gt-w);flex:0 0 auto;cursor:grab;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;}
.gt-poster{position:relative;overflow:hidden;aspect-ratio:2/3;border-radius:7px;border:1px solid rgba(255,255,255,.12);background:#000;}
.gt-poster .mv-poster-img{z-index:1;}
.gt-item img{pointer-events:none;-webkit-user-drag:none;}
.gt-fb{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:4px;text-align:center;}
.gt-fb span{font-size:22px;line-height:1;}
.gt-fb em{font-style:normal;font-size:9px;line-height:1.15;font-weight:700;color:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;word-break:break-word;}
.gt-cap{display:none;margin-top:3px;font-size:9.5px;line-height:1.2;height:2.4em;color:var(--text2);text-align:center;overflow:hidden;word-break:break-word;}
.gt-board.titles .gt-cap{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;}
.gt-item.sel .gt-poster{outline:3px solid var(--a);outline-offset:1px;box-shadow:0 0 14px rgba(212,162,78,.65);}
.gt-item.gt-dragging{opacity:.28;}
.gt-item.gt-before::before,.gt-item.gt-after::after{content:'';position:absolute;top:0;height:calc(var(--gt-w)*1.5);width:3px;border-radius:2px;background:var(--a);z-index:3;}
.gt-item.gt-before::before{left:-5px;}
.gt-item.gt-after::after{right:-5px;}
.gt-ghost{position:fixed;left:0;top:0;z-index:1500;pointer-events:none;opacity:.95;will-change:transform;}
.gt-ghost .gt-poster{box-shadow:0 14px 30px rgba(0,0,0,.65);}
.gt-ghost .gt-cap{display:none!important;}
body.gt-dragmode,body.gt-dragmode *{cursor:grabbing!important;user-select:none;-webkit-user-select:none;}
/* havuz */
.gt-poolwrap{margin-top:22px;}
.gt-poolhead{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap;}
.gt-pooltitle{font-family:var(--fd);font-size:22px;letter-spacing:.6px;flex-shrink:0;}
.gt-pcount{font-family:var(--font);font-size:12px;color:var(--text2);margin-left:8px;letter-spacing:0;}
.gt-search{flex:1;min-width:140px;}
.gt-filt{padding:2px 14px 14px;border:1px solid var(--cb);border-radius:14px;background:var(--bg2);margin-bottom:10px;}
.gt-pool{display:flex;flex-wrap:wrap;gap:8px 6px;align-content:flex-start;padding:10px;min-height:110px;border:2px dashed var(--cb);border-radius:14px;transition:border-color .15s,background .15s;}
.gt-pool.over{border-color:var(--a);background:rgba(212,162,78,.08);}
.gt-pool-msg{width:100%;text-align:center;color:var(--text2);font-size:13px;padding:26px 10px;line-height:1.6;}
/* alt çubuk (seçili içerik) */
#gtBarWrap{position:sticky;bottom:0;z-index:60;display:none;}
.gt-bar{background:var(--bg2);border-top:3px solid var(--ic,var(--a));box-shadow:0 -10px 30px rgba(0,0,0,.45);}
.gt-bar-in{max-width:1100px;margin:0 auto;padding:10px 26px 12px;}
.gt-bar-top{display:flex;align-items:center;gap:10px;}
.gt-bar-poster{position:relative;overflow:hidden;width:40px;height:60px;border-radius:7px;flex-shrink:0;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:22px;}
.gt-bar-info{flex:1;min-width:0;}
.gt-bar-title{font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.gt-bar-sub{font-size:11.5px;color:var(--text2);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.gt-bar-tiers{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;}
.gt-tb{min-width:44px;padding:10px 14px;border-radius:10px;border:2px solid transparent;font-family:var(--font);font-size:13.5px;font-weight:800;cursor:pointer;line-height:1;-webkit-tap-highlight-color:transparent;}
.gt-tb.cur{border-color:#fff;opacity:.5;}
.gt-tbk{display:none;font-size:9.5px;opacity:.6;margin-right:6px;}
@media (hover:hover){.gt-tbk{display:inline;} .gt-tb:hover{filter:brightness(1.12);}}
/* kademe düzenleyici */
.gt-editor{padding:14px 16px 16px;border-radius:16px;border:1px solid rgba(212,162,78,.35);background:var(--bg2);margin-bottom:14px;}
.gt-ed-head{display:flex;justify-content:space-between;align-items:center;gap:10px;}
.gt-ed-head b{font-family:var(--fd);font-size:20px;font-weight:400;letter-spacing:.5px;display:block;}
.gt-ed-head span{font-size:11.5px;color:var(--text2);}
.gt-ed-lbl{font-size:12px;font-weight:700;color:var(--text2);margin:14px 0 8px;}
.gt-ed-rows{display:flex;flex-direction:column;gap:8px;}
.gt-ed-row{border-radius:12px;background:var(--bg3);padding:8px;}
.gt-ed-line{display:flex;align-items:center;gap:8px;}
.gt-ed-line .inp{flex:1;min-width:0;}
.gt-sw{width:44px;height:38px;border-radius:9px;border:2px solid rgba(255,255,255,.2);cursor:pointer;font-size:15px;flex-shrink:0;padding:0;}
.gt-ed-btns{display:flex;gap:4px;flex-shrink:0;}
.gt-pal{display:flex;flex-wrap:wrap;gap:8px;padding:10px 4px 4px;}
.gt-dot{width:28px;height:28px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;position:relative;display:inline-block;}
.gt-dot.on{border-color:#fff;box-shadow:0 0 0 2px var(--a);}
.gt-dot.custom{background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);overflow:hidden;}
.gt-dot.custom input{position:absolute;inset:-8px;width:44px;height:44px;opacity:0;cursor:pointer;}
.gt-ed-add{width:100%;margin-top:10px;}
@media (max-width:900px){.gt-board{--gt-w:66px;}}
@media (max-width:520px){
  .gt-board{--gt-w:52px;}
  .gt-lbl{width:64px;font-size:12.5px;padding:6px 4px;}
  .gt-drop{padding:6px;}
  .gt-top{flex-wrap:wrap;}
  .gt-progwrap{width:100%;}
  .gt-prog{flex:1;width:auto;}
  .gt-hide-sm{display:none;}
  .gt-tools .mv-hbtn,.gt-bar-top .mv-hbtn{padding:8px 11px;}
  .gt-bar-in{padding:8px 14px 10px;}
  .gt-pooltitle{font-size:20px;}
  .gm-gcard{padding:16px;}
  .gm-gico{font-size:38px;}
}

/* ===== OYUNLAR: TMDB kaynağı + kriter oluşturucu ===== */
.gs-seg{display:flex;gap:6px;padding:4px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);margin:14px 0 4px;}
.gs-seg button{flex:1;padding:10px 8px;border-radius:10px;border:0;background:transparent;color:var(--text2);font-family:var(--font);font-size:13px;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent;}
.gs-seg button.on{background:linear-gradient(135deg,var(--a),var(--a2));color:#fff;}
.gs-panel{margin-top:8px;padding:2px 16px 16px;border-radius:16px;border:1px solid var(--cb);background:var(--bg2);}
.gs-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;}
.gs-title{font-family:var(--fd);font-size:20px;letter-spacing:.5px;}
.gs-reset{border:0;background:transparent;color:var(--text2);cursor:pointer;font-family:var(--font);font-size:12px;padding:6px;}
.gs-hint{font-weight:500;color:var(--text3);font-size:11px;letter-spacing:0;}
.gs-small .mv-filter-btn{font-size:11.5px;padding:4px 10px;}
.gs-note{margin-top:12px;padding:9px 12px;border-radius:10px;background:rgba(212,162,78,.1);border:1px dashed rgba(212,162,78,.4);font-size:11.5px;line-height:1.5;color:var(--text2);}
.gs-yin{display:flex;align-items:center;gap:8px;margin-top:8px;max-width:360px;}
.gs-yin .inp{flex:1;min-width:0;}
.gs-sel{display:inline-flex;align-items:center;gap:8px;padding:5px 6px 5px 12px;border-radius:20px;border:1px solid var(--a);background:rgba(212,162,78,.12);color:var(--a);font-size:12px;font-weight:700;}
.gs-sel button{width:20px;height:20px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:inherit;cursor:pointer;font-size:10px;line-height:1;padding:0;}
.gs-sbox{margin-top:8px;}
.gs-res{display:flex;flex-direction:column;gap:4px;margin-top:6px;}
.gs-resrow{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 12px;border-radius:10px;border:1px solid var(--cb);background:var(--bg3);color:var(--text);cursor:pointer;font-family:var(--font);text-align:left;}
.gs-resrow b{font-size:13px;}
.gs-resrow small{font-size:11px;color:var(--text2);}
.gs-morebtn{width:100%;margin-top:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--cb);background:var(--bg3);color:var(--text);cursor:pointer;font-family:var(--font);font-size:13px;font-weight:700;text-align:left;display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;}
.gs-morebtn small{font-weight:500;color:var(--text3);font-size:11px;}
.gs-morebtn.on{border-color:var(--a);}
.gs-more{padding:0 2px 4px;}
.gs-off{opacity:.38;pointer-events:none;}
.gs-count{margin-top:16px;padding:10px 12px;border-radius:12px;background:rgba(76,183,130,.1);border:1px solid rgba(76,183,130,.35);font-size:12.5px;line-height:1.5;color:var(--text2);}
.gs-count b{color:var(--text);}
.gs-count.bad{background:rgba(229,72,77,.1);border-color:rgba(229,72,77,.4);}
.gs-sum{margin-top:3px;font-size:11.5px;color:var(--text3);}
.gs-attr{margin-top:8px;font-size:10.5px;color:var(--text3);line-height:1.4;}
.gt-add{margin-bottom:14px;}
#gtAddWrap,#gtEditorWrap{scroll-margin-top:78px;}
/* ===== Bilgi Yarışması ===== */
.qz-toprow{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 4px;}
.qz-card{padding:16px;border-radius:16px;background:var(--bg2);border:1px solid var(--cb);margin:12px 0;}
.qz-card input[type=file]{width:100%;font-size:12.5px;color:var(--text2);}
.qz-card textarea.inp{width:100%;resize:vertical;line-height:1.5;font-family:var(--font);}
.qz-card .inp{width:100%;box-sizing:border-box;}
.qz-sm{font-size:11.5px;font-weight:500;color:var(--text3);letter-spacing:0;}
.qz-card code{display:block;margin:6px 0;padding:7px 9px;border-radius:8px;background:var(--bg3);font-size:11.5px;color:var(--text);overflow-x:auto;white-space:nowrap;}
.qz-pcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;}
.qz-pcard{display:flex;gap:12px;align-items:center;padding:14px;border-radius:16px;background:var(--bg2);border:1px solid var(--cb);border-left:4px solid var(--qc,var(--a));cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .15s;}
.qz-pcard:hover{border-color:var(--qc,var(--a));}
.qz-pcard:active{transform:scale(.985);}
.qz-pico,.qz-hico{flex-shrink:0;width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:30px;line-height:1;background:var(--bg3);overflow:hidden;position:relative;}
.qz-pico.cov,.qz-hico.cov{background:#000;}
.qz-pico .mv-poster-img,.qz-hico .mv-poster-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}
.qz-pbody{flex:1;min-width:0;}
.qz-pname{font-size:15px;font-weight:800;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.qz-pmeta{font-size:11.5px;color:var(--text2);margin-top:3px;}
.qz-rk{color:var(--qc,var(--a));font-weight:800;}
.qz-pdesc{font-size:11.5px;color:var(--text3);margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.4;}
.qz-pact{flex-shrink:0;}
.qz-hero{display:flex;gap:16px;align-items:center;padding:18px;border-radius:20px;background:var(--bg2);border:1px solid var(--cb);border-left:5px solid var(--qc,var(--a));margin-bottom:12px;}
.qz-hico{width:84px;height:84px;font-size:46px;border-radius:18px;}
.qz-htxt{min-width:0;}
.qz-htxt h2{margin:0;font-family:var(--fd);font-size:30px;letter-spacing:1px;line-height:1.1;overflow-wrap:anywhere;}
.qz-htxt p{margin:5px 0 0;font-size:13px;line-height:1.5;color:var(--text2);}
.qz-hst{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;}
.qz-hst span{font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;background:var(--bg3);color:var(--text2);}
.qz-acts{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;}
.qz-review{width:100%;margin-top:10px;padding:12px;border-radius:14px;font-size:13.5px;font-weight:700;}
/* oyun */
.qz-wrap .gq-tbar i.gq-tb-time{transition:transform .25s linear;}
.qz-lvl{text-align:center;font-family:var(--fd);letter-spacing:2px;font-size:20px;color:var(--qc,var(--a));margin:0 0 6px;animation:qzPop .5s ease-out;}
@keyframes qzPop{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.qz-meta{display:flex;justify-content:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;}
.qz-cat,.qz-diff{font-size:10.5px;font-weight:800;letter-spacing:.8px;padding:3px 10px;border-radius:20px;text-transform:uppercase;}
.qz-cat{background:var(--bg3);color:var(--text2);}
.qz-diff{background:rgba(212,162,78,.15);color:var(--a);}
.qz-img{width:100%;max-height:340px;border-radius:16px;overflow:hidden;margin:0 0 12px;background:var(--bg2);border:1px solid var(--cb);display:flex;justify-content:center;}
.qz-img img{max-width:100%;max-height:340px;object-fit:contain;display:block;}
.qz-q{text-align:center;font-weight:800;font-size:18px;line-height:1.5;margin:6px 0 16px;color:var(--text);overflow-wrap:anywhere;}
.qz-ans{display:flex;gap:10px;}
.qz-ans .inp{flex:1;min-width:0;font-size:16px;padding:12px 14px;border-radius:12px;}
.qz-ans .inp.ok{border-color:#4cb782;background:rgba(76,183,130,.15);}
.qz-ans .inp.bad{border-color:#e5484d;background:rgba(229,72,77,.15);}
.qz-ans .btn{padding:0 18px;font-size:14px;font-weight:800;border-radius:12px;}
.qz-ans .btn:disabled{opacity:.4;}
.qz-hint{min-height:20px;text-align:center;font-size:13px;color:var(--a);margin-top:10px;letter-spacing:1px;font-weight:700;}
.qz-tf{grid-template-columns:1fr 1fr;}
.qz-tf .gq-opt{justify-content:center;min-height:64px;font-size:15px;}
.qo{display:flex;flex-direction:column;gap:8px;}
.qo-row{display:flex;gap:10px;align-items:center;width:100%;min-height:52px;padding:9px 12px;border-radius:14px;border:1px solid var(--cb);background:var(--bg2);color:var(--text);font-family:var(--font);font-size:14px;font-weight:700;text-align:left;-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .15s,background .15s,opacity .2s;}
button.qo-row{cursor:pointer;}
button.qo-row:active:not(:disabled){transform:scale(.98);}
button.qo-row:disabled{cursor:default;}
.qo-no{flex-shrink:0;width:26px;height:26px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;background:var(--bg3);color:var(--text2);}
.qo-t{flex:1;min-width:0;line-height:1.3;overflow-wrap:anywhere;}
.qo-row.pk{border-color:var(--text);box-shadow:inset 0 0 0 1px var(--text);}
.qo-row.pk .qo-no{background:var(--text);color:var(--bg);}
.qo-row.lk{border-style:dashed;}
.qo-row.ok{border-color:#4cb782;background:rgba(76,183,130,.2);}
.qo-row.bad{border-color:#e5484d;background:rgba(229,72,77,.18);}
.qo-row small{flex-shrink:0;font-size:11px;font-weight:700;color:var(--text2);}
.qo-bar{display:flex;gap:10px;margin-top:4px;}
.qo-bar .btn{flex:1;padding:12px;border-radius:12px;font-size:14px;font-weight:800;}
.qo-bar .btn:disabled{opacity:.4;}
.qo-edrow{display:flex;gap:8px;align-items:center;margin-top:6px;}
.qo-edrow b{width:22px;text-align:center;color:var(--text2);font-size:12px;}
.qz-rev{min-height:0;margin-top:12px;padding:0 12px;border-radius:14px;text-align:center;font-size:13px;color:var(--text2);opacity:0;transform:translateY(4px);transition:opacity .2s,transform .2s;}
.qz-rev.show{padding:10px 12px;opacity:1;transform:none;border:1px solid var(--cb);background:var(--bg2);}
.qz-rev.ok{border-color:rgba(76,183,130,.5);}
.qz-rev.bad{border-color:rgba(229,72,77,.5);}
.qz-rh{font-weight:800;color:var(--text);font-size:14px;}
.qz-ra,.qz-ra2{margin-top:4px;font-size:12.5px;color:var(--text2);}
.qz-ra b,.qz-ra2 b{color:var(--text);}
.qz-exp{margin-top:7px;font-size:12.5px;line-height:1.55;color:var(--text);text-align:left;padding:8px 10px;border-radius:10px;background:var(--bg3);}
.qz-nextrow{text-align:center;margin-top:12px;}
.qz-nextrow .btn{padding:11px 30px;font-size:14px;font-weight:800;border-radius:12px;}
/* sonuç */
.qz-rank{margin:2px auto 12px;padding:10px 30px 12px;border-radius:18px;border:1px solid var(--qc,var(--a));background:var(--bg2);text-align:center;min-width:200px;}
.qz-rank small{display:block;font-size:10px;letter-spacing:2px;color:var(--text3);font-weight:800;}
.qz-rank b{display:block;font-family:var(--fd);font-size:34px;letter-spacing:1.5px;line-height:1.15;color:var(--qc,var(--a));}
.qz-rdots{display:flex;gap:6px;justify-content:center;margin-top:6px;}
.qz-rdots i{width:9px;height:9px;border-radius:50%;background:var(--bg3);}
.qz-rdots i.on{background:var(--qc,var(--a));}
.qz-cats{width:100%;display:flex;flex-direction:column;gap:7px;}
.qz-catrow{display:flex;align-items:center;gap:10px;font-size:12.5px;text-align:left;}
.qz-catrow>span{width:34%;min-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.qz-catrow>b{width:42px;text-align:right;font-size:12px;color:var(--text2);}
.qz-cbar{flex:1;height:8px;border-radius:8px;background:var(--bg3);overflow:hidden;}
.qz-cbar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#4cb782,#7fd6a8);}
.qz-rows{width:100%;display:flex;flex-direction:column;gap:6px;text-align:left;}
.qz-rrow{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);border-left:3px solid var(--cb);}
.qz-rrow.ok{border-left-color:#4cb782;}
.qz-rrow.bad{border-left-color:#e5484d;}
.qz-rrow.skip{border-left-color:var(--text3);opacity:.85;}
.qz-rrow.hasexp{cursor:pointer;}
.qz-rrow.hasexp .qz-rt::after{content:' 💡';}
.qz-rrow .qz-exp{display:none;}
.qz-rrow.open .qz-exp{display:block;}
.qz-rn{flex-shrink:0;width:22px;font-size:17px;font-weight:800;text-align:center;line-height:1.3;}
.qz-rrow.ok .qz-rn{color:#4cb782;}
.qz-rrow.bad .qz-rn{color:#e5484d;}
.qz-rb{flex:1;min-width:0;}
.qz-rt{font-size:13px;font-weight:700;line-height:1.4;overflow-wrap:anywhere;}
.qz-wp{font-size:12px;color:#e5484d;margin-top:2px;}
.qz-rrow .gq-rnote{max-width:none;}
/* editör */
.qz-ed .qz-edhero{background:var(--bg2);border-left:5px solid var(--qc,var(--a));}
.qz-fhead{font-size:14px;margin-bottom:10px;}
.qz-mrow{display:flex;gap:10px;align-items:flex-start;}
.qz-ranks{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;}
.qz-imgrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
.qz-imgrow .inp{flex:1;min-width:140px;}
.qz-cover{width:42px;height:56px;border-radius:8px;overflow:hidden;position:relative;background:#000;flex-shrink:0;}
.qz-cover .mv-poster-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.qz-imgp{margin-top:10px;padding:10px;border-radius:12px;background:var(--bg3);}
.qz-ihint{text-align:center;color:var(--text2);font-size:12.5px;padding:12px 0 4px;}
.qz-ires{margin-top:10px;}
.qz-ires>span{display:block;font-size:12px;font-weight:700;margin-bottom:5px;}
.qz-ires>div{display:flex;gap:8px;flex-wrap:wrap;}
.qz-ithumb{padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;background:#000;cursor:pointer;height:90px;}
.qz-ithumb:hover,.qz-ithumb:focus-visible{border-color:var(--a);}
.qz-ithumb img{height:100%;display:block;}
.qz-prev{margin-top:8px;max-height:130px;border-radius:10px;overflow:hidden;display:inline-block;}
.qz-prev img{max-height:130px;display:block;}
.qz-w{margin-bottom:6px;}
.qz-fbtns{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;}
.qz-bmsg{margin-top:10px;padding:9px 12px;border-radius:10px;background:var(--bg3);font-size:12.5px;line-height:1.5;}
.qz-qlist{display:flex;flex-direction:column;gap:6px;margin-top:12px;}
.qz-qrow{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);cursor:pointer;-webkit-tap-highlight-color:transparent;}
.qz-qrow:hover,.qz-qrow.on{border-color:var(--a);}
.qz-tb{flex-shrink:0;font-size:9.5px;font-weight:800;letter-spacing:.6px;padding:3px 7px;border-radius:7px;background:var(--bg3);color:var(--text2);min-width:42px;text-align:center;}
.qz-qb{flex:1;min-width:0;}
.qz-qt{font-size:13px;font-weight:700;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;}
.qz-qm{font-size:11.5px;color:var(--text2);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.qz-qm b{color:var(--text);}
@media(max-width:560px){
  .qz-pcards{grid-template-columns:1fr;}
  .qz-hero{padding:14px;gap:12px;}
  .qz-hico{width:64px;height:64px;font-size:34px;}
  .qz-htxt h2{font-size:24px;}
  .qz-q{font-size:16.5px;}
  .qz-ans{flex-direction:column;}
  .qz-ans .btn{padding:12px;}
  .qz-mrow{flex-wrap:wrap;}
  .qz-catrow>span{width:38%;}
  .qz-rank b{font-size:28px;}
  .qz-wrap .gm-top{flex-wrap:wrap;gap:8px;}
  .qz-wrap .gm-top>div:first-child{flex:1 1 100%;}
  .qz-wrap .gm-tools{width:100%;display:flex;gap:8px;}
  .qz-wrap .gm-tools .mv-hbtn{flex:1;justify-content:center;text-align:center;}
}
@media(prefers-reduced-motion:reduce){.qz-lvl{animation:none;}.qz-rev{transition:none;}}
/* ===== Tahmin Oyunu ===== */
.gq-kinds{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;}
.gq-kind,.gq-mode{display:flex;flex-direction:column;gap:3px;align-items:flex-start;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid var(--cb);background:var(--bg2);color:var(--text);font-family:var(--font);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:border-color .15s,background .15s;}
.gq-kind b,.gq-mode b{font-size:14px;font-weight:800;}
.gq-kind small,.gq-mode small{font-size:11.5px;line-height:1.4;color:var(--text2);}
.gq-kind.on,.gq-mode.on{border-color:var(--a);background:rgba(212,162,78,.1);}
.gq-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;}
.gq-mode span{font-size:24px;line-height:1;margin-bottom:2px;}
.gq-recs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
.gq-rec{padding:14px 10px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);text-align:center;}
.gq-rec b{display:block;font-family:var(--fd);font-size:30px;letter-spacing:.5px;color:var(--a);line-height:1.1;}
.gq-rec small{font-size:11px;color:var(--text2);}
.gq-hist{display:flex;flex-direction:column;gap:6px;}
.gq-hrow{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding:9px 14px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);font-size:12.5px;}
.gq-hrow b{font-family:var(--fd);font-size:20px;color:var(--a);letter-spacing:.4px;}
.gq-hrow small{color:var(--text2);font-size:11.5px;margin-left:auto;}
.gq-wrap{max-width:560px;margin:0 auto;}
.gq-tbar{height:5px;border-radius:5px;background:var(--bg3);overflow:hidden;margin:0 0 14px;}
.gq-tbar i{display:block;height:100%;transform-origin:left center;background:linear-gradient(90deg,var(--a),var(--a2));border-radius:5px;will-change:transform;}
.gq-tbar i.gq-tb-time{transition:transform .25s linear;}
.gq-load{text-align:center;padding:90px 10px;color:var(--text2);font-size:13px;}
.gq-spin{font-size:44px;margin-bottom:10px;animation:gqSpin 1.1s ease-in-out infinite alternate;}
@keyframes gqSpin{from{transform:scale(.85) rotate(-8deg);opacity:.6}to{transform:scale(1.1) rotate(8deg);opacity:1}}
.gq-poster{position:relative;width:min(240px,56vw);aspect-ratio:2/3;margin:0 auto 12px;border-radius:20px;overflow:hidden;isolation:isolate;border:1px solid rgba(255,255,255,.1);box-shadow:0 10px 30px rgba(0,0,0,.5);background:var(--bg2);}
.gq-pz{position:absolute;inset:0;will-change:transform;}
.gq-pz .mv-poster-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;}
.gq-chip{position:absolute;top:10px;left:10px;z-index:2;font-size:9.5px;font-weight:800;letter-spacing:1px;padding:3px 9px;border-radius:20px;background:rgba(0,0,0,.55);color:#fff;}
.gq-ov,.gq-castbox{position:relative;margin:0 auto 12px;padding:38px 18px 20px;border-radius:20px;background:var(--bg2);border:1px solid var(--cb);}
.gq-ov p{margin:0;font-size:15px;line-height:1.65;color:var(--text);text-align:left;}
.gq-cast{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;}
.gq-actor{width:96px;text-align:center;}
.gq-actor .ph{position:relative;width:84px;height:84px;margin:0 auto 8px;border-radius:50%;overflow:hidden;background:var(--bg3);border:2px solid var(--cb);display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-size:34px;color:var(--text2);}
.gq-actor .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.gq-actor .nm{font-size:12px;font-weight:700;line-height:1.3;}
.gq-rev{min-height:24px;text-align:center;font-size:13px;color:var(--text2);margin-bottom:2px;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;}
.gq-rev b{color:var(--text);}
.gq-pts{font-weight:800;color:#4cb782;}
.gq-pts.bad{color:#e5484d;}
.gq-q{text-align:center;font-weight:700;margin:2px 0 12px;font-size:14px;color:var(--text2);}
.gq-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.gq-opt{display:flex;gap:10px;align-items:center;min-height:58px;padding:10px 12px;border-radius:14px;border:1px solid var(--cb);background:var(--bg2);color:var(--text);font-family:var(--font);font-size:13.5px;font-weight:700;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .15s,background .15s,opacity .2s;}
.gq-opt:active:not(:disabled){transform:scale(.97);}
.gq-opt kbd{flex-shrink:0;width:22px;height:22px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-family:var(--font);font-size:11px;font-weight:800;background:var(--bg3);color:var(--text2);}
.gq-opt span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;min-width:0;line-height:1.3;}
.gq-opt:disabled{cursor:default;}
.gq-opt.ok{border-color:#4cb782;background:rgba(76,183,130,.2);}
.gq-opt.bad{border-color:#e5484d;background:rgba(229,72,77,.18);}
.gq-opt.dim{opacity:.5;}
.gq-opt.off{opacity:.18;}
.gq-resbox{max-width:620px;margin:0 auto;}
.gq-bignum{font-family:var(--fd);font-size:76px;line-height:1;letter-spacing:1px;color:var(--a);text-shadow:0 0 28px rgba(212,162,78,.4);}
.gq-bigl{font-size:12.5px;color:var(--text2);margin-top:4px;}
.gq-newrec{color:#4cb782;letter-spacing:.6px;}
.gq-msg{margin:12px 0 14px;font-size:14px;font-weight:700;}
.gq-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;}
.gq-stats>div{padding:12px 6px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);}
.gq-stats b{display:block;font-family:var(--fd);font-size:24px;letter-spacing:.4px;line-height:1.1;}
.gq-stats small{font-size:10.5px;color:var(--text2);}
.gq-rrow .gm-rn{font-family:var(--font);font-size:17px;font-weight:800;}
.gq-rrow.ok .gm-rn{color:#4cb782;}
.gq-rrow.bad .gm-rn{color:#e5484d;}
.gq-rrow:first-child{border-color:var(--cb);border-left-color:var(--cd-acc);background:var(--bg2);}
.gq-rrow:first-child .gm-rn{color:inherit;}
.gq-rrow.ok:first-child .gm-rn{color:#4cb782;}
.gq-rrow.bad:first-child .gm-rn{color:#e5484d;}
.gq-rnote{margin-left:auto;flex-shrink:0;max-width:38%;font-size:11.5px;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
@media(max-width:560px){
  .gq-poster{width:min(200px,50vw);}
  .gq-recs{gap:8px;}
  .gq-stats{grid-template-columns:repeat(2,1fr);}
  .gq-bignum{font-size:64px;}
  .gq-opt{font-size:13px;min-height:54px;}
}
@media(prefers-reduced-motion:reduce){.gq-pz,.gq-tbar i{transition:none!important;}.gq-spin{animation:none;}}
@media(hover:none){.gq-kh{display:none;}}

.gt-add .gs-head{padding-top:6px;}

/* ===== Çok oyunculu altyapı (aynı cihazda sırayla) ===== */
.gm-gtag.mp{background:rgba(255,255,255,.08);color:var(--text2);margin-left:6px;}
.mp-plist{display:flex;flex-direction:column;gap:8px;margin:2px 0 10px;}
.mp-prow{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;border:1px solid var(--cb);border-left:4px solid var(--mp-c,#888);background:var(--bg2);}
.mp-prow .inp{flex:1;min-width:0;}
.mp-av{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:0;background:var(--mp-c,#888);font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;}
.mp-av:active{transform:scale(.93);}
.mp-x{flex:0 0 auto;width:36px;height:36px;border-radius:10px;border:1px solid var(--cb);background:transparent;color:var(--text2);cursor:pointer;font-size:14px;-webkit-tap-highlight-color:transparent;}
.mp-x:disabled{opacity:.3;cursor:default;}
.mp-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;}
.mp-wins{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px;}
.mp-wchip{padding:6px 12px;border-radius:20px;background:var(--bg2);border:1px solid var(--cb);font-size:12.5px;color:var(--text2);}
.mp-wchip b{color:var(--text);}
.mp-hist{display:flex;flex-direction:column;gap:6px;}
.mp-hrow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);font-size:13px;}
.mp-hrow small{color:var(--text3);flex-shrink:0;}
.mp-bar{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;margin-bottom:4px;scrollbar-width:none;}
.mp-bar::-webkit-scrollbar{display:none;}
.mp-chip{flex:1 0 auto;min-width:84px;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;border:2px solid transparent;background:var(--bg2);font-size:12px;opacity:.6;}
.mp-chip.on{opacity:1;border-color:var(--mp-c,#888);}
.mp-chip .mp-e{font-size:16px;line-height:1;}
.mp-chip .mp-n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:84px;}
.mp-chip b{font-variant-numeric:tabular-nums;}
.mp-hand{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;padding:22px 8px 12px;}
.mp-hav{width:104px;height:104px;border-radius:50%;background:var(--mp-c,#888);display:flex;align-items:center;justify-content:center;font-size:56px;line-height:1;animation:mpPop .3s ease-out;}
@keyframes mpPop{from{transform:scale(.6);opacity:0;}to{transform:scale(1);opacity:1;}}
.mp-hname{font-size:26px;font-weight:800;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.mp-hsub{color:var(--text2);font-size:13.5px;max-width:360px;line-height:1.45;}
.mp-go{min-width:220px;padding:14px 22px;font-size:16px;font-weight:800;border-radius:14px;margin-top:4px;}
.mp-win{font-size:22px;font-weight:800;margin:4px 0 2px;}
.mp-rank{display:flex;flex-direction:column;gap:8px;width:100%;margin:10px 0 4px;}
.mp-rrow{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);border-left:4px solid var(--mp-c,#888);text-align:left;}
.mp-rrow.top{border-color:var(--mp-c,#888);}
.mp-medal{flex:0 0 auto;width:30px;text-align:center;font-size:20px;font-weight:800;}
.mp-rav{flex:0 0 auto;width:38px;height:38px;border-radius:50%;background:var(--mp-c,#888);display:flex;align-items:center;justify-content:center;font-size:21px;line-height:1;}
.mp-rinfo{flex:1;min-width:0;}
.mp-rname{font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.mp-rmeta{font-size:11.5px;color:var(--text2);margin-top:2px;}
.mp-rscore{flex-shrink:0;font-size:20px;font-weight:800;font-variant-numeric:tabular-nums;}
.mp-round{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px;justify-content:center;}
.mp-rc{display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);font-size:13px;}
.mp-rc.ok{border-color:rgba(76,183,130,.65);}
.mp-rc.bad{border-color:rgba(229,72,77,.6);}
.gq-opt.sel{border-color:var(--text);box-shadow:inset 0 0 0 1px var(--text);}
@media(max-width:560px){
  .mp-hav{width:88px;height:88px;font-size:46px;}
  .mp-hname{font-size:22px;}
  .mp-chip{min-width:74px;padding:5px 8px;}
  .mp-rscore{font-size:18px;}
}
@media(max-width:560px){
  .qz-wrap.mp .gm-top{flex-wrap:nowrap;}
  .qz-wrap.mp .gm-top>div:first-child{flex:1 1 auto;min-width:0;}
  .qz-wrap.mp .gm-tools{width:auto;}
  .qz-wrap.mp .gm-tools .mv-hbtn{flex:0 0 auto;}
}
@media(prefers-reduced-motion:reduce){.mp-hav{animation:none;}}

/* ===== Günün Sorusu ===== */
.dy-dots{display:flex;gap:6px;margin:0 0 12px;}
.dy-dots i{flex:1;height:6px;border-radius:6px;background:var(--bg3);}
.dy-dots i.ok{background:#4cb782;}
.dy-dots i.bad{background:#e5484d;}
.dy-dots i.cur{background:var(--a);}
.dy-sq{display:flex;justify-content:center;gap:6px;margin:4px 0 6px;flex-wrap:wrap;}
.dy-sq i{width:34px;height:34px;border-radius:9px;background:#4cb782;}
.dy-sq i.bad{background:#e5484d;}
.dy-streak{margin:2px 0 8px;font-size:14px;font-weight:700;color:var(--a2);}
.dy-streak b{color:var(--text);}
.dy-share{margin:6px 0 12px;padding:12px 16px;border-radius:14px;border:1px dashed var(--cb);background:var(--bg2);color:var(--text);font:600 14px/1.6 var(--font);text-align:center;white-space:pre-wrap;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all;max-width:100%;}
.dy-cd{margin:0 0 14px;font-size:12.5px;color:var(--text2);}
.dy-cd b{margin-left:4px;font-size:15px;color:var(--text);font-variant-numeric:tabular-nums;letter-spacing:.5px;}
.dy-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;width:100%;margin:2px 0 14px;}
.dy-wd{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);}
.dy-wd small{font-size:10.5px;color:var(--text2);text-transform:capitalize;}
.dy-wd b{font-size:13px;color:var(--text3);}
.dy-wd.on{border-color:rgba(242,153,74,.5);background:rgba(242,153,74,.1);}
.dy-wd.on b{color:var(--a2);}
.dy-wd.today{outline:2px solid rgba(212,162,78,.55);outline-offset:1px;}
.dy-intro .gm-hero{width:100%;box-sizing:border-box;text-align:left;margin-bottom:12px;}
@media(max-width:520px){ .dy-sq i{width:30px;height:30px;} }

/* ===== Oyuncu Zinciri ===== */
.cz-ph,.cz-pp{position:relative;overflow:hidden;background:var(--bg3);display:flex;align-items:center;justify-content:center;color:var(--text3);font-weight:800;flex-shrink:0;}
.cz-ph::before{content:attr(data-i);font-size:18px;}
.cz-pp::before{content:'🎬';font-size:22px;opacity:.45;}
.cz-ph img,.cz-pp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.cz-ph{width:46px;height:46px;border-radius:50%;}
.cz-ph.s{width:38px;height:38px;}
.cz-ph.s::before{font-size:15px;}
.cz-ph.l{width:68px;height:68px;}
.cz-ph.f{width:100%;height:auto;aspect-ratio:3/4;border-radius:10px;}
.cz-ph.f::before{font-size:30px;}
.cz-pp.f{width:100%;aspect-ratio:2/3;border-radius:10px;}
.cz-tgt{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;border:1px solid rgba(242,201,76,.45);background:rgba(242,201,76,.08);margin-bottom:8px;}
.cz-tgt small,.cz-cur small{display:block;font-size:10px;font-weight:800;letter-spacing:1.2px;color:#f2c94c;}
.cz-tgt b{font-size:15px;}
.cz-chain{display:flex;align-items:center;gap:4px;overflow-x:auto;padding:4px 2px 8px;margin-bottom:6px;scrollbar-width:thin;}
.cz-n{display:flex;flex-direction:column;align-items:center;gap:3px;width:62px;flex-shrink:0;font-size:10.5px;text-align:center;line-height:1.2;overflow-wrap:anywhere;}
.cz-n.cur .cz-ph{outline:2px solid var(--a);outline-offset:1px;}
.cz-n.goal{color:#f2c94c;}
.cz-l{flex-shrink:0;max-width:96px;font-size:10px;color:var(--text2);padding:3px 7px;border-radius:10px;background:var(--bg2);border:1px solid var(--cb);text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.cz-q{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0 12px;font-size:14px;line-height:1.45;}
.cz-q small{color:var(--text3);margin-left:auto;font-size:11.5px;}
.cz-back{border:1px solid var(--cb);background:var(--bg2);color:var(--text);border-radius:10px;padding:5px 10px;font-size:12px;font-weight:700;cursor:pointer;font-family:var(--font);}
.cz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(102px,1fr));gap:10px;}
.cz-pc,.cz-ac{display:flex;flex-direction:column;gap:6px;padding:6px;border-radius:14px;border:1px solid var(--cb);background:var(--bg2);color:var(--text);font-family:var(--font);cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent;transition:transform .15s,border-color .15s;min-width:0;}
.cz-pc span,.cz-ac span{font-size:11.5px;font-weight:700;line-height:1.25;overflow-wrap:anywhere;}
.cz-pc small,.cz-ac small{display:block;font-weight:500;color:var(--text3);font-size:10.5px;margin-top:2px;}
@media(hover:hover){ .cz-pc:hover,.cz-ac:hover{border-color:var(--a);transform:translateY(-2px);} }
.cz-pc:active,.cz-ac:active{transform:scale(.97);}
.cz-pc.used{opacity:.32;pointer-events:none;}
.cz-pc.hl{border-color:#f2c94c;animation:czPulse 1.2s ease-in-out infinite;}
.cz-ac.tgt{grid-column:1/-1;flex-direction:row;align-items:center;text-align:left;gap:12px;border-color:#f2c94c;background:rgba(242,201,76,.1);}
.cz-ac.tgt small{color:#f2c94c;font-weight:700;}
@keyframes czPulse{0%,100%{box-shadow:0 0 0 2px rgba(242,201,76,.25);}50%{box-shadow:0 0 0 5px rgba(242,201,76,.65);}}
.cz-hint{margin:0 0 12px;padding:10px 12px;border-radius:14px;border:1px dashed rgba(242,201,76,.5);background:rgba(242,201,76,.06);font-size:12.5px;}
.cz-mini{display:flex;gap:8px;margin-top:8px;overflow-x:auto;}
.cz-mini>div{width:58px;flex-shrink:0;font-size:9.5px;text-align:center;line-height:1.2;color:var(--text2);overflow-wrap:anywhere;}
.cz-mini .cz-pp{width:58px;height:87px;border-radius:8px;margin-bottom:3px;}
.cz-bar{display:flex;align-items:center;gap:10px;margin:0 0 8px;}
.cz-hearts{font-size:18px;letter-spacing:2px;white-space:nowrap;}
.cz-timer{flex:1;height:8px;border-radius:8px;background:var(--bg3);overflow:hidden;}
.cz-timer i{display:block;height:100%;width:100%;background:var(--a);border-radius:8px;transition:width .25s linear;}
.cz-timer i.low{background:#e5484d;}
.cz-tt{min-width:26px;text-align:right;font-variant-numeric:tabular-nums;font-weight:800;font-size:14px;}
.cz-cur{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;border:1px solid var(--cb);background:var(--bg2);margin-bottom:10px;}
.cz-cur b{display:block;font-size:17px;}
.cz-cur span{font-size:12px;color:var(--text2);}
.cz-in{font-size:16px;padding:12px 14px;border-radius:12px;}
.cz-msg{min-height:20px;margin-top:8px;font-size:13px;font-weight:700;}
.cz-msg.bad{color:#e5484d;}
.cz-msg.warn{color:#f2c94c;}
.cz-msg.info{color:var(--text2);}
.cz-cands{display:flex;flex-direction:column;gap:6px;margin-top:8px;}
.cz-cand{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1px solid var(--cb);background:var(--bg2);color:var(--text);cursor:pointer;text-align:left;font-family:var(--font);-webkit-tap-highlight-color:transparent;}
.cz-cand span{min-width:0;}
.cz-cand b{display:block;font-size:14px;}
.cz-cand small{display:block;font-size:11.5px;color:var(--text3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.cz-cand.used{opacity:.4;}
@media(hover:hover){ .cz-cand:hover{border-color:var(--a);} }
.cz-chint{font-size:12px;color:var(--text3);padding:8px 2px;}
.cz-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;width:100%;margin:6px 0 14px;}
.cz-mode{display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:18px;border:1px solid var(--cb);background:var(--bg2);text-align:left;box-sizing:border-box;}
.cz-mode h3{margin:0;font-size:16px;}
.cz-mode p{margin:0;font-size:12.5px;color:var(--text2);line-height:1.5;flex:1;}
.cz-diffs{display:flex;gap:6px;}
.cz-diff{flex:1 1 0;min-width:0;padding:8px 4px;border-radius:12px;border:1px solid var(--cb);background:var(--bg3);color:var(--text);font-family:var(--font);font-size:12.5px;font-weight:700;cursor:pointer;text-align:center;}
.cz-diff small{display:block;font-weight:500;color:var(--text3);font-size:10.5px;}
.cz-diff.on{border-color:var(--a);background:rgba(212,162,78,.14);}
.cz-stars{font-size:34px;letter-spacing:4px;margin:2px 0 4px;}
.cz-pl{width:100%;display:flex;flex-direction:column;margin:8px 0 14px;text-align:left;box-sizing:border-box;}
.cz-pn{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);}
.cz-pn b{font-size:13.5px;}
.cz-pv{display:flex;align-items:center;gap:8px;margin-left:22px;padding:4px 10px;border-left:2px dashed var(--cb);font-size:12px;color:var(--text2);}
.cz-pv .cz-pp{width:22px;height:33px;border-radius:5px;}
.cz-intro .gq-stats{margin-top:2px;}
@media(max-width:520px){ .cz-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;} .gq-stats small{font-size:9.5px;} .cz-wrap .gm-round{font-size:22px;white-space:nowrap;} .cz-wrap .gm-tools{gap:6px;} .cz-wrap .mv-hbtn{padding:6px 10px;font-size:12px;} }
.cz-ac.hl{border-color:#f2c94c;animation:czPulse 1.2s ease-in-out infinite;}
.cz-pp.s{width:38px;height:57px;border-radius:6px;}
.cz-pp.s::before{font-size:14px;}
.cz-ph.xs{width:24px;height:24px;}
.cz-ph.xs::before{font-size:11px;}
.cz-tgt .cz-pp.s,.cz-ac.tgt .cz-pp.s{width:34px;height:51px;}
.cz-mini .cz-ph{width:58px;height:58px;margin:0 auto 3px;}
.cz-pn .cz-pp.s{width:30px;height:45px;}
.cz-pv .cz-ph{flex-shrink:0;}
.cz-modes+.cz-diffs,.cz-diffs+.cz-modes{margin-top:10px;}
.cz-daily{grid-column:1/-1;border-color:rgba(90,170,245,.45);background:linear-gradient(135deg,rgba(90,170,245,.12),var(--bg2));}
.cz-mode h3 span{font-size:11px;font-weight:700;color:var(--text3);margin-left:4px;}
.cz-mode h3 .gm-gtag{margin-left:6px;}
.cz-dsub{font-size:12.5px;color:var(--text);font-weight:700;}
.cz-note{font-size:12.5px;color:var(--text2);line-height:1.5;padding:8px 12px;border-radius:12px;background:var(--bg2);border:1px solid var(--cb);max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;}
.cz-note b{color:var(--text);}
.mp-chip.out{opacity:.35;}

/* ===== Canlı oda (oda kodlu çok oyunculu) ===== */
.rm-wrap{max-width:560px;margin:0 auto;}
.rm-codebox{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 12px 12px;margin:0 0 14px;border-radius:18px;border:1px dashed var(--cb);background:var(--bg2);text-align:center;}
.rm-codebox small{font-size:10.5px;font-weight:800;letter-spacing:1.6px;color:var(--text3);}
.rm-code{font-size:42px;line-height:1.1;font-weight:800;letter-spacing:9px;padding-left:9px;color:var(--text);font-variant-numeric:tabular-nums;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere;}
.rm-codebox .mp-tools{justify-content:center;margin:6px 0 0;}
.rm-plist{display:flex;flex-direction:column;gap:8px;margin:2px 0 12px;}
.rm-pl{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;border:1px solid var(--cb);border-left:4px solid var(--mp-c,#888);background:var(--bg2);min-height:54px;}
.rm-pl b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;}
.rm-pl small{margin-left:auto;font-size:11px;color:var(--text3);flex-shrink:0;}
.rm-pl .mp-x{margin-left:auto;}
.rm-pl .rm-tag+.mp-x,.rm-pl small+.mp-x{margin-left:0;}
.rm-pl.off{opacity:.5;}
.rm-av{flex:0 0 auto;width:38px;height:38px;border-radius:50%;background:var(--mp-c,#888);font-size:21px;line-height:1;display:flex;align-items:center;justify-content:center;}
.rm-tag{flex-shrink:0;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:20px;background:var(--bg3);color:var(--text2);white-space:nowrap;}
.rm-banner{margin:0 0 12px;padding:10px 12px;border-radius:12px;border:1px solid rgba(229,72,77,.55);background:rgba(229,72,77,.12);font-size:13px;line-height:1.5;color:var(--text);}
.rm-wait{margin:14px 0 0;padding:12px;border-radius:14px;background:var(--bg2);border:1px solid var(--cb);text-align:center;font-size:13px;color:var(--text2);}
.rm-wait .mv-hbtn{margin-left:8px;}
.rm-join-in{width:100%;box-sizing:border-box;text-align:center;font-size:30px;font-weight:800;letter-spacing:10px;padding:14px 10px 14px 20px;text-transform:uppercase;border-radius:16px;margin-bottom:6px;}
.rm-join-in::placeholder{letter-spacing:8px;opacity:.35;}
.rm-msg{min-height:20px;margin-top:12px;text-align:center;font-size:13px;color:var(--text2);}
.rm-rules{margin:0 0 14px;padding:12px;border-radius:14px;border:1px solid rgba(242,201,76,.5);background:rgba(242,201,76,.08);font-size:13px;line-height:1.55;color:var(--text);}
.rm-rules p{margin:6px 0 8px;color:var(--text2);}
.rm-rules code{font-size:12px;padding:1px 5px;border-radius:5px;background:var(--bg3);}
.rm-rules pre{margin:0 0 10px;padding:10px;border-radius:10px;background:var(--bg3);color:var(--text);font-size:11.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;user-select:all;-webkit-user-select:all;}
.rm-ans{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px;font-size:14px;text-align:left;}
.rm-rposter{flex:0 0 auto;width:54px;aspect-ratio:2/3;border-radius:8px;overflow:hidden;background:var(--bg3);}
.rm-rposter img{width:100%;height:100%;object-fit:cover;display:block;}
.mp-chip.off{opacity:.3;}
.qz-room,.gq-room{margin:0;}
.rm-wrap .gq-opt:disabled{cursor:default;}
@media(max-width:520px){
  .rm-code{font-size:36px;letter-spacing:7px;padding-left:7px;}
  .rm-join-in{font-size:26px;letter-spacing:8px;padding-left:16px;}
  .rm-wrap .gm-top{flex-wrap:nowrap;}
  .rm-wrap .gm-top>div:first-child{flex:1 1 auto;min-width:0;}
  .rm-wrap .gm-tools{width:auto;flex:0 0 auto;}
  .rm-wrap .mv-hbtn{flex:0 0 auto;}
}
`; document.head.appendChild(st); })();
/* Bilgi Yarışması: DC paketinin görselleri — index.html ile aynı yerdeki "gorseller" klasöründen yüklenir (dosya boyutunu küçük tutmak için gömülü değil) */
window.QZ_ASSETS={dcb:"gorseller/dcb.webp",dc31:"gorseller/dc31.webp",dc32:"gorseller/dc32.webp",dc33:"gorseller/dc33.webp",dc34:"gorseller/dc34.webp",dc35:"gorseller/dc35.webp",dc36:"gorseller/dc36.webp",dc37:"gorseller/dc37.webp",dc38:"gorseller/dc38.webp",dc39:"gorseller/dc39.webp",dc40:"gorseller/dc40.webp",dc71:"gorseller/dc71.webp",dc72:"gorseller/dc72.webp",dc73:"gorseller/dc73.webp",dc74:"gorseller/dc74.webp",dc75:"gorseller/dc75.webp",dc76:"gorseller/dc76.webp",dc77:"gorseller/dc77.webp",dc78:"gorseller/dc78.webp",dc79:"gorseller/dc79.webp",dc80:"gorseller/dc80.webp",dc111:"gorseller/dc111.webp",dc112:"gorseller/dc112.webp",dc113:"gorseller/dc113.webp",dc114:"gorseller/dc114.webp",dc115:"gorseller/dc115.webp",dc116:"gorseller/dc116.webp",dccover:"gorseller/dccover.webp",bn111:"gorseller/bn111.webp",bn112:"gorseller/bn112.webp",bn113:"gorseller/bn113.webp",bn114:"gorseller/bn114.webp",bn115:"gorseller/bn115.webp",bn116:"gorseller/bn116.webp",bn117:"gorseller/bn117.webp",bn118:"gorseller/bn118.webp",bn119:"gorseller/bn119.webp",bn120:"gorseller/bn120.webp",bn31:"gorseller/bn31.webp",bn32:"gorseller/bn32.webp",bn33:"gorseller/bn33.webp",bn34:"gorseller/bn34.webp",bn35:"gorseller/bn35.webp",bn36:"gorseller/bn36.webp",bn37:"gorseller/bn37.webp",bn38:"gorseller/bn38.webp",bn39:"gorseller/bn39.webp",bn40:"gorseller/bn40.webp",bn71:"gorseller/bn71.webp",bn72:"gorseller/bn72.webp",bn73:"gorseller/bn73.webp",bn74:"gorseller/bn74.webp",bn75:"gorseller/bn75.webp",bn76:"gorseller/bn76.webp",bn77:"gorseller/bn77.webp",bn78:"gorseller/bn78.webp",bn79:"gorseller/bn79.webp",bn80:"gorseller/bn80.webp",bncover:"gorseller/bncover.webp"};
// ===== OYUNLAR: "Bu mu, O mu?" film & dizi turnuvası =====
// Listendeki içeriklerden ikişer ikişer karşılaştırma yaparsın; seçtiklerin bir üst tura çıkar,
// sonunda şampiyonun ve tüm sıralaman çıkar. Havuz (tüm liste / izlediklerim / planlananlar, film / dizi)
// ve turnuva boyutu (4–64) ayarlanır. Devam eden turnuva sayfa kapansa da korunur; biten turnuvaların
// özeti (S.games.tot) kaydedilir.
const GM_SIZES=[4,8,16,32,64];
const GM_SRC=[['all','🎞️ Tüm listem'],['done','✅ İzlediklerim'],['plan','📋 Planlananlar']];
const GM_TYPE=[['all','Hepsi'],['movie','🎬 Filmler'],['tv','📺 Diziler']];
const GM_ELIM={2:'Finalde elendi',4:'Yarı finalde elendi',8:'Çeyrek finalde elendi',16:"Son 16'da elendi",32:"Son 32'de elendi",64:"Son 64'te elendi"};
let GM=null;                                   // devam eden turnuva (bellekte)
let _gmCfg={src:'all',type:'all',size:16,sk:'mine'};   // sk: 'mine' = kendi listem, 'tmdb' = TMDB'nin tamamı
function gmRoundName(n){ return n===2?'Final':n===4?'Yarı Final':n===8?'Çeyrek Final':'Son '+n; }
function gmShuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function gmSnap(m){ return {id:String(m.id),title:m.title||'?',posterUrl:m.posterUrl||'',color:m.color||'#d4a24e',tv:!!isTvMedia(m),emoji:m.emoji||(isTvMedia(m)?'📺':'🎬'),year:m.year||'',genre:m.genre||''}; }
function gmPool(){
  return (S.media||[]).filter(m=>{
    if(!m||!m.title) return false;
    if(_gmCfg.src==='done'&&['watching','completed','paused'].indexOf(m.status)<0) return false;
    if(_gmCfg.src==='plan'&&m.status!=='planned') return false;
    if(_gmCfg.type==='movie'&&isTvMedia(m)) return false;
    if(_gmCfg.type==='tv'&&!isTvMedia(m)) return false;
    return true;
  });
}
function gmMaxSize(n){ let r=0; GM_SIZES.forEach(x=>{ if(x<=n) r=x; }); return r; }
function gmIsOpen(){ const p=document.getElementById('gamesPage'); return !!p&&p.style.display!=='none'; }
function openGamesPage(){ const p=document.getElementById('gamesPage'); if(!p) return; if(_gmView==='tier') gtLeave(); gqStop(); qzStop(); if(_gmView==='qzedit') qzEditLeave(); _qzEd=null; _qzImp=false; gmRegStop(); MP=null; _mpSetup=null; _gmView='hub'; _gtNew=null; p.style.display='block'; renderGamesPage(); const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0; rmBoot(); }
function closeGamesPage(){ if(RM){ if(!rmCanClose()) return; rmTeardown(); } gqStop(); qzStop(); gmRegStop(); if(_gmView==='qzedit'){ qzEditLeave(); _qzEd=null; } const p=document.getElementById('gamesPage'); if(p) p.style.display='none'; }
function gmSet(k,v){ _gmCfg[k]=v; renderGamesPage(); }
function gmExit(){ GM=null; renderGamesPage(); }
function gmStart(){
  if(_gmCfg.sk==='tmdb'){ gmStartTmdb(); return; }
  const pool=gmPool(), max=gmMaxSize(pool.length);
  if(max<4){ toast('Turnuva için havuzda en az 4 içerik olmalı','error'); return; }
  const size=Math.min(_gmCfg.size,max);
  const ent=gmShuffle(pool.slice()).slice(0,size).map(gmSnap);
  GM={phase:'play',size,cur:ent,next:[],idx:0,elim:[],hist:[],done:0,total:size-1,busy:false,champ:null};
  renderGamesPage();
  const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0;
}
function gmPick(side){
  if(!GM||GM.phase!=='play'||GM.busy) return;
  const a=GM.cur[GM.idx*2], b=GM.cur[GM.idx*2+1]; if(!a||!b) return;
  GM.busy=true;
  document.querySelectorAll('#gamesPageBody .gm-card').forEach((c,i)=>c.classList.add(i===side?'win':'lose'));
  try{ if(navigator.vibrate) navigator.vibrate(12); }catch(e){}
  setTimeout(()=>gmCommit(side===0?a:b,side===0?b:a),420);
}
function gmCommit(w,l){
  if(!GM||GM.phase!=='play') return;
  GM.hist.push({cur:GM.cur,next:GM.next.slice(),idx:GM.idx,elimLen:GM.elim.length,done:GM.done});
  GM.elim.push({item:l,round:GM.cur.length});
  GM.next.push(w); GM.idx++; GM.done++;
  if(GM.idx*2>=GM.cur.length){
    if(GM.next.length===1){ GM.phase='result'; GM.champ=GM.next[0]; gmSaveHistory(); }
    else { GM.cur=GM.next; GM.next=[]; GM.idx=0; }
  }
  GM.busy=false; renderGamesPage();
}
function gmUndo(){
  if(!GM||GM.phase!=='play'||GM.busy) return;
  const h=GM.hist.pop(); if(!h) return;
  GM.cur=h.cur; GM.next=h.next; GM.idx=h.idx; GM.elim.length=h.elimLen; GM.done=h.done;
  renderGamesPage();
}
function gmRanking(){
  const out=[{item:GM.champ,label:'🏆 Şampiyon'}];
  for(let i=GM.elim.length-1;i>=0;i--){ const e=GM.elim[i]; out.push({item:e.item,label:GM_ELIM[e.round]||'Elendi'}); }
  return out;
}
function gmSaveHistory(){
  S.games=S.games||{}; const arr=S.games.tot=S.games.tot||[];
  const fin=GM.elim[GM.elim.length-1];
  arr.unshift({at:Date.now(),size:GM.size,champ:{id:GM.champ.id,title:GM.champ.title,posterUrl:GM.champ.posterUrl,color:GM.champ.color},runner:fin?fin.item.title:''});
  if(arr.length>10) arr.length=10;
  saveS();
}
function gmMeta(it){ return [it.year,it.genre].filter(Boolean).map(_tx).join(' • '); }
function gmCardInner(it,eager){
  const img=it.posterUrl?mvPosterImg(it.posterUrl,'w500',eager):'';
  return `${img||`<div class="gm-emoji">${it.emoji}</div>`}<div class="gm-scrim"></div>
    <span class="gm-badge">${it.tv?'📺 DİZİ':'🎬 FİLM'}</span>
    <div class="gm-info"><div class="gm-title">${_tx(it.title)}</div><div class="gm-meta">${gmMeta(it)}</div></div>`;
}
function gmCardHTML(it,side){
  return `<button type="button" class="gm-card" style="--gm-acc:${it.color};background:linear-gradient(160deg,${it.color}88,#000);" onclick="gmPick(${side})" aria-label="${_tx(it.title)} seç">${gmCardInner(it,true)}</button>`;
}
function gmSetupHTML(){
  const tm=_gmCfg.sk==='tmdb';
  const hist=((S.games&&S.games.tot)||[]).slice(0,6).map(h=>{
    const img=h.champ.posterUrl?mvPosterImg(h.champ.posterUrl,'w92',false):'';
    const d=new Date(h.at).toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
    return `<div class="cdp-row" style="--cd-acc:${h.champ.color||'#d4a24e'};cursor:default;"><div class="cdp-rposter">${img||'🏆'}</div><div class="cdp-rinfo"><div class="cdp-rname">🏆 ${_tx(h.champ.title)}</div><div class="cdp-rmeta">${d} · ${h.size} içerik${h.runner?' · Finalde: '+_tx(h.runner):''}</div></div></div>`;
  }).join('');
  const hero=`<div class="gm-hero"><div class="gm-hero-ico">🆚</div><div><h2>Bu mu, O mu?</h2><p>Film ve dizileri ikişer ikişer karşılaştır. Seçtiklerin bir üst tura çıkar; sonunda şampiyonunu ve tüm sıralamanı görürsün. Havuz kendi listen ya da TMDB’nin tamamı olabilir.</p></div></div>`;
  const seg=gsSegHTML(_gmCfg.sk,"gmSet('sk','mine')","gmSet('sk','tmdb')");
  const histHTML=hist?`<div class="cdp-sec">Son şampiyonların</div><div class="cdp-rows">${hist}</div>`:'';
  if(tm){
    const sizes=GM_SIZES.map(x=>`<button class="mv-filter-btn${_gmCfg.size===x?' active':''}" onclick="gmSet('size',${x})">${x}</button>`).join('');
    return `${hero}${seg}<div class="gs-panel">${gsBuilderHTML()}</div>
      <div class="gm-lbl">Turnuva boyutu</div><div class="gm-chips">${sizes}</div>
      <div class="gm-info-line">TMDB’den kriterlere uyan <b style="color:var(--text);">${_gmCfg.size}</b> içerik ${_gsCfg.sort==='random'?'rastgele çekilir':'sıralamadaki ilk sıradan alınır'} ve yarışır. “Tekrar Oyna”da yeni bir örnek gelir.</div>
      <button class="btn btn-p gm-start" ${_gmBusy?'disabled':''} onclick="gmStart()">${_gmBusy?'⏳ TMDB’den çekiliyor…':'🏁 Turnuvayı Başlat'}</button>${histHTML}`;
  }
  const pool=gmPool(), max=gmMaxSize(pool.length), eff=Math.min(_gmCfg.size,max);
  const chips=(arr,key)=>arr.map(([k,l])=>`<button class="mv-filter-btn${_gmCfg[key]===k?' active':''}" onclick="gmSet('${key}','${k}')">${l}</button>`).join('');
  const sizes=GM_SIZES.map(x=>`<button class="mv-filter-btn${eff===x?' active':''}" ${x>max?'disabled':''} onclick="gmSet('size',${x})">${x}</button>`).join('');
  const ready=max>=4;
  return `${hero}${seg}
    <div class="gm-lbl">Havuz</div><div class="gm-chips">${chips(GM_SRC,'src')}</div>
    <div class="gm-lbl">Tür</div><div class="gm-chips">${chips(GM_TYPE,'type')}</div>
    <div class="gm-lbl">Turnuva boyutu</div><div class="gm-chips">${sizes}</div>
    <div class="gm-info-line">${ready?`Havuzda <b style="color:var(--text);">${pool.length}</b> içerik var · her turnuvada rastgele <b style="color:var(--text);">${eff}</b> tanesi yarışır.`:`Bu havuzda ${pool.length} içerik var; turnuva için en az 4 gerekir. Havuzu genişlet, listene içerik ekle ya da 🌍 TMDB’yi dene.`}</div>
    <button class="btn btn-p gm-start" ${ready?'':'disabled'} onclick="gmStart()">🏁 Turnuvayı Başlat</button>${histHTML}`;
}
let _gmBusy=false;
function gsToGm(s){ return {id:s.id,title:s.title,posterUrl:s.posterUrl,color:s.color,tv:s.mt==='tv',emoji:s.emoji,year:s.year,genre:s.genre,ext:1}; }
async function gmStartTmdb(){
  if(_gmBusy) return; _gmBusy=true; renderGamesPage();
  try{
    const r=await gsGather(_gsCfg,_gmCfg.size), size=Math.min(gmMaxSize(r.items.length),_gmCfg.size);
    if(size<4) toast('Bu kriterlerle yeterli içerik bulunamadı (en az 4 gerekir). Kriterleri biraz gevşet.','error');
    else {
      const ent=gmShuffle(r.items.slice(0,size)).map(gsToGm);
      GM={phase:'play',size,cur:ent,next:[],idx:0,elim:[],hist:[],done:0,total:size-1,busy:false,champ:null};
      if(size<_gmCfg.size) toast('Yeterli içerik çıkmadığı için turnuva '+size+' kişilik oldu','info');
    }
  }catch(e){ toast(_tx(tmdbErrMsg(e)),'error'); }
  _gmBusy=false; renderGamesPage(); gtTop();
}
function gmPlayHTML(){
  const a=GM.cur[GM.idx*2], b=GM.cur[GM.idx*2+1];
  [GM.cur[GM.idx*2+2],GM.cur[GM.idx*2+3]].forEach(it=>{ if(it&&it.posterUrl){ try{ new Image().src=mvImgSrc(it.posterUrl,'w500'); }catch(e){} } });
  const pct=Math.round(GM.done/GM.total*100);
  return `<div class="gm-top"><div><div class="gm-round">${gmRoundName(GM.cur.length).toUpperCase()}</div><div class="gm-count">Düello ${GM.idx+1} / ${GM.cur.length/2} · toplam ${GM.done+1} / ${GM.total}</div></div>
      <div class="gm-tools">${GM.hist.length?`<button class="mv-hbtn" onclick="gmUndo()">↶ Geri al</button>`:''}<button class="mv-hbtn" onclick="gmExit()">✕ Bitir</button></div></div>
    <div class="gm-bar"><i style="width:${pct}%"></i></div>
    <div class="gm-arena">${gmCardHTML(a,0)}<div class="gm-vs">VS</div>${gmCardHTML(b,1)}</div>
    <div class="gm-hint">Birine dokun ya da ← → tuşlarını kullan</div>`;
}
function gmResultHTML(){
  const c=GM.champ, rank=gmRanking();
  const rows=rank.map((r,i)=>{
    const img=r.item.posterUrl?mvPosterImg(r.item.posterUrl,'w92',false):'';
    return `<div class="gm-rrow" style="--cd-acc:${r.item.color};" onclick="gmOpenItem('${String(r.item.id).replace(/'/g,'')}')"><div class="gm-rn">${i+1}</div><div class="cdp-rposter">${img||r.item.emoji}</div><div class="cdp-rinfo"><div class="cdp-rname">${_tx(r.item.title)}</div><div class="cdp-rmeta">${r.label}</div></div></div>`;
  }).join('');
  return `<div class="gm-result"><div class="gm-crown">🏆 ŞAMPİYON</div>
    <div class="gm-champ" style="--gm-acc:${c.color};background:linear-gradient(160deg,${c.color}88,#000);" onclick="gmOpenItem('${String(c.id).replace(/'/g,'')}')">${gmCardInner(c,true)}</div>
    <div class="gm-actions"><button class="btn btn-p" onclick="gmStart()">🔁 Tekrar Oyna</button><button class="btn btn-g" onclick="gmExit()">⚙️ Ayarları Değiştir</button></div>
    <div class="cdp-sec" style="align-self:flex-start;">Sıralaman</div><div class="gm-rank">${rows}</div></div>`;
}
function renderGamesPage(){
  if(!gmIsOpen()) return;
  const body=document.getElementById('gamesPageBody'); if(!body) return;
  const sub=document.getElementById('gamesPageSub');
  body.style.maxWidth=_gmView==='tier'?'1100px':'900px';
  if(_gmView!=='tier'){ const bw=document.getElementById('gtBarWrap'); if(bw){ bw.innerHTML=''; bw.style.display='none'; } }
  if(_gmView==='hub'){ body.innerHTML=gmHubHTML(); if(sub) sub.textContent='Bir oyun seç'; return; }
  if(_gmView==='mpsetup'){ if(!_mpSetup){ _gmView='hub'; return renderGamesPage(); } body.innerHTML=mpSetupHTML(); if(sub){ const mg=gmReg(_mpSetup.gid); sub.textContent='Çok oyunculu · '+(mg?mg.name:''); } return; }
  if(_gmView==='rmjoin'){ body.innerHTML=rmJoinHTML(); if(sub) sub.textContent='Canlı oda · katıl'; return; }
  if(_gmView==='rmroom'){ if(!RM){ _gmView='hub'; return renderGamesPage(); } body.innerHTML=rmHTML(); if(sub) sub.textContent='Canlı oda · '+RM.code; rmAfter(); return; }
  if(_gmView==='tierhub'){ body.innerHTML=gtHubHTML(); if(sub) sub.textContent='Tier Listesi · listelerin'; return; }
  if(_gmView==='tier'){ gtRenderBoard(); return; }
  if(_gmView==='qzhub'){ qzInit(); body.innerHTML=qzHubHTML(); if(sub) sub.textContent='Bilgi Yarışması · paketler'; return; }
  if(_gmView==='qzedit'){ const ep=qzPack(_qzPack); if(!ep||!_qzEd){ _gmView='qzhub'; return renderGamesPage(); } body.innerHTML=qzEditHTML(); if(sub) sub.textContent='Paketi düzenle · '+(ep.name||'Adsız paket'); return; }
  if(_gmView==='qzpack'){
    const qp=qzPack(_qzPack); if(!qp){ qzStop(); _gmView='qzhub'; return renderGamesPage(); }
    if(!QZ){ body.innerHTML=qzPackHTML(qp); if(sub) sub.textContent='Bilgi Yarışması · '+qp.name; return; }
    if(QZ.phase==='play'){ body.innerHTML=(QZ.mp&&QZ.hand&&QZ.pos)?mpHandHTML(QZ.mp,QZ.pos):qzPlayHTML(); if(sub) sub.textContent=qp.name+' · '+(QZ.mp?'Çok oyunculu':QZ.mode==='review'?'Yanlışlarım':(QZ_MODES.find(x=>x[0]===QZ.mode)||QZ_MODES[0])[2]); if(QZ.mp&&QZ.hand) mpFocus(); else qzAfter(); }
    else { body.innerHTML=qzResultHTML(); if(sub) sub.textContent=qp.name+' · sonuç'; }
    return;
  }
  if(_gmView==='gq'){
    if(!GQ){ body.innerHTML=gqSetupHTML(); if(sub) sub.textContent='Tahmin Oyunu · film & dizi'; return; }
    if(GQ.phase==='play'){ body.innerHTML=(GQ.mp&&GQ.hand&&GQ.q&&GQ.pos)?mpHandHTML(GQ.mp,GQ.pos):gqPlayHTML(); if(sub) sub.textContent='Tahmin Oyunu · '+(GQ.mp?'Çok oyunculu':(GQ_MODES.find(x=>x[0]===GQ.mode)||GQ_MODES[0])[2]); if(GQ.mp&&GQ.hand&&GQ.q) mpFocus(); else gqAfter(); }
    else { body.innerHTML=gqResultHTML(); if(sub) sub.textContent='Tahmin Oyunu · sonuç'; }
    return;
  }
  const rg=gmRegView(_gmView); if(rg&&rg.render&&_gmView!=='tot'){ rg.render(_gmView,body,sub); return; }
  if(!GM){ body.innerHTML=gmSetupHTML(); if(sub) sub.textContent='Bu mu, O mu? · film & dizi turnuvası'; return; }
  if(GM.phase==='play'){ body.innerHTML=gmPlayHTML(); if(sub) sub.textContent=gmRoundName(GM.cur.length)+' · '+GM.size+' içerikli turnuva'; }
  else { body.innerHTML=gmResultHTML(); if(sub) sub.textContent='Turnuva bitti · '+GM.size+' içerik'; const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0; }
}
document.addEventListener('keydown',e=>{
  if(!gmIsOpen()||_gmView!=='tot'||!GM||GM.phase!=='play') return;
  if(e.key==='ArrowLeft'||e.key==='1'){ e.preventDefault(); gmPick(0); }
  else if(e.key==='ArrowRight'||e.key==='2'){ e.preventDefault(); gmPick(1); }
  else if(e.key==='Backspace'){ e.preventDefault(); gmUndo(); }
});

// ===== OYUN ALTYAPISI: oyun kayıt defteri + çok oyunculu çekirdek =====
// YENİ OYUN EKLEME ŞABLONU
//  1) Kayıt: gmRegister({id,name,emoji,rgb:'r,g,b',desc, views:['mygame'],
//        tag:()=>'<span class="gm-gtag">Yeni</span>',          // seçim ekranındaki küçük etiket (isteğe bağlı)
//        render(view,body,sub){ body.innerHTML='…'; sub.textContent='…'; },   // oyun ekranını çizer
//        back(view){ return 'hub'; },                           // geri: gidilecek görünüm, false = bu ekranda kal
//        stop(){ … },                                           // sayfa kapanırken zamanlayıcıları temizle
//        mp:{min:2,max:6,modes:[['turns','🔁','Sırayla','açıklama'],['all','👀','Herkes aynı soru','açıklama']]},
//        mpInfo(U){ return 'ayar özeti (HTML)'; }, mpStart(sess){…}, mpGo(){…}, mpQuit(){…} });
//     Seçim ekranı kartı, geri tuşu, çıkışta temizlik ve "👥" rozeti kayıttan otomatik gelir.
//  2) Çok oyunculu (aynı cihazda sırayla): oyuncu kurulumu, sıra/“cihazı ver” ekranı, skor şeridi, sonuç ve
//     galibiyet geçmişi hazırdır. Oyun yalnızca şunları çağırır:
//       mpOpenSetup(id)            → oyuncu kurulum ekranını açar (oyun ekranındaki "👥" düğmesi)
//       mpStart(sess) kancası      → kurulum bitince oyunun başlangıç işlevi
//       mpQ(sess,istenen)          → soru sayısı (Sırayla'da oyuncu sayısının katı; 0 = yetersiz)
//       mpStep(sess)               → sıradaki {s,q,pi,first,last} ya da null (bitti)
//       mpHandHTML(sess,pos)       → “cihazı X'e ver” ekranı (düğme mpGo() kancasını çağırır)
//       mpBarHTML / mpBarRefresh   → üstteki skor şeridi; mpSync(sess,pos) görünen skoru günceller
//       P=sess.players[pos.pi]     → P.score/correct/wrong/streak/best/n/ms alanlarını doğrudan güncelle
//       mpRoundHTML(rows)          → “Herkes aynı soru” turu sonunda kim ne yaptı
//       mpFinish(sess) + mpResultHTML(sess,{…}) → galibiyet kaydı ve sonuç ekranı; mpRematch() rövanş
//  3) Oturum düz JSON'dur (işlev/DOM yok). Oda koduyla canlı oyun eklenirken aynı yapı Firebase'e yazılabilir.
const GM_REG=[];
function gmRegister(g){
  g.id=String(g.id).replace(/[^\w-]/g,'');
  g.views=(Array.isArray(g.views)&&g.views.length)?g.views:[g.view||g.id];
  g.view=g.view||g.views[0];
  const i=GM_REG.findIndex(x=>x.id===g.id);
  if(i>=0) GM_REG[i]=g; else GM_REG.push(g);
}
function gmReg(id){ return GM_REG.find(g=>g.id===id)||null; }
function gmRegView(v){ return GM_REG.find(g=>g.views.indexOf(v)>=0)||null; }
function gmRegStop(){ GM_REG.forEach(g=>{ try{ if(g.stop) g.stop(); }catch(e){} }); }
function gmOpenGame(id){ const g=gmReg(id); if(!g) return; if(g.open) g.open(); else gmGoto(g.view); }
function gmRgb(g){ return /^\d{1,3},\d{1,3},\d{1,3}$/.test(g.rgb||'')?g.rgb:'212,162,78'; }
function gmGameCardHTML(g){
  let tag=''; try{ tag=g.tag?(g.tag()||''):''; }catch(e){}
  const mp=g.mp?`<span class="gm-gtag mp">👥 ${g.mp.min||2}–${g.mp.max||MP_MAX} kişi</span>`:'';
  return `<button type="button" class="gm-gcard" style="--g:${gmRgb(g)}" onclick="gmOpenGame('${g.id}')"><div class="gm-gico">${_tx(g.emoji)}</div><div class="gm-gtxt"><h3>${_tx(g.name)}</h3><p>${_tx(g.desc)}</p>${tag}${mp}</div></button>`;
}

// ---------- çok oyunculu çekirdek ----------
const MP_MIN=2, MP_MAX=6;
const MP_COL=['#e5484d','#4c8fd6','#4cb782','#f2c94c','#b266e0','#f2994a'];
const MP_EMO=['🦊','🐼','🐯','🐸','🦄','🐙','🦁','🐧','🐵','🦉','🐲','🚀'];
let MP=null, _mpSetup=null;      // MP: etkin oturum · _mpSetup: kurulum ekranı durumu
function mpData(){
  S.games=S.games||{};
  const d=S.games.mp=(S.games.mp&&typeof S.games.mp==='object'&&!Array.isArray(S.games.mp))?S.games.mp:{};
  if(!Array.isArray(d.roster)) d.roster=[];
  if(!Array.isArray(d.hist)) d.hist=[];
  if(!Array.isArray(d.wins)) d.wins=[];
  if(!d.mode||typeof d.mode!=='object'||Array.isArray(d.mode)) d.mode={};
  return d;
}
function mpName(i,v){ const U=_mpSetup; if(U&&U.ps[i]) U.ps[i].n=String(v==null?'':v).slice(0,12); }
function mpTrim(s){ return _clean(s||'').replace(/\s+/g,' ').trim().slice(0,12); }
function mpFreeColor(ps){ const u=new Set(ps.map(p=>p.c)); let c=0; while(u.has(c)) c++; return c%MP_COL.length; }
function mpOpenSetup(gid){
  const g=gmReg(gid); if(!g||!g.mp) return;
  const d=mpData(), modes=g.mp.modes||[['turns','🔁','Sırayla','']];
  const ps=[], used=new Set();
  d.roster.slice(0,MP_MAX).forEach(r=>{ if(!r||typeof r!=='object') return; let c=Number.isInteger(r.c)&&r.c>=0&&r.c<MP_COL.length&&!used.has(r.c)?r.c:-1; if(c>=0) used.add(c); ps.push({n:String(r.n||'').slice(0,12),e:MP_EMO.indexOf(r.e)>=0?r.e:'',c}); });
  while(ps.length<MP_MIN) ps.push({n:'',e:'',c:-1});
  ps.forEach(p=>{ if(p.c<0){ let c=0; while(used.has(c)) c++; p.c=c; used.add(c); } if(!p.e) p.e=MP_EMO[p.c%MP_EMO.length]; });
  _mpSetup={gid:g.id,from:_gmView,mode:modes.some(m=>m[0]===d.mode[g.id])?d.mode[g.id]:modes[0][0],ps};
  gmGoto('mpsetup');
}
function mpMode(k){ const U=_mpSetup; if(!U) return; const g=gmReg(U.gid); if(g&&g.mp.modes.some(m=>m[0]===k)){ U.mode=k; renderGamesPage(); } }
function mpEmoji(i){
  const U=_mpSetup; if(!U||!U.ps[i]) return;
  const taken=new Set(U.ps.map((p,j)=>j===i?'':p.e)); let k=MP_EMO.indexOf(U.ps[i].e);
  for(let t=0;t<MP_EMO.length;t++){ k=(k+1)%MP_EMO.length; if(!taken.has(MP_EMO[k])) break; }
  U.ps[i].e=MP_EMO[k]; renderGamesPage();
}
function mpAdd(){
  const U=_mpSetup; if(!U||U.ps.length>=MP_MAX) return;
  const taken=new Set(U.ps.map(p=>p.e)), c=mpFreeColor(U.ps);
  U.ps.push({n:'',e:MP_EMO.find(e=>!taken.has(e))||MP_EMO[0],c}); renderGamesPage();
}
function mpDel(i){ const U=_mpSetup; if(!U||U.ps.length<=MP_MIN||!U.ps[i]) return; U.ps.splice(i,1); renderGamesPage(); }
function mpShuffle(){ const U=_mpSetup; if(!U) return; U.ps=gmShuffle(U.ps.slice()); renderGamesPage(); }
function mpCreate(gid,mode,list){
  const used=new Set();
  const players=list.slice(0,MP_MAX).map((p,i)=>{
    let n=mpTrim(p.n)||('Oyuncu '+(i+1)); const base=n; let k=2;
    while(used.has(n.toLocaleLowerCase('tr'))) n=base+' '+(k++);
    used.add(n.toLocaleLowerCase('tr'));
    const c=Number.isInteger(p.c)&&p.c>=0&&p.c<MP_COL.length?p.c:i%MP_COL.length;
    return {i,name:n,emoji:p.e||MP_EMO[i%MP_EMO.length],c,color:MP_COL[c],score:0,vs:0,correct:0,wrong:0,streak:0,best:0,n:0,ms:0};
  });
  return {id:gtUid('m'),gid,mode,at:Date.now(),n:players.length,players,Q:0,s:-1,done:false,win:[]};
}
function mpStartGame(){
  const U=_mpSetup; if(!U) return;
  const g=gmReg(U.gid); if(!g||!g.mp||!g.mpStart) return;
  const d=mpData();
  d.roster=U.ps.map(p=>({n:mpTrim(p.n),e:p.e,c:p.c}));
  d.mode[U.gid]=U.mode;
  const sess=mpCreate(U.gid,U.mode,U.ps);
  _gmView=U.from||'hub'; _mpSetup=null; MP=sess;
  saveS();
  g.mpStart(sess);
}
function mpRematch(){
  const M=MP; if(!M) return; const g=gmReg(M.gid); if(!g||!g.mpStart) return;
  const ps=M.players.map(p=>({n:p.name,e:p.emoji,c:p.c})); ps.push(ps.shift());   // başlangıç sırası bir kayar
  MP=mpCreate(M.gid,M.mode,ps); g.mpStart(MP);
}
function mpGo(){ const g=MP&&gmReg(MP.gid); if(g&&g.mpGo) g.mpGo(); }
function mpQuit(){ const g=MP&&gmReg(MP.gid); if(g&&g.mpQuit) g.mpQuit(); }
function mpFocus(){ setTimeout(()=>{ const b=document.getElementById('mpGo'); if(b){ try{ b.focus({preventScroll:true}); }catch(e){ b.focus(); } } },0); }

// ---------- sıra / konum ----------
// turns: her soru bir oyuncuya gider (soru k → oyuncu k mod n).  all: aynı soru herkese sırayla sorulur.
function mpQ(sess,want){ const n=sess.n; want=Math.max(0,want|0); sess.Q=sess.mode==='turns'?Math.floor(want/n)*n:want; return sess.Q; }
function mpTotal(sess){ return sess.mode==='all'?sess.Q*sess.n:sess.Q; }
function mpPos(sess){
  const s=sess.s, n=sess.n; if(s<0||s>=mpTotal(sess)) return null;
  const all=sess.mode==='all';
  return {s,q:all?Math.floor(s/n):s,pi:s%n,first:!all||s%n===0,last:!all||s%n===n-1};
}
function mpStep(sess){ sess.s++; return mpPos(sess); }
function mpSync(sess,pos){ if(sess.mode==='turns'||(pos&&pos.last)) sess.players.forEach(P=>{ P.vs=P.score; }); }

// ---------- ekran parçaları ----------
function mpBarHTML(sess,pi){
  return `<div class="mp-bar" id="mpBar">${sess.players.map(P=>`<div class="mp-chip${P.i===pi?' on':''}" style="--mp-c:${P.color}"><span class="mp-e">${P.emoji}</span><span class="mp-n">${_tx(P.name)}</span><b>${gqNum(P.vs)}</b></div>`).join('')}</div>`;
}
function mpBarRefresh(sess,pi){ const el=document.getElementById('mpBar'); if(el) el.outerHTML=mpBarHTML(sess,pi); }
function mpHandHTML(sess,pos){
  const P=sess.players[pos.pi], all=sess.mode==='all';
  const sub=all?`Herkes aynı soruyu cevaplıyor · ${pos.pi+1}/${sess.n}. oyuncu. Cevaplar tur bitene kadar gizli kalır.`:'Cihazı ona ver; hazır olunca dokunsun.';
  return `<div class="gq-wrap">${mpBarHTML(sess,pos.pi)}<div class="mp-hand" style="--mp-c:${P.color}"><div class="gm-round">SORU ${pos.q+1} / ${sess.Q}</div><div class="mp-hav">${P.emoji}</div><div class="mp-hname">${_tx(P.name)}</div><div class="mp-hsub">Sıra bu oyuncuda. ${sub}</div><button type="button" class="btn btn-p mp-go" id="mpGo" onclick="mpGo()">▶ Hazırım</button><button type="button" class="mv-hbtn" onclick="mpQuit()">✕ Oyunu bitir</button></div></div>`;
}
function mpRoundHTML(rows){
  return `<div class="mp-round">${rows.map(r=>`<div class="mp-rc ${r.ok?'ok':'bad'}" style="--mp-c:${r.color}"><span>${r.emoji}</span><b>${_tx(r.name)}</b><span>${r.ok?'✅ +'+r.pts:(r.timeout?'⏰':'❌')}</span></div>`).join('')}</div>`;
}

// ---------- sonuç ----------
function mpRanks(sess){
  const arr=sess.players.slice().sort((a,b)=>b.score-a.score||b.correct-a.correct||a.i-b.i);
  let r=0; return arr.map((p,k)=>{ if(k>0&&(p.score!==arr[k-1].score||p.correct!==arr[k-1].correct)) r=k; return {p,rank:r}; });
}
function mpFinish(sess){
  if(!sess||sess.done) return; sess.done=true;
  const rk=mpRanks(sess), top=rk.filter(x=>x.rank===0).map(x=>x.p);
  sess.win=(top.length<sess.n&&top[0]&&top[0].score>0)?top.map(p=>p.name):[];
  if(!sess.players.some(p=>p.n>0)) return;
  const d=mpData();
  sess.win.forEach(n=>{ const w=d.wins.find(x=>x&&x.n===n); if(w) w.c=(w.c|0)+1; else d.wins.push({n,c:1}); });
  d.wins.sort((a,b)=>(b.c|0)-(a.c|0)); if(d.wins.length>20) d.wins.length=20;
  d.hist.unshift({at:Date.now(),gid:sess.gid,mode:sess.mode,n:sess.n,win:sess.win.slice(),rows:rk.map(x=>({n:x.p.name,e:x.p.emoji,s:x.p.score,c:x.p.correct}))});
  if(d.hist.length>15) d.hist.length=15;
  saveS();
}
function mpResultHTML(sess,o){
  const rk=mpRanks(sess), medal=['🥇','🥈','🥉'], won=sess.win.length>0;
  const head=sess.win.length===1?`<div class="mp-win">🏆 ${_tx(sess.win[0])} kazandı!</div>`:sess.win.length>1?`<div class="mp-win">🤝 Berabere: ${_tx(sess.win.join(' · '))}</div>`:`<div class="mp-win">🤝 Berabere</div>`;
  const rows=rk.map(({p,rank})=>{
    const avg=p.n?(p.ms/p.n/1000).toFixed(1):'—';
    return `<div class="mp-rrow${rank===0&&won?' top':''}" style="--mp-c:${p.color}"><div class="mp-medal">${rank<3&&won?medal[rank]:(rank+1)}</div><div class="mp-rav">${p.emoji}</div><div class="mp-rinfo"><div class="mp-rname">${_tx(p.name)}</div><div class="mp-rmeta">${p.correct}/${p.n} doğru · en uzun seri ${p.best} · ort. ${avg} sn</div></div><div class="mp-rscore">${gqNum(p.score)}</div></div>`;
  }).join('');
  return `<div class="gm-result gq-resbox"><div class="gm-crown">${o.head}</div>${head}<div class="mp-rank">${rows}</div>
    <div class="gm-actions">${o.again===undefined?`<button class="btn btn-p" onclick="mpRematch()">🔁 Rövanş</button>`:(o.again?`<button class="btn btn-p" onclick="${o.again}">${o.againLabel||'🔁 Rövanş'}</button>`:'')}<button class="btn btn-g" onclick="${o.exit}">${o.exitLabel||'⚙️ Ayarlar'}</button></div>${o.extra||''}</div>`;
}

// ---------- kurulum ekranı ----------
function mpSetupHTML(){
  const U=_mpSetup, g=U&&gmReg(U.gid); if(!g||!g.mp) return '';
  const d=mpData(), rgb=gmRgb(g);
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(${rgb},.2),rgba(${rgb},.04));border-color:rgba(${rgb},.38);"><div class="gm-hero-ico">${_tx(g.emoji)}</div><div><h2>${_tx(g.name)}</h2><p>👥 Çok oyunculu · Tek cihazı sırayla kullanırsınız. Sırası gelen oyuncu ekrana bakar, diğerleri bekler.</p></div></div>`;
  const modes=g.mp.modes.map(([k,ic,l,ds])=>`<button type="button" class="gq-mode${U.mode===k?' on':''}" onclick="mpMode('${k}')"><span>${ic}</span><b>${l}</b><small>${ds}</small></button>`).join('');
  const rows=U.ps.map((p,i)=>`<div class="mp-prow" style="--mp-c:${MP_COL[p.c]}"><button type="button" class="mp-av" onclick="mpEmoji(${i})" aria-label="Simgeyi değiştir">${p.e}</button><input class="inp" type="text" maxlength="12" value="${_tx(p.n)}" placeholder="Oyuncu ${i+1}" autocomplete="off" oninput="mpName(${i},this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}"><button type="button" class="mp-x" ${U.ps.length<=MP_MIN?'disabled':''} onclick="mpDel(${i})" aria-label="Oyuncuyu çıkar">✕</button></div>`).join('');
  const tools=`<div class="mp-tools">${U.ps.length<MP_MAX?`<button type="button" class="mv-hbtn" onclick="mpAdd()">＋ Oyuncu ekle</button>`:''}<button type="button" class="mv-hbtn" onclick="mpShuffle()">🔀 Sırayı karıştır</button></div>`;
  let info=''; try{ info=g.mpInfo?g.mpInfo(U):''; }catch(e){}
  const wins=d.wins.slice(0,6).map(w=>`<span class="mp-wchip"><b>${_tx(w.n)}</b> · ${w.c|0} 🏆</span>`).join('');
  const hist=d.hist.slice(0,4).map(h=>{
    const gg=gmReg(h.gid), dt=new Date(h.at).toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
    const w=Array.isArray(h.win)&&h.win.length?'🏆 '+h.win.map(x=>_tx(x)).join(' · '):'🤝 Berabere';
    return `<div class="mp-hrow"><span>${gg?_tx(gg.emoji):'🎮'} ${w}</span><small>${h.n|0} kişi · ${dt}</small></div>`;
  }).join('');
  return `${hero}<div class="gm-lbl">Oyun biçimi</div><div class="gq-modes">${modes}</div>
    <div class="gm-lbl">Oyuncular · ${U.ps.length}</div><div class="mp-plist">${rows}</div>${tools}
    ${info?`<div class="gm-info-line" style="margin-bottom:12px;">${info}</div>`:''}
    <button class="btn btn-p gm-start" onclick="mpStartGame()">🏁 Oyunu Başlat</button>
    ${wins?`<div class="cdp-sec">🏆 Galibiyetler</div><div class="mp-wins">${wins}</div>`:''}${hist?`<div class="cdp-sec">Son maçlar</div><div class="mp-hist">${hist}</div>`:''}`;
}

// ---------- mevcut oyunların kaydı ----------
gmRegister({id:'tot',name:'Bu mu, O mu?',emoji:'🆚',rgb:'212,162,78',desc:'Film ve dizileri ikişer ikişer karşılaştır; şampiyonunu bul.',views:['tot'],
  tag:()=>{ const past=((S.games&&S.games.tot)||[]).length; return (GM&&GM.phase==='play')?`<span class="gm-gtag live">▶ Devam eden turnuva · ${_tx(gmRoundName(GM.cur.length))}</span>`:(past?`<span class="gm-gtag">${past} turnuva oynadın</span>`:''); }});
gmRegister({id:'tier',name:'Tier Listesi',emoji:'📊',rgb:'124,108,240',desc:'İçerikleri kendi kademelerine diz: S–F, “favori → nefret” ya da tamamen kendi sıralaman.',view:'tierhub',views:['tierhub','tier'],
  tag:()=>{ const n=gtLists().length; return n?`<span class="gm-gtag">${n} kayıtlı liste</span>`:`<span class="gm-gtag">Yeni</span>`; }});
gmRegister({id:'gq',name:'Tahmin Oyunu',emoji:'🎯',rgb:'45,194,180',desc:'Poster, özet ya da oyunculardan yapımı tahmin et. Dört şık, hızlı bildikçe daha çok puan.',views:['gq'],
  tag:()=>{ const gb=gqBest(); return (gb.classic||gb.streak||gb.time)?`<span class="gm-gtag">${gb.classic?'🏅 '+gqNum(gb.classic.score)+' puan':gb.streak?'🔥 '+gb.streak.correct+' seri':'⏱️ '+gb.time.correct+' doğru'}</span>`:`<span class="gm-gtag">Yeni</span>`; },
  mp:{min:2,max:MP_MAX,modes:[['turns','🔁','Sırayla','Her soru bir oyuncuya gider; sırayla cevaplarsınız.'],['all','👀','Herkes aynı soru','Aynı soru herkese sorulur. Cevaplar tur bitene kadar gizli kalır.']]},
  mpInfo:U=>{ const n=U.ps.length, want=_gqCfg.qn||10, Q=U.mode==='turns'?Math.floor(want/n)*n:want;
    return Q?`Klasik biçim · <b style="color:var(--text);">${Q}</b> soru${U.mode==='turns'?` (herkes ${Q/n} soru cevaplar)`:' (herkes hepsini cevaplar)'} · soru başına ${GQ_T} sn · joker yok. Soru türleri ve havuz Tahmin Oyunu ayarlarından gelir (${_gqCfg.sk==='tmdb'?'🌍 TMDB':'📚 Listem'}).`:`⚠️ ${n} oyuncu için soru sayısı yetersiz. Tahmin Oyunu ekranından daha yüksek bir soru sayısı seç.`; },
  mpStart:s=>gqStart(s), mpGo:()=>gqGo(), mpQuit:()=>gqQuit()});
gmRegister({id:'qz',name:'Bilgi Yarışması',emoji:'🧠',rgb:'232,106,168',desc:'Evren paketleriyle ilginç sorular: Marvel, DC, Harry Potter, Breaking Bad… ya da kendi sorularını yaz.',views:['qzhub','qzpack','qzedit'],view:'qzhub',
  tag:()=>{ const qd=qzData(), qn=qd.packs.reduce((a,p)=>a+p.qs.length,0), qzNew=QZ_STARTERS.filter(st=>!qzOffered(qd).has(st.sid));
    return !qd.seeded?`<span class="gm-gtag">${QZ_STARTERS.length} hazır paket</span>`:qzNew.length?`<span class="gm-gtag">✨ Yeni: ${_tx(qzNew.map(s=>s.name).join(', '))}</span>`:`<span class="gm-gtag">${qd.packs.length} paket · ${qn} soru</span>`; },
  mp:{min:2,max:MP_MAX,modes:[['turns','🔁','Sırayla','Her soru bir oyuncuya gider; sırayla cevaplarsınız.'],['all','👀','Herkes aynı soru','Aynı soru herkese sorulur. Cevaplar tur bitene kadar gizli kalır.']]},
  mpInfo:U=>{ const p=qzPack(_qzPack); if(!p) return ''; const pool=qzPool(p), n=U.ps.length, want=Math.min(_qzCfg.qn||pool.length,pool.length), Q=U.mode==='turns'?Math.floor(want/n)*n:want;
    return Q?`<b style="color:var(--text);">${_tx(p.name)}</b> · Klasik biçim · <b style="color:var(--text);">${Q}</b> soru${U.mode==='turns'?` (herkes ${Q/n} soru cevaplar)`:' (herkes hepsini cevaplar)'} · soru başına 15–45 sn · joker ve atlama yok. Kategori ve zorluk filtresi paket ekranından gelir.`:`⚠️ Bu ayarla ${n} oyuncu için yeterli soru yok (en az ${n} soru gerekir). Paket ekranında soru sayısını ya da filtreleri değiştir.`; },
  mpStart:s=>qzStartMp(s), mpGo:()=>qzGo(), mpQuit:()=>qzQuit()});


// ===== ODA KODLU CANLI MOD (Firebase Firestore) =====
// Koleksiyon:  bobin_rooms/{KOD}                 oda durumu — yalnızca oda sahibi yazar
//              bobin_rooms/{KOD}/players/{uid}   oyuncu profili + son cevabı — oyuncu yalnızca kendini yazar
// Oda sahibi "otorite"dir: soruları üretir, cevapları puanlar, sonucu odaya yazar. Doğru cevap odaya tur kapanana kadar
// hiç yazılmaz (herkese yalnızca soru verisi gider; cevap anahtarı oda sahibinin bellek­inde kalır).
// Oda sahibinin oyunu için kayıtlı oyunda `room` kancası tanımlanır (aşağıda RM_QZ / RM_GQ örnekleri):
//   room:{ open()→{title,emoji,total,sub,R}|{err}, prepare?(R), round(R,i)→{pub,secret,T}|null, score(R,i,secret,{v,ms},T)→{ok,pts,pick},
//          reveal(R,i,secret)→{…herkese açık alanlar}, revealMs?(rev), view(round,env)→html, revealView(round,rev,env)→html, after?(round,env) }
// Kimlik: Google ile girişliysen o hesap; değilse ayrı bir Firebase uygulamasında ("bobin_rooms") anonim giriş — Bobin'in bulut
// senkronuna dokunmaz.
const RM_MAX=8, RM_ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789', RM_LEN=5, RM_STALE=45000;
const RM_T={reveal:4500,grace:2500,cap:0};          // cap: test için tur süresi üst sınırı (sn); 0 = kapalı
const RM_RULES=[
'// bobin_rooms: canlı oda modu (mevcut kurallarının İÇİNE, "match /databases/{database}/documents {" bloğuna ekle)',
'match /bobin_rooms/{code} {',
'  allow get: if request.auth != null;',
'  allow create: if request.auth != null && request.resource.data.host == request.auth.uid;',
'  allow update, delete: if request.auth != null && resource.data.host == request.auth.uid;',
'  match /players/{pid} {',
'    allow read: if request.auth != null;',
'    allow create, update: if request.auth != null && request.auth.uid == pid;',
'    allow delete: if request.auth != null && (request.auth.uid == pid || get(/databases/$(database)/documents/bobin_rooms/$(code)).data.host == request.auth.uid);',
'  }',
'}'].join('\n');
let RM=null, _rmCtxP=null, _rmJoin={code:'',err:'',rules:false,busy:false,anon:false};

// ---------- hata / kimlik ----------
function rmErr(code,msg){ const e=new Error(msg); e.rm=code; return e; }
function rmMsg(e){
  if(e&&e.rm) return e.message;
  const c=String((e&&e.code)||'');
  if(c.indexOf('permission-denied')>=0) return 'Oda izni reddedildi. Firebase kurallarına oda kuralları eklenmemiş olabilir.';
  if(c==='auth/operation-not-allowed'||c==='auth/admin-restricted-operation') return 'Anonim giriş kapalı. Firebase → Authentication → Sign-in method bölümünde “Anonymous” seçeneğini aç ya da Google ile giriş yap.';
  if(c==='unavailable'||c==='auth/network-request-failed') return 'Bağlantı kurulamadı. İnternetini kontrol et.';
  return 'Oda hatası: '+((e&&e.message)||c||'bilinmiyor');
}
function rmFlags(e){ const c=String((e&&e.code)||''); return {rules:c.indexOf('permission-denied')>=0,anon:c==='auth/operation-not-allowed'||c==='auth/admin-restricted-operation'}; }
async function rmCtx(){
  if(typeof fbUser!=='undefined'&&fbUser&&fbDb) return {db:fbDb,uid:fbUser.uid,kind:'google'};
  if(typeof firebase==='undefined'||!firebase||!firebase.initializeApp) throw rmErr('nofb','Çevrimiçi hizmet yüklenemedi. İnternet bağlantını kontrol et.');
  if(!_rmCtxP) _rmCtxP=(async()=>{
    let app; try{ app=firebase.app('bobin_rooms'); }catch(e){ app=firebase.initializeApp(FB_CONFIG,'bobin_rooms'); }
    const au=app.auth();
    let u=await new Promise(res=>{ let un=null,done=false; const fin=x=>{ if(done) return; done=true; try{ if(un) un(); }catch(e){} res(x); }; un=au.onAuthStateChanged(fin); setTimeout(()=>fin(au.currentUser||null),2500); });
    if(!u){ const r=await au.signInAnonymously(); u=r.user; }
    return {db:app.firestore(),uid:u.uid,kind:'anon'};
  })();
  try{ return await _rmCtxP; }catch(e){ _rmCtxP=null; throw e; }
}
const rmCode=()=>{ const a=new Uint32Array(RM_LEN); crypto.getRandomValues(a); return Array.from(a,x=>RM_ALPHA[x%RM_ALPHA.length]).join(''); };
const rmNormCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,RM_LEN);
const rmDelay=ms=>new Promise(r=>setTimeout(r,ms));
const rmJ=o=>JSON.parse(JSON.stringify(o==null?null:o));      // Firestore `undefined` kabul etmez
function rmExpire(now){ try{ return firebase.firestore.Timestamp.fromMillis(now+6*3600*1000); }catch(e){ return null; } }

// ---------- profil / oyuncular ----------
function rmMe(){
  const d=mpData(), m=(d.me&&typeof d.me==='object')?d.me:{};
  let n=mpTrim(m.n); if(!n&&typeof fbUser!=='undefined'&&fbUser&&fbUser.displayName) n=mpTrim(String(fbUser.displayName).split(' ')[0]);
  const e=MP_EMO.indexOf(m.e)>=0?m.e:MP_EMO[Math.floor(Math.random()*MP_EMO.length)];
  return {n,e};
}
function rmSaveMe(n,e){ const d=mpData(); d.me={n:mpTrim(n),e}; saveS(); }
function rmPlayers(){
  if(!RM) return [];
  const now=Date.now();
  const arr=Object.keys(RM.players).map(uid=>{ const p=RM.players[uid]||{}; return {uid,n:mpTrim(p.n)||'Oyuncu',e:MP_EMO.indexOf(p.e)>=0?p.e:MP_EMO[0],c:Math.abs(p.c|0)%MP_COL.length,joined:+p.joined||0,seen:+p.seen||0,a:(p.a&&typeof p.a==='object')?p.a:null}; });
  arr.forEach(p=>{ p.off=p.uid!==RM.ctx.uid&&p.seen&&(now-p.seen)>RM_STALE; });
  return arr.sort((x,y)=>x.joined-y.joined||(x.uid<y.uid?-1:1));
}
const rmSafeId=s=>String(s).replace(/[^\w-]/g,'');
function rmProfile(me,c,now){ return {n:me.n||'Oyuncu',e:me.e,c,joined:now,seen:now,a:null}; }
function rmFreeColor(){ const u=new Set(rmPlayers().map(p=>p.c)); let c=0; while(u.has(c)&&c<MP_COL.length-1) c++; return c; }

// ---------- oda kurma / katılma ----------
async function rmCreate(gid){
  const g=gmReg(gid); if(!g||!g.room||RM) return;
  const info=g.room.open();
  if(!info||info.err){ toast((info&&info.err)||'Oda kurulamadı','error'); return; }
  toast('Oda kuruluyor…','info',1500);
  try{
    const ctx=await rmCtx(), me=rmMe();
    let code='',ref=null;
    for(let t=0;t<8;t++){ code=rmCode(); ref=ctx.db.collection('bobin_rooms').doc(code); const s=await ref.get(); if(!s.exists) break; if(t===7) throw rmErr('code','Oda kodu üretilemedi, tekrar dene.'); }
    const now=Date.now(), doc={v:1,code,gid,host:ctx.uid,title:String(info.title||g.name).slice(0,60),emoji:String(info.emoji||g.emoji),sub:String(info.sub||'').slice(0,100),total:info.total|0,gen:0,status:'lobby',r:-1,T:0,round:null,reveal:null,board:{},created:now,updated:now};
    const ex=rmExpire(now); if(ex) doc.expireAt=ex;
    await ref.set(doc);
    await ref.collection('players').doc(ctx.uid).set(rmProfile(me,0,now));
    rmStart({role:'host',code,gid,ctx,ref,game:g.room,R:info.R,total:info.total|0});
  }catch(e){ rmShowErr(e); }
}
function rmStart(o){
  RM=Object.assign({room:null,players:Object.create(null),key:'',my:{done:false},t0:0,lastSnap:Date.now(),warn:false,seenSelf:false,leaving:false,dead:false,busy:false,err:'',rec:-1,secret:[],board:{},pre:null,cur:null,closing:false,tClose:0,tNext:0,tEarly:0,tName:0},o);
  RM.unRoom=RM.ref.onSnapshot(s=>rmOnRoom(s),e=>rmLive(e));
  RM.unPl=RM.ref.collection('players').onSnapshot(s=>rmOnPlayers(s),e=>rmLive(e));
  RM.hb=setInterval(rmBeat,12000); RM.wd=setInterval(rmWatch,4000);
  try{ localStorage.setItem('bobin_room',JSON.stringify({code:o.code,role:o.role,gid:o.gid,t:Date.now()})); }catch(e){}
  _gmView='rmroom'; renderGamesPage(); gtTop();
}
function rmShowErr(e){
  const f=rmFlags(e); _rmJoin.err=rmMsg(e); _rmJoin.rules=f.rules; _rmJoin.anon=f.anon; _rmJoin.busy=false;
  if(_gmView!=='rmjoin') gmGoto('rmjoin'); else renderGamesPage();
}
function rmOpenJoin(code){ _rmJoin.code=rmNormCode(code||_rmJoin.code); _rmJoin.err=''; _rmJoin.rules=false; _rmJoin.anon=false; _rmJoin.busy=false; gmGoto('rmjoin'); }
function rmJoinCode(v){ _rmJoin.code=rmNormCode(v); const i=document.getElementById('rmJoinIn'); if(i&&i.value!==_rmJoin.code) i.value=_rmJoin.code; }
async function rmJoin(code,resume){
  code=rmNormCode(code||_rmJoin.code);
  if(RM) return;
  const nm=document.getElementById('rmJoinName'); const me=rmMe(); if(nm) me.n=mpTrim(nm.value)||me.n;
  if(me.n) rmSaveMe(me.n,me.e);                          // hata olup ekran yenilense de ad kaybolmasın
  if(code.length!==RM_LEN){ _rmJoin.err='Oda kodu '+RM_LEN+' karakter olmalı.'; _rmJoin.rules=_rmJoin.anon=false; renderGamesPage(); return; }
  if(!me.n){ _rmJoin.err='Önce bir takma ad yaz.'; _rmJoin.rules=_rmJoin.anon=false; renderGamesPage(); return; }
  _rmJoin.busy=true; _rmJoin.err=''; renderGamesPage();
  try{
    const ctx=await rmCtx(), ref=ctx.db.collection('bobin_rooms').doc(code), s=await ref.get();
    if(!s.exists) throw rmErr('none','Bu kodla bir oda bulunamadı.');
    const r=s.data()||{};
    if(r.status==='closed') throw rmErr('closed','Bu oda kapatılmış.');
    const mine=await ref.collection('players').doc(ctx.uid).get();
    if(!mine.exists){
      if(r.status!=='lobby') throw rmErr('started','Oyun çoktan başlamış. Bir sonraki oyunda katılabilirsin.');
      const all=await ref.collection('players').get(); const used=new Set(); all.forEach(d=>used.add((d.data()||{}).c|0));
      if(all.size>=RM_MAX) throw rmErr('full','Oda dolu ('+RM_MAX+' kişi).');
      let c=0; while(used.has(c)&&c<MP_COL.length-1) c++;
      await ref.collection('players').doc(ctx.uid).set(rmProfile(me,c,Date.now()));
    }
    rmSaveMe(me.n,me.e);
    _rmJoin.busy=false;
    rmStart({role:'guest',code,gid:String(r.gid||''),ctx,ref,game:(gmReg(r.gid)||{}).room||null});
  }catch(e){ if(e&&(e.rm==='none'||e.rm==='closed')){ try{ localStorage.removeItem('bobin_room'); }catch(_){} } rmShowErr(e); }
}

// ---------- dinleyiciler ----------
function rmOnRoom(s){
  const R=RM; if(!R||R.dead) return;
  R.lastSnap=Date.now(); R.warn=false;
  if(!s.exists){ if(!R.leaving) rmClosed(R.role==='host'?'':'Oda kapatıldı.'); return; }
  const d=s.data()||{};
  if(d.status==='closed'){ if(R.role!=='host') rmClosed('Oda sahibi odayı kapattı.'); return; }
  R.room=d; if(!R.game) R.game=(gmReg(d.gid)||{}).room||null; R.gid=String(d.gid||R.gid);
  rmRender();
}
function rmOnPlayers(s){
  const R=RM; if(!R||R.dead) return;
  const m=Object.create(null); s.forEach(d=>{ m[d.id]=d.data()||{}; });
  R.players=m;
  if(m[R.ctx.uid]) R.seenSelf=true;
  else if(R.seenSelf&&!R.leaving){ rmClosed('Odadan çıkarıldın.'); return; }
  rmRender();
  if(R.role==='host') rmCheckAll();
}
function rmLive(e){ const R=RM; if(!R||R.leaving) return; R.err=rmMsg(e); R.rules=rmFlags(e).rules; if(gmIsOpen()&&_gmView==='rmroom') renderGamesPage(); }
function rmBeat(){
  const R=RM; if(!R||R.dead) return;
  const now=Date.now();
  R.ref.collection('players').doc(R.ctx.uid).update({seen:now}).catch(()=>{});
  if(R.role==='host') R.ref.update({updated:now}).catch(()=>{});
}
function rmWatch(){
  const R=RM; if(!R||R.dead||!R.room) return;
  if(gmIsOpen()&&_gmView==='rmroom') rmPartial();          // bağlantısı kesilenlerin rozetini zamanla güncelle
  if(R.role==='host'){ rmCheckAll(); return; }
  const w=(R.room.status==='q'||R.room.status==='reveal')&&(Date.now()-R.lastSnap>RM_STALE);
  if(w!==R.warn){ R.warn=w; const el=document.getElementById('rmWarn'); if(el) el.style.display=w?'':'none'; }
}
async function rmClosed(msg){
  const R=RM; if(!R) return;
  rmCleanup(R); RM=null;
  try{ localStorage.removeItem('bobin_room'); }catch(e){}
  if(msg) toast(msg,'info',4000);
  if(gmIsOpen()&&(_gmView==='rmroom'||_gmView==='rmjoin')){ _gmView='hub'; renderGamesPage(); gtTop(); }
}
function rmCleanup(R){
  R.dead=true; R.leaving=true;
  ['unRoom','unPl'].forEach(k=>{ try{ if(R[k]) R[k](); }catch(e){} });
  clearInterval(R.hb); clearInterval(R.wd); clearTimeout(R.tClose); clearTimeout(R.tNext); clearTimeout(R.tEarly); clearTimeout(R.tName); clearInterval(R.tick);
}
async function rmTeardown(){
  const R=RM; if(!R) return;
  const ids=Object.keys(R.players);
  rmCleanup(R); RM=null;
  try{ localStorage.removeItem('bobin_room'); }catch(e){}
  try{
    if(R.role==='host'){
      await R.ref.update({status:'closed',updated:Date.now()});
      await rmDelay(700);
      for(const id of ids){ try{ await R.ref.collection('players').doc(id).delete(); }catch(e){} }
      await R.ref.delete();
    } else await R.ref.collection('players').doc(R.ctx.uid).delete();
  }catch(e){}
}
function rmCanClose(){ const R=RM; if(R&&R.role==='host'&&R.room&&(R.room.status==='q'||R.room.status==='reveal')) return confirm('Odayı kapatırsan oyun herkes için biter. Kapatılsın mı?'); return true; }
async function rmLeave(){
  if(!rmCanClose()) return;
  await rmTeardown();
  _gmView='hub'; renderGamesPage(); gtTop();
}
async function rmKick(uid){ const R=RM; if(!R||R.role!=='host'||uid===R.ctx.uid) return; try{ await R.ref.collection('players').doc(uid).delete(); }catch(e){ toast(rmMsg(e),'error'); } }
// sayfa açılırken: yarım kalmış oda kaydı (oda sahibiyse sessizce kapat, oyuncuysa "odaya dön" öner)
function rmBoot(){
  if(RM) return;
  let st=null; try{ st=JSON.parse(localStorage.getItem('bobin_room')||'null'); }catch(e){}
  if(!st||!st.code) return;
  if(Date.now()-(+st.t||0)>6*3600*1000){ try{ localStorage.removeItem('bobin_room'); }catch(e){} return; }
  if(st.role==='host'){
    try{ localStorage.removeItem('bobin_room'); }catch(e){}
    (async()=>{ try{ const ctx=await rmCtx(), ref=ctx.db.collection('bobin_rooms').doc(st.code), s=await ref.get(); if(!s.exists||(s.data()||{}).host!==ctx.uid) return;
      await ref.update({status:'closed',updated:Date.now()}); const ps=await ref.collection('players').get(); const ids=[]; ps.forEach(d=>ids.push(d.id)); for(const id of ids){ try{ await ref.collection('players').doc(id).delete(); }catch(e){} } await ref.delete(); }catch(e){} })();
  }
}

// ---------- oda sahibi: oyun akışı ----------
async function rmHostStart(){
  const R=RM; if(!R||R.role!=='host'||R.busy||!R.room||(R.room.status!=='lobby')) return;
  const pl=rmPlayers().filter(p=>!p.off);
  if(pl.length<2){ toast('Başlamak için en az 2 oyuncu gerekir','error'); return; }
  R.busy=true; R.err=''; rmRender(true);
  try{
    const info=R.game.open(); if(!info||info.err) throw rmErr('open',(info&&info.err)||'Oyun hazırlanamadı');
    R.R=info.R; R.total=info.total|0;
    if(R.game.prepare){ const t=await R.game.prepare(R.R); if(t&&t.total) R.total=t.total|0; }
    if(R.total<1) throw rmErr('empty','Bu ayarla soru çıkmıyor.');
    R.secret=[]; R.board={}; R.pre=null; R.cur=null; R.closing=false;
    R.gen=(R.room.gen|0)+1;
    await rmHostRound(0);
  }catch(e){ R.err=rmMsg(e); toast(R.err,'error',4500); }
  R.busy=false; rmRender(true);
}
async function rmHostRound(i){
  const R=RM; if(!R||R.dead) return;
  if(i>=R.total){ rmHostFinish(); return; }
  let p=null;
  try{ p=await ((R.pre&&R.pre.i===i)?R.pre.p:R.game.round(R.R,i)); }catch(e){ p=null; }
  if(!RM||RM!==R||R.dead) return;
  if(!p){ R.total=i; rmHostFinish(); return; }
  let T=+p.T||20; if(RM_T.cap) T=Math.min(T,RM_T.cap);
  R.secret[i]=p.secret; R.cur={i,T}; R.closing=false;
  R.pre=null;
  await R.ref.update({status:'q',gen:R.gen,r:i,T,round:rmJ(p.pub),reveal:null,total:R.total,board:rmJ(R.board),updated:Date.now()}).catch(e=>rmLive(e));
  if(i+1<R.total){ const pr=R.game.round(R.R,i+1); pr.catch(()=>{}); R.pre={i:i+1,p:pr}; }
  clearTimeout(R.tClose); R.tClose=setTimeout(()=>rmClose(i),T*1000+RM_T.grace);
}
function rmCheckAll(){
  const R=RM; if(!R||R.role!=='host'||!R.room||R.room.status!=='q'||R.closing||!R.cur) return;
  const gen=R.room.gen|0, r=R.room.r, act=rmPlayers().filter(p=>!p.off);
  if(act.length&&act.every(p=>p.a&&(p.a.g|0)===gen&&p.a.r===r)){ clearTimeout(R.tEarly); const i=r; R.tEarly=setTimeout(()=>rmClose(i),450); }
}
function rmClose(i){
  const R=RM; if(!R||R.dead||R.closing||!R.cur||R.cur.i!==i||!R.room||R.room.status!=='q') return;
  R.closing=true; clearTimeout(R.tClose); clearTimeout(R.tEarly);
  const T=R.cur.T, gen=R.room.gen|0, res={};
  rmPlayers().forEach(p=>{
    const a=(p.a&&(p.a.g|0)===gen&&p.a.r===i)?p.a:null;
    const ms=a?Math.max(150,Math.min(+a.ms||T*1000,T*1000)):0;
    const sc=a?R.game.score(R.R,i,R.secret[i],{v:a.v,ms},T):{ok:false,pts:0,pick:''};
    const b=R.board[p.uid]||(R.board[p.uid]={s:0,c:0,w:0,n:0,st:0,b:0,ms:0});
    b.n++; b.ms+=ms||T*1000;
    if(sc.ok){ b.s+=sc.pts|0; b.c++; b.st++; b.b=Math.max(b.b,b.st); } else { b.w++; b.st=0; }
    res[p.uid]={ok:sc.ok?1:0,pts:sc.ok?(sc.pts|0):0,pk:String(sc.pick||'').slice(0,60),to:a?0:1};
  });
  const rev=Object.assign({},R.game.reveal(R.R,i,R.secret[i]),{res});
  R.ref.update({status:'reveal',reveal:rmJ(rev),board:rmJ(R.board),updated:Date.now()}).catch(e=>rmLive(e));
  clearTimeout(R.tNext); R.tNext=setTimeout(()=>rmHostRound(i+1),R.game.revealMs?R.game.revealMs(rev):RM_T.reveal);
}
function rmSkip(){ const R=RM; if(!R||R.role!=='host'||!R.room) return; if(R.room.status==='reveal'){ clearTimeout(R.tNext); rmHostRound((R.room.r|0)+1); } else if(R.room.status==='q'&&R.cur) rmClose(R.cur.i); }
function rmHostFinish(){
  const R=RM; if(!R) return; clearTimeout(R.tNext); clearTimeout(R.tClose);
  R.ref.update({status:'done',round:null,reveal:null,board:rmJ(R.board),total:R.total,updated:Date.now()}).catch(e=>rmLive(e));
}
function rmHostAgain(){
  const R=RM; if(!R||R.role!=='host') return;
  R.board={}; R.cur=null; R.secret=[]; R.pre=null;
  R.ref.update({status:'lobby',r:-1,round:null,reveal:null,board:{},updated:Date.now()}).catch(e=>rmLive(e));
}

// ---------- oyuncu: cevap ----------
function rmAnswer(v){
  const R=RM; if(!R||!R.room||R.room.status!=='q'||R.my.done) return;
  if(Array.isArray(v)){ v=v.slice(0,8).map(x=>x|0); if(!v.length) return; }
  else if(typeof v==='string'){ v=v.trim().slice(0,120); if(!v) return; } else v=v|0;
  const T=R.room.T|0||20, ms=Math.max(0,Math.min(Date.now()-R.t0,T*1000));
  R.my.done=true; R.my.v=v; rmLock(v);
  R.ref.collection('players').doc(R.ctx.uid).update({a:{g:R.room.gen|0,r:R.room.r|0,v,ms:Math.round(ms)}})
    .catch(e=>{ R.my.done=false; rmUnlock(); toast(rmMsg(e),'error',4000); });
}
function rmSubmit(){ const i=document.getElementById('rmIn'); if(i) rmAnswer(i.value); }
function rmLock(v){
  if(Array.isArray(v)){ document.querySelectorAll('#gamesPageBody .rm-wrap .qo-row').forEach(b=>{ b.disabled=true; }); const bar=document.querySelector('#gamesPageBody .rm-wrap .qo-bar'); if(bar) bar.style.display='none'; const m0=document.getElementById('rmMsg'); if(m0) m0.innerHTML='🔒 Cevabın gönderildi. Diğerleri bekleniyor…'; return; }
  document.querySelectorAll('#gamesPageBody .rm-wrap .gq-opt').forEach((b,j)=>{ b.disabled=true; if(j===v) b.classList.add('sel'); else b.classList.add('dim'); });
  const i=document.getElementById('rmIn'); if(i){ i.disabled=true; i.classList.add('sel'); }
  const s=document.getElementById('rmSubmit'); if(s) s.disabled=true;
  const m=document.getElementById('rmMsg'); if(m) m.innerHTML='🔒 Cevabın gönderildi. Diğerleri bekleniyor…';
}
function rmUnlock(){
  document.querySelectorAll('#gamesPageBody .rm-wrap .qo-row').forEach(b=>{ b.disabled=false; }); const bar0=document.querySelector('#gamesPageBody .rm-wrap .qo-bar'); if(bar0) bar0.style.display='';
  document.querySelectorAll('#gamesPageBody .rm-wrap .gq-opt').forEach(b=>{ b.disabled=false; b.classList.remove('sel','dim'); });
  const i=document.getElementById('rmIn'); if(i){ i.disabled=false; i.classList.remove('sel'); } const s=document.getElementById('rmSubmit'); if(s) s.disabled=false;
  const m=document.getElementById('rmMsg'); if(m) m.textContent='';
}

// ---------- oyuncu: profil ----------
function rmName(v){ const R=RM; if(!R) return; clearTimeout(R.tName); R.tName=setTimeout(()=>{ const n=mpTrim(v); if(!n) return; const me=R.players[R.ctx.uid]||{}; rmSaveMe(n,MP_EMO.indexOf(me.e)>=0?me.e:MP_EMO[0]); R.ref.collection('players').doc(R.ctx.uid).update({n}).catch(()=>{}); },600); }
function rmEmoji(){
  const R=RM; if(!R) return; const me=rmPlayers().find(p=>p.uid===R.ctx.uid); if(!me) return;
  const taken=new Set(rmPlayers().filter(p=>p.uid!==me.uid).map(p=>p.e)); let k=MP_EMO.indexOf(me.e);
  for(let t=0;t<MP_EMO.length;t++){ k=(k+1)%MP_EMO.length; if(!taken.has(MP_EMO[k])) break; }
  rmSaveMe(me.n,MP_EMO[k]); R.ref.collection('players').doc(R.ctx.uid).update({e:MP_EMO[k]}).catch(()=>{});
}
function rmJoinEmoji(){ const d=mpData(); const m=(d.me&&typeof d.me==='object')?d.me:{}; const nm=document.getElementById('rmJoinName'); const k=(MP_EMO.indexOf(m.e)+1)%MP_EMO.length; rmSaveMe(nm?nm.value:m.n,MP_EMO[k]); renderGamesPage(); }

// ---------- paylaşım ----------
function rmLink(){ try{ const u=new URL(location.href); u.search=''; u.hash=''; u.searchParams.set('oda',RM.code); return u.toString(); }catch(e){ return RM?RM.code:''; } }
async function rmCopyText(t,ok){ try{ await navigator.clipboard.writeText(t); toast(ok,'success'); }catch(e){ const ta=document.createElement('textarea'); ta.value=t; ta.style.cssText='position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); toast(ok,'success'); }catch(_){ toast('Kopyalanamadı','error'); } ta.remove(); }
}
function rmCopy(){ if(RM) rmCopyText(RM.code,'Oda kodu kopyalandı'); }
async function rmInvite(){
  if(!RM) return; const t='Bobin’de “'+(RM.room?RM.room.title:'oyun')+'” odasına katıl! Kod: '+RM.code, u=rmLink();
  if(navigator.share){ try{ await navigator.share({title:'Bobin oda daveti',text:t,url:u}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
  rmCopyText(t+'\n'+u,'Davet metni kopyalandı');
}
function rmCopyRules(){ rmCopyText(RM_RULES,'Kurallar kopyalandı'); }

// ---------- çizim ----------
function rmKeyOf(){ const R=RM, r=R&&R.room; return r?(r.status+':'+(r.gen|0)+':'+(r.r|0)+(R.busy?':b':'')+(R.err?':e':'')):'-'; }
function rmRender(force){
  const R=RM; if(!R||!gmIsOpen()||_gmView!=='rmroom') return;
  const k=rmKeyOf();
  if(force||k!==R.key){ R.key=k; rmEnter(); renderGamesPage(); return; }
  rmPartial();
}
function rmEnter(){
  const R=RM, r=R.room; if(!r) return;
  if(r.status==='q'){ R.my={done:false,v:null,picks:[],lock:0}; R.t0=Date.now(); }
  if(r.status==='done'&&R.rec!==(r.gen|0)){ R.rec=r.gen|0; try{ mpFinish(rmSess()); }catch(e){} }
}
function rmPartial(){
  const R=RM, r=R.room; if(!r) return;
  const pl=document.getElementById('rmPlist'); if(pl) pl.innerHTML=rmPlistHTML();
  const sb=document.getElementById('rmStart'); if(sb){ const n=rmPlayers().filter(p=>!p.off).length; sb.disabled=R.busy||n<2; const w=document.getElementById('rmNeed'); if(w) w.textContent=n<2?'Başlamak için en az 2 oyuncu gerekir.':n+' oyuncu hazır.'; }
  const c=document.getElementById('rmCnt'); if(c) c.textContent=r.status==='q'?rmCntText():'Sonuçlar';
  const wn=document.getElementById('rmWarn'); if(wn) wn.style.display=R.warn?'':'none';
  const bar=document.getElementById('mpBar'); if(bar&&r.status!=='lobby') bar.outerHTML=rmBarHTML();
}
function rmCntText(){
  const R=RM, r=R.room; if(!r||r.status!=='q') return '';
  const act=rmPlayers().filter(p=>!p.off), n=act.filter(p=>p.a&&(p.a.g|0)===(r.gen|0)&&p.a.r===(r.r|0)).length;
  return n+'/'+act.length+' cevapladı';
}
function rmBarHTML(){
  const R=RM, b=R.room.board||{};
  return `<div class="mp-bar" id="mpBar">${rmPlayers().map(p=>`<div class="mp-chip${p.uid===R.ctx.uid?' on':''}${p.off?' off':''}" style="--mp-c:${MP_COL[p.c]}"><span class="mp-e">${p.e}</span><span class="mp-n">${_tx(p.n)}</span><b>${gqNum((b[p.uid]&&b[p.uid].s)|0)}</b></div>`).join('')}</div>`;
}
function rmPlistHTML(){
  const R=RM, me=R.ctx.uid, host=R.role==='host';
  return rmPlayers().map(p=>`<div class="rm-pl${p.off?' off':''}" style="--mp-c:${MP_COL[p.c]}"><span class="rm-av">${p.e}</span><b>${_tx(p.n)}</b>${p.uid===R.room.host?'<span class="rm-tag">👑 Oda sahibi</span>':''}${p.uid===me?'<span class="rm-tag">sen</span>':''}${p.off?'<small>bağlantı yok</small>':''}${(host&&p.uid!==me)?`<button type="button" class="mp-x" onclick="rmKick('${rmSafeId(p.uid)}')" aria-label="Oyuncuyu çıkar">✕</button>`:''}</div>`).join('');
}
function rmRulesPanel(){
  return `<div class="rm-rules"><b>🔧 Bir kerelik kurulum gerekiyor</b><p>Bobin’in Firebase projesi (FlowMind ile ortak) şu an oda koleksiyonuna izin vermiyor. Firebase Console → Firestore Database → Rules sayfasına, <b>mevcut kurallarını silmeden</b>, aşağıdaki bloğu <code>match /databases/{database}/documents</code> içine ekleyip “Publish” de.</p><pre>${_tx(RM_RULES)}</pre><button type="button" class="btn btn-g" onclick="rmCopyRules()">📋 Kuralları kopyala</button></div>`;
}
function rmAnonPanel(){
  return `<div class="rm-rules"><b>🔧 Anonim giriş kapalı</b><p>Arkadaşların Google girişi yapmadan katılabilsin diye Firebase Console → Authentication → Sign-in method → <b>Anonymous</b> seçeneğini aç. Ya da Bobin’de Google ile giriş yap; o zaman anonim girişe gerek kalmaz.</p></div>`;
}
function rmJoinHTML(){
  const J=_rmJoin, me=rmMe(), rgb='45,170,230';
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(${rgb},.2),rgba(${rgb},.04));border-color:rgba(${rgb},.38);"><div class="gm-hero-ico">🌐</div><div><h2>Odaya Katıl</h2><p>Arkadaşının kurduğu canlı odanın kodunu yaz. Herkes kendi cihazından aynı anda oynar.</p></div></div>`;
  const err=J.err?`<div class="rm-banner">${_tx(J.err)}</div>`:'';
  return `${hero}${err}${J.rules?rmRulesPanel():''}${J.anon?rmAnonPanel():''}
    <div class="gm-lbl">Oda kodu</div>
    <input id="rmJoinIn" class="inp rm-join-in" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="${RM_LEN}" value="${_tx(J.code)}" placeholder="• • • • •" oninput="rmJoinCode(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();rmJoin();}">
    <div class="gm-lbl">Takma adın</div>
    <div class="mp-prow" style="--mp-c:#4c8fd6"><button type="button" class="mp-av" onclick="rmJoinEmoji()" aria-label="Simgeyi değiştir">${me.e}</button><input id="rmJoinName" class="inp" type="text" maxlength="12" value="${_tx(me.n)}" placeholder="Takma ad" autocomplete="off" onkeydown="if(event.key==='Enter'){event.preventDefault();rmJoin();}"></div>
    <button class="btn btn-p gm-start" ${J.busy?'disabled':''} onclick="rmJoin()">${J.busy?'⏳ Bağlanıyor…':'🚪 Odaya Katıl'}</button>
    <div class="gm-info-line" style="margin-top:12px;">Oda sahibi oyunu başlatana kadar bekleme odasında kalırsın. Oyun başladıktan sonra yeni oyuncu alınmaz.</div>`;
}
function rmLobbyHTML(){
  const R=RM, r=R.room, host=R.role==='host', me=rmPlayers().find(p=>p.uid===R.ctx.uid)||{n:'',e:MP_EMO[0],c:0};
  const g=gmReg(R.gid), rgb=g?gmRgb(g):'45,170,230';
  const n=rmPlayers().filter(p=>!p.off).length;
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(${rgb},.2),rgba(${rgb},.04));border-color:rgba(${rgb},.38);"><div class="gm-hero-ico">${_tx(r.emoji)}</div><div><h2>${_tx(r.title)}</h2><p>🌐 Canlı oda${r.sub?' · '+_tx(r.sub):''}</p></div></div>`;
  const code=`<div class="rm-codebox"><small>ODA KODU</small><div class="rm-code" id="rmCode">${_tx(R.code)}</div><div class="mp-tools"><button type="button" class="mv-hbtn" onclick="rmCopy()">📋 Kodu kopyala</button><button type="button" class="mv-hbtn" onclick="rmInvite()">🔗 Davet gönder</button></div></div>`;
  const mine=`<div class="gm-lbl">Sen</div><div class="mp-prow" style="--mp-c:${MP_COL[me.c|0]}"><button type="button" class="mp-av" onclick="rmEmoji()" aria-label="Simgeyi değiştir">${me.e}</button><input class="inp" type="text" maxlength="12" value="${_tx(me.n)}" placeholder="Takma ad" autocomplete="off" oninput="rmName(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur();}"></div>`;
  const act=host?`<div class="gm-info-line" id="rmNeed" style="margin:10px 0 8px;">${n<2?'Başlamak için en az 2 oyuncu gerekir.':n+' oyuncu hazır.'}</div><button type="button" class="btn btn-p gm-start" id="rmStart" ${(R.busy||n<2)?'disabled':''} onclick="rmHostStart()">${R.busy?'⏳ Sorular hazırlanıyor…':'🏁 Oyunu Başlat'}</button>`:`<div class="rm-wait">⏳ Oda sahibinin oyunu başlatması bekleniyor…</div>`;
  return `<div class="rm-wrap">${hero}${R.err?`<div class="rm-banner">${_tx(R.err)}</div>`:''}${R.rules?rmRulesPanel():''}${code}${mine}
    <div class="gm-lbl">Oyuncular · ${RM_MAX} kişiye kadar</div><div class="rm-plist" id="rmPlist">${rmPlistHTML()}</div>${act}
    <button type="button" class="btn btn-g qz-review" onclick="rmLeave()">🚪 ${host?'Odayı kapat':'Odadan çık'}</button></div>`;
}
function rmWarnHTML(){ return `<div class="rm-banner" id="rmWarn" style="${RM.warn?'':'display:none'}">⚠️ Oda sahibine ulaşılamıyor. Bağlantı kesilmiş olabilir; birkaç saniye bekle ya da odadan çık.</div>`; }
function rmTopHTML(r){
  const host=RM.role==='host';
  return `<div class="gm-top"><div><div class="gm-round">SORU ${(r.r|0)+1} / ${r.total|0}</div><div class="gm-count" id="rmCnt">${r.status==='q'?rmCntText():'Sonuçlar'}</div></div><div class="gm-tools"><button type="button" class="mv-hbtn" onclick="rmLeave()">${host?'✕ Odayı kapat':'✕ Çık'}</button></div></div>`;
}
function rmPlayHTML(){
  const R=RM, r=R.room; if(!R.game||!r.round) return `<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">🌐</div>Soru bekleniyor…</div></div>`;
  const left=Math.max(0,(r.T|0)*1000-(Date.now()-R.t0));
  return `<div class="gq-wrap rm-wrap">${rmTopHTML(r)}${rmWarnHTML()}${rmBarHTML()}<div class="gq-tbar"><i id="rmTB" style="transform:scaleX(${Math.min(1,left/Math.max(1,(r.T|0)*1000))})"></i></div>
    ${R.game.view(r.round,{T:r.T|0,i:r.r|0,total:r.total|0})}<div class="rm-msg" id="rmMsg"></div></div>`;
}
function rmRevealHTML(){
  const R=RM, r=R.room, rev=r.reveal||{}, res=(rev.res&&typeof rev.res==='object')?rev.res:{}, mine=res[R.ctx.uid]||null, host=R.role==='host';
  if(!R.game||!r.round) return `<div class="gq-wrap rm-wrap">${rmTopHTML(r)}${rmBarHTML()}<div class="rm-wait">Sonuçlar hesaplanıyor…</div></div>`;
  const rows=rmPlayers().filter(p=>res[p.uid]).map(p=>({color:MP_COL[p.c],emoji:p.e,name:p.n,ok:!!res[p.uid].ok,pts:res[p.uid].pts|0,timeout:!!res[p.uid].to&&!res[p.uid].ok}));
  const head=!mine?'':mine.ok?`✅ Doğru! <span class="gq-pts">+${mine.pts|0}</span>`:(mine.to?'⏰ Cevap vermedin':'❌ Yanlış');
  return `<div class="gq-wrap rm-wrap">${rmTopHTML(r)}${rmWarnHTML()}${rmBarHTML()}
    ${R.game.revealView(r.round,rev,{res:mine,my:R.my,T:r.T|0})}
    <div class="qz-rev show ${mine&&mine.ok?'ok':'bad'}"><div class="qz-rh">${head||'Tur bitti'}</div>${rev.ex?`<div class="qz-exp">💡 ${_tx(rev.ex)}</div>`:''}</div>${mpRoundHTML(rows)}
    <div class="rm-wait">${(r.r|0)+1<(r.total|0)?'Sıradaki soru birazdan…':'Sonuçlar birazdan…'}${host?` <button type="button" class="mv-hbtn" onclick="rmSkip()">Atla ▶</button>`:''}</div></div>`;
}
function rmSess(){
  const R=RM, b=R.room.board||{}, pl=rmPlayers().filter(p=>b[p.uid]);
  const players=pl.map((p,i)=>{ const x=b[p.uid]; return {i,name:p.n,emoji:p.e,c:p.c,color:MP_COL[p.c],score:x.s|0,vs:x.s|0,correct:x.c|0,wrong:x.w|0,n:x.n|0,best:x.b|0,ms:x.ms|0,streak:0}; });
  return {id:'room',gid:R.gid,mode:'live',at:Date.now(),n:players.length,players,Q:R.room.total|0,s:0,done:false,win:[]};
}
function rmDoneHTML(){
  const R=RM, sess=rmSess(), host=R.role==='host';
  if(sess.players.length<1) return `<div class="gq-wrap rm-wrap"><div class="rm-wait">Oyun bitti.</div><button class="btn btn-g qz-review" onclick="rmLeave()">🚪 Odadan çık</button></div>`;
  if(!sess.done&&!sess.win.length) mpFinishPure(sess);
  return `<div class="rm-wrap">${mpResultHTML(sess,{head:`${_tx(R.room.emoji)} ${_tx(String(R.room.title).toLocaleUpperCase('tr'))}`,again:host?'rmHostAgain()':'',againLabel:'🔁 Yeni oyun (bekleme odası)',exit:'rmLeave()',exitLabel:'🚪 Odadan çık',extra:host?'':'<div class="rm-wait">Oda sahibi yeni bir oyun başlatabilir; odada kalırsan bekleme odasına döneceksin.</div>'})}</div>`;
}
// kayıt yazmadan kazananı hesapla (sonuç ekranı için)
function mpFinishPure(sess){ const rk=mpRanks(sess), top=rk.filter(x=>x.rank===0).map(x=>x.p); sess.win=(top.length<sess.n&&top[0]&&top[0].score>0)?top.map(p=>p.name):[]; }
function rmHTML(){
  const R=RM; if(!R||!R.room) return `<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">🌐</div>Odaya bağlanılıyor…</div></div>`;
  const st=R.room.status;
  if(st==='lobby') return rmLobbyHTML();
  if(st==='q') return rmPlayHTML();
  if(st==='reveal') return rmRevealHTML();
  if(st==='done') return rmDoneHTML();
  return '';
}
function rmAfter(){
  const R=RM, r=R&&R.room; if(!r||r.status!=='q'||!r.round) return;
  const T=(r.T|0)*1000, left=Math.max(0,T-(Date.now()-R.t0)), tb=document.getElementById('rmTB');
  if(tb){ requestAnimationFrame(()=>requestAnimationFrame(()=>{ if(RM!==R) return; tb.style.transition='transform '+(left/1000)+'s linear'; tb.style.transform='scaleX(0)'; })); }
  if(R.my.done) rmLock(R.my.v);
  try{ if(R.game&&R.game.after) R.game.after(r.round,{T:r.T|0,left}); }catch(e){}
  const inp=document.getElementById('rmIn'); if(inp&&!R.my.done){ try{ inp.focus({preventScroll:true}); }catch(e){} }
}
function rmHubHTML(){
  let st=null; try{ st=JSON.parse(localStorage.getItem('bobin_room')||'null'); }catch(e){}
  const back=(st&&st.role==='guest'&&st.code&&!RM)?`<button type="button" class="btn btn-p" onclick="rmOpenJoin('${rmSafeId(st.code)}')">↩️ ${_tx(st.code)} odasına dön</button>`:'';
  const inRoom=RM?`<button type="button" class="btn btn-p" onclick="gmGoto('rmroom')">🌐 Odaya dön · ${_tx(RM.code)}</button>`:'';
  return `<div class="cdp-sec">🌐 Canlı oda</div><div class="gm-info-line" style="margin-bottom:10px;">Arkadaşlarla aynı anda, her biri kendi cihazından oynayın. Oda kurmak için oyunun ekranındaki “🌐 Canlı Oda Kur” düğmesini kullan.</div><div class="mp-tools"><button type="button" class="btn btn-g" onclick="rmOpenJoin()">🚪 Odaya Katıl</button>${inRoom}${back}</div>`;
}
document.addEventListener('keydown',e=>{
  if(!RM||!gmIsOpen()||_gmView!=='rmroom'||!RM.room||RM.room.status!=='q'||RM.my.done) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const t=e.target; if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if(RM.room.round&&RM.room.round.k==='ord'){ qoKey(e,true); return; }
  if(/^[1-4]$/.test(e.key)){ const n=document.querySelectorAll('#gamesPageBody .rm-wrap .gq-opt').length; if(+e.key<=n){ e.preventDefault(); rmAnswer(+e.key-1); } }
});
window.addEventListener('pagehide',()=>{ const R=RM; if(R&&R.role==='guest'&&!R.leaving&&R.room&&R.room.status==='lobby'){ try{ R.ref.collection('players').doc(R.ctx.uid).delete(); }catch(e){} } });


// ---------- oda adaptörleri: oyunlar `room` kancasıyla canlı odaya bağlanır ----------
// Soru verisi (pub) herkese gider; doğru cevap (secret) yalnızca oda sahibinin belleğinde kalır, tur kapanınca reveal ile açılır.
// Not: Firestore `undefined` kabul etmez → pub/reveal rmJ() ile temizlenir.
const rmOptsHTML=(opts,cls,pickIx,okIx,reveal)=>opts.map((t,i)=>{
  const c=reveal?(i===okIx?'ok':(i===pickIx?'bad':'dim')):'';
  const kb=cls==='tf'?'':`<kbd>${i+1}</kbd>`;
  const lab=cls==='tf'?`<span>${i===0?'✅':'❌'} ${_tx(t)}</span>`:`<span>${_tx(t)}</span>`;
  return `<button type="button" class="gq-opt${c?' '+c:''}" ${reveal?'disabled':`onclick="rmAnswer(${i})"`}>${kb}${lab}</button>`;
}).join('');

// ----- Bilgi Yarışması -----
const RM_QZ={
  open(){
    const p=qzPack(_qzPack); if(!p) return {err:'Önce bir paket aç'};
    const pool=qzPool(p), want=Math.min(_qzCfg.qn||pool.length,pool.length);
    if(want<1) return {err:'Bu filtreyle soru yok'};
    return {title:p.name,emoji:p.emoji||'🧠',total:want,sub:want+' soru · klasik',R:{pid:p.id,qc:gtColor(p.color),list:gmShuffle(pool.slice()).slice(0,want)}};
  },
  async round(R,i){
    const q=R.list[i]; if(!q) return null;
    const opts=qzOpts(q);
    return {pub:{k:q.type,t:q.t,img:qzUrl(q.img||'')||'',cat:q.cat||'Genel',d:(q.d|0)||2,qc:R.qc,opts:opts.map(o=>o.t)},
            secret:{q,ok:opts.findIndex(o=>o.ok),ot:opts.map(o=>o.t),ks:opts.map(o=>(o.k==null?-1:o.k))},T:qzT(q)};
  },
  score(R,i,sec,a,T){
    const q=sec.q; let ok=false, pick='';
    if(q.type==='txt'){ pick=typeof a.v==='string'?a.v.trim().slice(0,120):''; ok=!!pick&&qzMatch(q,pick); }
    else if(q.type==='ord'){ const v=Array.isArray(a.v)?a.v.map(x=>x|0):null, ks=sec.ks||[];
      ok=!!v&&v.length===ks.length&&new Set(v).size===v.length&&v.every((ix,pos)=>ks[ix]===pos); pick=v?v.map(ix=>sec.ot[ix]||'').join(' → '):''; }
    else { const v=typeof a.v==='number'?(a.v|0):-1; pick=sec.ot[v]||''; ok=v===sec.ok; }
    const rem=Math.max(0,T*1000-a.ms)/(T*1000);
    return {ok,pts:ok?Math.round(QZ_DIFF[q.d][2]*(100+100*rem)):0,pick};
  },
  reveal(R,i,sec){ return Object.assign({a:qzAnsText(sec.q),ix:sec.ok,ex:sec.q.exp||''},sec.q.type==='ord'?{ks:sec.ks}:{}); },
  revealMs:rev=>rev.ex?7000:4500,
  view(rd,env){
    const dd=QZ_DIFF[rd.d]||QZ_DIFF[2];
    const img=rd.img?`<div class="qz-img"><img src="${_tx(qzImgSrc(rd.img))}" alt="" onerror="this.parentNode.remove()"></div>`:'';
    let ans;
    if(rd.k==='ord') ans=qoRows({items:rd.opts,picks:(RM&&RM.my&&RM.my.picks)||[],lock:(RM&&RM.my&&RM.my.lock)|0});
    else if(rd.k==='txt') ans=`<div class="qz-ans"><input id="rmIn" class="inp" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="120" placeholder="Cevabını yaz…" onkeydown="if(event.key==='Enter'){event.preventDefault();rmSubmit();}"><button id="rmSubmit" type="button" class="btn btn-p" onclick="rmSubmit()">Cevapla</button></div>`;
    else ans=`<div class="gq-opts${rd.k==='tf'?' qz-tf':''}">${rmOptsHTML(rd.opts,rd.k)}</div>`;
    return `<div class="qz-room" style="--qc:${gtColor(rd.qc,'#d4a24e')}"><div class="qz-meta"><span class="qz-cat">${_tx(rd.cat||'Genel')}</span><span class="qz-diff">${dd[0]} ${dd[1]}</span></div>${img}<div class="qz-q">${_tx(rd.t)}</div>${ans}</div>`;
  },
  revealView(rd,rev,env){
    const dd=QZ_DIFF[rd.d]||QZ_DIFF[2], res=env.res||null;
    const img=rd.img?`<div class="qz-img"><img src="${_tx(qzImgSrc(rd.img))}" alt="" onerror="this.parentNode.remove()"></div>`:'';
    let ans;
    if(rd.k==='ord') ans=qoRevealHTML(rd.opts,(Array.isArray(rev.ks)&&rev.ks.length===rd.opts.length)?rev.ks:rd.opts.map((_,i)=>i),(env.my&&env.my.done&&Array.isArray(env.my.v))?env.my.v:null);
    else if(rd.k==='txt') ans=`<div class="qz-ra">Doğru cevap: <b>${_tx(rev.a)}</b></div>${res&&res.pk&&!res.ok?`<div class="qz-wp">Senin cevabın: ${_tx(res.pk)}</div>`:''}`;
    else {
      const pk=res&&res.pk?rd.opts.findIndex(o=>o===res.pk):-1;
      ans=`<div class="gq-opts${rd.k==='tf'?' qz-tf':''}">${rmOptsHTML(rd.opts,rd.k,pk,rev.ix|0,true)}</div>`;
    }
    return `<div class="qz-room" style="--qc:${gtColor(rd.qc,'#d4a24e')}"><div class="qz-meta"><span class="qz-cat">${_tx(rd.cat||'Genel')}</span><span class="qz-diff">${dd[0]} ${dd[1]}</span></div>${img}<div class="qz-q">${_tx(rd.t)}</div>${ans}</div>`;
  }
};

// ----- Tahmin Oyunu -----
const RM_GQ={
  open(){
    const kinds=_gqCfg.kinds.slice(), tm=_gqCfg.sk==='tmdb', want=_gqCfg.qn||10;
    let n=want;
    if(!tm){ const p=gqPoolMine(), c=p.filter(x=>gqCan(x,kinds)).length; if(p.length<5||c<3) return {err:'Oynamak için havuzda en az 5 içerik olmalı'}; n=Math.min(want,c); }
    return {title:'Tahmin Oyunu',emoji:'🎯',total:n,sub:n+' soru · '+(tm?'🌍 TMDB':'📚 Listem'),R:{kinds,sk:_gqCfg.sk,n}};
  },
  async prepare(R){
    let pool;
    if(R.sk==='tmdb'){
      try{ pool=(await gsGather(_gsCfg,Math.max(40,R.n*4),{ov:true})).items.map(x=>Object.assign({tv:x.mt==='tv'},x)); }
      catch(e){ throw rmErr('tmdb',tmdbErrMsg(e)); }
    } else pool=gqPoolMine();
    const cands=pool.filter(p=>gqCan(p,R.kinds));
    if(pool.length<5||cands.length<3) throw rmErr('pool',R.sk==='tmdb'?'Bu kriterlerle yeterli içerik bulunamadı.':'Oynamak için havuzda en az 5 içerik olmalı');
    R.g={kinds:R.kinds,pool,queue:gmShuffle(cands.slice()),dead:false};
    R.total=Math.min(R.n,cands.length);
    return {total:R.total};
  },
  async round(R,i){
    const g=R.g; if(!g) return null;
    while(g.queue.length){
      const q=await gqMake(g,g.queue.shift()); if(!q) continue;
      const pub={k:q.k,tv:q.it.tv?1:0,opts:q.opts.map(o=>o.t)};
      if(q.k==='poster'){ pub.u=q.it.posterUrl||''; pub.col=q.it.color||'#333'; pub.ox=q.data.ox; pub.oy=q.data.oy; }
      else if(q.k==='ov') pub.t=q.data.t;
      else pub.cast=q.data.cast;
      return {pub,secret:{ans:q.ans,title:q.it.title,year:q.it.year||'',u:q.it.posterUrl||'',ot:pub.opts},T:GQ_T};
    }
    return null;
  },
  score(R,i,sec,a,T){
    const v=typeof a.v==='number'?(a.v|0):-1, ok=v===sec.ans, rem=Math.max(0,T*1000-a.ms)/(T*1000);
    return {ok,pts:ok?Math.round(100+100*rem):0,pick:sec.ot[v]||''};
  },
  reveal(R,i,sec){ return {ix:sec.ans,ti:sec.title,y:sec.year,u:safeUrl(sec.u)}; },
  revealMs:()=>4500,
  stage(rd,full){
    const q={k:rd.k,it:{tv:!!rd.tv,posterUrl:rd.u||'',color:gtColor(rd.col,'#333333')},data:{ox:+rd.ox||50,oy:+rd.oy||50,t:rd.t||'',cast:Array.isArray(rd.cast)?rd.cast:[]}};
    return gqStageHTML(q,false,full);
  },
  view(rd,env){
    const sp=RM_GQ.stage(rd,false);
    return `<div class="gq-room">${sp.stage}<div class="gq-q">${sp.prompt}</div><div class="gq-opts">${rmOptsHTML(rd.opts,'mc')}</div><div class="gm-hint">Bir şıkka dokun<span class="gq-kh"> ya da 1–4 tuşlarını kullan</span></div></div>`;
  },
  revealView(rd,rev,env){
    const sp=RM_GQ.stage(rd,true), res=env.res||null;
    const pk=res&&res.pk?rd.opts.findIndex(o=>o===res.pk):-1;
    const poster=(rd.k!=='poster'&&rev.u)?`<div class="rm-rposter">${mvPosterImg(rev.u,'w185',true)}</div>`:'';
    return `<div class="gq-room">${sp.stage}<div class="gq-q">${sp.prompt}</div><div class="gq-opts">${rmOptsHTML(rd.opts,'mc',pk,rev.ix|0,true)}</div>
      <div class="rm-ans">${poster}<div>✅ <b>${_tx(rev.ti)}</b>${rev.y?' · '+_tx(rev.y):''}</div></div></div>`;
  },
  after(rd,env){
    const z=document.getElementById('gqZ'); if(!z) return;
    const ms=Math.max(0,env.left)*0.85;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ z.style.transition='transform '+(ms/1000)+'s linear'; z.style.transform='scale(1)'; }));
  }
};
gmReg('qz').room=RM_QZ;
gmReg('gq').room=RM_GQ;

// ===== GÜNÜN SORUSU (günlük meydan okuma) =====
// Herkese tarihe göre aynı 6 soru: hazır paketlerden 5 bilgi sorusu (kolaydan zora) + TMDB'nin en çok oylanan yapımlarından 1 poster tahmini.
// Seçim, tarih tohumlu bir rastgele sayı üretecinden gelir: sunucu gerekmez, aynı gün herkeste aynı sorular çıkar (yerel tarih).
// Sonuç yalnızca "1/0" dizisi olarak S.games.daily içinde saklanır (buluta da eşlenir); yarım kalan gün de buraya yazılır.
const DY_START=Date.UTC(2026,11,1);        // #1 = 1 Aralık 2026
const DY_TOTAL=6;
const DY_PLAN=[1,1,2,2,3];                 // bilgi sorularının zorluk sırası; 6. soru poster
const DY_SECS=25;                          // poster ne kadar sürede tam görünsün
const dyPad=n=>(n<10?'0':'')+n;
const dyDayKey=d=>{ d=d||new Date(); return d.getFullYear()+'-'+dyPad(d.getMonth()+1)+'-'+dyPad(d.getDate()); };
const dyKeyDate=k=>{ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(k||''); if(!m) return null; const d=new Date(+m[1],+m[2]-1,+m[3],12); return (d.getFullYear()==+m[1]&&d.getMonth()==+m[2]-1&&d.getDate()==+m[3])?d:null; };
const dyNum=k=>{ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(k||''); return m?Math.max(1,Math.round((Date.UTC(+m[1],+m[2]-1,+m[3])-DY_START)/864e5)+1):1; };
const dyPrev=k=>{ const d=dyKeyDate(k); d.setDate(d.getDate()-1); return dyDayKey(d); };
function dyHash(s){ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
function dyRng(seed){ let a=seed>>>0; return function(){ a=(a+0x6D2B79F5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function dyShuf(a,r){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

// ---------- kayıt ----------
let _dyRef=null;
function dyData(){
  S.games=S.games||{};
  let d=S.games.daily;
  if(!d||typeof d!=='object'||Array.isArray(d)) d=S.games.daily={h:{}};
  if(d!==_dyRef){                                   // yeni ya da buluttan gelen veri: bir kez temizle
    _dyRef=d;
    const h={}, src=(d.h&&typeof d.h==='object'&&!Array.isArray(d.h))?d.h:{};
    Object.keys(src).sort().slice(-400).forEach(k=>{ const r=src[k]&&src[k].r; if(dyKeyDate(k)&&/^[01]{1,12}$/.test(r||'')&&/^\d{4}-\d{2}-\d{2}$/.test(k)) h[k]={r}; });
    d.h=h;
    if(d.cur&&!(typeof d.cur==='object'&&dyKeyDate(d.cur.day)&&/^[01]{1,12}$/.test(d.cur.r||''))) delete d.cur;
  }
  return d;
}
function dyStats(){
  const h=dyData().h, days=Object.keys(h).sort(), today=dyDayKey();
  let streak=0, k=h[today]?today:dyPrev(today);
  while(h[k]){ streak++; k=dyPrev(k); }
  let best=0, run=0, prev=null;
  days.forEach(dk=>{ run=(prev&&dyPrev(dk)===prev)?run+1:1; if(run>best) best=run; prev=dk; });
  const ok=dk=>[...h[dk].r].filter(c=>c==='1').length;
  const tot=days.reduce((a,dk)=>a+ok(dk),0), perfect=days.filter(dk=>!h[dk].r.includes('0')&&h[dk].r.length>=DY_TOTAL).length;
  return {streak,best,n:days.length,perfect,avg:days.length?tot/days.length:0,doneToday:!!h[today]};
}

// ---------- günün soruları (tohumlu seçim) ----------
function dyQ(row,id){
  const [type,t,a,w]=row, o={type,t,a,d:row[4],cat:row[5],exp:row[6],img:row[7]};
  if(type==='txt') o.alt=w; else if(type==='mc') o.w=w;
  const q=qzCleanQ(Object.assign(o,{id}));
  return q;
}
function dyPackQs(day,plan){
  const r=dyRng(dyHash('bobin-daily|'+day+'|q')), used=new Set(), per={}, out=[]; let txt=0;
  plan.forEach((d,si)=>{
    let cands=[];
    QZ_STARTERS.forEach((st,pi)=>{
      const ix=[]; st.qs.forEach((row,i)=>{ if(row[4]===d&&!used.has(pi+':'+i)&&!(row[0]==='txt'&&txt>=1)) ix.push(i); });
      if(ix.length) cands.push([pi,ix]);
    });
    const few=cands.filter(c=>(per[c[0]]||0)<2); if(few.length) cands=few;
    if(!cands.length) return;
    const c=cands[Math.floor(r()*cands.length)], pi=c[0], i=c[1][Math.floor(r()*c[1].length)];
    used.add(pi+':'+i); per[pi]=(per[pi]||0)+1;
    const st=QZ_STARTERS[pi], row=st.qs[i], q=dyQ(row,'dy'+pi+'_'+i); if(!q) return;
    if(q.type==='txt') txt++;
    const r2=dyRng(dyHash('bobin-daily|'+day+'|o|'+si));
    const opts=q.type==='tf'?[{t:'Doğru',ok:q.a===true},{t:'Yanlış',ok:q.a===false}]:q.type==='mc'?dyShuf([{t:q.a,ok:true}].concat(q.w.map(t=>({t,ok:false}))),r2):[];
    out.push({k:q.type,q,opts,pk:{name:st.name,emoji:st.emoji||'🧠',color:st.color||'#d4a24e'}});
  });
  return out;
}
async function dyPoster(day){
  const r=dyRng(dyHash('bobin-daily|'+day+'|p')), tv=r()<0.3, mt=tv?'tv':'movie', page=1+Math.floor(r()*(tv?10:15));
  const d=await tmdbFetch('discover/'+mt,{sort_by:'vote_count.desc','vote_count.gte':'2000',page:String(page)});
  const rows=((d&&d.results)||[]).filter(gsPosterOK);
  if(rows.length<8) throw new Error('az sonuç');
  const ix=Math.floor(r()*rows.length), it=gsSnap(rows[ix],mt,false); it.tv=tv;
  const seen=new Set([gqNorm(it.title)]), ds=[];
  for(const x of dyShuf(rows.filter((_,i)=>i!==ix).map(x=>gsSnap(x,mt,false)),r)){ const k=gqNorm(x.title); if(seen.has(k)) continue; seen.add(k); ds.push(x); if(ds.length===3) break; }
  if(ds.length<3) throw new Error('az şık');
  const opts=dyShuf([it].concat(ds),r).map(x=>({id:x.id,t:x.title}));
  return {k:'poster',it,data:{ox:25+r()*50,oy:22+r()*56},opts,ans:opts.findIndex(o=>o.id===it.id)};
}
async function dyPrepare(g){
  const qs=dyPackQs(g.day,DY_PLAN.concat([2]));
  let pq=null; try{ pq=await dyPoster(g.day); }catch(e){}
  if(pq){ if(qs.length>DY_PLAN.length) qs.length=DY_PLAN.length; qs.push(pq); }
  else if(qs.length>DY_PLAN.length) qs[qs.length-1].fb=true;
  g.qs=qs.slice(0,DY_TOTAL);
}

// ---------- oyun akışı ----------
let DY=null, _dyTick=null;
function dyStop(){ clearInterval(_dyTick); _dyTick=null; }
function dyInit(){
  const day=dyDayKey(), d=dyData();
  DY={day,phase:'intro',qs:null,r:'',i:0,busy:false,answered:false,picks:[],pick:-1,ok:false};
  if(d.h[day]){ DY.phase='result'; DY.r=d.h[day].r; }
  else if(d.cur&&d.cur.day===day&&d.cur.r&&d.cur.r.length<DY_TOTAL) DY.r=d.cur.r;      // yarım kalan gün
  return DY;
}
async function dyStart(){
  const g=DY; if(!g||g.busy) return;
  g.busy=true; g.phase='load'; renderGamesPage();
  try{ await dyPrepare(g); }catch(e){}
  g.busy=false;
  if(DY!==g||!gmIsOpen()||_gmView!=='daily') return;
  if(!g.qs||g.qs.length<2){ g.phase='intro'; renderGamesPage(); toast('Sorular hazırlanamadı, biraz sonra tekrar dene','error'); return; }
  g.i=Math.min(g.r.length,g.qs.length-1); g.answered=false; g.pick=-1; g.phase='play';
  renderGamesPage();
}
function dyAnswer(v){
  const g=DY; if(!g||g.phase!=='play'||g.answered) return;
  const q=g.qs[g.i]; if(!q) return;
  let ok=false, pick='';
  if(q.k==='txt'){ pick=String(v==null?'':v).trim(); if(!pick) return; ok=qzMatch(q.q,pick); v=-1; }
  else if(q.k==='poster'){ if(!q.opts[v]) return; ok=(v===q.ans); pick=q.opts[v].t; }
  else { const o=q.opts[v]; if(!o) return; ok=!!o.ok; pick=o.t; }
  g.answered=true; g.pick=v; g.ok=ok; g.picks[g.i]=pick; g.r=g.r.slice(0,g.i)+(ok?'1':'0');
  const d=dyData();
  if(g.r.length>=g.qs.length){ d.h[g.day]={r:g.r}; delete d.cur; } else d.cur={day:g.day,r:g.r};
  saveS();
  try{ if(navigator.vibrate) navigator.vibrate(ok?12:[30,40,30]); }catch(e){}
  renderGamesPage();
}
function dySubmit(){ const el=document.getElementById('dyIn'); if(el) dyAnswer(el.value); }
function dyNext(){
  const g=DY; if(!g||g.phase!=='play'||!g.answered) return;
  if(g.r.length>=g.qs.length){ g.phase='result'; renderGamesPage(); const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0; return; }
  g.i=g.r.length; g.answered=false; g.pick=-1; renderGamesPage(); const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0;
}
function dyLeave(){ if(DY&&DY.phase==='play'&&DY.r.length<(DY.qs||[]).length) toast('İlerlemen kaydedildi, istediğin zaman devam edebilirsin','info'); dyStop(); _gmView='hub'; renderGamesPage(); gtTop(); }

// ---------- paylaşım ----------
function dyShareText(g){
  const r=g.r, ok=[...r].filter(c=>c==='1').length, st=dyStats();
  const url=/^https?:/.test(location.protocol)?'\n'+location.origin+location.pathname:'';
  return 'Bobin · Günün Sorusu #'+dyNum(g.day)+'\n'+[...r].map(c=>c==='1'?'🟩':'🟥').join('')+'  '+ok+'/'+r.length+(st.streak>1?'\n🔥 '+st.streak+' günlük seri':'')+url;
}
async function dyShare(copyOnly){ const g=DY; if(!g||!g.r) return; return gmShareTxt(dyShareText(g),copyOnly); }
async function gmShareTxt(txt,copyOnly){
  if(!copyOnly&&navigator.share){ try{ await navigator.share({text:txt}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
  try{ await navigator.clipboard.writeText(txt); toast('Sonuç panoya kopyalandı','success'); return; }catch(e){}
  try{ const ta=document.createElement('textarea'); ta.value=txt; ta.style.cssText='position:fixed;opacity:0;'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('Sonuç panoya kopyalandı','success'); }
  catch(e){ toast('Kopyalanamadı; metni seçip kopyalayabilirsin','error'); }
}

// ---------- görünüm ----------
const dyDots=g=>`<div class="dy-dots">${Array.from({length:DY_TOTAL},(_,i)=>{ const c=g.r[i]; return `<i class="${c==='1'?'ok':c==='0'?'bad':(i===g.i&&g.phase==='play'?'cur':'')}"></i>`; }).join('')}</div>`;
const dyDateLabel=k=>{ const d=dyKeyDate(k); return d?d.toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'}):''; };
const dySq=r=>`<div class="dy-sq">${[...r].map(c=>`<i class="${c==='1'?'':'bad'}"></i>`).join('')}</div>`;
function dyOptsHTML(opts,tf,pickIx,reveal){
  return opts.map((o,i)=>{
    const c=reveal?(o.ok?'ok':(i===pickIx?'bad':'dim')):'';
    const lab=tf?`<span>${i===0?'✅':'❌'} ${_tx(o.t)}</span>`:`<span>${_tx(o.t)}</span>`;
    return `<button type="button" class="gq-opt${c?' '+c:''}" ${reveal?'disabled':`onclick="dyAnswer(${i})"`}>${tf?'':`<kbd>${i+1}</kbd>`}${lab}</button>`;
  }).join('');
}
function dyPlayHTML(g){
  const q=g.qs[g.i], rev=g.answered, last=g.r.length>=g.qs.length;
  const top=`<div class="gm-top"><div><div class="gm-round">SORU ${g.i+1} / ${g.qs.length}</div><div class="gm-count">Günün Sorusu #${dyNum(g.day)}</div></div><div class="gm-tools"><button class="mv-hbtn" onclick="dyLeave()">✕ Çık</button></div></div>${dyDots(g)}`;
  let body, tip;
  if(q.k==='poster'){
    const poq={k:'poster',it:q.it,data:q.data}, sp=gqStageHTML(poq,false,rev);
    const opts=q.opts.map((o,i)=>({t:o.t,ok:i===q.ans}));
    body=`${sp.stage}<div class="gq-q">${sp.prompt}</div><div class="gq-opts">${dyOptsHTML(opts,false,g.pick,rev)}</div>`;
    tip='Poster yavaşça uzaklaşır<span class="gq-kh"> · 1–4 tuşlarını kullanabilirsin</span>';
    if(rev) body+=`<div class="qz-rev show ${g.ok?'ok':'bad'}"><div class="qz-rh">${g.ok?'✅ Doğru!':'❌ Yanlış'}</div><div class="qz-ra">Doğru cevap: <b>${_tx(q.it.title)}</b>${q.it.year?' · '+_tx(q.it.year):''}</div></div>`;
  } else {
    const qq=q.q, dd=QZ_DIFF[qq.d]||QZ_DIFF[2];
    const img=qq.img?`<div class="qz-img"><img src="${_tx(qzImgSrc(qq.img))}" alt="" onerror="this.parentNode.remove()"></div>`:'';
    let ans;
    if(q.k==='txt'){
      ans=`<div class="qz-ans"><input id="dyIn" class="inp${rev?(g.ok?' ok':' bad'):''}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="120" placeholder="Cevabını yaz…" ${rev?`value="${_tx(g.picks[g.i]||'')}" disabled`:''} onkeydown="if(event.key==='Enter'){event.preventDefault();dySubmit();}"><button type="button" class="btn btn-p" ${rev?'disabled':''} onclick="dySubmit()">Cevapla</button></div>`;
      tip='Cevabı yazıp Enter’a bas';
    } else {
      ans=`<div class="gq-opts${q.k==='tf'?' qz-tf':''}">${dyOptsHTML(q.opts,q.k==='tf',g.pick,rev)}</div>`;
      tip='Bir şıkka dokun<span class="gq-kh"> ya da '+(q.k==='tf'?'D / Y':'1–4')+' tuşlarını kullan</span>';
    }
    const cat=`${_tx(q.pk.emoji)} ${_tx(q.pk.name)}${qq.cat?' · '+_tx(qq.cat):''}`;
    body=`<div class="qz-meta"><span class="qz-cat">${cat}</span><span class="qz-diff">${dd[0]} ${dd[1]}</span></div>${img}<div class="qz-q">${_tx(qq.t)}</div>${ans}`;
    if(rev) body+=`<div class="qz-rev show ${g.ok?'ok':'bad'}"><div class="qz-rh">${g.ok?'✅ Doğru!':'❌ Yanlış'}</div>${(!g.ok||q.k==='txt')?`<div class="qz-ra">Doğru cevap: <b>${_tx(qzAnsText(qq))}</b></div>`:''}${qq.exp?`<div class="qz-exp">💡 ${_tx(qq.exp)}</div>`:''}</div>`;
  }
  const pc=q.k==='poster'?'#2dc2b4':gtColor(q.pk.color,'#d4a24e');
  return `<div class="gq-wrap qz-wrap" style="--qc:${pc}">${top}${body}${rev?`<div class="qz-nextrow"><button type="button" class="btn btn-p" id="dyNext" onclick="dyNext()">${last?'Sonucu gör ▶':'Sonraki ▶'}</button></div>`:''}<div class="gm-hint">${rev?(matchMedia('(hover:none)').matches?'':'Enter: devam'):tip}</div></div>`;
}
function dyWeekHTML(){
  const h=dyData().h, out=[]; let k=dyDayKey();
  for(let i=0;i<7;i++){ out.push(k); k=dyPrev(k); }
  return `<div class="dy-week">${out.reverse().map(dk=>{
    const d=dyKeyDate(dk), r=h[dk]&&h[dk].r, ok=r?[...r].filter(c=>c==='1').length:0;
    return `<div class="dy-wd${r?' on':''}${dk===dyDayKey()?' today':''}"><small>${_tx(d.toLocaleDateString('tr-TR',{weekday:'short'}))}</small><b>${r?ok+'/'+r.length:'·'}</b></div>`;
  }).join('')}</div>`;
}
function dyStatsHTML(){
  const s=dyStats();
  return `<div class="gq-stats"><div><b>🔥 ${s.streak}</b><small>Güncel seri</small></div><div><b>${s.best}</b><small>En uzun seri</small></div><div><b>${s.n}</b><small>Oynanan gün</small></div><div><b>${s.perfect}</b><small>Kusursuz gün</small></div></div>`;
}
function dyHeroHTML(g){
  return `<div class="gm-hero" style="background:linear-gradient(135deg,rgba(242,153,74,.2),rgba(242,153,74,.04));border-color:rgba(242,153,74,.38);"><div class="gm-hero-ico">📅</div><div><h2>Günün Sorusu <span style="color:var(--a);">#${dyNum(g.day)}</span></h2><p>${_tx(dyDateLabel(g.day))} · herkese aynı 6 soru: 5 bilgi sorusu + 1 poster tahmini.</p></div></div>`;
}
function dyIntroHTML(g){
  const part=g.r.length;
  return `<div class="gm-result gq-resbox dy-intro">${dyHeroHTML(g)}
    ${part?`<div class="gm-info-line">Yarım kalan oyunun var: <b style="color:var(--text);">${part} / ${DY_TOTAL}</b> soru cevaplandı.</div>${dySq(g.r)}`:'<div class="gm-info-line">Soruları kolaydan zora doğru gelir. Tek hakkın var: her günün ilk cevapları sayılır, sonucu arkadaşlarınla emoji kareleriyle paylaşabilirsin.</div>'}
    <div class="gm-actions"><button type="button" class="btn btn-p gm-start" onclick="dyStart()">${part?'▶ Devam et':'▶ Başla'}</button></div>
    <div class="cdp-sec" style="align-self:flex-start;">Son 7 gün</div>${dyWeekHTML()}${dyStatsHTML()}</div>`;
}
function dyResultHTML(g){
  const r=g.r, ok=[...r].filter(c=>c==='1').length, n=r.length, st=dyStats();
  const msg=ok===n?'Kusursuz! 🏆':ok>=n-1?'Harika! 🎬':ok>=Math.ceil(n/2)?'Fena değil, devam! 🍿':'Yarın daha iyi olacak 💪';
  let rows='';
  if(g.qs){
    rows=g.qs.map((q,i)=>{
      const c=r[i]==='1'; let t, a, exp='';
      if(q.k==='poster'){ t='🎬 Poster sorusu'; a=q.it.title+(q.it.year?' ('+q.it.year+')':''); }
      else { t=q.q.t; a=qzAnsText(q.q); exp=q.q.exp||''; }
      return `<div class="qz-rrow ${c?'ok':'bad'}${exp?' hasexp':''}" onclick="this.classList.toggle('open')"><div class="qz-rn">${c?'✓':'✗'}</div><div class="qz-rb"><div class="qz-rt">${_tx(t)}</div><div class="qz-ra2">Doğru cevap: <b>${_tx(a)}</b></div>${exp?`<div class="qz-exp">💡 ${_tx(exp)}</div>`:''}</div></div>`;
    }).join('');
  }
  return `<div class="gm-result gq-resbox dy-res"><div class="gm-crown">📅 GÜNÜN SORUSU #${dyNum(g.day)}</div>
    ${dySq(r)}<div class="gq-bignum">${ok}/${n}</div><div class="gq-msg">${msg}</div>
    ${st.streak>0?`<div class="dy-streak">🔥 ${st.streak} günlük seri${st.streak>=st.best&&st.streak>1?' · <b>en uzun serin</b>':''}</div>`:''}
    <pre class="dy-share" id="dyShareTxt">${_tx(dyShareText(g))}</pre>
    <div class="gm-actions"><button type="button" class="btn btn-p" onclick="dyShare()">📤 Sonucu paylaş</button><button type="button" class="btn btn-g" onclick="dyShare(true)">📋 Kopyala</button></div>
    <div class="dy-cd">Yeni sorulara kalan süre <b id="dyCd">--:--:--</b></div>
    ${dyStatsHTML()}<div class="cdp-sec" style="align-self:flex-start;">Son 7 gün</div>${dyWeekHTML()}
    ${rows?`<div class="cdp-sec" style="align-self:flex-start;">Bugünün soruları <small>dokununca açıklama açılır</small></div><div class="qz-rows">${rows}</div>`:`<div class="gm-info-line">Sorular yükleniyor…</div>`}</div>`;
}
function dyCdText(){ const n=new Date(), t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,0,0), s=Math.max(0,Math.ceil((t-n)/1000)); return dyPad(Math.floor(s/3600))+':'+dyPad(Math.floor(s%3600/60))+':'+dyPad(s%60); }
function dyTickStart(){
  dyStop(); if(!DY||DY.phase!=='result') return;
  const upd=()=>{
    if(!gmIsOpen()||_gmView!=='daily'){ dyStop(); return; }
    if(DY&&DY.day!==dyDayKey()){ dyStop(); dyInit(); renderGamesPage(); toast('Yeni günün soruları hazır!','info'); return; }
    const el=document.getElementById('dyCd'); if(el) el.textContent=dyCdText();
  };
  upd(); _dyTick=setInterval(upd,1000);
}
function dyRender(body,sub){
  if(!DY||DY.day!==dyDayKey()) dyInit();
  const g=DY;
  if(sub) sub.textContent='Günün Sorusu · #'+dyNum(g.day);
  if(g.phase==='load'){ body.innerHTML=`<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">📅</div>Bugünün soruları hazırlanıyor…</div></div>`; dyStop(); return; }
  if(g.phase==='play'&&g.qs){ body.innerHTML=dyPlayHTML(g); dyStop(); dyAfter(g); const nb=document.getElementById('dyNext'); if(nb){ try{ nb.focus({preventScroll:true}); }catch(e){} } return; }
  if(g.phase==='result'){
    body.innerHTML=dyResultHTML(g); dyTickStart();
    if(!g.qs&&!g.busy){ g.busy=true; dyPrepare(g).catch(()=>{}).then(()=>{ g.busy=false; if(DY===g&&gmIsOpen()&&_gmView==='daily'&&g.phase==='result') renderGamesPage(); }); }
    return;
  }
  g.phase='intro'; body.innerHTML=dyIntroHTML(g); dyStop();
}
function dyAfter(g){
  const q=g.qs[g.i]; if(!q||q.k!=='poster'||g.answered) return;
  const z=document.getElementById('gqZ'); if(!z) return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ z.style.transition='transform '+DY_SECS+'s linear'; z.style.transform='scale(1)'; }));
}
document.addEventListener('keydown',e=>{
  if(!gmIsOpen()||_gmView!=='daily'||!DY||DY.phase!=='play'||!DY.qs) return;
  if(document.querySelector('.mov.open')) return;
  const t=e.target; if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const q=DY.qs[DY.i]; if(!q) return;
  if(DY.answered){ if(e.key==='Enter'){ e.preventDefault(); dyNext(); } return; }
  if(q.k==='tf'){ if(/^[dD1]$/.test(e.key)){ e.preventDefault(); dyAnswer(0); } else if(/^[yY2]$/.test(e.key)){ e.preventDefault(); dyAnswer(1); } }
  else if(q.k!=='txt'&&/^[1-4]$/.test(e.key)){ e.preventDefault(); dyAnswer(+e.key-1); }
});
gmRegister({id:'daily',name:'Günün Sorusu',emoji:'📅',rgb:'242,153,74',desc:'Her gün herkese aynı 6 soru: 5 bilgi sorusu ve 1 poster tahmini. Seriyi koru, sonucunu emoji kareleriyle paylaş.',views:['daily'],
  tag:()=>{ const s=dyStats(); return s.doneToday?`<span class="gm-gtag">✅ Bugün tamam${s.streak?' · 🔥 '+s.streak+' gün seri':''}</span>`:`<span class="gm-gtag live">● Bugünün soruları hazır${s.streak?' · 🔥 '+s.streak+' gün seri':''}</span>`; },
  open:()=>{ if(!(DY&&DY.busy&&DY.day===dyDayKey())) dyInit(); gmGoto('daily'); },
  render:(view,body,sub)=>dyRender(body,sub), back:()=>{ dyStop(); return 'hub'; }, stop:()=>dyStop()});
{ const _g=GM_REG.pop(); GM_REG.unshift(_g); }       // Günün Sorusu seçim ekranında en üstte

// ===== OYUNCU ZİNCİRİ =====
// Ortak filmlerle oyuncudan oyuncuya git. Versiyonlar:
//  🎯 Hedefe Ulaş   : başlangıç oyuncusundan hedef oyuncuya film → oyuncu adımlarıyla ulaş (az adım = çok yıldız)
//  🎞️ Film Zinciri  : tersi; başlangıç filminden hedef filme oyuncu → film adımlarıyla git
//  📅 Günlük Zincir : herkese aynı başlangıç/hedef (tohumlu), günde tek hak, seri + paylaşım
//  ♾️ Serbest Zincir: oyuncu adını yaz; ortak yapımı varsa zincir uzar. 3 can, her halka 30 sn
//  👥 Sırayla       : aynı cihazda 2–6 kişi sırayla oyuncu yazar; hata/süre = can kaybı, son kalan kazanır
// Veri: TMDB (person/popular, discover/movie, person/{id}/combined_credits, movie|tv/{id}/credits, search/person). Kayıt: S.games.chain
const CZ_BADG=[10767,10763,10764,99];                    // talk show, haber, reality, belgesel: ortak yapım sayılmaz
const CZ_SELF=/\b(self|himself|herself|themselves|archive footage)\b/i;
const CZ_LIMIT=30, CZ_HEARTS=3, CZ_HINTS=2, CZ_MPT=25, CZ_DPAR=3;
const CZ_DIFF={1:{n:'Kolay',par:2},2:{n:'Orta',par:3},3:{n:'Zor',par:4}};
let CZ=null, _czTick=null, _czSrchT=null, _czSrchN=0, _czRef=null, CZ_POOL=null, CZ_FPOOL=null;
const CZ_CC=new Map(), CZ_CAST=new Map();
const czRnd=a=>a[Math.floor(Math.random()*a.length)];
const czDayKey=()=>dyDayKey();

// ---------- kayıt ----------
const czImgOk=s=>/^\/[\w.\-]+$/.test(s||'')?s:'';
const czKeyOk=k=>/^(movie|tv):\d{1,9}$/.test(String(k))?String(k):'';
function czActC(a){ if(!a||typeof a!=='object') return null; const id=Math.floor(+a.id); return id>0?{id,name:String(a.name||'').slice(0,80),img:czImgOk(a.img)}:null; }
function czFilmC(f){
  if(!f||typeof f!=='object') return null; const k=czKeyOk(f.k), id=Math.floor(+f.id); if(!k||!(id>0)) return null;
  return {k,mt:k.slice(0,k.indexOf(':')),id,title:String(f.title||'').slice(0,80),year:String(f.year||'').slice(0,4),poster:czImgOk(f.poster),vc:Math.max(0,Math.floor(+f.vc)||0)};
}
function czCleanDc(c){                                       // yarım kalan / biten günlük oyun
  if(!c||typeof c!=='object'||Array.isArray(c)||!/^\d{4}-\d{2}-\d{2}$/.test(c.day||'')||!dyKeyDate(c.day)) return null;
  const nodes=l=>(Array.isArray(l)?l:[]).slice(0,10).map((n,i)=>{ const a=czActC(n&&n.a); if(!a) return null; if(!i) return {a,via:null}; const v=czFilmC(n.via); return v?{a,via:v}:null; });
  const path=nodes(c.path), ex=nodes(c.ex), tgt=czActC(c.tgt);
  if(!path.length||path.some(x=>!x)||ex.length<2||ex.some(x=>!x)||!tgt) return null;
  const n=(v,mx)=>Math.min(mx,Math.max(0,Math.floor(+v)||0));
  return {day:c.day,steps:path.length-1,hints:n(c.hints,CZ_HINTS),hintTop:!!c.hintTop,res:c.res==='win'||c.res==='lose'?c.res:'',stars:n(c.stars,3),path,tgt,ex};
}
function czData(){
  S.games=S.games||{};
  let d=S.games.chain;
  if(!d||typeof d!=='object'||Array.isArray(d)) d=S.games.chain={};
  if(d!==_czRef){                                   // yeni ya da buluttan gelen veri: bir kez temizle
    _czRef=d;
    const n=(v,mx)=>{ v=Math.floor(+v); return isFinite(v)&&v>0?Math.min(v,mx):0; };
    const rec=o=>{ const t={}; [1,2,3].forEach(k=>{ const s=(o&&typeof o==='object'&&o[k])||{}; t[k]={p:n(s.p,1e5),w:n(s.w,1e5),b:n(s.b,50)}; }); return t; };
    d.t=rec(d.t); d.m=rec(d.m);
    const f=(d.f&&typeof d.f==='object')?d.f:{}; d.f={p:n(f.p,1e5),len:n(f.len,500),score:n(f.score,1e6)};
    d.diff=[1,2,3].indexOf(+d.diff)>=0?+d.diff:2;
    const src=(d.dh&&typeof d.dh==='object'&&!Array.isArray(d.dh))?d.dh:{}, h={};
    Object.keys(src).sort().slice(-120).forEach(k=>{ const r=src[k]; if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&dyKeyDate(k)&&r&&typeof r==='object') h[k]={w:r.w?1:0,s:n(r.s,30)}; });
    d.dh=h; d.dc=czCleanDc(d.dc);
  }
  return d;
}
function czDStats(){
  const h=czData().dh, today=czDayKey(); let streak=0, k=h[today]?today:dyPrev(today);
  while(h[k]){ streak++; k=dyPrev(k); }
  const days=Object.keys(h); return {streak,n:days.length,w:days.filter(x=>h[x].w).length,done:!!h[today]};
}
function czSaveD(g){ const d=czData(); d.dc={day:g.day,steps:g.steps,hints:g.hints,hintTop:g.hintTop,res:g.res,stars:g.stars,path:g.path,tgt:g.tgt,ex:g.ex}; saveS(); }
const czSaveIf=g=>{ if(g.daily) czSaveD(g); };

// ---------- TMDB veri katmanı ----------
async function czCredits(pid){
  pid=+pid; if(CZ_CC.has(pid)) return CZ_CC.get(pid);
  const d=await tmdbFetch(`person/${pid}/combined_credits`,{});
  const all=new Map();
  ((d&&d.cast)||[]).forEach(x=>{
    const mt=x&&x.media_type; if((mt!=='movie'&&mt!=='tv')||!x.id) return;
    if((x.genre_ids||[]).some(g=>CZ_BADG.indexOf(g)>=0)) return;
    if(CZ_SELF.test(x.character||'')) return;
    if(mt==='tv'&&(x.episode_count||0)<2) return;
    const title=x.title||x.name, k=mt+':'+x.id; if(!title||all.has(k)) return;
    all.set(k,{k,mt,id:x.id,title,year:String(x.release_date||x.first_air_date||'').slice(0,4),poster:x.poster_path||'',vc:x.vote_count||0});
  });
  const withP=[...all.values()].filter(x=>x.poster).sort((a,b)=>b.vc-a.vc);
  let top=withP.filter(x=>x.vc>=150).slice(0,12); if(top.length<4) top=withP.slice(0,6);
  const r={all,top};
  CZ_CC.set(pid,r); if(CZ_CC.size>150) CZ_CC.delete(CZ_CC.keys().next().value);
  return r;
}
async function czCast(mt,id){
  const key=mt+':'+id; if(CZ_CAST.has(key)) return CZ_CAST.get(key);
  const d=await tmdbFetch(`${mt==='tv'?'tv':'movie'}/${id}/credits`,{});
  const ids=new Set(), list=[];
  ((d&&d.cast)||[]).forEach(c=>{
    if(!c||!c.id||!c.name||ids.has(c.id)) return;
    if(c.known_for_department&&c.known_for_department!=='Acting') return;
    ids.add(c.id); list.push({id:c.id,name:c.name,img:c.profile_path||'',pop:c.popularity||0});
  });
  const r={ids,show:list.slice(0,18)};
  CZ_CAST.set(key,r); if(CZ_CAST.size>150) CZ_CAST.delete(CZ_CAST.keys().next().value);
  return r;
}
async function czPool(){
  if(CZ_POOL&&CZ_POOL.length>=8) return CZ_POOL;
  const pages=await Promise.all([1,2,3].map(p=>tmdbFetch('person/popular',{page:String(p)}).catch(()=>null)));
  const seen=new Set(), out=[];
  pages.forEach(d=>((d&&d.results)||[]).forEach(p=>{
    if(!p||!p.id||!p.name||!p.profile_path||seen.has(p.id)) return;
    if(p.known_for_department&&p.known_for_department!=='Acting') return;
    seen.add(p.id); out.push({id:p.id,name:p.name,img:p.profile_path});
  }));
  if(out.length<8) throw new Error('az oyuncu');
  CZ_POOL=out; return out;
}
async function czTopFilms(minVc){                           // en çok oylanan filmler (sıralama gün gün çok az değişir)
  const pages=await Promise.all([1,2,3].map(p=>tmdbFetch('discover/movie',{sort_by:'vote_count.desc','vote_count.gte':String(minVc),page:String(p)}).catch(()=>null)));
  const seen=new Set(), out=[];
  pages.forEach(d=>((d&&d.results)||[]).forEach(m=>{
    if(!m||!m.id||!m.title||!m.poster_path||seen.has(m.id)) return;
    seen.add(m.id); out.push({id:m.id,name:m.title,img:m.poster_path,k:'movie:'+m.id,mt:'movie',year:String(m.release_date||'').slice(0,4)});
  }));
  if(out.length<8) throw new Error('az film');
  return out;
}
async function czFilmPool(){ return CZ_FPOOL||(CZ_FPOOL=await czTopFilms(3000)); }
function czShared(a,b){                                       // iki oyuncunun en bilinen ortak yapımı (yoksa null)
  const sm=a.all.size<=b.all.size?a.all:b.all, lg=sm===a.all?b.all:a.all; let best=null;
  sm.forEach((v,k)=>{ const w=lg.get(k); if(w&&(!best||v.vc>best.vc)) best=v; });
  return best;
}
const czFNode=f=>({id:f.id,name:f.title,img:f.poster,k:f.k,mt:f.mt,year:f.year});
// Günlük zincirin başlangıcı: herkeste aynı çıksın diye tohumlu rastgele seçilen ünlü bir filmin başrol oyuncularından
async function czSeedStart(rnd){
  const films=await czTopFilms(5000).catch(()=>czTopFilms(1500));
  for(let i=0;i<6;i++){
    const m=films[Math.floor(rnd()*Math.min(films.length,40))];
    let cast; try{ cast=await czCast('movie',m.id); }catch(e){ continue; }
    const c=cast.show.slice(0,4).filter(a=>a.img);
    if(c.length){ const p=c[Math.floor(rnd()*c.length)]; return {id:p.id,name:p.name,img:p.img}; }
  }
  throw new Error('başlangıç yok');
}
// Çözülebilir bir hedef kur: rastgele yürüyüş (oyuncu → film → oyuncu …), `par` adım uzunluğunda.
// ctx.st=true → tohumlu ve kararlı sıralı (günlük zincir): aynı gün herkes aynı yolu üretir.
async function czWalk(par,ctx){
  ctx=ctx||{r:Math.random,st:false};
  const rnd=ctx.r, pick=a=>a[Math.floor(rnd()*a.length)];
  const shuf=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; };
  const pool=ctx.st?null:await czPool();
  for(let t=0;t<8;t++){
    const s=ctx.st?await czSeedStart(rnd):pick(pool), path=[{a:{id:s.id,name:s.name,img:s.img},via:null}], used=new Set([s.id]), usedF=new Set(); let cur=s, ok=true;
    for(let h=0;h<par&&ok;h++){
      let cr; try{ cr=await czCredits(cur.id); }catch(e){ ok=false; break; }
      if(cr.top.length<3){ ok=false; break; }
      let fl=cr.top.slice(0,10).filter(f=>!usedF.has(f.k)); if(ctx.st) fl.sort((a,b)=>a.id-b.id);
      const films=shuf(fl); let next=null;
      for(let k=0;k<Math.min(3,films.length)&&!next;k++){
        let cast; try{ cast=await czCast(films[k].mt,films[k].id); }catch(e){ continue; }
        const cands=cast.show.filter(c=>!used.has(c.id)&&c.img);
        if(!cands.length) continue;
        const p=pick(ctx.st?cands.slice(0,6):cands.slice().sort((a,b)=>b.pop-a.pop).slice(0,5));
        next={a:{id:p.id,name:p.name,img:p.img},via:films[k]};
      }
      if(!next){ ok=false; break; }
      usedF.add(next.via.k); path.push(next); used.add(next.a.id); cur=next.a;
    }
    if(!ok) continue;
    const tcr=await czCredits(cur.id).catch(()=>null); if(!tcr||tcr.top.length<2) continue;
    const scr=await czCredits(s.id).catch(()=>null); if(!scr) continue;
    if(par>1&&[...tcr.all.keys()].some(k=>scr.all.has(k))) continue;    // doğrudan ortak yapım varsa fazla kolay olur
    return {path,s:path[0].a,t:cur,tcr,scr};
  }
  throw new Error('zincir kurulamadı');
}
// Film zinciri için tersi: film → ortak oyuncu → film
async function czWalkR(par){
  const pool=await czFilmPool();
  for(let t=0;t<8;t++){
    const f0=czRnd(pool), path=[{a:f0,via:null}], usedA=new Set(), usedF=new Set([f0.k]); let cur=f0, ok=true, scast=null;
    for(let h=0;h<par&&ok;h++){
      let cast; try{ cast=await czCast(cur.mt,cur.id); }catch(e){ ok=false; break; }
      if(!h) scast=cast;
      const as=gmShuffle(cast.show.filter(a=>!usedA.has(a.id)&&a.img).slice(0,10)); let next=null;
      for(let k=0;k<Math.min(3,as.length)&&!next;k++){
        let cr; try{ cr=await czCredits(as[k].id); }catch(e){ continue; }
        const fs=gmShuffle(cr.top.filter(f=>!usedF.has(f.k)&&f.vc>=300));
        if(!fs.length) continue;
        usedA.add(as[k].id); next={a:czFNode(fs[0]),via:{id:as[k].id,name:as[k].name,img:as[k].img}};
      }
      if(!next){ ok=false; break; }
      usedF.add(next.a.k); path.push(next); cur=next.a;
    }
    if(!ok) continue;
    let tcast; try{ tcast=await czCast(cur.mt,cur.id); }catch(e){ continue; }
    if(!tcast.show.length) continue;
    if(par>1&&[...tcast.ids].some(id=>scast.ids.has(id))) continue;     // başlangıç ve hedef filmin ortak oyuncusu olmasın
    return {path,s:path[0].a,t:cur,tcast};
  }
  throw new Error('zincir kurulamadı');
}

// ---------- genel akış ----------
function czInit(){ CZ={phase:'intro',mode:'',diff:czData().diff,busy:false}; return CZ; }
function czStop(){ clearInterval(_czTick); _czTick=null; clearTimeout(_czSrchT); _czSrchT=null; _czSrchN++; }
function czBack(){
  const c=CZ; if(c&&c.phase==='play'&&c.mode==='free'&&c.f) czCommitF(c.f);
  czStop(); CZ=null; return 'hub';
}
function czLeave(){ czBack(); _gmView='hub'; renderGamesPage(); gtTop(); }
function czMenu(){ czStop(); CZ={phase:'intro',mode:'',diff:czData().diff,busy:false}; renderGamesPage(); gtTop(); }
function czSetDiff(n){ if(!CZ||!CZ_DIFF[n]) return; CZ.diff=n; czData().diff=n; saveS(); renderGamesPage(); }
const czVib=p=>{ try{ if(navigator.vibrate) navigator.vibrate(p); }catch(e){} };

// ---------- 🎯 Hedefe Ulaş / 🎞️ Film Zinciri / 📅 Günlük ----------
const czUsedFilm=(g,f)=>g.path.some(n=>(n.via&&n.via.k===f.k)||n.a.k===f.k);
function czNewT(par,diff,w,rev){
  return {rev:!!rev,daily:false,par,max:par+3,diff,steps:0,hints:CZ_HINTS,path:w.path.slice(0,1),cur:w.s,tgt:w.t,tcr:w.tcr||null,tcast:w.tcast||null,cr:null,sub:rev?'cast':'film',film:null,actor:null,cast:null,wait:false,hl:[],hintTop:false,ex:w.path,res:'',stars:0};
}
async function czStartT(kind){
  const me=CZ; if(!me||me.busy) return;
  const rev=kind==='r', diff=me.diff, par=CZ_DIFF[diff].par;
  me.busy=true; me.phase='load'; me.mode='target'; renderGamesPage();
  try{
    let g;
    if(rev){ const w=await czWalkR(par); g=czNewT(par,diff,w,true); g.cast=await czCast(w.s.mt,w.s.id); }
    else { const w=await czWalk(par); g=czNewT(par,diff,w,false); g.cr=await czCredits(w.s.id); }
    if(CZ!==me) return;
    me.t=g; me.phase='play';
  }catch(e){ if(CZ!==me) return; me.phase='intro'; toast('Zincir hazırlanamadı, biraz sonra tekrar dene','error'); }
  me.busy=false; renderGamesPage();
}
async function czStartD(){
  const me=CZ; if(!me||me.busy) return;
  const day=czDayKey(), d=czData(), dc=d.dc&&d.dc.day===day?d.dc:null;
  if(!dc&&d.dh[day]){ toast('Bugünün zincirini zaten oynadın','info'); return; }
  me.busy=true; me.phase='load'; me.mode='target'; renderGamesPage();
  try{
    let g;
    if(dc){
      const path=dc.path;
      g={rev:false,daily:true,day,par:CZ_DPAR,max:CZ_DPAR+3,diff:0,steps:dc.steps,hints:dc.hints,path,cur:path[path.length-1].a,tgt:dc.tgt,tcr:null,tcast:null,cr:null,sub:'film',film:null,actor:null,cast:null,wait:false,hl:[],hintTop:dc.hintTop,ex:dc.ex,res:dc.res,stars:dc.stars};
      if(!g.res){ g.cr=await czCredits(g.cur.id); g.tcr=await czCredits(g.tgt.id); }
    } else {
      const w=await czWalk(CZ_DPAR,{r:dyRng(dyHash('bobin-chain|'+day)),st:true});
      g=czNewT(CZ_DPAR,0,w,false); g.cr=await czCredits(w.s.id); g.daily=true; g.day=day;
      if(CZ!==me) return; czSaveD(g);                     // oyun kuruldu: yarıda bırakılırsa aynı zincirle devam eder
    }
    if(CZ!==me) return;
    me.t=g; me.phase=g.res?'result':'play';
  }catch(e){ if(CZ!==me) return; me.phase='intro'; toast('Günlük zincir hazırlanamadı, biraz sonra tekrar dene','error'); }
  me.busy=false; renderGamesPage();
}
// --- oyuncu hedefli: film seç → oyuncu seç
async function czPickFilm(i){
  const g=CZ&&CZ.t; if(!g||g.rev||CZ.phase!=='play'||g.sub!=='film'||g.wait) return;
  const f=g.cr.top[i]; if(!f||czUsedFilm(g,f)) return;
  g.film=f; g.sub='cast'; g.cast=null; g.wait=true; g.hl=[]; renderGamesPage();
  let cast=null; try{ cast=await czCast(f.mt,f.id); }catch(e){}
  if(!CZ||CZ.t!==g||g.film!==f) return;
  g.wait=false;
  if(!cast){ g.sub='film'; g.film=null; toast('Oyuncu listesi alınamadı, tekrar dene','error'); } else g.cast=cast;
  renderGamesPage();
}
function czBackFilm(){ const g=CZ&&CZ.t; if(!g||g.rev||g.sub!=='cast'||g.wait) return; g.sub='film'; g.film=null; g.cast=null; renderGamesPage(); }
async function czPickCo(id){
  const g=CZ&&CZ.t; if(!g||g.rev||CZ.phase!=='play'||g.sub!=='cast'||g.wait||!g.cast) return;
  id=+id; if(g.path.some(n=>n.a.id===id)) return;
  let a=g.cast.show.find(c=>c.id===id);
  if(!a&&id===g.tgt.id&&g.cast.ids.has(id)) a=g.tgt;
  if(!a) return;
  const actor={id:a.id,name:a.name,img:a.img||''}, prev={cur:g.cur,cr:g.cr,film:g.film,cast:g.cast};
  g.path.push({a:actor,via:g.film}); g.steps++;
  if(actor.id===g.tgt.id){ czEndT('win'); return; }
  if(g.steps>=g.max){ czEndT('lose'); return; }
  g.cur=actor; g.sub='film'; g.film=null; g.cast=null; g.wait=true; g.hl=[]; czSaveIf(g); renderGamesPage();
  let cr=null; try{ cr=await czCredits(actor.id); }catch(e){}
  if(!CZ||CZ.t!==g) return;
  g.wait=false;
  if(!cr||!cr.top.length){                       // çıkmaz sokak ya da bağlantı sorunu: adımı geri al
    g.path.pop(); g.steps--; Object.assign(g,prev,{sub:'cast'}); czSaveIf(g);
    toast(cr?'Bu oyuncunun gösterilecek yapımı yok, başka biri seç':'Bağlantı sorunu, tekrar dene','info');
  } else g.cr=cr;
  renderGamesPage();
}
// --- film hedefli: oyuncu seç → film seç
async function czRPickAct(id){
  const g=CZ&&CZ.t; if(!g||!g.rev||CZ.phase!=='play'||g.sub!=='cast'||g.wait||!g.cast) return;
  id=+id; const a=g.cast.show.find(x=>x.id===id); if(!a||g.path.some(n=>n.via&&n.via.id===id)) return;
  g.actor={id:a.id,name:a.name,img:a.img||''}; g.sub='film'; g.cr=null; g.wait=true; g.hl=[]; renderGamesPage();
  let cr=null; try{ cr=await czCredits(id); }catch(e){}
  if(!CZ||CZ.t!==g||!g.actor||g.actor.id!==id) return;
  g.wait=false;
  if(!cr||!cr.top.length){ g.sub='cast'; g.actor=null; toast(cr?'Bu oyuncunun gösterilecek yapımı yok, başka biri seç':'Bağlantı sorunu, tekrar dene','info'); } else g.cr=cr;
  renderGamesPage();
}
function czRBackAct(){ const g=CZ&&CZ.t; if(!g||!g.rev||g.sub!=='film'||g.wait) return; g.sub='cast'; g.actor=null; g.cr=null; renderGamesPage(); }
async function czRPickMov(k){
  const g=CZ&&CZ.t; if(!g||!g.rev||CZ.phase!=='play'||g.sub!=='film'||g.wait||!g.cr) return;
  let f=g.cr.top.find(x=>x.k===k); if(!f&&k===g.tgt.k) f=g.cr.all.get(k);
  if(!f||czUsedFilm(g,f)) return;
  const node=czFNode(f), prev={cur:g.cur,cast:g.cast,actor:g.actor,cr:g.cr};
  g.path.push({a:node,via:g.actor}); g.steps++;
  if(k===g.tgt.k){ czEndT('win'); return; }
  if(g.steps>=g.max){ czEndT('lose'); return; }
  g.cur=node; g.sub='cast'; g.actor=null; g.cr=null; g.cast=null; g.wait=true; g.hl=[]; renderGamesPage();
  let cast=null; try{ cast=await czCast(node.mt,node.id); }catch(e){}
  if(!CZ||CZ.t!==g) return;
  g.wait=false;
  if(!cast||!cast.show.length){ g.path.pop(); g.steps--; Object.assign(g,prev,{sub:'film'}); toast(cast?'Bu yapımın oyuncu listesi boş, başka biri seç':'Bağlantı sorunu, tekrar dene','info'); } else g.cast=cast;
  renderGamesPage();
}
function czHint(){
  const g=CZ&&CZ.t; if(!g||CZ.phase!=='play'||g.wait||g.hints<1) return;
  let hit=[];
  if(!g.rev&&g.sub==='film') hit=g.cr.top.filter(f=>g.tcr.all.has(f.k)&&!czUsedFilm(g,f)).map(f=>f.k);
  if(g.rev&&g.sub==='cast') hit=g.cast.show.filter(a=>g.tcast.ids.has(a.id)&&!g.path.some(n=>n.via&&n.via.id===a.id)).map(a=>a.id);
  if(hit.length){ g.hl=hit; g.hints--; czSaveIf(g); toast(g.rev?'💡 Parlayan oyuncu hedef filmde de oynuyor!':'💡 Parlayan yapım hedefle ortak!','info'); renderGamesPage(); return; }
  if(g.hintTop){ toast(g.rev?'Hedef filmin oyuncuları zaten açık':'Hedefin yapımları zaten açık','info'); return; }
  g.hintTop=true; g.hints--; czSaveIf(g); renderGamesPage();
}
function czEndT(res){
  const g=CZ.t, d=czData();
  g.res=res; if(res==='win') g.stars=g.steps<=g.par?3:g.steps===g.par+1?2:1;
  if(g.daily){ d.dh[g.day]={w:res==='win'?1:0,s:g.steps}; czSaveD(g); }
  else { const r=(g.rev?d.m:d.t)[g.diff]; r.p++; if(res==='win'){ r.w++; if(!r.b||g.steps<r.b) r.b=g.steps; } saveS(); }
  czVib(res==='win'?[20,30,20]:[40,40,40]);
  CZ.phase='result'; renderGamesPage(); gtTop();
}

// ---------- ♾️ Serbest Zincir ve 👥 Sırayla (ortak motor) ----------
async function czStartF(){
  const me=CZ; if(!me||me.busy) return;
  me.busy=true; me.phase='load'; me.mode='free'; renderGamesPage();
  try{
    const s=czRnd(await czPool()), cr=await czCredits(s.id);
    if(CZ!==me) return;
    me.f={mp:false,lim:CZ_LIMIT,chain:[{a:{id:s.id,name:s.name,img:s.img},via:null,pts:0}],cur:{id:s.id,name:s.name,img:s.img},cr,hearts:CZ_HEARTS,score:0,hints:CZ_HINTS,dl:Date.now()+CZ_LIMIT*1000,q:'',cands:[],searching:false,busy:false,msg:'',mk:'',hintOpen:false,over:false,done:false,rec:null};
    me.phase='play';
  }catch(e){ if(CZ!==me) return; me.phase='intro'; toast('Başlangıç oyuncusu alınamadı, biraz sonra tekrar dene','error'); }
  me.busy=false; renderGamesPage();
}
async function czReroll(){
  const c=CZ, f=c&&c.f; if(!f||f.mp||c.phase!=='play'||f.chain.length>1||f.busy) return;
  f.busy=true; let s=null, cr=null;
  try{ const pool=await czPool(); for(let i=0;i<4&&!cr;i++){ const p=czRnd(pool); if(p.id===f.cur.id) continue; s=p; cr=await czCredits(p.id); } }catch(e){}
  if(!CZ||CZ.f!==f) return; f.busy=false;
  if(!cr){ czMsg('Yeni oyuncu alınamadı','warn'); return; }
  f.chain=[{a:{id:s.id,name:s.name,img:s.img},via:null,pts:0}]; f.cur={id:s.id,name:s.name,img:s.img}; f.cr=cr; f.dl=Date.now()+CZ_LIMIT*1000; f.q=''; f.cands=[]; f.hintOpen=false; f.msg=''; f.mk='';
  renderGamesPage();
}
function czInput(el){
  const f=CZ&&CZ.f; if(!f||f.over) return; f.q=el.value; clearTimeout(_czSrchT);
  const q=f.q.trim(), n=++_czSrchN;
  if(q.length<2){ f.cands=[]; f.searching=false; czRefreshF(); return; }
  f.searching=true; czRefreshF();
  _czSrchT=setTimeout(async()=>{
    let rows=null;
    try{ const d=await tmdbFetch('search/person',{query:q,include_adult:'false'}); rows=(d&&d.results)||[]; }catch(e){}
    if(!CZ||CZ.f!==f||n!==_czSrchN) return;
    f.searching=false;
    if(rows===null){ f.cands=[]; czMsg('Arama yapılamadı; bağlantını kontrol et','warn'); return; }
    f.cands=rows.filter(r=>r&&r.id&&r.name&&(!r.known_for_department||r.known_for_department==='Acting')).slice(0,6)
      .map(r=>({id:r.id,name:r.name,img:r.profile_path||'',kf:(r.known_for||[]).map(k=>k&&(k.title||k.name)).filter(Boolean).slice(0,3).join(', ')}));
    czRefreshF();
  },300);
}
function czKey(e){
  const f=CZ&&CZ.f; if(!f) return;
  if(e.key==='Enter'){ e.preventDefault(); const i=f.cands.findIndex(c=>!f.chain.some(n=>n.a.id===c.id)); if(i>=0) czTry(i); }
  else if(e.key==='Escape'){ e.target.blur(); }
}
function czMsg(text,kind){ const f=CZ&&CZ.f; if(!f) return; f.msg=text||''; f.mk=kind||''; czRefreshF(); }
async function czTry(i){
  const f=CZ&&CZ.f; if(!f||CZ.phase!=='play'||f.busy||f.over||f.hand) return;
  const c=f.cands[i]; if(!c) return;
  if(f.chain.some(n=>n.a.id===c.id)){ czMsg('Bu oyuncu zaten zincirde','warn'); return; }
  f.busy=true; const t0=Date.now(); czMsg('Ortak yapım aranıyor…','info');
  let cr=null; try{ cr=await czCredits(c.id); }catch(e){}
  if(!CZ||CZ.f!==f) return;
  f.busy=false; f.dl+=Date.now()-t0;                    // ağ bekleme süresi oyuncunun süresinden düşmez
  if(f.over) return;
  if(!cr){ czMsg('Bağlantı sorunu; tekrar dene','warn'); return; }
  const sh=czShared(f.cr,cr);
  if(!sh){ czWrong(`${c.name} ile ${f.cur.name} arasında ortak film ya da dizi bulunamadı`); return; }
  if(f.mp){ czMpLink(c,cr,sh); return; }
  const left=Math.max(0,f.dl-Date.now())/1000, pts=50+Math.round(50*Math.min(1,left/CZ_LIMIT));
  const a={id:c.id,name:c.name,img:c.img};
  f.chain.push({a,via:sh,pts}); f.score+=pts; f.cur=a; f.cr=cr;
  f.q=''; f.cands=[]; f.hintOpen=false; f.msg=''; f.mk=''; f.dl=Date.now()+CZ_LIMIT*1000;
  czVib(12); renderGamesPage();
}
function czWrong(reason){
  const f=CZ&&CZ.f; if(!f||f.over) return;
  if(f.mp){ czMpFail(reason); return; }
  f.hearts--; f.q=''; f.cands=[]; f.msg='❌ '+reason; f.mk='bad'; czVib([30,40,30]);
  if(f.hearts<=0){ czEndF(); return; }
  czRefreshF();
}
function czHintF(){ const f=CZ&&CZ.f; if(!f||f.mp||f.over||f.busy||f.hints<1||f.hintOpen) return; f.hints--; f.hintOpen=true; czRefreshF(); }
function czCommitF(f){
  if(f.done) return; f.done=true;
  const links=f.chain.length-1; if(links<1) return;
  const d=czData(); d.f.p++;
  f.rec={len:links>d.f.len,score:f.score>d.f.score};
  if(links>d.f.len) d.f.len=links;
  if(f.score>d.f.score) d.f.score=f.score;
  saveS();
}
function czEndF(){
  const c=CZ, f=c&&c.f; if(!f) return;
  f.over=true; czStop(); czCommitF(f);
  if(f.chain.length<2){ c.phase='intro'; c.f=null; toast('Zincir kurmadan bitti, rekora sayılmadı','info'); renderGamesPage(); return; }
  c.phase='result'; renderGamesPage(); gtTop();
}
// --- 👥 sırayla: çekirdek çok oyunculu kurulumunu kullanır (oyuncular, simgeler, galibiyet kaydı)
function czMpOpen(){ mpOpenSetup('chain'); }
async function czMpStart(sess){
  const lives=sess.mode==='l3'?3:1; sess.players.forEach(P=>{ P.lives=lives; P.out=0; });
  czStop(); const me=CZ={phase:'load',mode:'mp',diff:czData().diff,busy:true}; renderGamesPage();
  try{
    const pool=await czPool(); let s=null, cr=null;
    for(let i=0;i<4&&!cr;i++){ s=czRnd(pool); try{ cr=await czCredits(s.id); }catch(e){} }
    if(CZ!==me) return; if(!cr) throw new Error('yok');
    const a={id:s.id,name:s.name,img:s.img};
    me.f={mp:true,lim:CZ_MPT,chain:[{a,via:null}],cur:a,cr,q:'',cands:[],searching:false,busy:false,msg:'',mk:'',over:false,done:true,rec:null,dl:0,turn:0,hand:true,note:`Zincir <b>${_tx(a.name)}</b> ile başlıyor`,outN:0,hearts:0,score:0,hints:0,hintOpen:false};
    me.phase='play';
  }catch(e){ if(CZ!==me) return; me.phase='intro'; toast('Başlangıç oyuncusu alınamadı, biraz sonra tekrar dene','error'); }
  me.busy=false; renderGamesPage();
}
function czMpGo(){ const f=CZ&&CZ.f; if(!f||!f.mp||!f.hand||f.over) return; f.hand=false; f.dl=Date.now()+CZ_MPT*1000; f.q=''; f.cands=[]; f.msg=''; f.mk=''; renderGamesPage(); gtTop(); }
function czMpQuit(){ const f=CZ&&CZ.f; if(f&&f.chain.length>1) toast('Oyun yarıda bırakıldı, sonuç kaydedilmedi','info'); MP=null; czMenu(); }
function czMpNext(note){
  const f=CZ.f; let t=f.turn; do{ t=(t+1)%MP.n; }while(MP.players[t].out);
  f.turn=t; f.hand=true; f.note=note; f.q=''; f.cands=[]; f.msg=''; f.mk=''; renderGamesPage(); gtTop();
}
function czMpLink(c,cr,sh){
  const f=CZ.f, P=MP.players[f.turn], a={id:c.id,name:c.name,img:c.img};
  P.n++; P.correct++; f.chain.push({a,via:sh,pi:P.i}); f.cur=a; f.cr=cr; czVib(12);
  czMpNext(`${P.emoji} <b>${_tx(P.name)}</b>: ✅ ${_tx(c.name)} <small>(${_tx(sh.title)})</small>`);
}
function czMpFail(reason){
  const f=CZ.f, P=MP.players[f.turn]; P.n++; P.wrong++; P.lives--; czVib([30,40,30]);
  let tail=' · '+P.lives+' can kaldı';
  if(P.lives<=0){ P.out=++f.outN; tail=' · elendi 💀'; }
  const note=`${P.emoji} <b>${_tx(P.name)}</b>: ❌ ${_tx(reason)}${tail}`, alive=MP.players.filter(p=>!p.out);
  if(alive.length<=1){ czMpEnd(note); return; }
  czMpNext(note);
}
function czMpEnd(note){
  const c=CZ, f=c.f, n=MP.players.length; f.over=true; czStop();
  MP.players.forEach(p=>{ p.score=p.out?p.out:n; });          // son kalan en yüksek; önce elenen en düşük
  mpFinish(MP); c.lastNote=note; c.phase='result'; renderGamesPage(); gtTop();
}
function czTickStart(){ if(!_czTick) _czTick=setInterval(czTickF,250); }
function czTickF(){
  const c=CZ;
  if(c&&c.phase==='result'&&c.t&&c.t.daily&&gmIsOpen()&&_gmView==='chain'){            // günlük sonuç: yeni zincire geri sayım
    if(czDayKey()!==c.t.day){ czMenu(); toast('Yeni günün zinciri hazır!','info'); return; }
    const el=document.getElementById('czCd'); if(el) el.textContent=dyCdText(); return;
  }
  const f=c&&c.f;
  if(!f||c.phase!=='play'||(c.mode!=='free'&&c.mode!=='mp')||f.over||!gmIsOpen()||_gmView!=='chain'){ clearInterval(_czTick); _czTick=null; return; }
  if(f.busy||f.hand) return;
  const left=f.dl-Date.now();
  if(left<=0){ if(!f.mp) f.dl=Date.now()+CZ_LIMIT*1000; czWrong('Süre doldu!'); return; }
  const b=document.getElementById('czTb'), t=document.getElementById('czTt');
  if(b){ b.style.width=(left/(f.lim*10))+'%'; b.classList.toggle('low',left<8000); }
  if(t) t.textContent=Math.ceil(left/1000);
}

// ---------- paylaşım ----------
function czShareText(c){
  const url=/^https?:/.test(location.protocol)?'\n'+location.origin+location.pathname:'';
  if(c.mode==='target'){
    const g=c.t, win=g.res==='win';
    if(g.daily){                                                  // günlük: ipucu vermesin diye isimsiz, kare dizisi
      const st=czDStats();
      return 'Bobin · Günlük Zincir #'+dyNum(g.day)+'\n'+(win?'🟩'.repeat(g.steps)+'🎯 '+'⭐'.repeat(g.stars)+' '+g.steps+' adım (par '+g.par+')':'🟥'.repeat(g.max)+' ❌ ulaşamadım')+(st.streak>=2?'\n🔥 '+st.streak+' günlük seri':'')+url;
    }
    return 'Bobin · '+(g.rev?'Film Zinciri 🎞️':'Oyuncu Zinciri 🔗')+'\n🎯 '+g.path[0].a.name+' → '+g.tgt.name+'\n'+(win?'⭐'.repeat(g.stars)+' '+g.steps+' adımda ulaştım (par '+g.par+')':'❌ '+g.max+' adımda ulaşamadım')+'\n'+g.path.map(n=>n.a.name).join(' → ')+url;
  }
  const f=c.f, nm=f.chain.map(n=>n.a.name); if(nm.length>10) nm.splice(5,nm.length-9,'…');
  return 'Bobin · Oyuncu Zinciri ♾️\n🔗 '+(f.chain.length-1)+' halka · '+f.score+' puan\n'+nm.join(' → ')+url;
}
function czShare(copyOnly){ if(CZ&&CZ.phase==='result'&&CZ.mode!=='mp') return gmShareTxt(czShareText(CZ),copyOnly); }

// ---------- görünüm ----------
function czPh(path,name,cls,size){
  const u=tmdbImg(path,size||'w185'), ini=(String(name||'?').trim()[0]||'?').toUpperCase();
  return `<div class="cz-ph${cls?' '+cls:''}" data-i="${_tx(ini)}">${u?`<img src="${_tx(u)}" alt="" loading="lazy" onerror="this.remove()">`:''}</div>`;
}
function czPp(path,cls,size){
  const u=tmdbImg(path,size||'w185');
  return `<div class="cz-pp${cls?' '+cls:''}">${u?`<img src="${_tx(u)}" alt="" loading="lazy" onerror="this.remove()">`:''}</div>`;
}
const czNode=(a,cls)=>a.k?czPp(a.img,'s','w92'):czPh(a.img,a.name,cls||'s','w92');       // film düğümü afiş, oyuncu düğümü yuvarlak fotoğraf
const czYr=f=>f.year?' · '+_tx(f.year):'';
function czStatsHTML(){
  const d=czData(), st=czDStats(), w=[1,2,3].reduce((a,k)=>a+d.t[k].w+d.m[k].w,0), p=[1,2,3].reduce((a,k)=>a+d.t[k].p+d.m[k].p,0);
  return `<div class="gq-stats"><div><b>${w}/${p}</b><small>Hedefe ulaşma</small></div><div><b>${st.streak||'–'}</b><small>Günlük seri</small></div><div><b>${d.f.len||'–'}</b><small>En uzun zincir</small></div><div><b>${d.f.score||'–'}</b><small>En yüksek puan</small></div></div>`;
}
function czDailyCardHTML(){
  const day=czDayKey(), d=czData(), dc=d.dc&&d.dc.day===day?d.dc:null, st=czDStats();
  let sub, lab='▶ Başla';
  if(st.done){ lab='📅 Sonucu gör'; sub=dc&&dc.res==='win'?'✅ Bugün tamam · '+'⭐'.repeat(dc.stars)+' '+dc.steps+' adım':'Bugün tamam · hedef bu sefer kaçtı'; }
  else if(dc&&dc.steps>0){ lab='▶ Devam et'; sub='Yarım kalan oyunun var · '+dc.steps+' adım atıldı'; }
  else sub='Bugünün zinciri hazır · par '+CZ_DPAR+' adım · günde tek hak';
  return `<div class="cz-mode cz-daily"><h3>📅 Günlük Zincir <span>#${dyNum(day)}</span></h3><p>Her gün herkese aynı başlangıç ve hedef oyuncu. Ortak filmlerle en az adımda ulaş, seriyi koru.</p><div class="cz-dsub">${_tx(sub)}${st.streak?' · 🔥 '+st.streak+' gün seri':''}</div><button type="button" class="btn btn-p gm-start" onclick="czStartD()">${lab}</button></div>`;
}
function czIntroHTML(){
  const diffs=[1,2,3].map(k=>`<button type="button" class="cz-diff${CZ.diff===k?' on':''}" onclick="czSetDiff(${k})">${CZ_DIFF[k].n}<small>${CZ_DIFF[k].par} adım</small></button>`).join('');
  const card=(h,p,fn)=>`<div class="cz-mode"><h3>${h}</h3><p>${p}</p><button type="button" class="btn btn-p gm-start" onclick="${fn}">▶ Başla</button></div>`;
  return `<div class="gm-result gq-resbox cz-intro"><div class="gm-hero" style="background:linear-gradient(135deg,rgba(90,170,245,.2),rgba(90,170,245,.04));border-color:rgba(90,170,245,.4);width:100%;box-sizing:border-box;text-align:left;"><div class="gm-hero-ico">🔗</div><div><h2>Oyuncu Zinciri</h2><p>Aynı filmde ya da dizide oynayan oyuncular birbirine bağlanır. Zinciri kur!</p></div></div>
  <div class="cz-modes">${czDailyCardHTML()}</div>
  <div class="gm-lbl" style="align-self:flex-start;margin:4px 0 8px;">Zorluk <small style="color:var(--text3);font-weight:500;">· Hedefe Ulaş ve Film Zinciri</small></div><div class="cz-diffs" style="width:100%;">${diffs}</div>
  <div class="cz-modes">
    ${card('🎯 Hedefe Ulaş','Başlangıç oyuncusundan hedef oyuncuya ortak yapımlarla git. Ne kadar az adım, o kadar çok yıldız.','czStartT()')}
    ${card('🎞️ Film Zinciri','Tersi: bir filmden başla, ortak oyuncular üzerinden hedef filme ulaş.',"czStartT('r')")}
    ${card('♾️ Serbest Zincir','Oyuncunun adını yaz; ortak yapımları varsa zincire eklenir. Her halka için '+CZ_LIMIT+' sn, '+CZ_HEARTS+' canın var.','czStartF()')}
    <div class="cz-mode"><h3>👥 Sırayla <span class="gm-gtag mp">2–6 kişi</span></h3><p>Tek cihazda sırayla oyuncu yazın. Hata yapan ya da süresi dolan can kaybeder; son kalan kazanır.</p><button type="button" class="btn btn-p gm-start" onclick="czMpOpen()">▶ Oyuncuları seç</button></div>
  </div>
  ${czStatsHTML()}<div class="gm-info-line">Talk show, haber ve belgesel gibi “kendisi olarak” katılımlar ortak yapım sayılmaz. Dizilerde en az 2 bölüm gerekir.</div></div>`;
}
function czChainHTML(path,goal,cur){
  const parts=[];
  path.forEach((n,i)=>{
    if(n.via) parts.push(`<div class="cz-l">${n.via.k?'🎬 '+_tx(n.via.title):'🎭 '+_tx(n.via.name)}</div>`);
    parts.push(`<div class="cz-n${i===path.length-1&&cur?' cur':''}">${czNode(n.a)}<span>${_tx(n.a.name)}</span></div>`);
  });
  if(goal) parts.push(`<div class="cz-l">···</div><div class="cz-n goal">${czNode(goal)}<span>🎯 ${_tx(goal.name)}</span></div>`);
  return `<div class="cz-chain" id="czChain">${parts.join('')}</div>`;
}
function czPathListHTML(path){
  return `<div class="cz-pl">${path.map(n=>`${n.via?`<div class="cz-pv">${n.via.k?`${czPp(n.via.poster,'','w92')}<span>${_tx(n.via.title)}${czYr(n.via)}</span>`:`${czPh(n.via.img,n.via.name,'xs','w92')}<span>${_tx(n.via.name)}</span>`}</div>`:''}<div class="cz-pn">${czNode(n.a)}<b>${_tx(n.a.name)}${n.a.k?czYr(n.a):''}</b></div>`).join('')}</div>`;
}
function czTgtHTML(g){
  return `<div class="cz-tgt">${g.tgt.k?czPp(g.tgt.img,'s','w92'):czPh(g.tgt.img,g.tgt.name,'','w92')}<div><small>${g.tgt.k?'🎯 HEDEF FİLM':'🎯 HEDEF'}</small><b>${_tx(g.tgt.name)}${g.tgt.k?czYr(g.tgt):''}</b></div></div>`;
}
function czHintPanelHTML(g){
  if(!g.hintTop) return '';
  return g.rev?`<div class="cz-hint">💡 <b>${_tx(g.tgt.name)}</b> filminde şu oyuncular var:<div class="cz-mini">${g.tcast.show.slice(0,4).map(a=>`<div>${czPh(a.img,a.name,'l','w92')}${_tx(a.name)}</div>`).join('')}</div></div>`
    :`<div class="cz-hint">💡 <b>${_tx(g.tgt.name)}</b> şu yapımlarda oynadı:<div class="cz-mini">${g.tcr.top.slice(0,4).map(f=>`<div>${czPp(f.poster,'','w92')}${_tx(f.title)}</div>`).join('')}</div></div>`;
}
function czPlayTHTML(c){
  const g=c.t, left=g.max-g.steps;
  const top=`<div class="gm-top"><div><div class="gm-round">ADIM ${Math.min(g.steps+1,g.max)} / ${g.max}</div><div class="gm-count">${g.daily?'Günlük #'+dyNum(g.day)+' · ':''}Par: ${g.par} adım · kalan hak: ${left}</div></div><div class="gm-tools"><button class="mv-hbtn" onclick="czHint()" ${g.hints<1||g.wait?'disabled':''}>💡 İpucu (${g.hints})</button><button class="mv-hbtn" onclick="czLeave()">✕ Çık</button></div></div>`;
  const head=czTgtHTML(g)+czChainHTML(g.path,null,true)+czHintPanelHTML(g);
  const load=t=>`<div class="gq-load"><div class="gq-spin">${t[0]}</div>${t[1]}</div>`;
  let main;
  if(g.rev){
    if(g.sub==='cast'){
      const hl=new Set(g.hl), used=new Set(g.path.filter(n=>n.via).map(n=>n.via.id));
      main=`<div class="cz-q">🎬 <span><b>${_tx(g.cur.name)}</b> — hangi oyuncuyla devam?</span><small>Birini seç</small></div>`+(g.wait||!g.cast?load(['🎭','Oyuncular yükleniyor…']):
        `<div class="cz-grid">${g.cast.show.map(a=>`<button type="button" class="cz-ac${used.has(a.id)?' used':''}${hl.has(a.id)?' hl':''}" onclick="czRPickAct(${a.id})">${czPh(a.img,a.name,'f')}<span>${_tx(a.name)}</span></button>`).join('')}</div>`);
    } else {
      const head2=`<div class="cz-q"><button type="button" class="cz-back" onclick="czRBackAct()">‹ Oyuncular</button><span>🎭 <b>${_tx(g.actor.name)}</b> hangi yapımda oynadı?</span></div>`;
      if(g.wait||!g.cr) main=head2+load(['🎞️','Yapımlar yükleniyor…']);
      else {
        const pin=g.cr.all.has(g.tgt.k)&&!czUsedFilm(g,g.tgt), list=g.cr.top.filter(f=>f.k!==g.tgt.k);
        main=head2+`<div class="cz-grid">${pin?`<button type="button" class="cz-ac tgt" onclick="czRPickMov('${g.tgt.k}')">${czPp(g.tgt.img,'s','w92')}<span>${_tx(g.tgt.name)}<small>🎯 Hedef film bu oyuncuda!</small></span></button>`:''}${list.map(f=>`<button type="button" class="cz-pc${czUsedFilm(g,f)?' used':''}" onclick="czRPickMov('${f.k}')">${czPp(f.poster,'f')}<span>${_tx(f.title)}<small>${f.mt==='tv'?'Dizi':'Film'}${czYr(f)}</small></span></button>`).join('')}</div>`;
      }
    }
  } else if(g.sub==='film'){
    const hl=new Set(g.hl);
    main=`<div class="cz-q">🎞️ <span><b>${_tx(g.cur.name)}</b> hangi yapımda oynadı?</span><small>Birini seç</small></div>`+(g.wait||!g.cr?load(['🎞️','Yapımlar yükleniyor…']):
      `<div class="cz-grid">${g.cr.top.map((f,i)=>`<button type="button" class="cz-pc${czUsedFilm(g,f)?' used':''}${hl.has(f.k)?' hl':''}" onclick="czPickFilm(${i})">${czPp(f.poster,'f')}<span>${_tx(f.title)}<small>${f.mt==='tv'?'Dizi':'Film'}${czYr(f)}</small></span></button>`).join('')}</div>`);
  } else {
    const back=`<div class="cz-q"><button type="button" class="cz-back" onclick="czBackFilm()">‹ Yapımlar</button><span>🎬 <b>${_tx(g.film.title)}</b> — kiminle devam?</span></div>`;
    if(g.wait||!g.cast) main=back+load(['🎭','Oyuncular yükleniyor…']);
    else {
      const inPath=new Set(g.path.map(n=>n.a.id)), pin=g.cast.ids.has(g.tgt.id)&&!inPath.has(g.tgt.id);
      const list=g.cast.show.filter(a=>!inPath.has(a.id)&&a.id!==g.tgt.id);
      main=back+`<div class="cz-grid">${pin?`<button type="button" class="cz-ac tgt" onclick="czPickCo(${g.tgt.id})">${czPh(g.tgt.img,g.tgt.name,'','w92')}<span>${_tx(g.tgt.name)}<small>🎯 Hedef bu yapımda!</small></span></button>`:''}${list.map(a=>`<button type="button" class="cz-ac" onclick="czPickCo(${a.id})">${czPh(a.img,a.name,'f')}<span>${_tx(a.name)}</span></button>`).join('')}</div>${(!list.length&&!pin)?'<div class="gm-info-line">Bu yapımda yeni oyuncu yok; ‹ Yapımlar ile başka birini seç.</div>':''}`;
    }
  }
  return `<div class="gq-wrap cz-wrap">${top}${head}${main}</div>`;
}
const czHeartsTxt=f=>f.mp?'❤️'.repeat(Math.max(0,MP.players[f.turn].lives)):'❤️'.repeat(Math.max(0,f.hearts))+'🖤'.repeat(Math.max(0,CZ_HEARTS-f.hearts));
function czCandHTML(f){
  if(f.q.trim().length<2) return '<div class="cz-chint">En az 2 harf yaz; çıkan oyunculardan birine dokun (ya da Enter).</div>';
  if(f.searching) return '<div class="cz-chint">Aranıyor…</div>';
  if(!f.cands.length) return '<div class="cz-chint">Oyuncu bulunamadı. Yazımı değiştirip dene.</div>';
  return f.cands.map((c,i)=>{ const used=f.chain.some(n=>n.a.id===c.id);
    return `<button type="button" class="cz-cand${used?' used':''}" onclick="czTry(${i})">${czPh(c.img,c.name,'s','w92')}<span><b>${_tx(c.name)}</b><small>${used?'Zincirde':_tx(c.kf||'')}</small></span></button>`; }).join('');
}
const czHintFHTML=f=>f.hintOpen?`<div class="cz-hint">💡 <b>${_tx(f.cur.name)}</b> şu yapımlarda oynadı:<div class="cz-mini">${f.cr.top.slice(0,3).map(x=>`<div>${czPp(x.poster,'','w92')}${_tx(x.title)}</div>`).join('')}</div></div>`:'';
function czRefreshF(){
  const f=CZ&&CZ.f; if(!f) return;
  const set=(id,fn)=>{ const el=document.getElementById(id); if(el) fn(el); };
  set('czHearts',el=>{ el.textContent=czHeartsTxt(f); });
  set('czCands',el=>{ el.innerHTML=czCandHTML(f); });
  set('czMsg',el=>{ el.className='cz-msg '+(f.mk||''); el.textContent=f.msg||''; });
  set('czHint',el=>{ el.innerHTML=czHintFHTML(f); });
  set('czHintBtn',el=>{ el.disabled=f.hints<1||f.hintOpen||f.busy; el.textContent='💡 İpucu ('+f.hints+')'; });
  set('czScore',el=>{ el.textContent=f.mp?'Halka '+f.chain.length+' · sıra sende':f.score+' puan'; });
  set('czIn',el=>{ if(el.value!==f.q) el.value=f.q; });
}
const czMpBar=f=>`<div class="mp-bar">${MP.players.map(P=>`<div class="mp-chip${P.i===f.turn&&!P.out?' on':''}${P.out?' out':''}" style="--mp-c:${P.color}"><span class="mp-e">${P.emoji}</span><span class="mp-n">${_tx(P.name)}</span><b>${P.out?'💀':'❤️'.repeat(P.lives)}</b></div>`).join('')}</div>`;
function czMpHandHTML(f){
  const P=MP.players[f.turn];
  return `<div class="gq-wrap cz-wrap">${czMpBar(f)}<div class="mp-hand" style="--mp-c:${P.color}"><div class="gm-round">HALKA ${f.chain.length}</div><div class="mp-hav">${P.emoji}</div><div class="mp-hname">${_tx(P.name)}</div>${f.note?`<div class="cz-note">${f.note}</div>`:''}<div class="mp-hsub">Zincir şu an <b>${_tx(f.cur.name)}</b> oyuncusunda. Onunla aynı yapımda oynayan birini yazmalısın · ${CZ_MPT} sn. Cihazı ona ver; hazır olunca dokunsun.</div><button type="button" class="btn btn-p mp-go" id="mpGo" onclick="mpGo()">▶ Hazırım</button><button type="button" class="mv-hbtn" onclick="mpQuit()">✕ Oyunu bitir</button></div></div>`;
}
function czPlayFHTML(c){
  const f=c.f, links=f.chain.length-1;
  let top, bar;
  if(f.mp){
    if(f.hand) return czMpHandHTML(f);
    const P=MP.players[f.turn];
    top=`${czMpBar(f)}<div class="gm-top"><div><div class="gm-round" style="color:${P.color}">${P.emoji} ${_tx(P.name)}</div><div class="gm-count" id="czScore">Halka ${f.chain.length} · sıra sende</div></div><div class="gm-tools"><button class="mv-hbtn" onclick="mpQuit()">✕ Bitir</button></div></div>`;
    bar=`<div class="cz-bar"><div class="cz-hearts" id="czHearts">${czHeartsTxt(f)}</div><div class="cz-timer"><i id="czTb"></i></div><b class="cz-tt" id="czTt">${CZ_MPT}</b></div>`;
  } else {
    top=`<div class="gm-top"><div><div class="gm-round">HALKA ${links+1}</div><div class="gm-count" id="czScore">${f.score} puan</div></div><div class="gm-tools"><button class="mv-hbtn" id="czHintBtn" onclick="czHintF()" ${f.hints<1||f.hintOpen?'disabled':''}>💡 İpucu (${f.hints})</button>${links?`<button class="mv-hbtn" onclick="czEndF()">⏹ Bitir</button>`:`<button class="mv-hbtn" onclick="czReroll()">🎲 Başka</button>`}<button class="mv-hbtn" onclick="czLeave()">✕ Çık</button></div></div>`;
    bar=`<div class="cz-bar"><div class="cz-hearts" id="czHearts">${czHeartsTxt(f)}</div><div class="cz-timer"><i id="czTb"></i></div><b class="cz-tt" id="czTt">${CZ_LIMIT}</b></div>`;
  }
  const cur=`<div class="cz-cur">${czPh(f.cur.img,f.cur.name,'l','w185')}<div><small>ŞİMDİKİ OYUNCU</small><b>${_tx(f.cur.name)}</b><span>Onunla aynı yapımda oynayan bir oyuncu yaz</span></div></div>`;
  return `<div class="gq-wrap cz-wrap">${top}${bar}${czChainHTML(f.chain,null,true)}${cur}<input id="czIn" class="inp cz-in" type="text" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="60" placeholder="Oyuncu adı yaz…" value="${_tx(f.q)}" oninput="czInput(this)" onkeydown="czKey(event)"><div class="cz-msg ${f.mk||''}" id="czMsg">${_tx(f.msg)}</div><div id="czHint">${czHintFHTML(f)}</div><div class="cz-cands" id="czCands">${czCandHTML(f)}</div></div>`;
}
function czWeekHTML(){
  const h=czData().dh, today=czDayKey(), ks=[]; let k=today;
  for(let i=0;i<7;i++){ ks.push(k); k=dyPrev(k); }
  return `<div class="dy-week">${ks.reverse().map(dk=>{ const r=h[dk]; return `<div class="dy-wd${r?' on':''}${dk===today?' today':''}"><small>${_tx(dyKeyDate(dk).toLocaleDateString('tr-TR',{weekday:'short'}))}</small><b>${r?(r.w?r.s:'✗'):'·'}</b></div>`; }).join('')}</div>`;
}
function czMpResultHTML(c){
  const rk=mpRanks(MP), medal=['🥇','🥈','🥉'], f=c.f;
  const rows=rk.map(({p,rank})=>`<div class="mp-rrow${rank===0?' top':''}" style="--mp-c:${p.color}"><div class="mp-medal">${rank<3?medal[rank]:rank+1}</div><div class="mp-rav">${p.emoji}</div><div class="mp-rinfo"><div class="mp-rname">${_tx(p.name)}</div><div class="mp-rmeta">${p.correct} halka · ${p.wrong} hata · ${p.out?'elendi':'ayakta kaldı'}</div></div><div class="mp-rscore">${p.out?'💀':'🏆'}</div></div>`).join('');
  return `<div class="gm-result gq-resbox"><div class="gm-crown">⚔️ ZİNCİR BİTTİ</div>${MP.win.length?`<div class="mp-win">🏆 ${_tx(MP.win[0])} kazandı!</div>`:''}${c.lastNote?`<div class="cz-note">${c.lastNote}</div>`:''}<div class="mp-rank">${rows}</div>
    <div class="cdp-sec" style="align-self:flex-start;">Zincir · ${f.chain.length-1} halka</div>${czPathListHTML(f.chain)}
    <div class="gm-actions"><button type="button" class="btn btn-p" onclick="mpRematch()">🔁 Rövanş</button><button type="button" class="btn btn-g" onclick="czMpOpen()">⚙️ Ayarlar</button><button type="button" class="btn btn-g" onclick="czMenu()">Menü</button></div></div>`;
}
function czResultHTML(c){
  if(c.mode==='mp') return czMpResultHTML(c);
  const tgt=c.mode==='target', g=c.t, again=tgt?(g.daily?'':`<button type="button" class="btn btn-g" onclick="${g.rev?"czStartT('r')":'czStartT()'}">🔁 Yeni zincir</button>`):`<button type="button" class="btn btn-g" onclick="czStartF()">🔁 Yeni zincir</button>`;
  const acts=`<div class="gm-actions"><button type="button" class="btn btn-p" onclick="czShare()">📤 Paylaş</button><button type="button" class="btn btn-g" onclick="czShare(true)">📋 Kopyala</button></div><div class="gm-actions" style="margin-top:6px;">${again}<button type="button" class="btn btn-g" onclick="czMenu()">Menü</button></div>`;
  const share=`<pre class="dy-share" id="czShareTxt">${_tx(czShareText(c))}</pre>`;
  if(tgt){
    const win=g.res==='win', msg=win?(g.steps<g.par?'Kestirme buldun! 🧠':g.steps===g.par?'Tam par! 🎬':g.steps===g.par+1?'Güzel, bir adım fazla 🍿':'Ulaştın, bir dahaki sefere daha kısa 💪'):'Hedef bu sefer kaçtı';
    const day=g.daily?`<div class="dy-streak" style="${czDStats().streak?'':'display:none'}">🔥 ${czDStats().streak} günlük seri</div><div class="dy-cd">Yeni zincire kalan süre <b id="czCd">${dyCdText()}</b></div><div class="cdp-sec" style="align-self:flex-start;">Son 7 gün</div>${czWeekHTML()}`:'';
    return `<div class="gm-result gq-resbox cz-res"><div class="gm-crown">${g.daily?'📅 GÜNLÜK #'+dyNum(g.day)+' · ':''}${win?'🎯 HEDEFE ULAŞTIN':'😵 HEDEF KAÇTI'}</div>
      ${win?`<div class="cz-stars">${'⭐'.repeat(g.stars)}${'☆'.repeat(3-g.stars)}</div><div class="gq-bignum">${g.steps}</div><div class="gq-msg">adım (par ${g.par}) · ${msg}</div>`:`<div class="gq-msg">${g.max} adımda <b>${_tx(g.tgt.name)}</b> hedefine ulaşılamadı.</div>`}${day}
      <div class="cdp-sec" style="align-self:flex-start;">Senin zincirin</div>${czPathListHTML(g.path)}
      ${win?'':`<div class="cdp-sec" style="align-self:flex-start;">Örnek bir yol (${g.par} adım)</div>${czPathListHTML(g.ex)}`}
      ${share}${acts}</div>`;
  }
  const f=c.f, links=f.chain.length-1, d=czData();
  const msg=links>=10?'Efsane zincir! 🏆':links>=6?'Harika gidiyordun! 🎬':links>=3?'İyi bir zincir 🍿':'Isınma turu gibiydi 💪';
  return `<div class="gm-result gq-resbox cz-res"><div class="gm-crown">♾️ ZİNCİR BİTTİ</div>
    <div class="gq-bignum">${links}</div><div class="gq-msg">halka · ${f.score} puan · ${msg}</div>
    ${f.rec&&(f.rec.len||f.rec.score)?`<div class="dy-streak">🏆 Yeni rekor${f.rec.len?' · en uzun zincir':''}${f.rec.score?' · en yüksek puan':''}</div>`:`<div class="dy-cd">Rekorların: <b>${d.f.len}</b> halka · <b>${d.f.score}</b> puan</div>`}
    <div class="cdp-sec" style="align-self:flex-start;">Zincirin</div>${czPathListHTML(f.chain)}${share}${acts}</div>`;
}
function czRender(view,body,sub){
  if(!CZ) czInit();
  const c=CZ, S_=t=>{ if(sub) sub.textContent=t; };
  const keep=(c.phase==='play'&&(c.mode==='free'||c.mode==='mp'))||(c.phase==='result'&&c.t&&c.t.daily);   // sayaç yalnız serbest/sırayla oyunda ve günlük sonuçta çalışır
  if(!keep){ clearInterval(_czTick); _czTick=null; }
  if(c.phase==='load'){ body.innerHTML=`<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">🔗</div>Zincir hazırlanıyor…<br><small style="color:var(--text3);">Oyuncular ve ortak yapımlar aranıyor, birkaç saniye sürebilir</small></div></div>`; S_('Oyuncu Zinciri'); return; }
  if(c.phase==='play'&&c.mode==='target'&&c.t){ body.innerHTML=czPlayTHTML(c); S_(c.t.daily?'Günlük Zincir · #'+dyNum(c.t.day):(c.t.rev?'Film Zinciri · ':'Oyuncu Zinciri · Hedefe Ulaş · ')+CZ_DIFF[c.t.diff].n); czAfter(); return; }
  if(c.phase==='play'&&(c.mode==='free'||c.mode==='mp')&&c.f){ body.innerHTML=czPlayFHTML(c); S_(c.mode==='mp'?'Oyuncu Zinciri · Sırayla':'Oyuncu Zinciri · Serbest'); czTickStart(); czAfter(!(c.f.mp&&c.f.hand)); return; }
  if(c.phase==='result'&&(c.t||c.f)){ body.innerHTML=czResultHTML(c); S_(c.mode==='mp'?'Oyuncu Zinciri · Sırayla · sonuç':'Oyuncu Zinciri · sonuç'); if(keep) czTickStart(); return; }
  c.phase='intro'; body.innerHTML=czIntroHTML(); S_('Oyuncu Zinciri · film & dizi');
}
function czAfter(focus){
  const ch=document.getElementById('czChain'); if(ch) ch.scrollLeft=ch.scrollWidth;
  if(focus){ const el=document.getElementById('czIn'); if(el){ try{ el.focus({preventScroll:true}); }catch(e){} } }
}
gmRegister({id:'chain',name:'Oyuncu Zinciri',emoji:'🔗',rgb:'90,170,245',desc:'Ortak filmlerle oyuncudan oyuncuya git: hedefe ulaş, film zinciri kur, günlük zinciri çöz ya da arkadaşlarınla sırayla yarış.',views:['chain'],
  tag:()=>{ const d=czData(), st=czDStats(), w=[1,2,3].reduce((a,k)=>a+d.t[k].w+d.m[k].w,0);
    if(!st.done) return `<span class="gm-gtag live">● Günlük zincir hazır</span>`;
    return `<span class="gm-gtag">✅ Günlük tamam${st.streak>1?' · 🔥 '+st.streak:''}${d.f.len?' · 🏆 '+d.f.len+' halka':''}</span>`; },
  mp:{min:2,max:MP_MAX,modes:[['l1','💀','Tek can','Bir hata ya da süre aşımı = elenirsin.'],['l3','❤️','3 can','Üç hatada elenirsin; daha uzun, daha rahat maç.']]},
  mpInfo:U=>`Ortak bir zincir kurarsınız: sırası gelen, zincirin son oyuncusuyla <b style="color:var(--text);">aynı film ya da dizide oynamış</b> bir oyuncu yazar · hamle başına ${CZ_MPT} sn · ${U.mode==='l3'?3:1} can. Canı biten elenir, <b style="color:var(--text);">son kalan kazanır</b>.`,
  mpStart:s=>czMpStart(s), mpGo:()=>czMpGo(), mpQuit:()=>czMpQuit(),
  render:czRender, back:()=>czBack(), stop:()=>{ czBack(); }});

// ===== OYUNLAR: oyun seçim ekranı + "Tier Listesi" =====
// Oyunlar sayfası artık bir seçim ekranı: Bu mu, O mu? ve Tier Listesi.
// Tier Listesi: kayıtlı listeler (S.games.tiers), özelleştirilebilir kademeler (ad, renk, sıra, ekle/sil, şablon),
// sürükle-bırak (fare + dokunmatik uzun basış) veya "seç → kademe düğmesi" ile yerleştirme, havuz filtreleri,
// görsel (PNG) ve metin olarak dışa aktarma.
let _gmView='hub';              // hub | tot | tierhub | tier | gq | qzhub | qzpack | qzedit | mpsetup (+ kayıtlı oyunların kendi görünümleri)
let _gtCur=null;                // açık listenin id'si
let _gtSel=null;                // seçili içerik id'si
let _gtEdit=false;              // kademe düzenleyici açık mı
let _gtPal=-1;                  // renk paleti açık olan kademe
let _gtFilt=false;              // havuz filtre paneli
let _gtQuery='';                // havuz araması
let _gtNew=null;                // "yeni liste" formu durumu
let _gtJust=0;                  // son sürüklemenin zamanı (ardından gelen tıklamayı yutmak için)
let _gtT=null;
const GT_MAX_TIERS=10;
const GT_COLORS=['#e5484d','#f2994a','#f2c94c','#a3d65c','#4cb782','#2dc2b4','#4c8fd6','#7c6cf0','#b266e0','#e86aa8','#8a8f9c','#d4a24e'];
const GT_SORT=[['added','Eklenme'],['az','A–Z'],['year','Yıl']];
const GT_TPL=[
  {id:'classic',name:'Klasik S–F',tiers:[['S','#e5484d'],['A','#f2994a'],['B','#f2c94c'],['C','#a3d65c'],['D','#4cb782'],['F','#4c8fd6']]},
  {id:'love',name:'Sevgi',tiers:[['😍 Favori','#e86aa8'],['👍 Sevdim','#4cb782'],['😐 Fena değil','#f2c94c'],['👎 Sevmedim','#f2994a'],['🤮 Nefret','#e5484d']]},
  {id:'stars',name:'Yıldız',tiers:[['⭐ 5','#d4a24e'],['⭐ 4','#a3d65c'],['⭐ 3','#4cb782'],['⭐ 2','#4c8fd6'],['⭐ 1','#7c6cf0']]},
  {id:'prio',name:'İzleme önceliği',tiers:[['🔥 Hemen izle','#e5484d'],['📅 Bu ay','#f2994a'],['💤 Bir gün','#4c8fd6'],['🗑️ Gerek yok','#8a8f9c']]},
  {id:'blank',name:'Boş (3 kademe)',tiers:[['Üst','#4cb782'],['Orta','#f2c94c'],['Alt','#e5484d']]}
];

// ---------- genel yardımcılar ----------
function gtLists(){ S.games=S.games||{}; return S.games.tiers||(S.games.tiers=[]); }
function gtCurList(){ return gtLists().find(l=>l.id===_gtCur)||null; }
function gtUid(p){ return p+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function gtColor(c,d){ return /^#[0-9a-f]{6}$/i.test(c||'')?c:(d||'#8a8f9c'); }
function gtTxt(c){ return mvRelLuminance(mvHexToRgb(c))>0.42?'#14141c':'#ffffff'; }
function gtMap(L){ L=L||gtCurList(); const mp=new Map((S.media||[]).filter(m=>m&&m.id!=null).map(m=>[String(m.id),m])); if(L&&Array.isArray(L.extra)) L.extra.forEach(x=>{ if(x&&x.id) mp.set(String(x.id),x); }); return mp; }
function gtMatch(L,m){
  if(!m||!m.title) return false;
  if(L.src==='none') return false;
  if(L.src==='done'&&['watching','completed','paused'].indexOf(m.status)<0) return false;
  if(L.src==='plan'&&m.status!=='planned') return false;
  if(L.type==='movie'&&isTvMedia(m)) return false;
  if(L.type==='tv'&&!isTvMedia(m)) return false;
  return true;
}
function gtTierOf(L,id){ return L.tiers.find(t=>t.items.indexOf(id)>=0)||null; }
function gtPlacedSet(L){ const s=new Set(); L.tiers.forEach(t=>t.items.forEach(i=>s.add(i))); return s; }
function gtPoolItems(L,noQuery){
  const placed=gtPlacedSet(L), q=noQuery?'':(_gtQuery||'').trim().toLocaleLowerCase('tr');
  const ok=m=>!placed.has(String(m.id))&&(!q||String(m.title).toLocaleLowerCase('tr').indexOf(q)>=0);
  const typeOK=m=>L.type==='all'||!L.type||(L.type==='tv'?isTvMedia(m):!isTvMedia(m));
  let arr=(S.media||[]).filter(m=>gtMatch(L,m)&&ok(m)).concat((L.extra||[]).filter(m=>typeOK(m)&&ok(m)));
  if(L.sort==='az') arr=arr.slice().sort((a,b)=>String(a.title).localeCompare(String(b.title),'tr'));
  else if(L.sort==='year') arr=arr.slice().sort((a,b)=>(parseInt(b.year)||0)-(parseInt(a.year)||0));
  return arr;
}
function gtStats(L){
  const by=gtMap(L); let placed=0;
  L.tiers.forEach(t=>t.items.forEach(id=>{ if(by.has(id)) placed++; }));
  const total=placed+gtPoolItems(L,true).length;
  return {placed,total,pct:total?Math.round(placed/total*100):0};
}
// listeyi temizle: silinmiş/arşivlenmiş içerikleri ve tekrarları at, kademe alanlarını doğrula
function gtClean(L){
  let ch=false;
  if(!Array.isArray(L.tiers)||!L.tiers.length){ L.tiers=GT_TPL[0].tiers.map(([n,c])=>({id:gtUid('t'),name:n,color:c,items:[]})); ch=true; }
  L.extra=(Array.isArray(L.extra)?L.extra:[]).filter(x=>x&&/^tm:[mt]:\d+$/.test(String(x.id))&&x.title&&safeUrl(x.posterUrl)).map(x=>Object.assign({},x,{title:_clean(x.title)}));
  const by=gtMap(L), seen=new Set();
  L.tiers.forEach(t=>{
    t.id=String(t.id||gtUid('t')).replace(/[^\w-]/g,'')||gtUid('t');
    t.name=String(t.name==null?'':t.name).slice(0,20);
    t.color=gtColor(t.color);
    const src=Array.isArray(t.items)?t.items:[];
    const out=src.map(String).filter(id=>{ if(seen.has(id)) return false; if(by.size&&!by.has(id)) return false; seen.add(id); return true; });
    if(out.length!==src.length) ch=true;
    t.items=out;
  });
  return ch;
}
function gtSave(){ clearTimeout(_gtT); _gtT=setTimeout(gtFlush,400); }
function gtFlush(){ if(_gtT){ clearTimeout(_gtT); _gtT=null; saveS(); } }
window.addEventListener('pagehide',gtFlush);
function gtTop(){ const sc=document.getElementById('gamesPageScroll'); if(sc) sc.scrollTop=0; }

// ---------- oyun seçim ekranı + gezinme ----------
function gmGoto(v){ _gmView=v; renderGamesPage(); gtTop(); }
function gmBack(){
  if(_gmView==='tier'){ gtLeave(); _gmView='tierhub'; }
  else if(_gmView==='gq'){ gqStop(); _gmView='hub'; }
  else if(_gmView==='qzedit'){ const f=_qzEd&&_qzEd.from; qzEditLeave(); _qzEd=null; _gmView=(f==='hub'||!qzPack(_qzPack))?'qzhub':'qzpack'; }
  else if(_gmView==='qzpack'){ if(QZ){ qzStop(); } else _gmView='qzhub'; }
  else if(_gmView==='qzhub'){ _qzImp=false; _gmView='hub'; }
  else if(_gmView==='tierhub'||_gmView==='tot'){ _gmView='hub'; _gtNew=null; }
  else if(_gmView==='mpsetup'){ _gmView=(_mpSetup&&_mpSetup.from)||'hub'; _mpSetup=null; }
  else if(_gmView==='rmjoin'){ _gmView='hub'; }
  else if(_gmView==='rmroom'){ rmLeave(); return; }
  else if(gmRegView(_gmView)){ const rg=gmRegView(_gmView), nv=rg.back?rg.back(_gmView):'hub'; if(nv===false) return; _gmView=nv||'hub'; }
  else { closeGamesPage(); return; }
  renderGamesPage(); gtTop();
}
function gmHubHTML(){
  return `<div class="gm-hub-t">Bir oyun seç</div>
  <div class="gm-gcards">${GM_REG.map(gmGameCardHTML).join('')}</div>${rmHubHTML()}`;
}

// ---------- Tier Listesi: liste ekranı ----------
const GT_WANT=[20,40,60,100,150];
const GT_SRC=GM_SRC.concat([['none','🚫 Listem hariç']]);
function gtHubHTML(){
  const lists=gtLists().slice().sort((a,b)=>(b.updated||0)-(a.updated||0));
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(124,108,240,.2),rgba(124,108,240,.04));border-color:rgba(124,108,240,.35);"><div class="gm-hero-ico">📊</div><div><h2>Tier Listesi</h2><p>Film ve dizilerini kademelere ayır. Kademelerin adını, rengini, sırasını ve sayısını istediğin gibi değiştir. Havuz kendi listen ya da TMDB’deki tüm film ve diziler olabilir. Listelerin kaydedilir.</p></div></div>`;
  let form='';
  if(_gtNew){
    const N=_gtNew, tm=N.sk==='tmdb';
    const chips=(arr,key)=>arr.map(([k,l])=>`<button type="button" class="mv-filter-btn${N[key]===k?' active':''}" onclick="gtNewSet('${key}','${k}')">${l}</button>`).join('');
    const cnt=(S.media||[]).filter(m=>gtMatch(N,m)).length;
    let pool;
    if(tm){
      pool=`<div class="gs-panel">${gsBuilderHTML()}</div>
        <div class="gm-lbl">Kaç içerik çekilsin?</div><div class="gm-chips">${GT_WANT.map(n=>`<button type="button" class="mv-filter-btn${N.want===n?' active':''}" onclick="gtNewSet('want',${n})">${n}</button>`).join('')}</div>
        <div class="gm-info-line" style="margin-bottom:12px;">${_gsCfg.sort==='random'?'Rastgele':'Sıralamadaki ilk'} <b style="color:var(--text);">${N.want}</b> içerik havuza konur. Sonradan tahtadaki “🌍 TMDB’den ekle” ile istediğin kriterle daha fazlasını ekleyebilirsin.</div>`;
    } else {
      pool=`<div class="gm-lbl">Havuz</div><div class="gm-chips">${chips(GM_SRC,'src')}</div>
        <div class="gm-lbl">Tür</div><div class="gm-chips">${chips(GM_TYPE,'type')}</div>
        <div class="gm-info-line" style="margin-bottom:12px;">Bu havuzda <b style="color:var(--text);">${cnt}</b> içerik var. Tahtada “🌍 TMDB’den ekle” ile havuzuna TMDB içerikleri de katabilirsin.</div>`;
    }
    form=`<div class="gt-new"><div class="gm-lbl" style="margin-top:0">Liste adı</div>
      <input class="inp" id="gtNewName" maxlength="40" placeholder="${tm?_tx(gsLabel(_gsCfg).slice(0,40)||'Örn. En iyi filmler'):'Örn. En iyi filmlerim'}" value="${_tx(N.name)}" oninput="_gtNew.name=this.value" onkeydown="if(event.key==='Enter')gtNewCreate()">
      <div class="gm-lbl">Kademe şablonu <span style="font-weight:500;color:var(--text3)">· sonradan tamamen değiştirebilirsin</span></div>
      <div class="gt-tpls">${GT_TPL.map(t=>`<button type="button" class="gt-tpl${N.tpl===t.id?' on':''}" onclick="gtNewSet('tpl','${t.id}')"><span class="gt-tstripes">${t.tiers.map(x=>`<i style="background:${x[1]}"></i>`).join('')}</span><b>${_tx(t.name)}</b><small>${t.tiers.length} kademe</small></button>`).join('')}</div>
      <div class="gm-lbl">Havuz kaynağı</div>${gsSegHTML(N.sk,"gtNewSet('sk','mine')","gtNewSet('sk','tmdb')")}
      ${pool}
      <div style="display:flex;gap:10px;"><button class="btn btn-p" style="flex:1;padding:12px;font-weight:800;" ${N.busy?'disabled':''} onclick="gtNewCreate()">${N.busy?'⏳ TMDB’den çekiliyor…':'✅ Oluştur'}</button><button class="btn btn-g" ${N.busy?'disabled':''} onclick="gtNewCancel()">Vazgeç</button></div></div>`;
  } else {
    form=`<button class="btn btn-p gm-start" style="margin:16px 0 4px;" onclick="gtNewOpen()">＋ Yeni Tier Listesi</button>`;
  }
  let list='';
  if(lists.length){
    list=`<div class="cdp-sec">Listelerin <span style="font-family:var(--font);font-size:12px;color:var(--text2);">${lists.length}</span></div><div class="gt-lcards">`+lists.map(L=>{
      const st=gtStats(L), strip=[], by=gtMap(L), nx=(L.extra||[]).length;
      L.tiers.forEach(t=>t.items.forEach(id=>{ if(strip.length<7&&by.has(id)) strip.push(by.get(id)); }));
      const minis=strip.map(m=>{ const img=m.posterUrl?mvPosterImg(m.posterUrl,'w92',false):''; return `<div class="gt-mini">${img||_tx(m.emoji||'🎬')}</div>`; }).join('');
      const d=new Date(L.updated||L.created||Date.now()).toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
      return `<div class="gt-lcard" onclick="gtOpen('${L.id}')"><div class="gt-lstripes">${L.tiers.map(t=>`<i style="background:${gtColor(t.color)}"></i>`).join('')}</div>
        <div class="gt-lbody"><div class="gt-lname">${_tx(L.name)}</div><div class="gt-lmeta">${L.tiers.length} kademe · ${st.placed} / ${st.total} sıralandı${nx?` · 🌍 ${nx} TMDB`:''} · ${d}</div>${minis?`<div class="gt-minis">${minis}</div>`:''}</div>
        <div class="gt-lact"><button class="gt-ib" title="Kopyasını oluştur" aria-label="Kopyala" onclick="event.stopPropagation();gtDup('${L.id}')">⧉</button><button class="gt-ib del" title="Sil" aria-label="Sil" onclick="event.stopPropagation();gtDel('${L.id}')">🗑</button></div></div>`;
    }).join('')+`</div>`;
  } else if(!_gtNew){
    list=`<div class="gt-pool-msg">Henüz kayıtlı listen yok.<br>Yukarıdan ilk Tier Listeni oluştur.</div>`;
  }
  return hero+form+list;
}
function gtNewOpen(){ _gtNew={name:'',tpl:'classic',src:'all',type:'all',sk:'mine',want:40,busy:false}; renderGamesPage(); setTimeout(()=>{ const i=document.getElementById('gtNewName'); if(i) i.focus(); },30); }
function gtNewSet(k,v){ if(!_gtNew||_gtNew.busy) return; _gtNew[k]=v; renderGamesPage(); }
function gtNewCancel(){ _gtNew=null; renderGamesPage(); }
async function gtNewCreate(){
  const N=_gtNew; if(!N||N.busy) return;
  const tpl=GT_TPL.find(t=>t.id===N.tpl)||GT_TPL[0];
  let nm=(N.name||'').trim().slice(0,40), extra=[], src=N.src, type=N.type, tmCfg=null;
  if(N.sk==='tmdb'){
    N.busy=true; renderGamesPage();
    try{ extra=(await gsGather(_gsCfg,N.want)).items; }
    catch(e){ N.busy=false; if(_gtNew===N) renderGamesPage(); toast(_tx(tmdbErrMsg(e)),'error'); return; }
    N.busy=false;
    if(_gtNew!==N) return;                           // çekilirken vazgeçti / sayfadan ayrıldı
    if(!extra.length){ renderGamesPage(); toast('Bu kriterlerle içerik bulunamadı. Kriterleri biraz gevşet.','error'); return; }
    src='none'; type='all'; tmCfg=JSON.parse(JSON.stringify(_gsCfg)); if(!nm) nm=gsLabel(_gsCfg).slice(0,40);
  }
  if(!nm) nm='Tier Listem '+(gtLists().length+1);
  const L={id:gtUid('l'),name:nm,created:Date.now(),updated:Date.now(),src,type,showTitles:false,auto:true,sort:'added',extra,tmCfg,tiers:tpl.tiers.map(([n,c])=>({id:gtUid('t'),name:n,color:c,items:[]}))};
  gtLists().unshift(L); saveS(); _gtNew=null; gtOpen(L.id);
}
function gtDup(id){
  const L=gtLists().find(x=>x.id===id); if(!L) return;
  const c=JSON.parse(JSON.stringify(L)); c.id=gtUid('l'); c.name=(L.name+' (kopya)').slice(0,40); c.created=c.updated=Date.now();
  c.tiers.forEach(t=>{ t.id=gtUid('t'); });
  gtLists().unshift(c); saveS(); renderGamesPage(); toast('Liste kopyalandı','success');
}
function gtDel(id){
  const L=gtLists().find(x=>x.id===id); if(!L) return;
  if(!confirm('"'+L.name+'" listesi silinsin mi? Bu işlem geri alınamaz.')) return;
  S.games.tiers=gtLists().filter(x=>x.id!==id); saveS(); renderGamesPage(); toast('Liste silindi','info');
}
function gtOpen(id){
  const L=gtLists().find(x=>x.id===id); if(!L) return;
  if(gtClean(L)) saveS();
  _gtCur=id; _gtSel=null; _gtEdit=false; _gtPal=-1; _gtFilt=false; _gtQuery=''; _gtAdd=false;
  _gmView='tier'; renderGamesPage(); gtTop();
}
function gtLeave(){ gtFlush(); gtDragEnd(false); _gtSel=null; _gtEdit=false; _gtPal=-1; _gtAdd=false; _gtCur=null; }

// ---------- Tier Listesi: tahta ----------
function gtSubText(){ const L=gtCurList(); if(!L) return ''; const st=gtStats(L); return L.name+' · '+st.placed+' / '+st.total+' sıralandı'; }
function gtRenderBoard(){
  const L=gtCurList(); if(!L){ _gmView='tierhub'; renderGamesPage(); return; }
  const body=document.getElementById('gamesPageBody'); if(!body) return;
  body.innerHTML=`<div id="gtTop"></div><div id="gtEditorWrap"></div><div class="gt-board${L.showTitles?' titles':''}" id="gtBoard"><div class="gt-rows" id="gtRows"></div><div id="gtAddWrap"></div><div class="gt-poolwrap" id="gtPoolWrap"></div></div>`;
  gtRenderTop(); gtRenderEditor(); gtRenderRows(); gtRenderAdd(); gtRenderPoolWrap(); gtRenderBar();
  const sub=document.getElementById('gamesPageSub'); if(sub) sub.textContent=gtSubText();
}
function gtRenderTop(){
  const L=gtCurList(), el=document.getElementById('gtTop'); if(!L||!el) return;
  const st=gtStats(L);
  el.innerHTML=`<div class="gt-top"><input class="inp gt-name" id="gtName" maxlength="40" value="${_tx(L.name)}" placeholder="Liste adı" oninput="gtRename(this.value)" aria-label="Liste adı">
      <div class="gt-progwrap"><div class="gt-prog"><i id="gtProgBar" style="width:${st.pct}%"></i></div><span id="gtProgTxt">${st.placed} / ${st.total}</span></div></div>
    <div class="gt-tools">
      <button class="mv-hbtn${_gtEdit?' on':''}" onclick="gtToggleEditor()">✏️ Kademeler</button>
      <button class="mv-hbtn${L.showTitles?' on':''}" onclick="gtToggle('showTitles')" title="Posterlerin altında adlarını göster">🏷️ Başlıklar</button>
      <button class="mv-hbtn${L.auto!==false?' on':''}" onclick="gtToggle('auto')" title="Yerleştirince havuzdaki sıradaki içeriği otomatik seç">⚡ Otomatik</button>
      <button class="mv-hbtn" onclick="gtExportPNG()" title="Görsel (PNG) olarak indir">🖼️<span class="gt-hide-sm"> Görsel</span></button>
      <button class="mv-hbtn" onclick="gtCopyText()" title="Metin olarak kopyala">📋<span class="gt-hide-sm"> Metin</span></button>
      <button class="mv-hbtn" onclick="gtClear()" title="Hepsini havuza geri gönder">🧹<span class="gt-hide-sm"> Temizle</span></button>
      <button class="mv-hbtn danger" onclick="gtDelCur()" title="Listeyi sil">🗑️<span class="gt-hide-sm"> Sil</span></button>
    </div>
    ${st.placed===0?`<div class="gt-hint">💡 Bir posteri kademeye <b>sürükle</b> ya da posterine <b>dokunup</b> alttaki kademe düğmesine bas. Telefonda sürüklemek için posteri biraz basılı tut.</div>`:''}`;
}
function gtRenderProg(){
  const L=gtCurList(); if(!L) return; const st=gtStats(L);
  const b=document.getElementById('gtProgBar'), t=document.getElementById('gtProgTxt');
  if(b) b.style.width=st.pct+'%'; if(t) t.textContent=st.placed+' / '+st.total;
  const sub=document.getElementById('gamesPageSub'); if(sub&&_gmView==='tier') sub.textContent=gtSubText();
}
function gtItemHTML(m){
  const c=gtColor(m.color,'#d4a24e'), tv=!!isTvMedia(m);
  const img=m.posterUrl?mvPosterImg(m.posterUrl,'w154',false):'';
  return `<div class="gt-item" data-id="${_tx(String(m.id))}" style="--ic:${c}" title="${_tx(m.title)}"><div class="gt-poster" style="background:linear-gradient(160deg,${c}99,#000)"><div class="gt-fb"><span>${_tx(m.emoji||(tv?'📺':'🎬'))}</span><em>${_tx(m.title)}</em></div>${img}</div><div class="gt-cap">${_tx(m.title)}</div></div>`;
}
function gtRenderRows(){
  const L=gtCurList(), el=document.getElementById('gtRows'); if(!L||!el) return;
  const by=gtMap();
  el.innerHTML=L.tiers.map(t=>{
    const its=t.items.filter(id=>by.has(id)), c=gtColor(t.color);
    return `<div class="gt-row" data-tier="${t.id}" onclick="gtRowTap(event,'${t.id}')"><div class="gt-lbl" style="background:${c};color:${gtTxt(c)}"><span class="gt-lname2">${_tx(t.name)||'&nbsp;'}</span><small>${its.length}</small></div><div class="gt-drop">${its.map(id=>gtItemHTML(by.get(id))).join('')}${its.length?'':'<span class="gt-empty">Buraya sürükle ya da seçip bu kademeye dokun</span>'}</div></div>`;
  }).join('');
  gtMarkSel();
}
function gtRenderPoolWrap(){
  const L=gtCurList(), el=document.getElementById('gtPoolWrap'); if(!L||!el) return;
  const chips=(arr,key)=>arr.map(([k,l])=>`<button type="button" class="mv-filter-btn${L[key]===k?' active':''}" onclick="gtPoolSet('${key}','${k}')">${l}</button>`).join('');
  const nx=(L.extra||[]).length;
  el.innerHTML=`<div class="gt-poolhead"><div class="gt-pooltitle">📥 Havuz<span class="gt-pcount" id="gtPoolCount"></span></div>
    <input class="inp gt-search" placeholder="🔍 Havuzda ara..." value="${_tx(_gtQuery)}" oninput="gtSearch(this.value)" aria-label="Havuzda ara">
    <button class="mv-hbtn${_gtFilt?' on':''}" onclick="gtToggleFilt()">⚙️<span class="gt-hide-sm"> Filtre</span></button>
    <button class="mv-hbtn${_gtAdd?' on':''}" onclick="gtToggleAdd()">🌍<span class="gt-hide-sm"> TMDB’den ekle</span></button></div>
    ${_gtFilt?`<div class="gt-filt"><div class="gm-lbl" style="margin-top:12px">Kendi listemden</div><div class="gm-chips">${chips(GT_SRC,'src')}</div><div class="gm-lbl">Tür</div><div class="gm-chips">${chips(GM_TYPE,'type')}</div><div class="gm-lbl">Sıralama</div><div class="gm-chips">${chips(GT_SORT,'sort')}</div>${nx?`<button class="btn btn-g btn-sm" style="margin-top:14px;" onclick="gtClearExtras()">🧹 Havuzdaki TMDB içeriklerini temizle</button>`:''}</div>`:''}
    <div class="gt-pool" id="gtPool" data-tier="pool"></div>`;
  gtRenderPool();
}
// ---------- TMDB'den havuza ekle ----------
let _gtAdd=false, _gtWant=40, _gtAddBusy=false;
function gtToggleAdd(){
  _gtAdd=!_gtAdd; gtRenderPoolWrap(); gtRenderAdd();
  if(_gtAdd){ const w=document.getElementById('gtAddWrap'); if(w&&w.scrollIntoView) w.scrollIntoView({block:'start',behavior:'smooth'}); }
}
function gtRenderAdd(){
  const w=document.getElementById('gtAddWrap'); if(!w) return;
  if(!_gtAdd||!gtCurList()){ w.innerHTML=''; return; }
  w.innerHTML=`<div class="gt-editor gt-add"><div class="gt-ed-head"><div><b>🌍 TMDB’den havuza ekle</b><span>Kriterleri seç; uyan içerikler havuzuna eklensin. Listende zaten olanlar tekrar eklenmez.</span></div><button class="mv-hbtn" onclick="gtToggleAdd()">✕ Kapat</button></div>
    ${gsBuilderHTML()}
    <div class="gm-lbl">Kaç içerik eklensin?</div><div class="gm-chips">${GT_WANT.map(n=>`<button type="button" class="mv-filter-btn${_gtWant===n?' active':''}" onclick="gtWantSet(${n})">${n}</button>`).join('')}</div>
    <button class="btn btn-p gm-start" style="margin-top:14px;" ${_gtAddBusy?'disabled':''} onclick="gtAddRun()">${_gtAddBusy?'⏳ TMDB’den çekiliyor…':'➕ Havuza ekle'}</button></div>`;
}
function gtWantSet(n){ _gtWant=n; gtRenderAdd(); }
async function gtAddRun(){
  const L=gtCurList(); if(!L||_gtAddBusy) return;
  _gtAddBusy=true; gtRenderAdd();
  try{
    const r=await gsGather(_gsCfg,_gtWant,{exclude:new Set(gtMap(L).keys())});
    if(gtCurList()!==L) return;
    if(!r.items.length){ toast('Eklenecek yeni içerik bulunamadı. Kriterleri değiştirmeyi dene.','info'); }
    else {
      L.extra=(L.extra||[]).concat(r.items); L.tmCfg=JSON.parse(JSON.stringify(_gsCfg)); L.updated=Date.now(); gtSave();
      toast(r.items.length+' içerik havuza eklendi','success'); _gtAdd=false;
      gtRenderPoolWrap(); gtRenderTop(); gtRenderProg();
    }
  }catch(e){ toast(_tx(tmdbErrMsg(e)),'error'); }
  _gtAddBusy=false; gtRenderAdd();
}
function gtClearExtras(){
  const L=gtCurList(); if(!L) return;
  const placed=gtPlacedSet(L), n=(L.extra||[]).filter(x=>!placed.has(x.id)).length;
  if(!n){ toast('Havuzda kaldırılacak TMDB içeriği yok','info'); return; }
  if(!confirm(n+' TMDB içeriği havuzdan kaldırılsın mı? (Kademelere yerleştirdiklerin kalır.)')) return;
  L.extra=L.extra.filter(x=>placed.has(x.id)); L.updated=Date.now(); gtSave();
  gtRenderPoolWrap(); gtRenderProg();
}
function gtRenderPool(){
  const L=gtCurList(), el=document.getElementById('gtPool'); if(!L||!el) return;
  const pool=gtPoolItems(L), all=gtPoolItems(L,true).length, cnt=document.getElementById('gtPoolCount');
  if(cnt) cnt.textContent=(_gtQuery.trim()?pool.length+' / '+all:all)+' içerik';
  let html=pool.map(gtItemHTML).join('');
  if(!pool.length){
    const st=gtStats(L);
    html=`<div class="gt-pool-msg">${_gtQuery.trim()?'Aramaya uyan içerik yok.':(st.placed?'🎉 Havuzdaki her şeyi sıraladın!<br><span style="font-size:12px;color:var(--text3)">Bir posteri buraya sürükleyerek havuza geri gönderebilirsin.</span>':'Bu filtreyle havuzda içerik yok. ⚙️ Filtre ile havuzu genişlet.')}</div>`;
  }
  el.innerHTML=html; gtMarkSel();
}
function gtMarkSel(){
  document.querySelectorAll('#gamesPageBody .gt-item.sel').forEach(e=>e.classList.remove('sel'));
  if(_gtSel) document.querySelectorAll('#gamesPageBody .gt-item').forEach(e=>{ if(e.dataset.id===_gtSel) e.classList.add('sel'); });
}
function gtRenderBar(){
  const w=document.getElementById('gtBarWrap'); if(!w) return;
  const L=gtCurList(), m=(_gmView==='tier'&&L&&_gtSel)?gtMap().get(_gtSel):null;
  if(!m){ if(_gtSel&&_gmView==='tier') _gtSel=null; w.innerHTML=''; w.style.display='none'; return; }
  const cur=gtTierOf(L,_gtSel), c=gtColor(m.color,'#d4a24e');
  const img=m.posterUrl?mvPosterImg(m.posterUrl,'w92',true):'';
  const meta=[m.year,m.genre].filter(Boolean).map(_tx).join(' • ');
  w.style.display='block';
  w.innerHTML=`<div class="gt-bar" style="--ic:${c}"><div class="gt-bar-in">
    <div class="gt-bar-top"><div class="gt-bar-poster">${img||_tx(m.emoji||'🎬')}</div>
      <div class="gt-bar-info"><div class="gt-bar-title">${_tx(m.title)}</div><div class="gt-bar-sub">${cur?`Şu an: <b style="color:${gtColor(cur.color)}">${_tx(cur.name)}</b>`:'Havuzda'}${meta?' · '+meta:''}</div></div>
      <button class="mv-hbtn" onclick="gtOpenSel()" aria-label="Detay">ℹ️<span class="gt-hide-sm"> Detay</span></button>
      ${cur?`<button class="mv-hbtn" onclick="gtPlaceSel('pool')">↩<span class="gt-hide-sm"> Havuza</span></button>`:''}
      <button class="mv-hbtn" onclick="gtDeselect()" aria-label="Seçimi kapat">✕</button></div>
    <div class="gt-bar-tiers">${L.tiers.map((t,i)=>{ const tc=gtColor(t.color); return `<button class="gt-tb${cur&&cur.id===t.id?' cur':''}" style="background:${tc};color:${gtTxt(tc)}" onclick="gtPlaceSel('${t.id}')">${i<10?`<span class="gt-tbk">${(i+1)%10}</span>`:''}${_tx(t.name)||'·'}</button>`; }).join('')}</div>
  </div></div>`;
}

// ---------- seçme / yerleştirme ----------
function gtItemTap(id){ _gtSel=(_gtSel===id)?null:id; gtMarkSel(); gtRenderBar(); }
function gtDeselect(){ _gtSel=null; gtMarkSel(); gtRenderBar(); }
function gtOpenSel(){ if(_gtSel) gmOpenItem(_gtSel); }
function gtRowTap(e,tid){
  if(e&&e.target&&e.target.closest&&e.target.closest('.gt-item')) return;
  if(Date.now()-_gtJust<200) return;
  if(_gtSel) gtPlaceSel(tid);
}
function gtPlace(id,target,beforeId){
  const L=gtCurList(); if(!L) return;
  if(target!=='pool'&&!L.tiers.some(t=>t.id===target)) return;
  if(target==='pool'&&!gtTierOf(L,id)) return;
  L.tiers.forEach(t=>{ const i=t.items.indexOf(id); if(i>=0) t.items.splice(i,1); });
  if(target!=='pool'){
    const t=L.tiers.find(x=>x.id===target);
    const i=beforeId?t.items.indexOf(beforeId):-1;
    if(i<0) t.items.push(id); else t.items.splice(i,0,id);
  } else {
    const m=gtMap().get(id);
    if(m&&!gtMatch(L,m)) toast('Havuz filtresine uymadığı için havuzda görünmüyor','info');
  }
  L.updated=Date.now(); gtSave();
  gtRenderRows(); gtRenderPool(); gtRenderBar(); gtRenderProg();
  const hasHint=!!document.querySelector('#gtTop .gt-hint'); if(hasHint!==(gtStats(L).placed===0)) gtRenderTop();
}
function gtPlaceSel(target){
  const L=gtCurList(); if(!L||!_gtSel) return;
  const id=_gtSel, from=gtTierOf(L,id);
  if(target!=='pool'&&from&&from.id===target){ gtDeselect(); return; }
  let nxt=null;
  if(!from&&target!=='pool'&&L.auto!==false){
    const pool=gtPoolItems(L), i=pool.findIndex(m=>String(m.id)===id);
    const n=pool[i+1]||pool[i-1]||null; nxt=(n&&i>=0)?String(n.id):null;
  }
  gtPlace(id,target);
  _gtSel=nxt; gtMarkSel(); gtRenderBar();
}

// ---------- kademe düzenleyici ----------
function gtToggleEditor(){
  _gtEdit=!_gtEdit; _gtPal=-1; gtRenderTop(); gtRenderEditor();
  if(_gtEdit){ const w=document.getElementById('gtEditorWrap'); if(w&&w.scrollIntoView) w.scrollIntoView({block:'start',behavior:'smooth'}); }
}
function gtEdRowHTML(L,t,i){
  const c=gtColor(t.color), n=L.tiers.length;
  return `<div class="gt-ed-row"><div class="gt-ed-line">
    <button type="button" class="gt-sw" style="background:${c};color:${gtTxt(c)}" onclick="gtPalToggle(${i})" aria-label="Renk seç" title="Renk seç">${_gtPal===i?'▾':'🎨'}</button>
    <input class="inp" value="${_tx(t.name)}" maxlength="20" placeholder="Kademe adı" oninput="gtTierName(${i},this.value)" aria-label="Kademe adı">
    <div class="gt-ed-btns"><button type="button" class="gt-ib" ${i===0?'disabled':''} onclick="gtMoveTier(${i},-1)" aria-label="Yukarı taşı">▲</button><button type="button" class="gt-ib" ${i===n-1?'disabled':''} onclick="gtMoveTier(${i},1)" aria-label="Aşağı taşı">▼</button><button type="button" class="gt-ib del" ${n<=1?'disabled':''} onclick="gtDelTier(${i})" aria-label="Kademeyi sil">🗑</button></div></div>
    ${_gtPal===i?`<div class="gt-pal">${GT_COLORS.map(x=>`<button type="button" class="gt-dot${x.toLowerCase()===c.toLowerCase()?' on':''}" style="background:${x}" onclick="gtTierColor(${i},'${x}',true)" aria-label="${x}"></button>`).join('')}<label class="gt-dot custom" title="Özel renk"><input type="color" value="${c.toLowerCase()}" oninput="gtTierColor(${i},this.value,false)"></label></div>`:''}</div>`;
}
function gtRenderEditor(){
  const w=document.getElementById('gtEditorWrap'); if(!w) return;
  const L=gtCurList();
  if(!_gtEdit||!L){ w.innerHTML=''; return; }
  w.innerHTML=`<div class="gt-editor">
    <div class="gt-ed-head"><div><b>Kademeleri özelleştir</b><span>Adı, rengi ve sırayı değiştir; kademe ekle ya da sil.</span></div><button class="mv-hbtn" onclick="gtToggleEditor()">✔ Tamam</button></div>
    <div class="gt-ed-lbl">Hazır şablon uygula</div>
    <div class="gt-tpls">${GT_TPL.map(t=>`<button type="button" class="gt-tpl" onclick="gtApplyTpl('${t.id}')"><span class="gt-tstripes">${t.tiers.map(x=>`<i style="background:${x[1]}"></i>`).join('')}</span><b>${_tx(t.name)}</b><small>${t.tiers.length} kademe</small></button>`).join('')}</div>
    <div class="gt-ed-lbl">Kademeler · ${L.tiers.length} / ${GT_MAX_TIERS}</div>
    <div class="gt-ed-rows">${L.tiers.map((t,i)=>gtEdRowHTML(L,t,i)).join('')}</div>
    <button class="btn btn-g gt-ed-add" ${L.tiers.length>=GT_MAX_TIERS?'disabled':''} onclick="gtAddTier()">＋ Kademe ekle</button></div>`;
}
function gtAfterTierChange(editor){ const L=gtCurList(); if(L){ L.updated=Date.now(); } gtSave(); if(editor) gtRenderEditor(); gtRenderRows(); gtRenderBar(); gtRenderProg(); }
function gtPalToggle(i){ _gtPal=(_gtPal===i)?-1:i; gtRenderEditor(); }
function gtTierName(i,v){ const L=gtCurList(); if(!L||!L.tiers[i]) return; L.tiers[i].name=String(v).slice(0,20); gtAfterTierChange(false); }
function gtTierColor(i,c,rerender){
  const L=gtCurList(); if(!L||!L.tiers[i]) return; L.tiers[i].color=gtColor(c,L.tiers[i].color);
  if(rerender) _gtPal=-1;
  gtAfterTierChange(!!rerender);
  if(!rerender){ const sw=document.querySelectorAll('.gt-ed-row .gt-sw')[i]; if(sw){ sw.style.background=L.tiers[i].color; sw.style.color=gtTxt(L.tiers[i].color); } }
}
function gtMoveTier(i,d){
  const L=gtCurList(); if(!L) return; const j=i+d; if(j<0||j>=L.tiers.length) return;
  const t=L.tiers[i]; L.tiers[i]=L.tiers[j]; L.tiers[j]=t;
  if(_gtPal===i) _gtPal=j; else if(_gtPal===j) _gtPal=i;
  gtAfterTierChange(true);
}
function gtDelTier(i){
  const L=gtCurList(); if(!L||L.tiers.length<=1) return;
  const t=L.tiers[i]; if(!t) return;
  if(t.items.length&&!confirm('"'+(t.name||'Kademe')+'" kademesindeki '+t.items.length+' içerik havuza dönecek. Devam edilsin mi?')) return;
  L.tiers.splice(i,1); _gtPal=-1;
  gtAfterTierChange(true); gtRenderPool(); gtRenderTop();
}
function gtAddTier(){
  const L=gtCurList(); if(!L||L.tiers.length>=GT_MAX_TIERS) return;
  const used=new Set(L.tiers.map(t=>String(t.color).toLowerCase()));
  const c=GT_COLORS.find(x=>!used.has(x))||GT_COLORS[L.tiers.length%GT_COLORS.length];
  L.tiers.push({id:gtUid('t'),name:'Kademe '+(L.tiers.length+1),color:c,items:[]});
  gtAfterTierChange(true);
  const ins=document.querySelectorAll('.gt-ed-row .inp'); const last=ins[ins.length-1]; if(last){ last.focus(); last.select(); }
}
function gtApplyTpl(id){
  const L=gtCurList(), tpl=GT_TPL.find(t=>t.id===id); if(!L||!tpl) return;
  const lost=L.tiers.slice(tpl.tiers.length).reduce((s,t)=>s+t.items.length,0);
  if(lost&&!confirm('Bu şablonda daha az kademe var; '+lost+' içerik havuza dönecek. Devam edilsin mi?')) return;
  L.tiers=tpl.tiers.map(([n,c],i)=>({id:gtUid('t'),name:n,color:c,items:(L.tiers[i]?L.tiers[i].items:[])}));
  _gtPal=-1; gtAfterTierChange(true); gtRenderPool(); gtRenderTop();
}

// ---------- araç çubuğu eylemleri ----------
function gtRename(v){ const L=gtCurList(); if(!L) return; L.name=String(v).slice(0,40); L.updated=Date.now(); gtSave(); const sub=document.getElementById('gamesPageSub'); if(sub) sub.textContent=gtSubText(); }
function gtToggle(k){
  const L=gtCurList(); if(!L) return;
  if(k==='auto') L.auto=(L.auto===false); else L[k]=!L[k];
  L.updated=Date.now(); gtSave(); gtRenderTop();
  const b=document.getElementById('gtBoard'); if(b) b.classList.toggle('titles',!!L.showTitles);
}
function gtToggleFilt(){ _gtFilt=!_gtFilt; gtRenderPoolWrap(); }
function gtPoolSet(k,v){ const L=gtCurList(); if(!L) return; L[k]=v; L.updated=Date.now(); gtSave(); gtRenderPoolWrap(); gtRenderProg(); }
function gtSearch(v){ _gtQuery=v||''; gtRenderPool(); }
function gtClear(){
  const L=gtCurList(); if(!L) return; const n=gtStats(L).placed;
  if(!n){ toast('Zaten hiçbir şey yerleştirilmemiş','info'); return; }
  if(!confirm(n+' içeriğin hepsi havuza geri gönderilsin mi?')) return;
  L.tiers.forEach(t=>{ t.items=[]; }); L.updated=Date.now(); gtSave(); _gtSel=null;
  gtRenderTop(); gtRenderRows(); gtRenderPool(); gtRenderBar(); gtRenderProg();
}
function gtDelCur(){
  const L=gtCurList(); if(!L) return;
  if(!confirm('"'+L.name+'" listesi silinsin mi? Bu işlem geri alınamaz.')) return;
  const id=L.id; gtLeave(); S.games.tiers=gtLists().filter(x=>x.id!==id); saveS(); _gmView='tierhub'; renderGamesPage(); gtTop(); toast('Liste silindi','info');
}

// ---------- dışa aktarma ----------
function gtCopyFB(txt){ try{ const ta=document.createElement('textarea'); ta.value=txt; ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0;'; document.body.appendChild(ta); ta.select(); const ok=document.execCommand('copy'); ta.remove(); return ok; }catch(e){ return false; } }
function gtCopy(txt){
  const ok=()=>toast('Liste panoya kopyalandı','success'), no=()=>toast('Kopyalanamadı','error');
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok,()=>{ gtCopyFB(txt)?ok():no(); });
  else gtCopyFB(txt)?ok():no();
}
function gtCopyText(){
  const L=gtCurList(); if(!L) return; const by=gtMap();
  const lines=['📊 '+L.name,''];
  L.tiers.forEach(t=>{ const its=t.items.map(id=>by.get(id)).filter(Boolean); lines.push((t.name||'—')+': '+(its.length?its.map(m=>m.title).join(', '):'—')); });
  const st=gtStats(L); if(st.total>st.placed) lines.push('','Sıralanmayan: '+(st.total-st.placed)+' içerik');
  gtCopy(lines.join('\n'));
}
function gtLoadImg(src){
  return new Promise(res=>{
    if(!src) return res(null);
    let done=false; const fin=v=>{ if(!done){ done=true; res(v); } };
    const tryLoad=(u,fail)=>{ const im=new Image(); im.crossOrigin='anonymous'; im.onload=()=>fin(im); im.onerror=fail; im.src=u; };
    tryLoad(src,()=>tryLoad(src+(src.indexOf('?')<0?'?':'&')+'bobin=1',()=>fin(null)));
    setTimeout(()=>fin(null),15000);
  });
}
function gtRR(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y); ctx.quadraticCurveTo(x+w,y,x+w,y+r); ctx.lineTo(x+w,y+h-r); ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h); ctx.lineTo(x+r,y+h); ctx.quadraticCurveTo(x,y+h,x,y+h-r); ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath(); }
function gtFit(ctx,s,maxW){ s=String(s||''); if(ctx.measureText(s).width<=maxW) return s; while(s.length>1&&ctx.measureText(s+'…').width>maxW) s=s.slice(0,-1); return s+'…'; }
function gtWrap(ctx,s,maxW){
  const words=String(s||'').split(/\s+/).filter(Boolean), lines=[]; let cur='';
  words.forEach(w=>{ const t=cur?cur+' '+w:w; if(cur&&ctx.measureText(t).width>maxW){ lines.push(cur); cur=w; } else cur=t; });
  if(cur) lines.push(cur); return lines.length?lines:[''];
}
async function gtExportPNG(){
  const L=gtCurList(); if(!L) return;
  try{
    toast('Görsel hazırlanıyor…','info',1800);
    const by=gtMap();
    const W=1200,LW=170,PW=96,PH=144,G=8,TOP=84,FOOT=44,CAP=L.showTitles?30:0, cols=Math.floor((W-LW-G)/(PW+G));
    const rows=L.tiers.map(t=>({t,its:t.items.map(id=>by.get(id)).filter(Boolean)}));
    const rowH=r=>Math.max(1,Math.ceil(r.its.length/cols))*(PH+CAP+G)+G;
    const H=TOP+rows.reduce((s,r)=>s+rowH(r),0)+FOOT;
    const imgs=new Map();
    await Promise.all(rows.reduce((a,r)=>a.concat(r.its),[]).filter(m=>m.posterUrl).map(async m=>{ imgs.set(String(m.id),await gtLoadImg(mvImgSrc(m.posterUrl,'w185'))); }));
    const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
    const ctx=cv.getContext('2d'), FONT='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
    ctx.fillStyle='#0b0b12'; ctx.fillRect(0,0,W,H);
    ctx.textBaseline='middle'; ctx.textAlign='left'; ctx.fillStyle='#f2efe8'; ctx.font='800 34px '+FONT;
    ctx.fillText(gtFit(ctx,L.name,W-48),24,TOP/2);
    let y=TOP;
    rows.forEach(r=>{
      const h=rowH(r), c=gtColor(r.t.color);
      ctx.fillStyle='#171722'; ctx.fillRect(0,y,W,h);
      ctx.fillStyle=c; ctx.fillRect(0,y,LW,h);
      ctx.fillStyle=gtTxt(c); ctx.textAlign='center';
      let fs=28, lines; ctx.font='800 '+fs+'px '+FONT; lines=gtWrap(ctx,r.t.name,LW-28);
      if(lines.length>3){ fs=20; ctx.font='800 '+fs+'px '+FONT; lines=gtWrap(ctx,r.t.name,LW-28); }
      lines.slice(0,4).forEach((ln,i,a)=>ctx.fillText(ln,LW/2,y+h/2+(i-(a.length-1)/2)*(fs*1.2)));
      r.its.forEach((m,i)=>{
        const x=LW+G+(i%cols)*(PW+G), py=y+G+Math.floor(i/cols)*(PH+CAP+G), im=imgs.get(String(m.id));
        ctx.save(); gtRR(ctx,x,py,PW,PH,7); ctx.clip();
        if(im){ const sc=Math.max(PW/im.width,PH/im.height), dw=im.width*sc, dh=im.height*sc; ctx.drawImage(im,x+(PW-dw)/2,py+(PH-dh)/2,dw,dh); }
        else {
          const col=gtColor(m.color,'#d4a24e'), g=ctx.createLinearGradient(x,py,x+PW,py+PH); g.addColorStop(0,col+'cc'); g.addColorStop(1,'#000'); ctx.fillStyle=g; ctx.fillRect(x,py,PW,PH);
          ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.font='28px '+FONT; ctx.fillText(m.emoji||(isTvMedia(m)?'📺':'🎬'),x+PW/2,py+PH/2-18);
          ctx.font='700 11px '+FONT; gtWrap(ctx,m.title,PW-12).slice(0,4).forEach((ln,k)=>ctx.fillText(gtFit(ctx,ln,PW-12),x+PW/2,py+PH/2+10+k*13));
        }
        ctx.restore();
        if(CAP){ ctx.fillStyle='#d8d4c8'; ctx.textAlign='center'; ctx.font='600 11px '+FONT; gtWrap(ctx,m.title,PW).slice(0,2).forEach((ln,k)=>ctx.fillText(gtFit(ctx,ln,PW),x+PW/2,py+PH+11+k*13)); }
      });
      ctx.fillStyle='#0b0b12'; ctx.fillRect(0,y+h-2,W,2);
      y+=h;
    });
    ctx.fillStyle='#8c8a82'; ctx.textAlign='right'; ctx.font='600 14px '+FONT; ctx.fillText('Bobin · '+new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),W-24,H-FOOT/2);
    const blob=await new Promise(res=>cv.toBlob(res,'image/png'));
    if(!blob) throw new Error('blob');
    const fname=(L.name.replace(/[\\/:*?"<>|]+/g,'').trim().replace(/\s+/g,'-')||'tier-listesi')+'.png';
    try{
      const file=new File([blob],fname,{type:'image/png'});
      if(navigator.canShare&&navigator.canShare({files:[file]})&&window.matchMedia&&matchMedia('(pointer:coarse)').matches){ await navigator.share({files:[file],title:L.name}); return; }
    }catch(e){ if(e&&e.name==='AbortError') return; }
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=fname; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000);
    toast('Görsel indirildi','success');
  }catch(e){ console.error(e); toast('Görsel oluşturulamadı','error'); }
}

// ---------- sürükle-bırak ----------
// Fare: 5 px hareketle başlar. Dokunmatik/kalem: 260 ms basılı tutunca başlar (önce kayarsa sayfa kaydırılır).
let gtPD=null;
function gtPDCancel(){ if(gtPD){ clearTimeout(gtPD.timer); if(!gtPD.drag) gtPD=null; } }
document.addEventListener('pointerdown',e=>{
  if(!gmIsOpen()||_gmView!=='tier') return;
  const it=e.target.closest&&e.target.closest('#gamesPageBody .gt-item'); if(!it) return;
  if(e.pointerType==='mouse'&&e.button!==0) return;
  if(gtPD) gtDragEnd(false);
  gtPD={id:it.dataset.id,el:it,pid:e.pointerId,type:e.pointerType,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,drag:false,moved:false,timer:null,ghost:null,target:null,before:null,raf:0};
  if(e.pointerType!=='mouse'){ const p=gtPD; p.timer=setTimeout(()=>{ if(gtPD===p&&!p.drag) gtDragStart(); },260); }
});
document.addEventListener('pointermove',e=>{
  if(!gtPD||e.pointerId!==gtPD.pid) return;
  gtPD.x=e.clientX; gtPD.y=e.clientY;
  if(!gtPD.drag){
    const d=Math.hypot(e.clientX-gtPD.x0,e.clientY-gtPD.y0);
    if(gtPD.type==='mouse'){ if(d>5) gtDragStart(); }
    else if(d>10){ clearTimeout(gtPD.timer); gtPD=null; }   // parmak kayıyor → sayfa kaydırması
    return;
  }
  gtDragMove();
});
document.addEventListener('pointerup',e=>{
  if(!gtPD||e.pointerId!==gtPD.pid) return;
  if(gtPD.drag){ gtPD.x=e.clientX; gtPD.y=e.clientY; gtDragHit(); gtDragEnd(true); }
  else { clearTimeout(gtPD.timer); gtPD=null; }
});
document.addEventListener('pointercancel',e=>{ if(gtPD&&e.pointerId===gtPD.pid) gtDragEnd(false); });
document.addEventListener('touchmove',e=>{ if(gtPD&&gtPD.drag&&e.cancelable) e.preventDefault(); },{passive:false});
document.addEventListener('selectstart',e=>{ if(gtPD&&(gtPD.drag||gtPD.type!=='mouse')) e.preventDefault(); });
document.addEventListener('dragstart',e=>{ if(e.target.closest&&e.target.closest('#gamesPageBody .gt-item')) e.preventDefault(); });
document.addEventListener('contextmenu',e=>{ if(gmIsOpen()&&_gmView==='tier'&&e.target.closest&&e.target.closest('#gamesPageBody .gt-item')) e.preventDefault(); });
document.addEventListener('click',e=>{
  if(!gmIsOpen()||_gmView!=='tier') return;
  const it=e.target.closest&&e.target.closest('#gamesPageBody .gt-item'); if(!it) return;
  if(Date.now()-_gtJust<200) return;
  gtItemTap(it.dataset.id);
});
function gtDragStart(){
  const p=gtPD; if(!p||p.drag||!p.el.isConnected) return;
  clearTimeout(p.timer);
  const r=p.el.getBoundingClientRect(), g=p.el.cloneNode(true);
  g.classList.remove('sel','gt-dragging'); g.classList.add('gt-ghost'); g.style.width=r.width+'px';
  document.body.appendChild(g);
  p.drag=true; p.ghost=g; p.ox=p.x-r.left; p.oy=p.y-r.top;
  p.el.classList.add('gt-dragging'); document.body.classList.add('gt-dragmode');
  try{ if(navigator.vibrate) navigator.vibrate(10); }catch(e){}
  gtDragMove(); gtScrollLoop();
}
function gtDragMove(){
  const p=gtPD; if(!p||!p.drag) return;
  p.ghost.style.transform='translate('+(p.x-p.ox)+'px,'+(p.y-p.oy)+'px) scale(1.08)';
  if(Math.hypot(p.x-p.x0,p.y-p.y0)>8) p.moved=true;
  gtDragHit();
}
function gtDragHit(){
  const p=gtPD; if(!p||!p.drag) return;
  document.querySelectorAll('#gamesPageBody .over').forEach(e=>e.classList.remove('over'));
  document.querySelectorAll('#gamesPageBody .gt-before,#gamesPageBody .gt-after').forEach(e=>e.classList.remove('gt-before','gt-after'));
  p.target=null; p.before=null;
  const el=document.elementFromPoint(p.x,p.y), zone=el&&el.closest&&el.closest('#gamesPageBody [data-tier]');
  if(!zone) return;
  zone.classList.add('over'); p.target=zone.dataset.tier;
  if(p.target==='pool') return;
  const drop=zone.querySelector('.gt-drop'); if(!drop) return;
  const items=[...drop.querySelectorAll('.gt-item:not(.gt-dragging)')]; let before=null;
  for(const it of items){ const r=it.getBoundingClientRect(); if(p.y<r.top||(p.y<=r.bottom&&p.x<r.left+r.width/2)){ before=it; break; } }
  if(before){ before.classList.add('gt-before'); p.before=before.dataset.id; }
  else if(items.length) items[items.length-1].classList.add('gt-after');
}
function gtScrollLoop(){
  const p=gtPD; if(!p||!p.drag) return;
  const sc=document.getElementById('gamesPageScroll');
  if(sc){
    const r=sc.getBoundingClientRect(), top=r.top+120, bot=r.bottom-(_gtSel?170:90); let v=0;
    if(p.y<top) v=-Math.min(26,(top-p.y)/4+3); else if(p.y>bot) v=Math.min(26,(p.y-bot)/4+3);
    if(v){ sc.scrollTop+=v; gtDragHit(); }
  }
  p.raf=requestAnimationFrame(gtScrollLoop);
}
function gtDragEnd(commit){
  const p=gtPD; if(!p) return; gtPD=null;
  clearTimeout(p.timer); if(p.raf) cancelAnimationFrame(p.raf);
  if(!p.drag) return;
  if(p.ghost) p.ghost.remove();
  document.body.classList.remove('gt-dragmode');
  document.querySelectorAll('#gamesPageBody .over').forEach(e=>e.classList.remove('over'));
  document.querySelectorAll('#gamesPageBody .gt-before,#gamesPageBody .gt-after').forEach(e=>e.classList.remove('gt-before','gt-after'));
  p.el.classList.remove('gt-dragging');
  _gtJust=Date.now();
  if(!commit) return;
  if(!p.moved){ gtItemTap(p.id); return; }          // uzun basıp bıraktı, kıpırdamadı → seçim
  if(p.target) gtPlace(p.id,p.target,p.before);
}
// klavye: seçili içerik varken 1-9/0 kademeye yerleştirir, Delete havuza gönderir, Esc seçimi kaldırır
document.addEventListener('keydown',e=>{
  if(!gmIsOpen()||_gmView!=='tier') return;
  const t=e.target; if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable)) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const dp=document.getElementById('mediaDetailPage'); if(dp&&dp.style.display!=='none') return;
  if(document.querySelector('.mov.open')) return;
  if(e.key==='Escape'){ if(gtPD&&gtPD.drag) gtDragEnd(false); else if(_gtSel) gtDeselect(); return; }
  const L=gtCurList(); if(!L||!_gtSel) return;
  if(/^[0-9]$/.test(e.key)){ const tr=L.tiers[e.key==='0'?9:+e.key-1]; if(tr){ e.preventDefault(); gtPlaceSel(tr.id); } }
  else if(e.key==='Delete'||e.key==='Backspace'){ e.preventDefault(); if(gtTierOf(L,_gtSel)) gtPlaceSel('pool'); }
});

// ===== OYUNLAR: TMDB kaynağı — kendi listen yerine TMDB'deki tüm film ve dizilerden oyna =====
// İki oyun da (Bu mu, O mu? ve Tier Listesi) havuzu iki yerden alabilir: kendi listen ya da TMDB.
// TMDB için ortak kriter oluşturucu: tür (film/dizi/karışık), hazır seçkiler, kategori, yıl/onyıl, stüdyo,
// platform, ülke, dil, puan, bilinirlik, süre, dizi durumu/biçimi, anahtar kelime, seri (koleksiyon), kişi, sıralama.
// Örnekleme: "Rastgele" TMDB sonuçlarının rastgele sayfalarından çeker; diğer sıralamalar baştan alır.
const GS_KEY='bobin_gsCfg';
const GS_MAXPAGE=40;                                   // rastgele örnekleme için en fazla ilk 40 sayfa (800 sonuç)
const GS_KINDS=[['movie','🎬 Filmler'],['tv','📺 Diziler'],['all','🎞️ Karışık']];
const GS_PRESETS=[['','🎲 Kendi kriterlerim'],['trend','🔥 Haftanın trendleri'],['top','⭐ En yüksek puanlılar'],['gems','💎 Gizli cevherler'],['box','💰 Gişe rekortmenleri'],['new','🆕 Son bir yıl'],['soon','🗓️ Yakında çıkacaklar'],['classic','🏛️ Klasikler']];
const GS_PRESET_HINT={trend:'TMDB\'nin bu haftanın trend listesi. Başka kriter uygulanmaz.',top:'Çok oy almış ve en yüksek puanlı yapımlar.',gems:'Puanı yüksek ama az bilinen yapımlar.',box:'Film için hasılata göre sıralı havuz (dizide popülerlik).',new:'Son 12 ayda çıkanlar (yıl kriteri uygulanmaz).',soon:'Henüz çıkmamış, yakında gelecek yapımlar (yıl kriteri uygulanmaz).',classic:'1995 ve öncesinin sevilen klasikleri (yıl kriteri uygulanmaz).'};
const GS_GENRES=[
  {k:'action',l:'Aksiyon & Macera',m:[28,12],t:[10759]},{k:'animation',l:'Animasyon',m:[16],t:[16]},{k:'comedy',l:'Komedi',m:[35],t:[35]},
  {k:'crime',l:'Suç',m:[80],t:[80]},{k:'doc',l:'Belgesel',m:[99],t:[99]},{k:'drama',l:'Dram',m:[18],t:[18]},{k:'family',l:'Aile',m:[10751],t:[10751]},
  {k:'fantasy',l:'Fantastik',m:[14],t:[10765]},{k:'scifi',l:'Bilim Kurgu',m:[878],t:[10765]},{k:'mystery',l:'Gizem',m:[9648],t:[9648]},
  {k:'horror',l:'Korku',m:[27],t:[]},{k:'thriller',l:'Gerilim',m:[53],t:[]},{k:'romance',l:'Romantik',m:[10749],t:[]},{k:'history',l:'Tarih',m:[36],t:[]},
  {k:'war',l:'Savaş',m:[10752],t:[10768]},{k:'music',l:'Müzik',m:[10402],t:[]},{k:'western',l:'Western',m:[37],t:[37]},
  {k:'kids',l:'Çocuk',m:[],t:[10762]},{k:'reality',l:'Reality',m:[],t:[10764]},{k:'talk',l:'Talk show',m:[],t:[10767]},{k:'soap',l:'Pembe dizi',m:[],t:[10766]},{k:'news',l:'Haber',m:[],t:[10763]}
];
const GS_STUDIOS=['Marvel Studios','Walt Disney Pictures','Pixar','Lucasfilm','Warner Bros. Pictures','Universal Pictures','Paramount Pictures','Columbia Pictures','20th Century Studios','DreamWorks Animation','Legendary Pictures','A24','Blumhouse Productions','Studio Ghibli','Lionsgate','New Line Cinema','Illumination','HBO','Netflix'];
const GS_COUNTRIES=[['TR','🇹🇷 Türkiye'],['US','🇺🇸 ABD'],['GB','🇬🇧 İngiltere'],['KR','🇰🇷 G. Kore'],['JP','🇯🇵 Japonya'],['FR','🇫🇷 Fransa'],['ES','🇪🇸 İspanya'],['DE','🇩🇪 Almanya'],['IT','🇮🇹 İtalya'],['IN','🇮🇳 Hindistan'],['MX','🇲🇽 Meksika'],['SE','🇸🇪 İsveç']];
const GS_LANGS=[['tr','Türkçe'],['en','İngilizce'],['ko','Korece'],['ja','Japonca'],['fr','Fransızca'],['es','İspanyolca'],['de','Almanca'],['it','İtalyanca'],['hi','Hintçe']];
const GS_VOTES=[[0,'Fark etmez'],[6,'6+'],[7,'7+'],[7.5,'7.5+'],[8,'8+']];
const GS_FAME=[[20,'Her şey'],[200,'Bilinenler'],[1000,'Çok bilinenler'],[5000,'Mega yapımlar']];
const GS_RUNTIME=[['','Fark etmez'],['s','Kısa (≤ 90 dk)'],['m','Orta (90–120)'],['l','Uzun (120–150)'],['xl','Çok uzun (150+)']];
const GS_STATUS=[['','Fark etmez'],['0','Devam eden'],['3','Bitmiş'],['4','İptal edilen']];
const GS_TVTYPE=[['','Fark etmez'],['4','Kurgu'],['2','Mini dizi'],['0','Belgesel'],['3','Reality']];
const GS_SORTS=[['random','🎲 Rastgele'],['pop','🔥 En popüler'],['rating','⭐ En yüksek puan'],['new','🆕 En yeni'],['old','🏛️ En eski'],['box','💰 Hasılat']];
const GS_SEARCH={studio:{path:'search/company',ph:'🔍 Stüdyo ara (örn. Marvel, A24…)'},kw:{path:'search/keyword',ph:'🔍 Anahtar kelime (örn. zombie, time travel…)'},coll:{path:'search/collection',ph:'🔍 Seri ara (örn. Harry Potter, Matrix…)'},person:{path:'search/person',ph:'🔍 Kişi ara (örn. Nolan, Tom Hanks…)'}};
const GS_DATE_PRESETS=['new','soon','classic'];

function gsDefault(){ return {kind:'movie',preset:'',genres:[],gmode:'or',ymode:'any',year:'',y1:'',y2:'',studio:null,prov:'',country:'',lang:'',minVote:0,fame:200,runtime:'',kw:null,coll:null,person:null,prole:'cast',status:'',tvtype:'',sort:'random'}; }
let _gsCfg=(function(){ try{ const o=JSON.parse(localStorage.getItem(GS_KEY)||'null'); if(o&&typeof o==='object'&&!Array.isArray(o)){ const d=gsDefault(); Object.keys(d).forEach(k=>{ if(o[k]!==undefined) d[k]=o[k]; }); if(!Array.isArray(d.genres)) d.genres=[]; return d; } }catch(e){} return gsDefault(); })();
let _gsMore=false;                       // "Daha fazla kriter" paneli
let _gsRes={};                           // arama sonuçları (kind → dizi)
let _gsTimers={};
let _gsCnt=0;                            // sayım isteği sırası
function gsSaveCfg(){ try{ localStorage.setItem(GS_KEY,JSON.stringify(_gsCfg)); }catch(e){} }
function gsRerender(){ if(_gmView==='tier') gtRenderAdd(); else renderGamesPage(); }

// ---------- kriter → TMDB isteği ----------
function gsSelGenres(cfg){ return GS_GENRES.filter(g=>cfg.genres.indexOf(g.k)>=0); }
function gsGenreIds(cfg,mt){
  const out=[]; gsSelGenres(cfg).forEach(g=>{ const ids=mt==='tv'?g.t:g.m; if(!ids.length) return; if(cfg.gmode==='and') out.push(ids[0]); else ids.forEach(i=>{ if(out.indexOf(i)<0) out.push(i); }); });
  return out;
}
function gsKinds(cfg){
  let ks=cfg.kind==='all'?['movie','tv']:[cfg.kind==='tv'?'tv':'movie'];
  if(cfg.coll) return ['movie'];
  if(cfg.preset==='trend'||cfg.person) return ks;
  const sel=gsSelGenres(cfg);
  if(sel.length) ks=ks.filter(mt=>cfg.gmode==='and'?sel.every(g=>(mt==='tv'?g.t:g.m).length>0):gsGenreIds(cfg,mt).length>0);
  return ks;
}
function gsYmd(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function gsReq(cfg,mt,page){
  const tv=mt==='tv', today=localToday(), pre=cfg.preset;
  if(pre==='trend') return ['trending/'+mt+'/week',{page:page||1}];
  const p={page:page||1,include_adult:false}, dk=tv?'first_air_date':'primary_release_date';
  const gids=gsGenreIds(cfg,mt); if(gids.length) p.with_genres=gids.join(cfg.gmode==='and'?',':'|');
  const dateless=GS_DATE_PRESETS.indexOf(pre)>=0;
  if(!dateless){
    if(cfg.ymode==='year'&&+cfg.year) p[tv?'first_air_date_year':'primary_release_year']=+cfg.year;
    else if(cfg.ymode==='range'&&(+cfg.y1||+cfg.y2)){ const a=+cfg.y1||1900, b=+cfg.y2||new Date().getFullYear()+1; p[dk+'.gte']=Math.min(a,b)+'-01-01'; p[dk+'.lte']=Math.max(a,b)+'-12-31'; }
  }
  if(cfg.studio) p.with_companies=cfg.studio.id;
  if(cfg.prov&&typeof dc!=='undefined'&&dc.provIds&&dc.provIds[cfg.prov]){ p.with_watch_providers=dc.provIds[cfg.prov]; p.watch_region='TR'; p.with_watch_monetization_types='flatrate'; }
  if(cfg.country) p.with_origin_country=cfg.country;
  if(cfg.lang) p.with_original_language=cfg.lang;
  if(+cfg.minVote>0) p['vote_average.gte']=+cfg.minVote;
  if(cfg.kw) p.with_keywords=cfg.kw.id;
  if(!tv&&cfg.runtime){ const r={s:[null,90],m:[90,120],l:[120,150],xl:[150,null]}[cfg.runtime]; if(r){ if(r[0]!=null) p['with_runtime.gte']=r[0]; if(r[1]!=null) p['with_runtime.lte']=r[1]; } }
  if(tv&&cfg.status!=='') p.with_status=cfg.status;
  if(tv&&cfg.tvtype!=='') p.with_type=cfg.tvtype;
  let fame=Math.max(0,+cfg.fame||0); if(tv) fame=Math.round(fame/4);
  const free=(cfg.sort==='random'||cfg.sort==='pop');       // seçki kendi sıralamasını ancak kullanıcı özel sıralama seçmediyse dayatır
  let sort=({random:'popularity.desc',pop:'popularity.desc',rating:'vote_average.desc',new:dk+'.desc',old:dk+'.asc',box:tv?'popularity.desc':'revenue.desc'})[cfg.sort]||'popularity.desc';
  if(cfg.sort==='rating') fame=Math.max(fame,tv?60:300);
  if(cfg.sort==='old') fame=Math.max(fame,tv?25:100);
  if(cfg.sort==='box'&&!tv) fame=Math.max(fame,300);
  if(pre==='top'){ if(free) sort='vote_average.desc'; fame=Math.max(fame,tv?400:1500); }
  else if(pre==='gems'){ p['vote_average.gte']=Math.max(+cfg.minVote||0,7.3); p['vote_count.lte']=tv?400:1500; fame=Math.max(fame,tv?40:150); }
  else if(pre==='box'){ if(free&&!tv) sort='revenue.desc'; if(!tv) fame=Math.max(fame,300); }
  else if(pre==='new'){ const a=new Date(); a.setFullYear(a.getFullYear()-1); p[dk+'.gte']=gsYmd(a); p[dk+'.lte']=today; }
  else if(pre==='soon'){ p[dk+'.gte']=today; fame=0; }
  else if(pre==='classic'){ p[dk+'.lte']='1995-12-31'; fame=Math.max(fame,tv?150:700); if(free) sort='vote_average.desc'; }
  if((cfg.sort==='new')&&pre!=='soon'&&!p[dk+'.lte']) p[dk+'.lte']=today;
  if(fame>0) p['vote_count.gte']=fame;
  p.sort_by=sort;
  return ['discover/'+mt,p];
}

// ---------- seri (koleksiyon) ve kişi kaynakları + istemci tarafı süzgeç ----------
const gsPosterOK=r=>!!r&&/^\/[\w.\-]+$/.test(r.poster_path||'');
const gsSid=(mt,id)=>'tm:'+(mt==='tv'?'t':'m')+':'+id;
function gsSnap(r,mt,ov){
  const title=_clean(r.title||r.name||'?')||'?', y=String(r.release_date||r.first_air_date||'').slice(0,4);
  const o={id:gsSid(mt,r.id),ext:1,tmdbId:+r.id,mt,title,type:mt==='tv'?'series':'film',year:/^\d{4}$/.test(y)?y:'',genre:tmdbMapGenre(r.genre_ids||[]),posterUrl:tmdbPosterUrl(r.poster_path),color:hashColorFromString(title+mt),emoji:mt==='tv'?'📺':'🎬',vote:r.vote_average?Math.round(r.vote_average*10)/10:0};
  if(ov) o.ov=_clean(r.overview||'').slice(0,600);
  return o;
}
function gsKindOK(cfg,mt){ return cfg.kind==='all'||(cfg.kind==='tv'?mt==='tv':mt==='movie'); }
function gsClientOK(cfg,r,mt){
  const y=+String(r.release_date||r.first_air_date||'').slice(0,4);
  if(!GS_DATE_PRESETS.length||GS_DATE_PRESETS.indexOf(cfg.preset)<0){
    if(cfg.ymode==='year'&&+cfg.year&&y!==+cfg.year) return false;
    if(cfg.ymode==='range'&&(+cfg.y1||+cfg.y2)){ const a=+cfg.y1||0, b=+cfg.y2||9999; if(y<Math.min(a||0,b)||y>Math.max(a,b)) return false; }
  }
  if(+cfg.minVote>0&&!((r.vote_average||0)>=+cfg.minVote)) return false;
  const fame=Math.max(0,+cfg.fame||0)/(mt==='tv'?4:1); if(fame>20&&(r.vote_count||0)<fame) return false;
  const sel=gsSelGenres(cfg);
  if(sel.length){
    const g=r.genre_ids||[], has=row=>(mt==='tv'?row.t:row.m).some(i=>g.indexOf(i)>=0);
    if(cfg.gmode==='and'?!sel.every(has):!sel.some(has)) return false;
  }
  return true;
}
function gsOrder(cfg,rows){
  const d=x=>String(x.r.release_date||x.r.first_air_date||'');
  if(cfg.sort==='random') return gmShuffle(rows.slice());
  const f={pop:(a,b)=>(b.r.popularity||0)-(a.r.popularity||0),box:(a,b)=>(b.r.popularity||0)-(a.r.popularity||0),rating:(a,b)=>(b.r.vote_average||0)-(a.r.vote_average||0),new:(a,b)=>d(b)<d(a)?-1:1,old:(a,b)=>d(a)<d(b)?-1:1}[cfg.sort]||(()=>0);
  return rows.slice().sort(f);
}
async function gsSpecialRows(cfg){
  if(cfg.coll){ const d=await tmdbFetch('collection/'+cfg.coll.id,{}); return (d.parts||[]).map(r=>({r,mt:'movie'})); }
  const d=await tmdbFetch('person/'+cfg.person.id+'/combined_credits',{});
  const arr=cfg.prole==='director'?(d.crew||[]).filter(x=>x.job==='Director'||x.job==='Creator'):(d.cast||[]).filter(x=>!/self|archive|footage/i.test(x.character||'')&&!(x.genre_ids||[]).some(g=>g===10767||g===10763||g===10764));
  return arr.map(r=>({r,mt:r.media_type})).filter(x=>x.mt==='movie'||x.mt==='tv');
}

// ---------- örnekleme ----------
async function gsSampleKind(cfg,mt,need,exclude,ov){
  const [path,params]=gsReq(cfg,mt,1);
  const first=await tmdbFetch(path,params);
  const total=first.total_results||0; if(!total) return {items:[],total:0};
  const tp=Math.max(1,Math.min(first.total_pages||1,GS_MAXPAGE)), random=cfg.sort==='random';
  const order=[]; for(let i=1;i<=tp;i++) order.push(i);
  if(random) gmShuffle(order);
  const done=new Map(); done.set(1,first);
  const load=list=>Promise.all(list.filter(pg=>!done.has(pg)).map(async pg=>{ done.set(pg,await tmdbFetch(path,Object.assign({},params,{page:pg}))); }));
  let used=order.slice(0,Math.min(tp,Math.ceil(need*1.8/20)+1)), tries=0;
  const build=()=>{
    const seen=new Set(), out=[];
    (random?used:used.slice().sort((a,b)=>a-b)).forEach(pg=>{ ((done.get(pg)||{}).results||[]).forEach(r=>{ if(!gsPosterOK(r)) return; const s=gsSid(mt,r.id); if(seen.has(s)||exclude.has(s)) return; seen.add(s); out.push(r); }); });
    return random?gmShuffle(out):out;
  };
  await load(used); let rows=build();
  while(rows.length<need&&used.length<tp&&tries<3){ const add=order.slice(used.length,used.length+3); used=used.concat(add); await load(add); rows=build(); tries++; }
  return {items:rows.slice(0,need).map(r=>gsSnap(r,mt,ov)),total};
}
async function gsGather(cfg,want,opts){
  const exclude=(opts&&opts.exclude)||new Set(), ov=!!(opts&&opts.ov);
  if(cfg.coll||cfg.person){
    const seen=new Set(); let rows=(await gsSpecialRows(cfg)).filter(x=>{ if(!gsPosterOK(x.r)||!gsKindOK(cfg,x.mt)||!gsClientOK(cfg,x.r,x.mt)) return false; const s=gsSid(x.mt,x.r.id); if(seen.has(s)) return false; seen.add(s); return true; });
    rows=gsOrder(cfg,rows);
    return {items:rows.map(x=>gsSnap(x.r,x.mt,ov)).filter(s=>!exclude.has(s.id)).slice(0,want),total:rows.length};
  }
  const kinds=gsKinds(cfg); if(!kinds.length) return {items:[],total:0};
  const per=kinds.length>1?Math.ceil(want/2)+2:want;
  const parts=await Promise.all(kinds.map(mt=>gsSampleKind(cfg,mt,per,exclude,ov)));
  let out;
  if(parts.length===1) out=parts[0].items;
  else { out=[]; const a=parts[0].items.slice(), b=parts[1].items.slice(); while(a.length||b.length){ if(a.length) out.push(a.shift()); if(b.length) out.push(b.shift()); } if(cfg.sort==='random') gmShuffle(out); }
  return {items:out.slice(0,want),total:parts.reduce((s,x)=>s+x.total,0)};
}
async function gsCount(cfg){
  if(cfg.coll||cfg.person) return (await gsGather(cfg,9999)).total;
  const kinds=gsKinds(cfg); if(!kinds.length) return 0;
  const n=await Promise.all(kinds.map(mt=>{ const rq=gsReq(cfg,mt,1); return tmdbFetch(rq[0],rq[1]).then(d=>d.total_results||0); }));
  return n.reduce((a,b)=>a+b,0);
}
function gsLabel(cfg){
  const parts=[({movie:'Film',tv:'Dizi',all:'Film & Dizi'})[cfg.kind]||'Film'];
  const pr=GS_PRESETS.find(x=>x[0]===cfg.preset); if(cfg.preset&&pr) parts.push(pr[1].replace(/^\S+\s/,''));
  if(cfg.preset!=='trend'){
    const g=gsSelGenres(cfg).map(x=>x.l); if(g.length) parts.push(g.join(cfg.gmode==='and'?' + ':' / '));
    if(GS_DATE_PRESETS.indexOf(cfg.preset)<0){ if(cfg.ymode==='year'&&cfg.year) parts.push(cfg.year); else if(cfg.ymode==='range'&&(cfg.y1||cfg.y2)) parts.push((cfg.y1||'…')+'–'+(cfg.y2||'…')); }
    if(cfg.studio) parts.push(cfg.studio.name);
    if(cfg.prov) parts.push((typeof DC_PLAT_LABEL!=='undefined'&&DC_PLAT_LABEL[cfg.prov])||cfg.prov);
    const co=GS_COUNTRIES.find(x=>x[0]===cfg.country); if(co) parts.push(co[1].replace(/^\S+\s/,''));
    const la=GS_LANGS.find(x=>x[0]===cfg.lang); if(la) parts.push(la[1]);
    if(+cfg.minVote) parts.push('★'+cfg.minVote+'+');
    if(cfg.kw) parts.push('“'+cfg.kw.name+'”');
    if(cfg.coll) parts.push(cfg.coll.name);
    if(cfg.person) parts.push(cfg.person.name);
  }
  return parts.join(' · ');
}

// ---------- kriter oluşturucu: ayarlayıcılar ----------
function gsSet(k,v){ _gsCfg[k]=v; gsSaveCfg(); gsRerender(); }
function gsKindSet(k){ _gsCfg.kind=k; if(k==='tv') _gsCfg.coll=null; gsSaveCfg(); gsRerender(); }
function gsPresetSet(p){ _gsCfg.preset=p; gsSaveCfg(); gsRerender(); }
function gsGenreToggle(k){ const i=_gsCfg.genres.indexOf(k); if(i>=0) _gsCfg.genres.splice(i,1); else _gsCfg.genres.push(k); gsSaveCfg(); gsRerender(); }
function gsYearPick(a,b){ if(!a){ _gsCfg.ymode='any'; _gsCfg.y1=_gsCfg.y2=_gsCfg.year=''; } else { _gsCfg.ymode='range'; _gsCfg.y1=a; _gsCfg.y2=b; } gsSaveCfg(); gsRerender(); }
function gsYearMode(m){ _gsCfg.ymode=m; if(m==='range'){ _gsCfg.y1=''; _gsCfg.y2=''; } gsSaveCfg(); gsRerender(); }
function gsYearIn(k,v){ v=String(v||'').replace(/\D/g,'').slice(0,4); _gsCfg[k]=v; gsSaveCfg(); gsRerender(); }
function gsClear(k){ _gsCfg[k]=null; gsSaveCfg(); gsRerender(); }
function gsReset(){ const k=_gsCfg.kind; _gsCfg=gsDefault(); _gsCfg.kind=k; gsSaveCfg(); gsRerender(); }
function gsMoreToggle(){ _gsMore=!_gsMore; if(_gsMore&&typeof dcLoadProviders==='function') dcLoadProviders().then(()=>{ if(_gsMore) gsRerender(); }); gsRerender(); }
async function gsStudioQuick(i){
  const name=GS_STUDIOS[i]; if(!name) return;
  try{
    const d=await tmdbFetch('search/company',{query:name,page:1}), rs=d.results||[], low=name.toLowerCase();
    const hit=rs.find(x=>String(x.name).toLowerCase()===low)||rs.find(x=>String(x.name).toLowerCase().indexOf(low)===0)||rs[0];
    if(!hit){ toast('“'+_tx(name)+'” TMDB’de bulunamadı','error'); return; }
    _gsCfg.studio={id:hit.id,name:hit.name}; gsSaveCfg(); gsRerender();
  }catch(e){ toast(_tx(tmdbErrMsg(e)),'error'); }
}
function gsSearch(kind,q){
  clearTimeout(_gsTimers[kind]); const box=document.getElementById('gsRes_'+kind); q=String(q||'').trim();
  if(q.length<2){ _gsRes[kind]=[]; if(box) box.innerHTML=''; return; }
  _gsTimers[kind]=setTimeout(async()=>{
    try{
      const d=await tmdbFetch(GS_SEARCH[kind].path,{query:q,page:1});
      _gsRes[kind]=(d.results||[]).slice(0,8);
      const b=document.getElementById('gsRes_'+kind); if(!b) return;
      b.innerHTML=_gsRes[kind].length?_gsRes[kind].map((x,i)=>{
        let sub='';
        if(kind==='studio') sub=x.origin_country||'';
        else if(kind==='person') sub=[({Acting:'Oyuncu',Directing:'Yönetmen',Writing:'Yazar',Production:'Yapımcı'})[x.known_for_department]||x.known_for_department||'',(x.known_for||[]).slice(0,2).map(k=>k.title||k.name).filter(Boolean).join(', ')].filter(Boolean).join(' · ');
        return `<button type="button" class="gs-resrow" onclick="gsPickRes('${kind}',${i})"><b>${_tx(x.name)}</b>${sub?`<small>${_tx(sub)}</small>`:''}</button>`;
      }).join(''):'<div class="gs-hint" style="padding:8px 4px;">Sonuç bulunamadı.</div>';
    }catch(e){ const b=document.getElementById('gsRes_'+kind); if(b) b.innerHTML=`<div class="gs-hint" style="padding:8px 4px;">${_tx(tmdbErrMsg(e))}</div>`; }
  },320);
}
function gsPickRes(kind,i){
  const x=(_gsRes[kind]||[])[i]; if(!x) return;
  _gsCfg[kind]={id:x.id,name:x.name};
  if(kind==='coll'&&_gsCfg.kind==='tv') _gsCfg.kind='movie';
  _gsRes[kind]=[]; gsSaveCfg(); gsRerender();
}

// ---------- kriter oluşturucu: arayüz ----------
function gsBuilderHTML(){
  const c=_gsCfg, pre=c.preset, cy=new Date().getFullYear();
  const pill=(on,js,l,t)=>`<button type="button" class="mv-filter-btn${on?' active':''}" onclick="${js}"${t?` title="${_tx(t)}"`:''}>${l}</button>`;
  const lbl=(t,h)=>`<div class="gm-lbl">${t}${h?` <span class="gs-hint">${h}</span>`:''}</div>`;
  const sel=(k,name)=>`<span class="gs-sel">${_tx(name)}<button type="button" onclick="gsClear('${k}')" aria-label="Kaldır">✕</button></span>`;
  const sbox=k=>`<div class="gs-sbox"><input class="inp" placeholder="${_tx(GS_SEARCH[k].ph)}" oninput="gsSearch('${k}',this.value)" aria-label="${_tx(GS_SEARCH[k].ph)}"><div class="gs-res" id="gsRes_${k}"></div></div>`;
  const trend=pre==='trend', special=!!(c.coll||c.person), dateless=GS_DATE_PRESETS.indexOf(pre)>=0;
  let h=`<div class="gs-head"><span class="gs-title">🌍 TMDB kriterleri</span><button type="button" class="gs-reset" onclick="gsReset()">↺ Sıfırla</button></div>`;
  h+=lbl('Ne oynansın?')+`<div class="gm-chips">${GS_KINDS.map(([k,l])=>pill(c.kind===k,`gsKindSet('${k}')`,l)).join('')}</div>`;
  h+=lbl('Seçki',GS_PRESET_HINT[pre]||'')+`<div class="gm-chips">${GS_PRESETS.map(([k,l])=>pill(pre===k,`gsPresetSet('${k}')`,l)).join('')}</div>`;
  if(!trend){
    if(special) h+=`<div class="gs-note">${c.coll?'📚 Seri seçili: yalnızca bu serinin filmleri gelir.':'🎭 Kişi seçili: yalnızca bu kişinin işleri gelir.'} Kategori, yıl, puan ve bilinirlik uygulanır; stüdyo, platform, ülke, dil, süre ve anahtar kelime uygulanmaz.</div>`;
    h+=lbl('Kategori','birden fazla seçebilirsin')+`<div class="gm-chips gs-small">${GS_GENRES.filter(g=>c.kind==='all'||(c.kind==='tv'?g.t.length:g.m.length)).map(g=>pill(c.genres.indexOf(g.k)>=0,`gsGenreToggle('${g.k}')`,_tx(g.l),(g.m.length&&g.t.length)?'':(g.m.length?'Yalnızca filmlerde':'Yalnızca dizilerde'))).join('')}</div>`;
    if(c.genres.length>1) h+=`<div class="gm-chips" style="margin-top:8px;">${pill(c.gmode==='or',"gsSet('gmode','or')",'Biri yeter')}${pill(c.gmode==='and',"gsSet('gmode','and')",'Hepsi birden')}</div>`;
    if(!dateless){
      const yp=[['Son 5 yıl',cy-4,cy],["2020'ler",2020,2029],["2010'lar",2010,2019],["2000'ler",2000,2009],["90'lar",1990,1999],["80'ler",1980,1989],["70'ler ve öncesi",1900,1979]];
      const isP=yp.some(x=>c.ymode==='range'&&+c.y1===x[1]&&+c.y2===x[2]);
      h+=lbl('Yıl')+`<div class="gm-chips gs-small">${pill(c.ymode==='any',"gsYearPick(0,0)",'Fark etmez')}${yp.map(([l,a,b])=>pill(c.ymode==='range'&&+c.y1===a&&+c.y2===b,`gsYearPick(${a},${b})`,l)).join('')}${pill(c.ymode==='year',"gsYearMode('year')",'Tek yıl')}${pill(c.ymode==='range'&&!isP,"gsYearMode('range')",'Aralık…')}</div>`;
      if(c.ymode==='year') h+=`<div class="gs-yin"><input class="inp" type="number" inputmode="numeric" min="1900" max="${cy+2}" placeholder="Yıl (örn. 2014)" value="${_tx(c.year)}" onchange="gsYearIn('year',this.value)"></div>`;
      else if(c.ymode==='range'&&!isP) h+=`<div class="gs-yin"><input class="inp" type="number" inputmode="numeric" min="1900" max="${cy+2}" placeholder="Başlangıç" value="${_tx(c.y1)}" onchange="gsYearIn('y1',this.value)"><span>–</span><input class="inp" type="number" inputmode="numeric" min="1900" max="${cy+2}" placeholder="Bitiş" value="${_tx(c.y2)}" onchange="gsYearIn('y2',this.value)"></div>`;
    }
    h+=`<div class="${special?'gs-off':''}">`+lbl('Stüdyo / yapım şirketi');
    h+=c.studio?`<div style="margin-bottom:8px;">${sel('studio',c.studio.name)}</div>`:`<div class="gm-chips gs-small">${GS_STUDIOS.map((n,i)=>pill(false,`gsStudioQuick(${i})`,_tx(n))).join('')}</div>`;
    h+=sbox('studio')+`</div>`;
  }
  h+=lbl('Seçim yöntemi',c.sort==='random'?'sonuçların rastgele sayfalarından':'')+`<div class="gm-chips gs-small">${GS_SORTS.filter(x=>!(x[0]==='box'&&c.kind==='tv')).map(([k,l])=>pill(c.sort===k,`gsSet('sort','${k}')`,l)).join('')}</div>`;
  if(!trend){
    h+=`<button type="button" class="gs-morebtn${_gsMore?' on':''}" onclick="gsMoreToggle()">${_gsMore?'▾':'▸'} Daha fazla kriter <small>platform · ülke · dil · puan · süre · anahtar kelime · seri · kişi</small></button>`;
    if(_gsMore){
      const pk=(typeof dc!=='undefined'&&dc.provIds&&typeof DC_PLAT_LABEL!=='undefined')?Object.keys(DC_PLAT_LABEL).filter(k=>dc.provIds[k]):[];
      h+=`<div class="gs-more"><div class="${special?'gs-off':''}">`;
      h+=lbl('Yayın platformu','Türkiye')+`<div class="gm-chips gs-small">${pk.length?pill(!c.prov,"gsSet('prov','')",'Fark etmez')+pk.map(k=>pill(c.prov===k,`gsSet('prov','${k}')`,`${(typeof MV_PLATFORM_ICONS!=='undefined'&&MV_PLATFORM_ICONS[k])||''} ${_tx(DC_PLAT_LABEL[k])}`)).join(''):'<span class="gs-hint">Platformlar yükleniyor…</span>'}</div>`;
      h+=lbl('Köken ülke')+`<div class="gm-chips gs-small">${pill(!c.country,"gsSet('country','')",'Fark etmez')}${GS_COUNTRIES.map(([k,l])=>pill(c.country===k,`gsSet('country','${k}')`,l)).join('')}</div>`;
      h+=lbl('Orijinal dil')+`<div class="gm-chips gs-small">${pill(!c.lang,"gsSet('lang','')",'Fark etmez')}${GS_LANGS.map(([k,l])=>pill(c.lang===k,`gsSet('lang','${k}')`,l)).join('')}</div>`;
      if(c.kind!=='tv') h+=lbl('Film süresi')+`<div class="gm-chips gs-small">${GS_RUNTIME.map(([k,l])=>pill(c.runtime===k,`gsSet('runtime','${k}')`,l)).join('')}</div>`;
      if(c.kind!=='movie'){
        h+=lbl('Dizi durumu')+`<div class="gm-chips gs-small">${GS_STATUS.map(([k,l])=>pill(c.status===k,`gsSet('status','${k}')`,l)).join('')}</div>`;
        h+=lbl('Dizi biçimi')+`<div class="gm-chips gs-small">${GS_TVTYPE.map(([k,l])=>pill(c.tvtype===k,`gsSet('tvtype','${k}')`,l)).join('')}</div>`;
      }
      h+=lbl('Anahtar kelime','konu, tema, uyarlama…')+(c.kw?`<div style="margin-bottom:8px;">${sel('kw',c.kw.name)}</div>`:'')+sbox('kw')+`</div>`;
      h+=lbl('Minimum puan','TMDB puanı')+`<div class="gm-chips gs-small">${GS_VOTES.map(([k,l])=>pill(+c.minVote===k,`gsSet('minVote',${k})`,l)).join('')}</div>`;
      h+=lbl('Bilinirlik','oy sayısına göre; düşürürsen ucra yapımlar da gelir')+`<div class="gm-chips gs-small">${GS_FAME.map(([k,l])=>pill(+c.fame===k,`gsSet('fame',${k})`,l)).join('')}</div>`;
      if(c.kind!=='tv') h+=lbl('Seri / koleksiyon','Harry Potter, Matrix, Mission: Impossible…')+(c.coll?`<div style="margin-bottom:8px;">${sel('coll',c.coll.name)}</div>`:'')+sbox('coll');
      h+=lbl('Kişi','oyuncu ya da yönetmen')+(c.person?`<div style="margin-bottom:8px;">${sel('person',c.person.name)}</div><div class="gm-chips">${pill(c.prole==='cast',"gsSet('prole','cast')",'🎭 Oyuncu olarak')}${pill(c.prole==='director',"gsSet('prole','director')",'🎬 Yönetmen olarak')}</div>`:'')+sbox('person');
      h+=`</div>`;
    }
  }
  h+=`<div class="gs-count" id="gsCount">⏳ Sayılıyor…</div><div class="gs-attr">Veriler TMDB’den gelir. Bu uygulama TMDB tarafından onaylanmış ya da sertifikalandırılmış değildir.</div>`;
  setTimeout(gsCountRun,40);
  return h;
}
async function gsCountRun(){
  const el=document.getElementById('gsCount'); if(!el) return;
  const my=++_gsCnt;
  try{
    const n=await gsCount(_gsCfg);
    if(my!==_gsCnt) return; const e2=document.getElementById('gsCount'); if(!e2) return;
    e2.classList.toggle('bad',!n);
    e2.innerHTML=n?`🌍 TMDB’de bu kriterlerle yaklaşık <b>${n.toLocaleString('tr-TR')}</b> yapım var.<div class="gs-sum">${_tx(gsLabel(_gsCfg))}</div>`:`😕 Bu kriterlerle sonuç yok. Birkaç kriteri gevşetmeyi dene.<div class="gs-sum">${_tx(gsLabel(_gsCfg))}</div>`;
  }catch(e){ if(my!==_gsCnt) return; const e2=document.getElementById('gsCount'); if(e2){ e2.classList.add('bad'); e2.textContent=tmdbErrMsg(e); } }
}
// kaynak seçici (Kendi listem / TMDB) — iki oyunda ortak
function gsSegHTML(cur,jsMine,jsTmdb){ return `<div class="gs-seg" role="tablist"><button type="button" class="${cur!=='tmdb'?'on':''}" onclick="${jsMine}">📚 Kendi listem</button><button type="button" class="${cur==='tmdb'?'on':''}" onclick="${jsTmdb}">🌍 TMDB’nin tamamı</button></div>`; }
// detay: kendi listenden ya da TMDB'den
function gmOpenItem(id){ id=String(id); const m=/^tm:([mt]):(\d+)$/.exec(id); if(m) tmdbOpenPreview(+m[2],m[1]==='t'?'tv':'movie'); else openMediaDetail(id); }

// ===== OYUNLAR: "Tahmin Oyunu" (şıklı) =====
// Poster (yakınlaşmış, zamanla uzaklaşır) / Özet (adı gizli) / Kadro (oyuncular hangi yapımda?) soruları.
// Biçimler: Klasik (sabit soru), Seri (ilk yanlışta biter), Zamana karşı (60 sn). Kaynak: kendi listem ya da TMDB'nin tamamı.
// Şıklar aynı havuzdan, aynı tür ve döneme yakın seçilir. Rekorlar S.games.guess içinde saklanır.
const GQ_MODES=[['classic','🎯','Klasik','Sabit sayıda soru. Hızlı bildikçe puan artar.'],['streak','🔥','Seri','İlk yanlışta biter. Kaç doğru yapabilirsin?'],['time','⏱️','Zamana karşı','60 saniye. Doğru puan getirir, yanlış −5 sn götürür.']];
const GQ_KINDS=[['poster','🖼️ Poster','Yakınlaşmış posteri tanı'],['ov','📖 Özet','Adı gizlenmiş konu özeti'],['cast','🎭 Kadro','Oyuncular hangi yapımda?']];
const GQ_QN=[5,10,15,20];
const GQ_T=20;               // klasik / seri: soru başına saniye
const GQ_TIME=60;            // zamana karşı: toplam saniye
const GQ_KEY='bobin_gqCfg';
let _gqCfg=(function(){
  const d={sk:'mine',src:'all',type:'all',mode:'classic',kinds:['poster','ov','cast'],qn:10};
  try{
    const o=JSON.parse(localStorage.getItem(GQ_KEY)||'null');
    if(o&&typeof o==='object'){
      if(o.sk==='tmdb'||o.sk==='mine') d.sk=o.sk;
      if(GM_SRC.some(x=>x[0]===o.src)) d.src=o.src;
      if(GM_TYPE.some(x=>x[0]===o.type)) d.type=o.type;
      if(GQ_MODES.some(x=>x[0]===o.mode)) d.mode=o.mode;
      if(Array.isArray(o.kinds)){ const k=o.kinds.filter(x=>GQ_KINDS.some(y=>y[0]===x)); if(k.length) d.kinds=k; }
      if(GQ_QN.indexOf(+o.qn)>=0) d.qn=+o.qn;
    }
  }catch(e){}
  return d;
})();
let GQ=null, _gqBusy=false;
function gqSaveCfg(){ try{ localStorage.setItem(GQ_KEY,JSON.stringify(_gqCfg)); }catch(e){} }
function gqSet(k,v){ _gqCfg[k]=v; gqSaveCfg(); renderGamesPage(); }
function gqKindToggle(k){ const a=_gqCfg.kinds, i=a.indexOf(k); if(i>=0){ if(a.length===1) return; a.splice(i,1); } else a.push(k); gqSaveCfg(); renderGamesPage(); }
function gqStop(){ if(!GQ) return; GQ.dead=true; clearTimeout(GQ.tm); clearInterval(GQ.tick); GQ=null; }
function gqIsView(){ return gmIsOpen()&&_gmView==='gq'&&!GQ; }

// ---------- havuz ve soru üretimi ----------
function gqPoolMine(){
  return (S.media||[]).filter(m=>{
    if(!m||!m.title) return false;
    if(_gqCfg.src==='done'&&['watching','completed','paused'].indexOf(m.status)<0) return false;
    if(_gqCfg.src==='plan'&&m.status!=='planned') return false;
    if(_gqCfg.type==='movie'&&isTvMedia(m)) return false;
    if(_gqCfg.type==='tv'&&!isTvMedia(m)) return false;
    return true;
  }).map(m=>{ const s=gmSnap(m); s.tmdbId=+(m.tmdbId||m.tmdbAutoId)||0; s.mt=isTvMedia(m)?'tv':'movie'; return s; });
}
function gqCan(it,kinds){
  return kinds.some(k=>k==='poster'?!!safeUrl(it.posterUrl):k==='ov'?!!(it.ov||it.tmdbId):!!it.tmdbId);
}
const gqNorm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
// şıklar: aynı tür, yakın yıl, aynı tür etiketi öne çıkar; biraz rastgelelik
function gqDistract(it,pool,n){
  const yr=+it.year||0, seen=new Set([gqNorm(it.title)]);
  const sc=pool.filter(p=>p.id!==it.id&&p.title).map(p=>({p,s:(!!p.tv===!!it.tv?0:60)+(yr&&+p.year?Math.min(40,Math.abs(yr-+p.year)):14)+(p.genre&&p.genre===it.genre?0:12)+Math.random()*14})).sort((a,b)=>a.s-b.s);
  const out=[];
  for(const x of sc){ const k=gqNorm(x.p.title); if(seen.has(k)) continue; seen.add(k); out.push(x.p); if(out.length===n) break; }
  return out;
}
// özetteki yapım adını (ve ayırt edici sözcüklerini) gizle
function gqMask(ov,title){
  let t=String(ov||'').replace(/\s+/g,' ').trim();
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const words=String(title||'').split(/[\s:·\-–—,.!?'’"“”()]+/).filter(w=>w.length>3);
  const pats=[String(title||'').trim()].concat(words).filter(Boolean).map(esc).sort((a,b)=>b.length-a.length);
  if(pats.length){
    try{ t=t.replace(new RegExp('(^|[^\\p{L}\\p{N}])('+pats.join('|')+')(?![\\p{L}\\p{N}])','giu'),(m,a,b)=>a+'▇'.repeat(Math.min(Math.max(3,b.length),8))); }catch(e){}
  }
  if(t.length>300){
    const cut=t.slice(0,300), p=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('! '),cut.lastIndexOf('? '));
    t=p>120?cut.slice(0,p+1):cut.slice(0,Math.max(cut.lastIndexOf(' '),120))+'…';
  }
  return t;
}
async function gqOverview(it){
  let d=await tmdbFetch(it.mt+'/'+it.tmdbId,{}), ov=d.overview||'';
  if(!ov){ try{ d=await tmdbFetch(it.mt+'/'+it.tmdbId,{language:'en-US'}); ov=d.overview||''; }catch(e){} }
  return _clean(ov);
}
async function gqCast(it){
  const d=await tmdbFetch(it.mt+'/'+it.tmdbId+'/credits',{});
  return (d.cast||[]).filter(c=>c&&c.name).slice(0,3).map(c=>({n:_clean(c.name),p:c.profile_path&&/^\/[\w.\-]+$/.test(c.profile_path)?'https://image.tmdb.org/t/p/w185'+c.profile_path:''}));
}
async function gqMake(g,it){
  for(const k of gmShuffle(g.kinds.slice())){
    if(g.dead) return null;
    let data=null;
    try{
      if(k==='poster'){
        if(!safeUrl(it.posterUrl)) continue;
        data={ox:25+Math.random()*50,oy:22+Math.random()*56};
      } else if(k==='ov'){
        let ov=it.ov||'';
        if(ov.length<40&&it.tmdbId){ ov=await gqOverview(it); it.ov=ov; }
        ov=gqMask(ov,it.title);
        if(ov.replace(/▇/g,'').length<40) continue;
        data={t:ov};
      } else {
        if(!it.tmdbId) continue;
        const cast=await gqCast(it); if(cast.length<2) continue;
        data={cast};
      }
    }catch(e){ continue; }
    const ds=gqDistract(it,g.pool,3); if(ds.length<3) return null;
    const opts=gmShuffle([it].concat(ds)).map(x=>({id:x.id,t:x.title}));
    return {k,it,data,opts,ans:opts.findIndex(o=>o.id===it.id)};
  }
  return null;
}
function gqPrep(g){
  return (async()=>{
    while(g.queue.length&&!g.dead){ const q=await gqMake(g,g.queue.shift()); if(q) return q; }
    return null;
  })();
}

// ---------- oyun akışı ----------
async function gqStart(sess){
  if(_gqBusy) return;
  if(!sess||!Array.isArray(sess.players)) sess=null;      // onclick olay nesnesi vb. gelirse tek kişilik oyun
  const cfg=Object.assign({},_gqCfg,{kinds:_gqCfg.kinds.slice()});
  if(sess) cfg.mode='classic';
  let pool;
  if(cfg.sk==='tmdb'){
    gqStop(); _gqBusy=true; renderGamesPage();
    try{
      const want=cfg.mode==='classic'?Math.max(40,cfg.qn*4):cfg.mode==='streak'?100:80;
      pool=(await gsGather(_gsCfg,want,{ov:true})).items.map(x=>Object.assign({tv:x.mt==='tv'},x));
    }catch(e){ _gqBusy=false; renderGamesPage(); toast(_tx(tmdbErrMsg(e)),'error'); return; }
    _gqBusy=false;
    if(!gqIsView()) return;                          // çekilirken sayfadan ayrıldı
  } else { gqStop(); pool=gqPoolMine(); }
  const cands=pool.filter(p=>gqCan(p,cfg.kinds));
  if(pool.length<5||cands.length<3){
    renderGamesPage();
    toast(cfg.sk==='tmdb'?'Bu kriterlerle yeterli içerik bulunamadı. Kriterleri biraz gevşet.':'Oynamak için havuzda en az 5 içerik olmalı','error');
    return;
  }
  let lim=0;
  if(sess){ lim=mpQ(sess,Math.min(cfg.qn,cands.length)); if(!lim){ renderGamesPage(); toast('Bu havuzda '+sess.n+' oyuncu için yeterli soru çıkmıyor','error'); return; } sess.s=-1; }
  gqStop();
  const g=GQ={phase:'play',mode:cfg.mode,kinds:cfg.kinds,sk:cfg.sk,pool,queue:gmShuffle(cands.slice()),limit:sess?lim:(cfg.mode==='classic'?Math.min(cfg.qn,cands.length):99999),
    n:0,score:0,correct:0,wrong:0,streak:0,best:0,jokers:sess?0:(cfg.mode==='classic'?3:cfg.mode==='streak'?2:0),log:[],mp:sess,pos:null,hand:false,round:[],q:null,answered:false,usedJ:false,t0:0,tm:null,tick:null,pend:null,endsAt:0,dead:false,exh:false,rec:false,sum:null};
  gtTop(); gqNext(g);
}
async function gqNext(g){
  if(GQ!==g||g.dead||g.phase!=='play') return;
  if(g.mp){
    const pos=mpStep(g.mp);
    if(!pos){ gqFinish(g); return; }
    g.pos=pos;
    if(!pos.first){ g.answered=false; g.hand=true; renderGamesPage(); gtTop(); return; }   // aynı soru, sıradaki oyuncu
  } else if(g.n>=g.limit){ gqFinish(g); return; }
  if(g.mode==='time'&&g.n>0&&Date.now()>=g.endsAt){ gqFinish(g); return; }
  if(g.n===0){ g.q=null; renderGamesPage(); }
  const q=await (g.pend||gqPrep(g)); g.pend=null;
  if(GQ!==g||g.dead||g.phase!=='play') return;
  if(!q){ gqFinish(g,true); return; }
  g.q=q; g.n++; g.answered=false; g.usedJ=false; g.t0=Date.now();
  if(g.mp){ g.round=[]; g.hand=true; }
  if(g.mode==='time'&&g.n===1){ g.endsAt=g.t0+GQ_TIME*1000; gqTickStart(g); }
  renderGamesPage();
  if(g.n<g.limit) g.pend=gqPrep(g);                  // sıradaki soruyu arka planda hazırla
}
function gqTickStart(g){
  clearInterval(g.tick);
  const upd=()=>{
    if(GQ!==g||g.phase!=='play'){ clearInterval(g.tick); return; }
    const left=Math.max(0,g.endsAt-Date.now());
    const c=document.getElementById('gqClock'); if(c) c.textContent=Math.ceil(left/1000)+' sn';
    const b=document.getElementById('gqTB'); if(b) b.style.transform='scaleX('+Math.min(1,left/(GQ_TIME*1000))+')';
    if(left<=0) gqFinish(g);
  };
  upd(); g.tick=setInterval(upd,250);
}
// soru ekrana basıldıktan sonra: yakınlaşma / süre çubuğu animasyonu ve zaman aşımı
function gqAfter(){
  const g=GQ; if(!g||g.phase!=='play'||!g.q||g.answered||g.hand) return;
  if(g.mode==='time'){ if(g.n>=1&&!g.tick) gqTickStart(g); return; }
  const z=document.getElementById('gqZ'), b=document.getElementById('gqTB'), ms=GQ_T*1000;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(GQ!==g||g.answered) return;
    if(z){ z.style.transition='transform '+(ms*0.85/1000)+'s linear'; z.style.transform='scale(1)'; }
    if(b){ b.style.transition='transform '+(ms/1000)+'s linear'; b.style.transform='scaleX(0)'; }
  }));
  clearTimeout(g.tm); g.tm=setTimeout(()=>gqAnswer(-1),ms);
}
function gqAnswer(i){
  const g=GQ; if(!g||g.phase!=='play'||!g.q||g.answered||g.hand) return;
  g.answered=true; clearTimeout(g.tm);
  const q=g.q, ms=Date.now()-g.t0, ok=i===q.ans, timeout=i<0;
  let pts=0;
  const P=g.mp?g.mp.players[g.pos.pi]:g, hide=!!g.mp&&g.mp.mode==='all'&&!g.pos.last;   // çok oyunculuda puan oyuncuya yazılır
  if(ok){
    P.correct++; P.streak++; P.best=Math.max(P.best,P.streak);
    if(g.mode==='time') pts=100+10*Math.min(P.streak-1,10);
    else {
      const rem=Math.max(0,GQ_T*1000-ms)/(GQ_T*1000);
      pts=Math.round((100+100*rem)*(g.usedJ?0.5:1));
      if(g.mode==='streak') pts+=10*Math.min(P.streak-1,10);
    }
    P.score+=pts;
  } else { P.wrong++; P.streak=0; if(g.mode==='time') g.endsAt-=5000; }
  if(g.mp){ P.n++; P.ms+=ms; g.round.push({color:P.color,emoji:P.emoji,name:P.name,ok,pts,timeout}); mpSync(g.mp,g.pos); }
  g.log.push({id:q.it.id,title:q.it.title,posterUrl:q.it.posterUrl,color:q.it.color,emoji:q.it.emoji,tv:q.it.tv,year:q.it.year,k:q.k,ok,timeout,pts,ms,pick:i>=0&&q.opts[i]?q.opts[i].t:'',pi:g.mp?g.pos.pi:0});
  // arayüz geri bildirimi
  document.querySelectorAll('#gamesPageBody .gq-opt').forEach((b,j)=>{ b.disabled=true; b.classList.remove('off'); b.classList.add(hide?(j===i?'sel':'dim'):(j===q.ans?'ok':j===i?'bad':'dim')); });
  const z=document.getElementById('gqZ'); if(z){ z.style.transition='transform .4s ease-out'; z.style.transform='scale(1)'; }
  const tb=document.getElementById('gqTB');
  if(tb&&g.mode!=='time'){ tb.style.transition='none'; tb.style.transform='scaleX('+Math.max(0,1-ms/(GQ_T*1000))+')'; }
  const rev=document.getElementById('gqRev');
  if(rev) rev.innerHTML=(ok?'✅':timeout?'⏰ Süre doldu ·':'❌')+' <b>'+_tx(q.it.title)+'</b>'+(q.it.year?' · '+_tx(q.it.year):'')+(ok?` <span class="gq-pts">+${pts}</span>`:(g.mode==='time'?' <span class="gq-pts bad">−5 sn</span>':''));
  const sc=document.getElementById('gqSub'); if(sc) sc.innerHTML=gqSubHTML(g);
  if(g.mp){ if(rev) rev.innerHTML=hide?'🔒 <b>Cevabın kaydedildi</b> · cihazı sıradaki oyuncuya ver':rev.innerHTML+(g.mp.mode==='all'?mpRoundHTML(g.round):''); mpBarRefresh(g.mp,g.pos.pi); }
  const tt=document.getElementById('gqTitle'); if(tt) tt.textContent='🔥 SERİ '+g.streak;
  try{ if(navigator.vibrate) navigator.vibrate(hide?10:(ok?12:[30,40,30])); }catch(e){}
  const wait=g.mp?(hide?700:(g.mp.mode==='all'?2800:(ok?900:1800))):(g.mode==='time'?(ok?420:950):(ok?900:1800));
  setTimeout(()=>{ if(GQ!==g||g.phase!=='play') return; if(g.mode==='streak'&&!ok) gqFinish(g); else gqNext(g); },wait);
}
function gqJoker(){
  const g=GQ; if(!g||g.phase!=='play'||!g.q||g.answered||g.usedJ||g.jokers<=0) return;
  g.usedJ=true; g.jokers--;
  const off=gmShuffle([0,1,2,3].filter(j=>j!==g.q.ans)).slice(0,2);
  const opts=document.querySelectorAll('#gamesPageBody .gq-opt');
  off.forEach(j=>{ if(opts[j]){ opts[j].classList.add('off'); opts[j].disabled=true; } });
  const jb=document.getElementById('gqJoker'); if(jb){ jb.disabled=true; jb.innerHTML='🃏 50:50 · '+g.jokers; }
}
function gqGo(){ const g=GQ; if(!g||!g.mp||!g.hand||g.phase!=='play'||!g.q) return; g.hand=false; g.t0=Date.now(); renderGamesPage(); gtTop(); }
function gqMpOpen(){
  if(_gqBusy) return;
  if(_gqCfg.sk!=='tmdb'){ const p=gqPoolMine(), c=p.filter(x=>gqCan(x,_gqCfg.kinds)).length; if(p.length<5||c<3){ toast('Oynamak için havuzda en az 5 içerik olmalı','error'); return; } }
  mpOpenSetup('gq');
}
function gqQuit(){
  const g=GQ; if(!g) return;
  if(g.phase==='play'&&g.log.length) gqFinish(g); else { gqStop(); renderGamesPage(); gtTop(); }
}
function gqExit(){ gqStop(); renderGamesPage(); gtTop(); }
function gqFinish(g,exh){
  if(GQ!==g||g.phase==='result') return;
  clearTimeout(g.tm); clearInterval(g.tick); g.pend=null;
  g.phase='result'; g.exh=!!exh;
  if(g.mp){ g.sum={mode:'classic',sk:g.sk,score:0,correct:0,total:g.log.length,best:0}; g.rec=false; mpFinish(g.mp); renderGamesPage(); gtTop(); return; }
  g.sum={mode:g.mode,sk:g.sk,score:g.score,correct:g.correct,total:g.log.length,best:g.best};
  g.rec=g.log.length?gqSave(g.sum):false;
  renderGamesPage(); gtTop();
}
function gqSave(sum){
  S.games=S.games||{}; const g=S.games.guess=S.games.guess||{best:{},hist:[]};
  if(!g.best||typeof g.best!=='object') g.best={}; if(!Array.isArray(g.hist)) g.hist=[];
  const prev=g.best[sum.mode]; let rec=false;
  const better=sum.mode==='classic'?(!prev||sum.score>prev.score):(!prev||sum.correct>prev.correct||(sum.correct===prev.correct&&sum.score>prev.score));
  if(sum.score>0&&better){ g.best[sum.mode]={score:sum.score,correct:sum.correct,total:sum.total,at:Date.now()}; rec=true; }
  g.hist.unshift({at:Date.now(),mode:sum.mode,sk:sum.sk,score:sum.score,correct:sum.correct,total:sum.total});
  if(g.hist.length>10) g.hist.length=10;
  saveS(); return rec;
}

// ---------- arayüz ----------
const gqNum=n=>(+n||0).toLocaleString('tr-TR');
function gqBest(){ return (S.games&&S.games.guess&&S.games.guess.best)||{}; }
function gqSetupHTML(){
  const tm=_gqCfg.sk==='tmdb', G=(S.games&&S.games.guess)||{}, best=gqBest();
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(45,194,180,.2),rgba(45,194,180,.04));border-color:rgba(45,194,180,.38);"><div class="gm-hero-ico">🎯</div><div><h2>Tahmin Oyunu</h2><p>Posteri, özeti ya da oyuncuları gör; dört şıktan doğru yapımı bul. Ne kadar hızlı bilirsen o kadar çok puan alırsın. Havuz kendi listen ya da TMDB’nin tamamı olabilir.</p></div></div>`;
  const seg=gsSegHTML(_gqCfg.sk,"gqSet('sk','mine')","gqSet('sk','tmdb')");
  const kinds=GQ_KINDS.map(([k,l,d])=>`<button type="button" class="gq-kind${_gqCfg.kinds.indexOf(k)>=0?' on':''}" onclick="gqKindToggle('${k}')"><b>${l}</b><small>${d}</small></button>`).join('');
  const modes=GQ_MODES.map(([k,ic,l,d])=>`<button type="button" class="gq-mode${_gqCfg.mode===k?' on':''}" onclick="gqSet('mode','${k}')"><span>${ic}</span><b>${l}</b><small>${d}</small></button>`).join('');
  const qn=_gqCfg.mode==='classic'?`<div class="gm-lbl">Soru sayısı</div><div class="gm-chips">${GQ_QN.map(n=>`<button type="button" class="mv-filter-btn${_gqCfg.qn===n?' active':''}" onclick="gqSet('qn',${n})">${n}</button>`).join('')}</div>`:'';
  const rule={classic:`Her soruda ${GQ_T} sn · 3 joker (50:50)`,streak:`Her soruda ${GQ_T} sn · 2 joker (50:50) · ilk yanlışta biter`,time:`Toplam ${GQ_TIME} sn · yanlış cevap −5 sn · joker yok`}[_gqCfg.mode];
  let pool='', ready=true;
  if(tm){
    pool=`<div class="gs-panel">${gsBuilderHTML()}</div><div class="gm-info-line">TMDB’den kriterlere uyan içerikler ${_gsCfg.sort==='random'?'rastgele çekilir':'sıralamadan alınır'}. Şıklar da bu havuzdan geldiği için birbirine benzer olur. “Tekrar Oyna”da yeni sorular gelir.</div>`;
  } else {
    const p=gqPoolMine(), c=p.filter(x=>gqCan(x,_gqCfg.kinds)).length; ready=p.length>=5&&c>=3;
    const chips=(arr,key)=>arr.map(([k,l])=>`<button type="button" class="mv-filter-btn${_gqCfg[key]===k?' active':''}" onclick="gqSet('${key}','${k}')">${l}</button>`).join('');
    pool=`<div class="gm-lbl">Havuz</div><div class="gm-chips">${chips(GM_SRC,'src')}</div><div class="gm-lbl">Tür</div><div class="gm-chips">${chips(GM_TYPE,'type')}</div>
      <div class="gm-info-line">${ready?`Havuzda <b style="color:var(--text);">${p.length}</b> içerik var, <b style="color:var(--text);">${c}</b> tanesinden soru sorulabilir. Özet ve Kadro soruları için içeriğin TMDB bağlantısı olmalı; olmayanlara poster sorusu sorulur.`:`Bu havuzda ${p.length} içerik var (${c} tanesinden soru çıkabiliyor). Oynamak için en az 5 içerik gerekir. Havuzu genişlet ya da 🌍 TMDB’yi dene.`}</div>`;
  }
  const recs=`<div class="cdp-sec">🏅 Rekorların</div><div class="gq-recs">
    <div class="gq-rec"><b>${best.classic?gqNum(best.classic.score):'—'}</b><small>🎯 Klasik skoru</small></div>
    <div class="gq-rec"><b>${best.streak?best.streak.correct:'—'}</b><small>🔥 En uzun seri</small></div>
    <div class="gq-rec"><b>${best.time?best.time.correct:'—'}</b><small>⏱️ 60 sn’de doğru</small></div></div>`;
  const hist=(G.hist||[]).slice(0,5).map(h=>{
    const m=GQ_MODES.find(x=>x[0]===h.mode)||GQ_MODES[0], d=new Date(h.at).toLocaleDateString('tr-TR',{day:'numeric',month:'short'});
    return `<div class="gq-hrow"><span>${m[1]} ${m[2]}</span><b>${gqNum(h.score)}</b><small>${h.correct}/${h.total} doğru · ${h.sk==='tmdb'?'🌍 TMDB':'📚 Listem'} · ${d}</small></div>`;
  }).join('');
  return `${hero}${seg}${pool}
    <div class="gm-lbl">Soru türleri <span style="font-weight:500;color:var(--text3)">· en az biri açık kalır</span></div><div class="gq-kinds">${kinds}</div>
    <div class="gm-lbl">Oyun biçimi</div><div class="gq-modes">${modes}</div>${qn}
    <div class="gm-info-line" style="margin-bottom:12px;">${rule}</div>
    <button class="btn btn-p gm-start" ${(ready&&!_gqBusy)?'':'disabled'} onclick="gqStart()">${_gqBusy?'⏳ TMDB’den çekiliyor…':'🏁 Oyunu Başlat'}</button>
    <button class="btn btn-g qz-review" ${(ready&&!_gqBusy)?'':'disabled'} onclick="gqMpOpen()">👥 Arkadaşlarla Oyna · 2–${MP_MAX} kişi</button>
    <button class="btn btn-g qz-review" ${(ready&&!_gqBusy)?'':'disabled'} onclick="rmCreate('gq')">🌐 Canlı Oda Kur · herkes kendi cihazından</button>
    ${recs}${hist?`<div class="cdp-sec">Son oyunların</div><div class="gq-hist">${hist}</div>`:''}`;
}
function gqSubHTML(g){
  if(g.mp&&g.pos){ const P=g.mp.players[g.pos.pi]; return `${P.emoji} <b>${_tx(P.name)}</b> cevaplıyor`; }
  if(g.mode==='streak') return `Skor <b>${gqNum(g.score)}</b> · Seri <b>${g.streak}</b> · En iyi <b>${g.best}</b>`;
  return `Skor <b>${gqNum(g.score)}</b> · Doğru <b>${g.correct}</b>${g.wrong?' · Yanlış <b>'+g.wrong+'</b>':''}`;
}
// soru sahnesi (poster/özet/kadro) + soru metni; tek kişilik, aynı cihazlı ve canlı oda aynı çizimi kullanır
function gqStageHTML(q,mt,full){
  const it=q.it, tv=!!it.tv, chip=`<span class="gq-chip">${tv?'📺 DİZİ':'🎬 FİLM'}</span>`;
  let stage, prompt;
  if(q.k==='poster'){
    const d=q.data, s0=full?1:(mt?2.4:4.2), img=mvPosterImg(it.posterUrl,'w500',true);
    stage=`<div class="gq-poster" style="background:linear-gradient(160deg,${it.color}88,#000);"><div class="gq-pz" id="gqZ" style="transform:scale(${s0});transform-origin:${d.ox.toFixed(1)}% ${d.oy.toFixed(1)}%;">${img}</div>${chip}</div>`;
    prompt='Bu poster hangi yapıma ait?';
  } else if(q.k==='ov'){
    stage=`<div class="gq-ov">${chip}<p>“${_tx(q.data.t)}”</p></div>`;
    prompt='Bu özet hangi yapıma ait?';
  } else {
    stage=`<div class="gq-castbox">${chip}<div class="gq-cast">${q.data.cast.map(c=>`<div class="gq-actor"><div class="ph">${c.p?`<img src="${_tx(safeUrl(c.p))}" alt="" loading="eager" onerror="this.remove()">`:''}<span>${_tx((c.n||'?').charAt(0).toUpperCase())}</span></div><div class="nm">${_tx(c.n)}</div></div>`).join('')}</div></div>`;
    prompt=`Bu oyuncular hangi ${tv?'dizide':'filmde'} birlikte oynadı?`;
  }
  return {stage,prompt};
}
function gqPlayHTML(){
  const g=GQ;
  if(!g.q) return `<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">🎬</div>Sorular hazırlanıyor…</div></div>`;
  const q=g.q, it=q.it, tv=!!it.tv, mt=g.mode==='time';
  const left=mt?Math.max(0,g.endsAt-Date.now()):0;
  const title=g.mode==='classic'?`<div class="gm-round">SORU ${g.n} / ${g.limit}</div>`:g.mode==='streak'?`<div class="gm-round" id="gqTitle">🔥 SERİ ${g.streak}</div>`:`<div class="gm-round">⏱️ <span id="gqClock">${Math.ceil(left/1000)} sn</span></div>`;
  const joker=(g.mode==='time'||g.mp)?'':`<button class="mv-hbtn" id="gqJoker" ${(g.jokers<=0||g.usedJ)?'disabled':''} onclick="gqJoker()">🃏 50:50 · ${g.jokers}</button>`;
  const bar=mt?`<div class="gq-tbar"><i id="gqTB" class="gq-tb-time" style="transform:scaleX(${Math.min(1,left/(GQ_TIME*1000))})"></i></div>`:`<div class="gq-tbar"><i id="gqTB" style="transform:scaleX(1)"></i></div>`;
  const sp=gqStageHTML(q,mt), stage=sp.stage, prompt=sp.prompt;
  const opts=q.opts.map((o,i)=>`<button type="button" class="gq-opt" onclick="gqAnswer(${i})"><kbd>${i+1}</kbd><span>${_tx(o.t)}</span></button>`).join('');
  return `<div class="gq-wrap"><div class="gm-top"><div>${title}<div class="gm-count" id="gqSub">${gqSubHTML(g)}</div></div><div class="gm-tools">${joker}<button class="mv-hbtn" onclick="gqQuit()">✕ Bitir</button></div></div>
    ${g.mp?mpBarHTML(g.mp,g.pos.pi):''}${bar}${stage}<div class="gq-rev" id="gqRev"></div><div class="gq-q">${prompt}</div><div class="gq-opts">${opts}</div>
    <div class="gm-hint">Bir şıkka dokun<span class="gq-kh"> ya da 1–4 tuşlarını kullan${(g.mode==='time'||g.mp)?'':' · J: joker'}</span></div></div>`;
}
function gqResultHTML(){
  const g=GQ, s=g.sum, acc=s.total?Math.round(s.correct/s.total*100):0;
  const avg=g.log.length?g.log.reduce((a,b)=>a+b.ms,0)/g.log.length/1000:0;
  const m=GQ_MODES.find(x=>x[0]===g.mode)||GQ_MODES[0];
  const msg=g.exh&&g.mode!=='classic'?'🏆 Havuzdaki tüm soruları bitirdin!':acc>=90?'Tam bir sinema delisi! 🎬':acc>=70?'Harika gidiyorsun! 🍿':acc>=40?'Fena değil, devam! 👍':'Biraz daha film izlemeli 😄';
  const rows=g.log.map((r,i)=>{
    const img=r.posterUrl?mvPosterImg(r.posterUrl,'w92',false):'';
    const kn=(GQ_KINDS.find(x=>x[0]===r.k)||GQ_KINDS[0])[1];
    const note=r.ok?`<span class="gq-pts">+${r.pts}</span>`:(r.timeout?'<span class="gq-pts bad">Süre doldu</span>':`<span class="gq-pts bad">${_tx(r.pick)}</span>`);
    return `<div class="gm-rrow gq-rrow ${r.ok?'ok':'bad'}" style="--cd-acc:${r.color};" onclick="gmOpenItem('${String(r.id).replace(/'/g,'')}')"><div class="gm-rn">${r.ok?'✓':'✗'}</div><div class="cdp-rposter">${img||r.emoji}</div><div class="cdp-rinfo"><div class="cdp-rname">${_tx(r.title)}</div><div class="cdp-rmeta">${g.mp&&g.mp.players[r.pi]?g.mp.players[r.pi].emoji+' '+_tx(g.mp.players[r.pi].name)+' · ':''}${kn}${r.year?' · '+_tx(r.year):''} · ${(r.ms/1000).toFixed(1)} sn</div></div><div class="gq-rnote">${note}</div></div>`;
  }).join('');
  if(g.mp) return mpResultHTML(g.mp,{head:'🎯 TAHMİN OYUNU',exit:'gqExit()',exitLabel:'⚙️ Ayarları Değiştir',extra:rows?`<div class="cdp-sec" style="align-self:flex-start;">Soruların</div><div class="gm-rank">${rows}</div>`:''});
  return `<div class="gm-result gq-resbox"><div class="gm-crown">${m[1]} ${m[2].toUpperCase()}</div>
    <div class="gq-bignum">${gqNum(s.score)}</div><div class="gq-bigl">puan${g.rec?' · <b class="gq-newrec">🏅 YENİ REKOR</b>':''}</div>
    <div class="gq-msg">${msg}</div>
    <div class="gq-stats"><div><b>${s.correct}/${s.total}</b><small>Doğru</small></div><div><b>%${acc}</b><small>İsabet</small></div><div><b>${s.best}</b><small>En uzun seri</small></div><div><b>${avg.toFixed(1)}</b><small>Ort. süre (sn)</small></div></div>
    <div class="gm-actions"><button class="btn btn-p" onclick="gqStart()">🔁 Tekrar Oyna</button><button class="btn btn-g" onclick="gqExit()">⚙️ Ayarları Değiştir</button></div>
    ${rows?`<div class="cdp-sec" style="align-self:flex-start;">Soruların</div><div class="gm-rank">${rows}</div>`:''}</div>`;
}
document.addEventListener('keydown',e=>{
  if(!gmIsOpen()||_gmView!=='gq'||!GQ||GQ.phase!=='play'||!GQ.q) return;
  if(document.querySelector('.mov.open')) return;
  const t=e.target; if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  if(/^[1-4]$/.test(e.key)){ e.preventDefault(); gqAnswer(+e.key-1); }
  else if(e.key==='j'||e.key==='J'){ gqJoker(); }
});

// ===== OYUNLAR: "Bilgi Yarışması" (evren paketleri, kendi soruların) =====

// ===== OYUNLAR: "Bilgi Yarışması" (paket tabanlı) =====
// Paket = bir evren/konu. Soru türleri: 'mc' (4 şıklı), 'tf' (Doğru/Yanlış), 'txt' (yazarak cevap).
// Veri: S.games.quiz = {packs:[...], seeded:bool}. Paket: {id,name,emoji,color,desc,cover,ranks[5],qs[],best{},wrong[],plays,sid?}
// Soru: {id,type,t,a,w[],alt[],d(1-3),cat,img,exp}
const QZ_STARTERS=[
{sid:'mcu',name:'Marvel Sinematik Evreni',emoji:'🦸',color:'#e5484d',desc:'Avengers, Thanos, Wakanda… MCU hakkında ne kadar bilgilisin?',ranks:['Sivil','Ajan','Avenger','Yüce Büyücü','Evren Efendisi'],qs:[
['mc','Iron Man’in gerçek adı nedir?','Tony Stark',['Steve Rogers','Bruce Banner','Peter Parker'],1,'Karakterler','Tony Stark’ı Robert Downey Jr. canlandırır. Iron Man (2008), MCU’nun ilk filmidir.'],
['mc','MCU’nun ilk filmi hangisidir?','Iron Man',['The Incredible Hulk','Thor','Captain America: The First Avenger'],1,'Filmler','Iron Man 2008’de vizyona girdi ve koca evrenin başlangıcı oldu.'],
['tf','Thor’un çekici Mjölnir’dir.',true,[],1,'Karakterler','Mjölnir, Thor’un efsanevi çekicidir. Thor: Ragnarok’ta Hela tarafından parçalanır.'],
['tf','Hulk öfkelendiğinde mor renge döner.',false,[],1,'Karakterler','Hulk yeşildir. Mor renk ise Thanos ile akla gelir.'],
['mc','Spider-Man’in meşhur sözü hangisidir?','Büyük güç, büyük sorumluluk getirir',['Ne kadar güç, o kadar düşman','Gücün bedeli yalnızlıktır','Önce kendini koru'],1,'Karakterler','Bu söz, Spider-Man hikâyesinin temel fikridir.'],
['mc','Avengers: Endgame hangi yıl vizyona girdi?','2019',['2018','2020','2017'],2,'Filmler','Endgame, Nisan 2019’da vizyona girdi ve Infinity Saga’yı kapattı.'],
['mc','Thanos’un Sonsuzluk Eldiveni’nde kaç Sonsuzluk Taşı bulunur?','6',['5','7','4'],2,'Karakterler','Güç, Uzay, Gerçeklik, Ruh, Zaman ve Zihin taşları.'],
['txt','Yıldız Lordları ekibindeki, tek cümleyle konuşan ağaç karakterinin adı nedir?','Groot',['I am Groot'],2,'Karakterler','Groot’un tek cümlesi “I am Groot”tur. Sesini Vin Diesel verir.'],
['mc','Black Panther’in ülkesi hangisidir?','Wakanda',['Latveria','Sokovia','Genosha'],2,'Evren','Wakanda, kurgusal bir Afrika ülkesidir ve vibranyum madeniyle bilinir.'],
['mc','Captain America’yı (Steve Rogers) canlandıran oyuncu kimdir?','Chris Evans',['Chris Hemsworth','Chris Pratt','Chris Pine'],2,'Oyuncular','Dört Chris: Evans (Captain America), Hemsworth (Thor), Pratt (Star-Lord). Pine ise Wonder Woman’daki Steve Trevor’dır.'],
['mc','Thanos’u canlandıran oyuncu kimdir?','Josh Brolin',['Mads Mikkelsen','Idris Elba','Jon Favreau'],2,'Oyuncular','Brolin, Thanos’u hareket yakalama ile canlandırdı.'],
['tf','Stan Lee, MCU filmlerinin çoğunda kısa bir konuk rolle (cameo) yer almıştır.',true,[],2,'Sahne arkası','Marvel’ın efsanevi yazarı Stan Lee’nin cameo’ları, evrenin bir geleneği haline geldi.'],
['mc','Thanos’un parmaklarını şıklatıp evrenin yarısını yok ettiği film hangisidir?','Avengers: Infinity War',['Avengers: Endgame','Avengers: Age of Ultron','Captain America: Civil War'],2,'Filmler','“Snap” sahnesi, Infinity War’un (2018) sonunda yaşanır.'],
['mc','Avengers (2012) filminde Chitauri istilası hangi şehre yapılır?','New York',['Los Angeles','Chicago','Washington'],2,'Filmler','Final savaşı Manhattan’da geçer.'],
['mc','Thanos’un evlatlık kızı olan ve Nebula’nın kız kardeşi sayılan karakter kimdir?','Gamora',['Mantis','Valkyrie','Okoye'],2,'Karakterler','Gamora’yı Zoe Saldaña, Nebula’yı Karen Gillan canlandırır.'],
['txt','Hawkeye’ın gerçek adı nedir? (Ad Soyad)','Clint Barton',['Clinton Barton','Clint Francis Barton'],3,'Karakterler','Clint Barton’ı Jeremy Renner canlandırır.'],
['mc','Doktor Strange’in sahip olduğu unvan nedir?','Yüce Büyücü',['Büyük Rahip','Kutsal Muhafız','Gizem Efendisi'],3,'Karakterler','Orijinalinde “Sorcerer Supreme” unvanıdır.'],
['mc','MCU’daki “Infinity Saga” kaç filmden oluşur?','23',['19','27','15'],3,'Evren','Infinity Saga, Iron Man’den Spider-Man: Far From Home’a kadar 23 filmdir.'],
['tf','Avengers: Endgame, vizyon döneminde Avatar’ın dünya çapındaki gişe rekorunu geçmiştir.',true,[],3,'Filmler','Rekor sonradan Avatar’ın yeniden gösterimleriyle tekrar el değiştirdi.']
]},
{sid:'hp',name:'Harry Potter Evreni',emoji:'🧙',color:'#7c6cf0',desc:'Hogwarts’tan Hortkuluklara… Büyücülük dünyasına ne kadar hâkimsin?',ranks:['Muggle','Birinci Sınıf','Prefect','Büyücü','Hogwarts Müdürü'],qs:[
['mc','Harry Potter’ın alnındaki yara izi hangi şekildedir?','Şimşek',['Yıldız','Daire','Ok'],1,'Karakterler','Yara izi, Voldemort’un ölümcül lanetinden kalmıştır.'],
['mc','Harry Potter serisinde Harry’yi canlandıran oyuncu kimdir?','Daniel Radcliffe',['Rupert Grint','Tom Felton','Elijah Wood'],1,'Oyuncular','Radcliffe, serinin sekiz filminin tamamında Harry’yi oynadı.'],
['tf','Harry Potter, Gryffindor evindedir.',true,[],1,'Hogwarts','Harry’nin yanı sıra Ron ve Hermione de Gryffindor’dadır.'],
['mc','Harry’nin en yakın iki arkadaşı kimdir?','Ron Weasley ve Hermione Granger',['Draco Malfoy ve Neville Longbottom','Luna Lovegood ve Ginny Weasley','Fred ve George Weasley'],1,'Karakterler','Üçlü, ilk kitaptan son kitaba kadar birlikte hareket eder.'],
['mc','Harry Potter serisi kaç kitaptan oluşur?','7',['6','8','9'],1,'Kitaplar','Filmler ise son kitabın ikiye bölünmesiyle 8 tanedir.'],
['mc','Hogwarts’ın dört evinden hangisinin sembolü yılandır?','Slytherin',['Ravenclaw','Hufflepuff','Gryffindor'],1,'Hogwarts','Slytherin’in renkleri yeşil ve gümüştür.'],
['mc','Hogwarts Ekspresi hangi perondan kalkar?','9¾',['7½','10','13'],1,'Hogwarts','Platform, King’s Cross İstasyonu’nda 9. ve 10. peronlar arasındaki duvardan geçilerek bulunur.'],
['mc','Harry’nin baykuşunun adı nedir?','Hedwig',['Errol','Pigwidgeon','Fawkes'],2,'Karakterler','Hedwig’i Harry, Hagrid’den 11. yaş günü hediyesi olarak alır.'],
['mc','Harry Potter’ın doğum günü hangi tarihtir?','31 Temmuz',['1 Eylül','31 Ekim','25 Aralık'],2,'Karakterler','Aynı gün, serinin yazarı J.K. Rowling’in de doğum günüdür.'],
['mc','Quidditch’te yakalanınca 150 puan getiren ve maçı bitiren top hangisidir?','Altın Snitch',['Quaffle','Bludger','Gümüş Kanat'],2,'Quidditch','Snitch’i yakalayan takım 150 puan alır ve maç sona erer.'],
['txt','Nesneleri havaya uçurmak için kullanılan büyünün adı nedir?','Wingardium Leviosa',['Leviosa'],2,'Büyüler','Hermione, Ron’a ilk filmde “Levi-O-sa” demesi gerektiğini hatırlatır.'],
['mc','Voldemort’un ruhunu parçalayıp sakladığı nesnelere ne ad verilir?','Hortkuluk',['Ölüm Yadigârı','Kehanet Küresi','Zaman Döndürücü'],2,'Büyüler','Voldemort, ruhunu bölerek ölümsüzlüğe ulaşmaya çalışmıştır.'],
['tf','Severus Snape, Slytherin evinin başkanıdır.',true,[],2,'Karakterler','Snape aynı zamanda Hogwarts’ın İksir dersi öğretmenidir.'],
['mc','Serinin sekiz filminin tamamında Hagrid’i kim canlandırır?','Robbie Coltrane',['Richard Harris','Alan Rickman','Michael Gambon'],2,'Oyuncular','Richard Harris ve Michael Gambon ise Dumbledore’u canlandırdı.'],
['mc','Aşağıdakilerden hangisi “Ölüm Yadigârları”ndan biridir?','Görünmezlik Pelerini',['Zaman Döndürücü','Seçmen Şapka','Hortkuluk Günlüğü'],2,'Büyüler','Üç yadigâr: Elder Wand, Resurrection Stone ve Invisibility Cloak.'],
['tf','Dobby, Malfoy ailesinin ev cinidir.',true,[],3,'Karakterler','Dobby, Harry’nin hilesi sayesinde özgürlüğüne kavuşur.'],
['txt','Filch’in kedisinin adı nedir?','Bayan Norris',['Mrs Norris','Mrs. Norris','Madam Norris','Norris'],3,'Hogwarts','Filch ve kedisi, öğrencileri kural ihlallerinde yakalamaya çalışır.']
]},
{sid:'bb',name:'Breaking Bad',emoji:'⚗️',color:'#4cb782',desc:'Walter White’tan Heisenberg’e… Albuquerque’nin en tehlikeli kimya öğretmeninin dünyası.',ranks:['Öğrenci','Laboratuvar Asistanı','Kimyager','Kartel Baronu','Heisenberg'],qs:[
['mc','Walter White dizinin başında hangi mesleği yapmaktadır?','Kimya öğretmeni',['Doktor','Avukat','Polis'],1,'Karakterler','Walt, lisede kimya öğretmenliği yapar ve ek iş olarak araba yıkar.'],
['mc','Walter White’ı canlandıran oyuncu kimdir?','Bryan Cranston',['Aaron Paul','Bob Odenkirk','Giancarlo Esposito'],1,'Oyuncular','Cranston, bu rolle dört Emmy ödülü kazandı.'],
['mc','Walter White’ın dizinin başında teşhis edildiği hastalık hangisidir?','Akciğer kanseri',['Beyin tümörü','Karaciğer kanseri','Lösemi'],1,'Hikâye','Teşhis, Walt’ı ailesinin geleceği için riskli bir yola iter.'],
['tf','Breaking Bad, ABD’nin New Mexico eyaletinde (Albuquerque) geçer.',true,[],1,'Dizi','Albuquerque, dizinin neredeyse bir karakteri gibidir.'],
['mc','Breaking Bad toplam kaç sezon sürmüştür?','5',['4','6','7'],1,'Dizi','Dizi, 2008–2013 arasında 5 sezon yayınlandı.'],
['mc','Walter ve Jesse ilk metanfetamin üretimini hangi araçta yapar?','Karavan (RV)',['Kamyon','Otobüs','Römork'],1,'Hikâye','Karavan, dizinin ilk sezonunun ikonik mekânıdır.'],
['mc','Walter’ın gizli kimliği olarak kullandığı takma ad nedir?','Heisenberg',['Pinkman','Fring','Goodman'],2,'Karakterler','Ad, fizikçi Werner Heisenberg’den gelir.'],
['mc','Jesse Pinkman’ı canlandıran oyuncu kimdir?','Aaron Paul',['Bryan Cranston','Dean Norris','RJ Mitte'],2,'Oyuncular','Aaron Paul, bu rolle üç Emmy ödülü kazandı.'],
['txt','Walter’ın avukatı olan ve “Better Call Saul”un da başkahramanı olan karakterin adı nedir? (Soyadı yeterli)','Goodman',['Saul Goodman','Saul','Jimmy McGill','McGill'],2,'Karakterler','Saul Goodman’ın asıl adı Jimmy McGill’dir. Bob Odenkirk canlandırır.'],
['mc','Gus Fring hangi restoran zincirinin sahibidir?','Los Pollos Hermanos',['Taco Salamanca','Big Kahuna Burger','Pizza Planet'],2,'Karakterler','Los Pollos Hermanos, Gus’ın halka açık yüzüdür.'],
['mc','Hank Schrader hangi kurumda çalışır?','DEA (Uyuşturucuyla Mücadele Teşkilatı)',['FBI','CIA','ATF'],2,'Karakterler','Hank, Walter’ın kayınbiraderidir.'],
['mc','Walter’ın oğlu Walter Jr. dizide hangi adla da anılır?','Flynn',['Hank','Jesse','Junior'],2,'Karakterler','Walter Jr. kendini “Flynn” diye tanıtmayı tercih eder. RJ Mitte canlandırır.'],
['txt','Walter’ın eşi Skyler’ın kız kardeşi olan ve Hank’in karısı olan karakterin adı nedir?','Marie',['Marie Schrader'],2,'Karakterler','Marie, mor rengi seven bir karakterdir.'],
['tf','Breaking Bad’in yaratıcısı Vince Gilligan’dır.',true,[],2,'Sahne arkası','Gilligan, aynı evrendeki Better Call Saul’u da Peter Gould ile geliştirdi.'],
['mc','Walter’ın giydiği ikonik şapkanın türü nedir?','Pork pie şapka',['Fötr şapka','Bere','Kasket'],2,'Dizi','Şapka ve gözlük, Heisenberg görünümünün simgesidir.'],
['mc','Dizinin “mavi kristal” ürününün saflığı yüzde kaç olarak anılır?','%99,1',['%90','%95,5','%100'],3,'Hikâye','Bu saflık, Walt’ın ürününü pazardaki rakiplerinden ayırır.'],
['mc','Dizinin final bölümünün adı nedir?','Felina',['Ozymandias','Face Off','Granite State'],3,'Dizi','Hayranlar “Felina”yı Fe (demir), Li (lityum) ve Na (sodyum) element simgeleri olarak yorumlar.']
]},
{sid:'dc',name:'DC Evreni',emoji:'🦇',color:'#2f7df6',desc:'Batman, Superman, Fener Birlikleri, Çoklu Evren… 120 soru + bonus, 27 görselli kart.',cover:'asset:dccover',ranks:['Gotham Sakini','Çaylak Kahraman','Adalet Birliği','Kozmik Koruyucu','DC Efsanesi'],qs:[
["mc","Bu üç gölgeli siluet, DC evreninin hangi efsanevi üçlüsünü (Trinity) temsil etmektedir?","Batman, Superman ve Wonder Woman",["Batman, Superman ve Aquaman", "Flash, Green Lantern ve Aquaman", "Batman, Flash ve Wonder Woman"],1,"Kahramanlar","DC’nin “Trinity”si: Batman, Superman ve Wonder Woman.","asset:dcb"],
["mc","Superman'in doğduğu gezegenin adı nedir?","Krypton",["Earth-2", "Oa", "Apokolips"],1,"Mekânlar",""],
["mc","Batman'in gerçek adı nedir?","Bruce Wayne",["Clark Kent", "Barry Allen", "Oliver Queen"],1,"Kahramanlar",""],
["mc","Hız Kuvveti (Speed Force) ile koşan \"En Hızlı İnsan\" unvanlı kahraman kimdir?","The Flash",["Batman", "Aquaman", "Cyborg"],1,"Kahramanlar",""],
["mc","Wonder Woman'ın kökeni hangi mitolojik topluluğa dayanır?","Amazonlar",["Vikingler", "Atlantisli Savaşçılar", "Spartalılar"],1,"Kahramanlar",""],
["mc","Batman’in sadık kahyası ve en yakın sırdaşı kimdir?","Alfred Pennyworth",["James Gordon", "Lucius Fox", "Harvey Dent"],1,"Kahramanlar",""],
["mc","Aquaman hangi kayıp su altı krallığının hükümdarıdır?","Atlantis",["El Dorado", "Wakanda", "Olympus"],1,"Mekânlar",""],
["mc","Joker'in suç ortağı ve sevgilisi olarak bilinen eski psikiyatrist kimdir?","Harley Quinn",["Poison Ivy", "Catwoman", "Talia al Ghul"],1,"Kötüler",""],
["mc","Superman'in göğsündeki ikonik \"S\" sembolü kendi gezegeninde ne anlama gelir?","Umut",["Süper (Super)", "Kurtarıcı", "Güç"],1,"Kahramanlar",""],
["mc","Yeşil Fenerlerin (Green Lantern) güçlerini kullandıkları yüzük neyle şarj edilir?","Fener (Power Battery)",["Güneş ışığı", "Elektrik", "Yıldırım"],1,"Fener Birlikleri",""],
["mc","Batman’in koruduğu ünlü ve karanlık şehrin adı nedir?","Gotham City",["Metropolis", "Central City", "Star City"],1,"Mekânlar",""],
["tf","Superman'in en bilinen zayıflığı \"Kryptonite\" (Kriptonit) adlı yeşil madendir.",true,[],1,"Güçler & Eşyalar",""],
["tf","Wonder Woman, gerçeği söyleten sihirli bir kement (Lasso of Truth) kullanır.",true,[],1,"Güçler & Eşyalar",""],
["tf","Batman, suçlularla mücadele ederken ateşli silahları ve öldürmeyi her zaman ilk çare olarak kullanır.",false,[],1,"Kahramanlar","Batman’in öldürmeme ve ateşli silah kullanmama kuralı vardır."],
["tf","Aquaman, deniz canlılarıyla telepatik olarak iletişim kurabilir.",true,[],1,"Kahramanlar",""],
["tf","Robin, Batman'in azılı düşmanlarından biridir.",false,[],1,"Kahramanlar","Robin, Batman’in düşmanı değil genç ortağıdır."],
["tf","Barry Allen, Flash olmadan önce bir adli laboratuvar teknisyeni (kriminalist) olarak çalışıyordu.",true,[],1,"Kahramanlar",""],
["tf","Superman, gizli kimliğinde bir bankacı olarak çalışır.",false,[],1,"Kahramanlar","Superman’in gizli kimliği Clark Kent bir gazetecidir."],
["tf","Harley Quinn’in en sevdiği ve sıkça kullandığı silah devasa bir balyozdur.",true,[],1,"Kötüler",""],
["tf","Wonder Woman'ın gizli kimliğinin adı Diana Prince'tir.",true,[],1,"Kahramanlar",""],
["tf","Cyborg, yarı insan yarı makine olan bir Adalet Birliği (Justice League) üyesidir.",true,[],1,"Kahramanlar",""],
["txt","Batman'in suçla savaşırken yeraltında kullandığı gizli üssün adı ______'dır.","Batcave",["Yarasa Mağarası", "Bat Cave", "Bat-Cave"],1,"Mekânlar",""],
["txt","Clark Kent, Metropolis şehrinde bulunan ______ adlı gazetede muhabir olarak çalışır.","Daily Planet",["The Daily Planet", "Daily Planet Gazetesi"],1,"Mekânlar",""],
["txt","Bruce Wayne'in anne ve babasının öldürüldüğü o karanlık sokağın adı ______ olarak bilinir.","Crime Alley",["Suç Sokağı"],1,"Mekânlar",""],
["txt","Superman, Dünya dışındaki yalnız kalmak istediği özel sığınağına ______ adını vermiştir.","Fortress of Solitude",["Yalnızlık Kalesi"],1,"Mekânlar",""],
["txt","Flash'ın yaşadığı ve koruduğu kurgusal şehrin adı ______'dir.","Central City",[],1,"Mekânlar",""],
["txt","Wonder Woman'ın doğup büyüdüğü, sadece kadınların yaşadığı gizli adanın adı ______'dır.","Themyscira",["Paradise Island", "Cennet Adası", "Themiscyra"],1,"Mekânlar",""],
["txt","Yeşil Fener Birliği'nin (Green Lantern Corps) evrenin merkezindeki ana üssü olan gezegenin adı ______'dır.","Oa",[],1,"Fener Birlikleri",""],
["txt","Batman'e polis departmanından yardım eden ve gökyüzüne Bat-Sinyal'i yansıtan emniyet müdürünün adı ______'dır.","Jim Gordon",["James Gordon", "James Jim Gordon", "Gordon", "Komiser Gordon"],1,"Kahramanlar",""],
["txt","Lex Luthor, dünyayı kurtarmaya çalışan ______'in en büyük ve en zengin düşmanıdır.","Superman",["Süpermen"],1,"Kötüler",""],
["txt","Adalet Birliği'nin (Justice League) uzayda bulunan devasa üssünün adı ______'dir.","Watchtower",["Gözetleme Kulesi", "The Watchtower", "Watch Tower"],1,"Mekânlar",""],
["mc","Aşağıdaki görselde gölgesi görülen, DC'nin en popüler ve karanlık kahramanı kimdir?","Batman",["Superman", "Robin", "Nightwing"],1,"Kahramanlar","","asset:dc31"],
["mc","Aşağıdaki görselde bulunan ve Wonder Woman'ın \"gerçeği söyleten\" ünlü silahı hangisidir?","Doğruluk Kemendi",["Güç Kılıcı", "Adalet Kırbacı", "Amazon Halatı"],1,"Güçler & Eşyalar","","asset:dc32"],
["mc","Görseldeki yeşil fener (Green Lantern) sembolü hangi duyguyu ve gücü temsil eder?","İrade (Cesaret)",["Öfke", "Korku", "Umut"],1,"Fener Birlikleri","","asset:dc33"],
["mc","Görseldeki efsanevi su altı kahramanı kimdir?","Aquaman",["Namor", "Ocean Master", "Poseidon"],1,"Kahramanlar","","asset:dc34"],
["mc","Görseldeki ünlü kırmızı kostümlü, \"En Hızlı İnsan\" unvanına sahip kahraman kimdir?","The Flash",["Shazam", "Kid Flash", "Quicksilver"],1,"Kahramanlar","","asset:dc35"],
["mc","Batman'in bu en ünlü ezeli düşmanı kimdir?","Joker",["Riddler", "Penguin", "Two-Face"],1,"Kötüler","","asset:dc36"],
["mc","Superman'i güçsüz bırakan bu yeşil taşın adı nedir?","Kriptonit",["Zümrüt", "Vibranyum", "Ametist"],1,"Güçler & Eşyalar","","asset:dc37"],
["mc","Batman'in kullandığı bu efsanevi aracın adı nedir?","Batmobile",["Batwing", "Batcycle", "Batboat"],1,"Güçler & Eşyalar","","asset:dc38"],
["mc","Bu dev kırmızı-siyah balyoz hangi karaktere aittir?","Harley Quinn",["Catwoman", "Poison Ivy", "Batgirl"],1,"Kötüler","","asset:dc39"],
["mc","Adalet Birliği'nin yarı insan yarı makine üyesi kimdir?","Cyborg",["Steel", "Red Tornado", "Blue Beetle"],1,"Kahramanlar","","asset:dc40"],
["mc","İlk Robin olan ve daha sonra Nightwing kimliğine bürünen karakter kimdir?","Dick Grayson",["Jason Todd", "Tim Drake", "Damian Wayne"],2,"Kahramanlar",""],
["mc","Green Arrow'un (Yeşil Ok) gerçek adı ve koruduğu şehir hangisidir?","Oliver Queen - Star City",["Roy Harper - Central City", "Hal Jordan - Coast City", "Ted Kord - Hub City"],2,"Kahramanlar",""],
["mc","Superman'i 1992 yılında yayımlanan ünlü çizgi romanda öldüren canavar kimdir?","Doomsday",["Darkseid", "Brainiac", "General Zod"],2,"Kötüler",""],
["mc","Batman'in sırtını kıran ve \"Venom\" adlı güçlendirici maddeyi kullanan düşmanı kimdir?","Bane",["Killer Croc", "Ra's al Ghul", "Deathstroke"],2,"Kötüler",""],
["mc","Suicide Squad (İntihar Timi) ekibini kuran ve yöneten acımasız hükümet yetkilisi kimdir?","Amanda Waller",["Lois Lane", "Carol Ferris", "Vicki Vale"],2,"Kötüler",""],
["mc","İkinci Robin (Jason Todd), Joker tarafından öldürüldükten sonra dirilip hangi anti-kahraman kimliğini almıştır?","Red Hood",["Nightwing", "Azrael", "Talon"],2,"Kahramanlar",""],
["mc","Shazam (Billy Batson) gücünü hangi 6 mitolojik figürün baş harflerinden alır?","Solomon, Herkül, Atlas, Zeus, Aşil, Merkür",["Sokrates, Hades, Apollo, Zeus, Ares, Midas", "Solomon, Hermes, Ares, Zeus, Atlas, Merkür", "Samson, Herkül, Apollo, Zeus, Aşil, Mars"],2,"Kahramanlar",""],
["mc","Gotham'ın en tehlikeli suçlularının kapatıldığı ünlü akıl hastanesinin adı nedir?","Arkham Asylum",["Belle Reve", "Blackgate", "Stryker's Island"],2,"Mekânlar",""],
["mc","Aquaman'in ezeli düşmanı olan ve gelişmiş bir dalış zırhıyla lazer ışınları atan kötü karakter kimdir?","Black Manta",["Ocean Master", "King Shark", "Captain Cold"],2,"Kötüler",""],
["mc","Darkseid'ın yönettiği, ateş çukurlarıyla kaplı karanlık gezegenin adı nedir?","Apokolips",["New Genesis", "Thanagar", "Qward"],2,"Mekânlar",""],
["tf","Barbara Gordon, Joker tarafından vurulup felç kaldıktan sonra kahramanlığa \"Oracle\" kod adıyla bilgi ve teknoloji uzmanı olarak devam etmiştir.",true,[],2,"Kahramanlar",""],
["tf","Martian Manhunter'ın (J'onn J'onzz) en büyük fiziksel zayıflığı sudur.",false,[],2,"Kahramanlar","Martian Manhunter’ın en büyük zayıflığı ateştir."],
["tf","Catwoman'ın gerçek adı Selina Kyle'dır.",true,[],2,"Kahramanlar",""],
["tf","Poison Ivy (Pamela Isley), bitkilerle iletişim kurabilir ve onları kontrol edebilir.",true,[],2,"Kötüler",""],
["tf","Reverse-Flash (Eobard Thawne), Barry Allen'ın 25. yüzyıldan gelen azılı düşmanıdır.",true,[],2,"Kötüler",""],
["tf","Damian Wayne, Bruce Wayne ve Catwoman'ın biyolojik oğludur.",false,[],2,"Kahramanlar","Damian Wayne, Bruce Wayne ve Talia al Ghul’un oğludur."],
["tf","Lex Luthor, bir dönem Amerika Birleşik Devletleri Başkanı seçilmiştir.",true,[],2,"Kötüler",""],
["tf","Zatanna, büyülerini kelimeleri tersten okuyarak yapar.",true,[],2,"Kahramanlar",""],
["tf","Sinestro, eskiden Yeşil Fener Birliği'nin (Green Lantern Corps) en başarılı üyelerinden biriydi.",true,[],2,"Fener Birlikleri",""],
["tf","Supergirl (Kara Zor-El), Superman'in kız kardeşidir.",false,[],2,"Kahramanlar","Kara Zor-El, Superman’in kuzenidir."],
["txt","Ra's al Ghul'un ölümsüzlüğünü sağlayan ve yaraları iyileştiren mistik havuzlara ______ denir.","Lazarus Pit",["Lazarus Çukuru", "Lazarus Pits", "Lazarus Çukurları"],2,"Kötüler",""],
["txt","Superman'in Krypton'daki gerçek adı ______'dir.","Kal-El",["Kal El", "Kalel"],2,"Kahramanlar",""],
["txt","Batman'in düşmanı Two-Face olmadan önce Gotham'ın dürüst bölge savcısı olan karakterin adı ______'tir.","Harvey Dent",[],2,"Kötüler",""],
["txt","Flash'ın annesini kurtarmak için zamanda geriye gidip tüm DC evreninin zaman çizelgesini bozduğu ünlü hikayenin adı ______'tir.","Flashpoint",["Flashpoint Paradox"],2,"Çizgi Roman Tarihi",""],
["txt","Scarecrow'un (Dr. Jonathan Crane) kurbanlarına en büyük kabuslarını göstermek için kullandığı kimyasal silaha ______ denir.","Fear Toxin",["Korku Gazı", "Korku Toksini"],2,"Kötüler",""],
["txt","Green Lantern Hal Jordan'ın sivil hayattaki mesleği ______'dur.","Test Pilotu",["Test Pilot", "Pilot"],2,"Fener Birlikleri",""],
["txt","Darkseid'ın tüm evrendeki özgür iradeyi yok etmek için aradığı kozmik formülün adı ______'dir.","Anti-Life Equation",["Anti-Yaşam Denklemi", "Anti Yaşam Denklemi", "Anti-Life"],2,"Kötüler",""],
["txt","DC evreninde doğaüstü olaylarla ilgilenen, trençkotlu İngiliz büyücü ve dedektifin adı ______'dir.","John Constantine",["Constantine"],2,"Kahramanlar",""],
["txt","Teen Titans (Genç Titanlar) ekibinin uzaylı prenses olan ve yeşil enerji ışınları atan üyesinin adı ______'dır.","Starfire",["Koriand'r", "Koriandr"],2,"Kahramanlar",""],
["txt","Batman'in suçlularla savaşırken kullandığı tüm yüksek teknolojili ekipmanları tasarlayan Wayne Enterprises yöneticisi ______'tur.","Lucius Fox",["Fox"],2,"Kahramanlar",""],
["mc","Eski Robin olan ve Blüdhaven şehrini koruyan bu kahraman kimdir?","Nightwing",["Red Hood", "Red Robin", "Arsenal"],2,"Kahramanlar","","asset:dc71"],
["mc","Kaderini bu iki yüzlü madeni paraya bağlayan Gotham kötüsü kimdir?","Two-Face",["Scarecrow", "Penguin", "Black Mask"],2,"Kötüler","","asset:dc72"],
["mc","Sihirli bir kelime söyleyerek bu kahramana dönüşen karakter kimdir?","Shazam",["Black Adam", "Captain Atom", "Doctor Fate"],2,"Kahramanlar","","asset:dc73"],
["mc","DC evreninin en ölümcül paralı askerlerinden biri olan bu karakter kimdir?","Deathstroke",["Deadshot", "Red Hood", "Bane"],2,"Kötüler","","asset:dc74"],
["mc","Bu sarı fener sembolü hangi duyguyu temsil eder?","Korku",["Öfke", "Açgözlülük", "Umut"],2,"Fener Birlikleri","","asset:dc75"],
["mc","Batman'in sırtını kıran ve \"Venom\" adlı maddeyi kullanan bu düşman kimdir?","Bane",["Killer Croc", "Solomon Grundy", "Clayface"],2,"Kötüler","","asset:dc76"],
["mc","Bilmeceleriyle ünlü, yeşil takım elbiseli bu Gotham suçlusu kimdir?","Riddler",["Mad Hatter", "Calendar Man", "Penguin"],2,"Kötüler","","asset:dc77"],
["mc","Gözlerinden Omega Işınları fırlatan Apokolips hükümdarı kimdir?","Darkseid",["Brainiac", "Doomsday", "Mongul"],2,"Kötüler","","asset:dc78"],
["mc","Mars'tan gelen ve şekil değiştirebilen bu Adalet Birliği üyesi kimdir?","Martian Manhunter",["Green Lantern", "Hawkman", "Atom"],2,"Kahramanlar","","asset:dc79"],
["mc","Bitkileri kontrol edebilen bu Gotham kötüsü kimdir?","Poison Ivy",["Catwoman", "Talia al Ghul", "Cheetah"],2,"Kötüler","","asset:dc80"],
["mc","1985 yılında yayımlanan ve DC Çoklu Evreni'ni (Multiverse) tek bir evrende birleştiren efsanevi etkinlik hangisidir?","Crisis on Infinite Earths",["Infinite Crisis", "Final Crisis", "Zero Hour"],3,"Çizgi Roman Tarihi",""],
["mc","Sadece tek bir üyeye sahip olan Turuncu Fener Birliği'nin (Orange Lantern Corps - Açgözlülük) tek kullanıcısı kimdir?","Larfleeze",["Atrocitus", "Saint Walker", "Indigo-1"],3,"Fener Birlikleri",""],
["mc","Batman'in düşmanı Hush'ın gerçek adı nedir?","Thomas Elliot",["Lincoln March", "Hugo Strange", "Roman Sionis"],3,"Kötüler",""],
["mc","DC evreninde \"The Endless\" (Sonsuzlar) ailesinin en büyük üyesi hangisidir?","Destiny",["Dream (Morpheus)", "Death", "Destruction"],3,"Çizgi Roman Tarihi",""],
["mc","İlk olarak 1938'deki Action Comics #1 sayısında Superman ile birlikte görünen karakter hangisidir?","Lois Lane",["Lex Luthor", "Jimmy Olsen", "Perry White"],3,"Çizgi Roman Tarihi",""],
["mc","Justice Society of America (JSA) bünyesindeki ilk Green Lantern olan ve yüzüğü tahtaya karşı etkisiz olan karakter kimdir?","Alan Scott",["Hal Jordan", "Guy Gardner", "Kyle Rayner"],3,"Fener Birlikleri",""],
["mc","Krypton'un başkenti olup Brainiac tarafından küçültülerek bir şişeye hapsedilen şehrin adı nedir?","Kandor",["Argo City", "Kryptonopolis", "Eradicator"],3,"Mekânlar",""],
["mc","Batman'in \"Knightfall\" hikayesinde beli kırıldıktan sonra Batman pelerinini geçici olarak devralan karakter kimdir?","Jean-Paul Valley (Azrael)",["Dick Grayson", "Jason Todd", "Tim Drake"],3,"Çizgi Roman Tarihi",""],
["mc","DC evreninde 5. Boyut'tan (Fifth Dimension) gelen ve Superman'e sürekli şakalar yapan imp (cin) karakteri kimdir?","Mister Mxyzptlk",["Bat-Mite", "Ambush Bug", "Thunderbolt"],3,"Kötüler",""],
["mc","Swamp Thing'in (Bataklık Şeyi) bağlı olduğu ve dünyadaki tüm bitki yaşamını birleştiren mistik gücün adı nedir?","The Green",["The Red", "The Rot", "The Clear"],3,"Kahramanlar",""],
["tf","Altın Çağ'ın (Golden Age) ilk Flash'ı olan Jay Garrick, güçlerini ağır su (hard water) buharlarını soluyarak kazanmıştır.",true,[],3,"Çizgi Roman Tarihi",""],
["tf","Mavi Fenerler (Blue Lanterns - Umut), yakınlarında bir Yeşil Fener olmadan tam güçle savaşabilirler.",false,[],3,"Fener Birlikleri","Mavi Fenerlerin tam güç kullanabilmesi için yakınlarında bir Yeşil Fener bulunması gerekir."],
["tf","Watchmen karakterleri, DC Rebirth ve Doomsday Clock hikayeleriyle ana DC çizgi roman evrenine resmen dahil olmuştur.",true,[],3,"Çizgi Roman Tarihi",""],
["tf","Gotham şehrini gizlice yöneten Baykuşlar Divanı'nın (Court of Owls) ölümsüz suikastçılarına \"Talon\" adı verilir.",true,[],3,"Kötüler",""],
["tf","Lobo, kendi gezegeni Czarnia'yı tek başına yok eden bir ödül avcısıdır.",true,[],3,"Kötüler",""],
["tf","Batman: The Killing Joke çizgi romanında Joker'in gerçek adı kesin olarak \"Jack Napier\" olarak açıklanmıştır.",false,[],3,"Çizgi Roman Tarihi","Jack Napier adı 1989 filminden gelir; çizgi romanda Joker’in gerçek adı verilmez."],
["tf","Wally West, Crisis on Infinite Earths sonrasında Barry Allen'ın yerini alarak uzun yıllar boyunca ana Flash olmuştur.",true,[],3,"Çizgi Roman Tarihi",""],
["tf","Paralaks (Parallax), Kırmızı Fener Birliği'nin (Öfke) kozmik varlığıdır.",false,[],3,"Fener Birlikleri","Paralaks, Korku’nun (Sarı Fener) varlığıdır; Öfke’nin varlığı The Butcher’dır."],
["tf","Question (Soru) karakterinin orijinal versiyonunun gerçek adı Vic Sage'dir.",true,[],3,"Kahramanlar",""],
["tf","Injustice: Gods Among Us evreninde Superman'in diktatörlüğe sürüklenmesine sebep olan olay, Joker'in Metropolis'i nükleer bombayla yok etmesidir.",true,[],3,"Çizgi Roman Tarihi",""],
["txt","Kırmızı Fener Birliği'nin (Red Lantern Corps) kurucusu ve lideri ______'tur.","Atrocitus",[],3,"Fener Birlikleri",""],
["txt","Batman'in ilk kez göründüğü 1939 tarihli çizgi roman sayısının adı ______'dir.","Detective Comics #27",["Detective Comics 27", "Detective Comics"],3,"Çizgi Roman Tarihi",""],
["txt","DC evreninde Tanrı'nın (The Presence) gazabını temsil eden hayaletimsi kozmik varlığa ______ denir.","The Spectre",["Spectre"],3,"Kahramanlar",""],
["txt","Earth-3 (Dünya-3) evreninde Adalet Birliği'nin kötü versiyonu olan ekibin adı ______'dır.","Crime Syndicate",["Suç Sendikası", "Crime Syndicate of America"],3,"Kötüler",""],
["txt","Superman'in alternatif bir hikayede Sovyetler Birliği'ne düştüğü ünlü Elseworlds eserinin adı ______'dır.","Superman: Red Son",["Red Son", "Superman Red Son"],3,"Çizgi Roman Tarihi",""],
["txt","Yeşil Fener yüzüklerinin gücünü aldığı kozmik İrade (Willpower) varlığının adı ______'dur.","Ion",[],3,"Fener Birlikleri",""],
["txt","Wonder Woman'ın annesi ve Themyscira kraliçesinin adı ______'dır.","Hippolyta",["Hipolita"],3,"Kahramanlar",""],
["txt","DC evreninde ölülerin ruhlarını koruyan ve \"Ölüm\"ü temsil eden Siyah Fener Birliği'nin lideri ______'dur.","Nekron",[],3,"Fener Birlikleri",""],
["txt","Booster Gold'un 25. yüzyıldan çaldığı teknolojilerle birlikte yanında getirdiği uçan robot arkadaşının adı ______'tir.","Skeets",[],3,"Kahramanlar",""],
["txt","Kingdom Come çizgi romanının efsanevi çizeri ______'tur.","Alex Ross",[],3,"Çizgi Roman Tarihi",""],
["mc","Nabu'nun altın miğferini takan bu güçlü büyücü kimdir?","Doctor Fate",["Spectre", "Phantom Stranger", "Etrigan"],3,"Kahramanlar","","asset:dc111"],
["mc","Anti-Madde Evreni'nden gelen ve Çoklu Evren'i yok etmeye çalışan bu kozmik varlık kimdir?","Anti-Monitor",["Brainiac", "Imperiex", "Nekron"],3,"Kötüler","","asset:dc112"],
["mc","Siyah Fener Birliği'nin (Black Lantern) bu sembolü neyi temsil eder?","Ölüm",["Yaşam", "Şefkat", "Açgözlülük"],3,"Fener Birlikleri","","asset:dc113"],
["mc","Karanlık Çoklu Evren'den gelen bu korkunç Batman versiyonu kimdir?","The Batman Who Laughs",["Owlman", "Red Death", "Grim Knight"],3,"Kötüler","","asset:dc114"],
["mc","Kafiyeli konuşan ve ateş püskürten bu iblis kahraman kimdir?","Etrigan",["Trigon", "Lobo", "Hellboy"],3,"Kahramanlar","","asset:dc115"],
["mc","Batman’in beli kırıldıktan sonra geçici olarak onun yerini alan bu karakter kimdir?","Jean-Paul Valley (Azrael)",["Dick Grayson", "Jason Todd", "Tim Drake"],3,"Kahramanlar","","asset:dc116"],
["mc","Altın Çağ’ın (Golden Age) ilk Flash’ı olan ve güçlerini ağır su buharlarını soluyarak kazanan Jay Garrick’in ikonik kaskı hangisinden esinlenilmiştir?","Yunan Tanrısı Hermes (Merkür)",["Roma Gladyatörleri", "Viking Savaşçıları", "Birinci Dünya Savaşı Miğferleri"],3,"Çizgi Roman Tarihi",""],
["mc","Superman’in alternatif bir tarihte Sovyetler Birliği’ne düşüp orada büyüdüğü ünlü Elseworlds çizgi romanı hangisidir?","Superman: Red Son",["Superman: Earth One", "All-Star Superman", "Superman: Birthright"],3,"Çizgi Roman Tarihi",""],
["mc","Swamp Thing’in (Bataklık Şeyi) bağlı olduğu ve dünyadaki tüm bitki yaşamını birleştiren mistik güce ne ad verilir?","The Green",["The Red", "The Rot", "The Clear"],3,"Kahramanlar",""],
["mc","Watchmen evreni ile ana DC evreninin çarpıştığı, Dr. Manhattan’ın DC çoklu evrenine müdahalelerini konu alan ünlü çizgi roman serisi hangisidir?","Doomsday Clock",["Rebirth", "Flashpoint Paradox", "Infinite Crisis"],3,"Çizgi Roman Tarihi",""]
]},
{sid:'ben',name:'Ben 10 Evreni',emoji:'⌚',color:'#2fbf5b',desc:'Omnitrix, uzaylılar, Tennyson ailesi, Alien Force → Omniverse… 120 soru, 30 görselli kart.',cover:'asset:bncover',ranks:['Bellwood Çocuğu','Omnitrix Çaylağı','Tesisatçı','Kozmik Kahraman','Ben 10 Efsanesi'],qs:[
["mc", "Ben Tennyson'ın bileğine yapışan ve onu uzaylılara dönüştüren cihazın adı nedir?", "Omnitrix", ["Ultimatrix", "Nemetrix", "Potis Altiare"], 1, "Cihazlar & Eşyalar", ""],
["mc", "Ben Tennyson'ın yaz tatilinde sürekli didiştiği ama en büyük destekçisi olan kuzeninin adı nedir?", "Gwen Tennyson", ["Julie Yamamoto", "Kai Green", "Charmcaster"], 1, "Karakterler", ""],
["mc", "Ben ve Gwen'in yaz tatilinde birlikte seyahat ettikleri büyükbabalarının adı nedir?", "Max Tennyson", ["Carl Tennyson", "Frank Tennyson", "Phil Billings"], 1, "Karakterler", ""],
["mc", "Büyükbaba Max'in yüksek teknolojili efsanevi karavanının adı nedir?", "Paslı Kova (Rustbucket)", ["Yıldız Gemisi", "Kozmik Araç", "Tesisatçı Kamyonu"], 1, "Cihazlar & Eşyalar", ""],
["mc", "Ben'in ilk bölümde dönüştüğü alev saçan ilk uzaylı kimdir?", "Ateş Topu (Heatblast)", ["Çamur Ateş (Swampfire)", "NRG", "Koca Ayak (Big Chill)"], 1, "Uzaylılar", ""],
["mc", "Ben'in dört kollu, kırmızı derili ve olağanüstü fiziksel güce sahip uzaylısı hangisidir?", "Dört Kol (Four Arms)", ["İnsanazor (Humungousaur)", "Rath", "Armodrillo"], 1, "Uzaylılar", ""],
["mc", "Büyükbaba Max'in eskiden üyesi olduğu galaksiler arası gizli polis teşkilatının adı nedir?", "Tesisatçılar (Plumbers)", ["Sonsuzluk Şövalyeleri", "Galaktik Muhafızlar", "Kökçüler"], 1, "Örgütler & Mekânlar", ""],
["mc", "Ben'in en büyük düşmanı olan ahtapot yüzlü uzaylı savaş lordu kimdir?", "Vilgax", ["Dr. Animo", "Kevin Levin", "Hex"], 1, "Kötüler", ""],
["mc", "Ben Tennyson'ın en sevdiği ve neredeyse her bölümde içtiği soğuk içecek markası hangisidir?", "Bay Smoothie (Mr. Smoothy)", ["Burger Shack", "Galaksi Shake", "Mega Cola"], 1, "Seri Bilgisi", ""],
["mc", "Orijinal Ben 10 serisinde Ben, Omnitrix'i ormanda bulduğunda kaç yaşındaydı?", "10", ["8", "12", "15"], 1, "Seri Bilgisi", ""],
["tf", "Omnitrix, başlangıçta Ben'in 10 farklı uzaylıya dönüşmesine izin verir.", true, [], 1, "Cihazlar & Eşyalar", ""],
["tf", "Şimşek Hız (XLR8), Ben'in uçabilen ve buz üfleyebilen uzaylısıdır.", false, [], 1, "Uzaylılar", "Şimşek Hız çok yüksek hızlarda koşabilen uzaylıdır."],
["tf", "Elmas Kafa (Diamondhead), vücudundan kırılmaz elmas kristalleri oluşturup fırlatabilir.", true, [], 1, "Uzaylılar", ""],
["tf", "Kevin Levin, başlangıçta Ben'in düşmanı olup Alien Force serisinde onun en yakın arkadaşlarından biri olmuştur.", true, [], 1, "Karakterler", ""],
["tf", "Gri Madde (Grey Matter), boyu çok küçük olmasına rağmen olağanüstü zekaya sahip bir uzaylıdır.", true, [], 1, "Uzaylılar", ""],
["tf", "Omnitrix'in mucidi Vilgax'tır.", false, [], 1, "Karakterler", "Omnitrix'i yapan Galvanlı dahi bilim insanı Azmuth'tur."],
["tf", "Gwen Tennyson büyü ve mana enerjisi kullanabilir.", true, [], 1, "Karakterler", ""],
["tf", "Yaban Köpek (Wildmutt), çok keskin gözlere sahiptir.", false, [], 1, "Uzaylılar", "Yaban Köpek'in gözleri yoktur; koku ve ses duyularıyla algılar."],
["tf", "Güncelleme (Upgrade), teknolojik cihazlarla birleşip onları geliştirebilir.", true, [], 1, "Uzaylılar", ""],
["tf", "Omnitrix'in şarjı bittiğinde kırmızı ışık yakıp Ben'i insan haline döndürür.", true, [], 1, "Cihazlar & Eşyalar", ""],
["txt", "Ben Tennyson'ın tam adı ______'dır.", "Benjamin Kirby Tennyson", ["Benjamin Tennyson", "Ben Kirby Tennyson"], 1, "Karakterler", ""],
["txt", "Ben'in dönüşüm yaparken söylediği en meşhur replik ______'dır.", "Kahramanlık Zamanı!", ["It's Hero Time", "Hero Time"], 1, "Seri Bilgisi", ""],
["txt", "Omnitrix'in yaratıcısı olan Galvanlı dahi bilim insanının adı ______'tur.", "Azmuth", [], 1, "Karakterler", ""],
["txt", "Ben'in su altında nefes alabilen ve bacakları balık kuyruğuna dönüşebilen uzaylısının adı ______'dir.", "Yüzen Çene (Ripjaws)", ["Yüzen Çene", "Ripjaws"], 1, "Uzaylılar", ""],
["txt", "Ben'in yuvarlanarak zırhlı bir topa dönüşebilen uzaylısının adı ______'dir.", "Yıldırım Gülle (Cannonbolt)", ["Yıldırım Gülle", "Cannonbolt"], 1, "Uzaylılar", ""],
["txt", "Kevin Levin'in özel gücü, dokunduğu ______ emebilmesidir.", "Maddeleri ve enerjiyi", ["Madde ve enerjiyi", "Madde ve enerji", "Maddeleri ve enerji", "Maddeleri", "Madde", "Enerjiyi ve maddeleri"], 1, "Karakterler", ""],
["txt", "Ben 10: Alien Force serisinde Ben artık ______ yaşındadır.", "15", ["On beş", "15 yaşında", "On beş yaşında"], 1, "Seri Bilgisi", ""],
["txt", "Ben'in böcek benzeri uçabilen ve gözlerinden yapışkan sıvı fırlatan uzaylısı ______'dır.", "Pul Kanat (Stinkfly)", ["Pul Kanat", "Stinkfly"], 1, "Uzaylılar", ""],
["txt", "Ben'in duvarlardan geçebilen ve görünmez olabilen ürkütücü uzaylısı ______'tir.", "Gölge Hayalet (Ghostfreak)", ["Gölge Hayalet", "Ghostfreak"], 1, "Uzaylılar", ""],
["txt", "Ben'in Alien Force'ta en sık kullandığı, hem ateş hem de bitki kontrolü yapabilen uzaylısı ______'tir.", "Çamur Ateş (Swampfire)", ["Çamur Ateş", "Swampfire"], 1, "Uzaylılar", ""],
["mc", "Ben'in uzaylılara dönüşmesini sağlayan bu efsanevi cihazın adı nedir?", "Omnitrix", ["Ultimatrix", "Nemetrix", "Potis Altiare"], 1, "Cihazlar & Eşyalar", "", "asset:bn31"],
["mc", "Ben'in ilk kez dönüştüğü bu alevli uzaylı kimdir?", "Ateş Topu", ["Çamur Ateş", "NRG", "Koca Ayak"], 1, "Uzaylılar", "", "asset:bn32"],
["mc", "Dört kollu ve devasa güce sahip bu uzaylı kimdir?", "Dört Kol", ["İnsanazor", "Rath", "Armodrillo"], 1, "Uzaylılar", "", "asset:bn33"],
["mc", "İnanılmaz hızlarda koşabilen bu mavi uzaylı kimdir?", "Şimşek Hız", ["Jetray", "Fasttrack", "Yıldırım Gülle"], 1, "Uzaylılar", "", "asset:bn34"],
["mc", "Vücudu kırılmaz kristallerden oluşan bu uzaylı kimdir?", "Elmas Kafa", ["Krom Taş", "Büyük Korku", "Kristal"], 1, "Uzaylılar", "", "asset:bn35"],
["mc", "Küçük boyutuna rağmen dahi zekaya sahip bu uzaylı kimdir?", "Gri Madde", ["Beyin Fırtınası", "Güncelleme", "Eko Eko"], 1, "Uzaylılar", "", "asset:bn36"],
["mc", "Teknolojiyle birleşip makineleri geliştiren bu uzaylı kimdir?", "Güncelleme", ["Goop", "Feedback", "Clockwork"], 1, "Uzaylılar", "", "asset:bn37"],
["mc", "Omnitrix'i ele geçirmek isteyen bu azılı düşman kimdir?", "Vilgax", ["Dr. Animo", "Zs'Skayr", "Aggregor"], 1, "Kötüler", "", "asset:bn38"],
["mc", "Büyükbaba Max'in yüksek teknolojili bu karavanının adı nedir?", "Paslı Kova", ["Yıldız Gemisi", "Uzay Karavanı", "Tesisatçı Aracı"], 1, "Cihazlar & Eşyalar", "", "asset:bn39"],
["mc", "Zırhlı bir topa dönüşüp yuvarlanan bu uzaylı kimdir?", "Yıldırım Gülle", ["Yaban Köpek", "Armodrillo", "Tıka Basa"], 1, "Uzaylılar", "", "asset:bn40"],
["mc", "Gwen Tennyson'ın büyü ve mana güçlerinin kaynağı olan uzaylı ırkının adı nedir?", "Anodite", ["Galvan", "Petrosapien", "Osmosian"], 2, "Seri Bilgisi", ""],
["mc", "Ben 10: Ultimate Alien serisinde uzaylıların \"Ultimate\" (Üstün) formlarına evrimleşmesini sağlayan cihaz hangisidir?", "Ultimatrix", ["Prototip Omnitrix", "Nemetrix", "Biomnitrix"], 2, "Cihazlar & Eşyalar", ""],
["mc", "Azmuth'un eski asistanı olan ve Ben'in DNA'sına kilitlenip onun kötü ikizine dönüşen Galvanlı kimdir?", "Albedo", ["Psychobos", "Malware", "Blukic"], 2, "Kötüler", ""],
["mc", "Gwen'in Alien Force ve Ultimate Alien serilerindeki baş düşmanı, aynı zamanda Hex'in yeğeni olan büyücü kimdir?", "Charmcaster (Hope)", ["Elena Validus", "Rojo", "Looma Red Wind"], 2, "Kötüler", ""],
["mc", "Ben 10: Omniverse serisinde Ben'in Tesisatçı ortağı olan Revonnahgander ırkından karakter kimdir?", "Rook Blonko", ["Cooper Daniels", "Alan Albright", "Manny Armstrong"], 2, "Karakterler", ""],
["mc", "Ben'in 30 yaşındaki gelecekteki halinin bilinen unvanı nedir?", "Ben 10.000", ["Ben Prime", "Ben 23", "Ultimate Ben"], 2, "Karakterler", ""],
["mc", "Hayvanları mutasyona uğratarak canavarlara dönüştüren çılgın bilim insanı kimdir?", "Dr. Animo", ["Dr. Viktor", "Dr. Psychobos", "Zombozo"], 2, "Kötüler", ""],
["mc", "Ben'in Alien Force'ta tanıştığı, evrenin en güçlü ancak karar vermek için içindeki iki kişiliğin anlaşması gereken uzaylısı hangisidir?", "Uzaylı X (Alien X)", ["Büyük Yön (Way Big)", "Atomix", "Clockwork"], 2, "Uzaylılar", ""],
["mc", "Tesisatçılar tarafından tehlikeli uzaylı suçluların hapsedildiği alternatif boyutun adı nedir?", "Geçersiz Boşluk (Null Void)", ["Ledgerdomain", "Anur Sistemi", "Yaratılış Ocağı"], 2, "Örgütler & Mekânlar", ""],
["mc", "Ben'in Alien Force serisindeki kız arkadaşı ve küçük uzaylı köpek Ship'in sahibi kimdir?", "Julie Yamamoto", ["Kai Green", "Ester", "Eunice"], 2, "Karakterler", ""],
["tf", "Ultimatrix'i orijinal olarak Azmuth tasarlamış, ancak Albedo çalıp tamamlayarak evrim özelliğini eklemiştir.", true, [], 2, "Cihazlar & Eşyalar", ""],
["tf", "Büyük Korku (Big Chill), yalnızca uçabilir ama buz nefesi üfleyemez.", false, [], 2, "Uzaylılar", "Büyük Korku hem görünmez/somutsuz olabilir hem de buz nefesi üfleyebilir."],
["tf", "Kevin Levin, Alien Force ve Ultimate Alien boyunca yeşil renkli spor bir araba kullanır.", true, [], 2, "Karakterler", ""],
["tf", "Profesör Paradox, zaman ve uzayda serbestçe yolculuk yapabilen bir zaman gezginidir.", true, [], 2, "Karakterler", ""],
["tf", "Zs'Skayr, Ben'in Gölge Hayalet (Ghostfreak) formunun içinden kaçan gerçek bilincidir.", true, [], 2, "Kötüler", ""],
["tf", "Julie'nin evcil uzaylısı Ship, Tetramand (Dört Kol) ırkındandır.", false, [], 2, "Karakterler", "Ship, Galvanic Mechamorph (Güncelleme) ırkındandır."],
["tf", "Sonsuzluk Şövalyeleri (Forever Knights), uzaylı teknolojilerini toplayan gizli bir örgüttür.", true, [], 2, "Örgütler & Mekânlar", ""],
["tf", "İnsanazor (Humungousaur), boyutunu yaklaşık 18 metreye kadar büyütebilir.", true, [], 2, "Uzaylılar", ""],
["tf", "Ben'in Omniverse'teki en sevdiği uzaylılarından biri olan Feedback, elektrik ve enerjiyi emip geri fırlatabilir.", true, [], 2, "Uzaylılar", ""],
["tf", "Büyükbaba Max'in karısı Verdona tamamen normal bir insandır.", false, [], 2, "Karakterler", "Verdona safkan bir Anodite'tir; Gwen güçlerini ondan almıştır."],
["txt", "Ben'in yediği neredeyse her şeyi sindirip patlayıcı enerjiye dönüştüren küçük yeşil uzaylısı ______'tır.", "Tıka Basa (Upchuck)", ["Tıka Basa", "Upchuck"], 2, "Uzaylılar", ""],
["txt", "Alien Force'un ilk iki sezonundaki ana düşman olan ve evrendeki diğer türleri yok etmeye çalışan kibirli uzaylı ırkı ______'tir.", "Üstün Irk (Highbreed)", ["Üstün Irk", "Highbreed"], 2, "Kötüler", ""],
["txt", "Omnitrix'in tüm kilitlerini açarak Ben'in sadece düşünerek anında ve süresiz dönüşüm yapmasını sağlayan özelliğe ______ denir.", "Ana Kontrol (Master Control)", ["Ana Kontrol", "Master Control"], 2, "Cihazlar & Eşyalar", ""],
["txt", "Ben'in yerçekimi jeneratörüne bağlı, yeşil sıvı halindeki uzaylısının adı ______'tur.", "Goop", [], 2, "Uzaylılar", ""],
["txt", "Ben'in elektrik saçan ve kafatasını açıp devasa beyniyle strateji kuran yengeç benzeri uzaylısının adı ______'dır.", "Beyin Fırtınası (Brainstorm)", ["Beyin Fırtınası", "Brainstorm"], 2, "Uzaylılar", ""],
["txt", "Ultimate Alien'da beş Andromeda galaksisi uzaylısını emerek kozmik güç kazanmaya çalışan Osmosian kötüsünün adı ______'dur.", "Aggregor", [], 2, "Kötüler", ""],
["txt", "Omnitrix'in ilk kez takıldığı Ben 10 orijinal serisinde Ben'in yaşadığı kurgusal şehrin adı ______'dur.", "Bellwood", [], 2, "Örgütler & Mekânlar", ""],
["txt", "Ben'in çok yüksek hızda uçabilen, su altında yüzebilen ve gözlerinden nöro-şok ışınları atan uzaylısının adı ______'dir.", "Jetray", [], 2, "Uzaylılar", ""],
["txt", "Ben'in kolları matkaba dönüşüp deprem yaratabilen sarı zırhlı uzaylısının adı ______'dır.", "Armodrillo", [], 2, "Uzaylılar", ""],
["txt", "Rook Blonko'nun kılıç, kalkan, kanca ve lazer tabancasına dönüşebilen çok amaçlı silahının adı ______'dur.", "Proto-Tool", [], 2, "Cihazlar & Eşyalar", ""],
["mc", "Hem ateş hem de bitki kontrolü yapabilen bu uzaylı kimdir?", "Çamur Ateş", ["Yaban Asma", "Ateş Topu", "NRG"], 2, "Uzaylılar", "", "asset:bn71"],
["mc", "Boyutunu devleştirebilen bu dinozor benzeri güçlü uzaylı kimdir?", "İnsanazor", ["Dört Kol", "Rath", "Armodrillo"], 2, "Uzaylılar", "", "asset:bn72"],
["mc", "Duvarlardan geçebilen ve buz nefesi üfleyen bu uzaylı kimdir?", "Büyük Korku", ["Gölge Hayalet", "Jetray", "Pul Kanat"], 2, "Uzaylılar", "", "asset:bn73"],
["mc", "Kendini kopyalayabilen ve ses dalgaları yayan bu uzaylı kimdir?", "Eko Eko", ["Ditto", "Gri Madde", "Slapback"], 2, "Uzaylılar", "", "asset:bn74"],
["mc", "Süper hızlı uçabilen ve gözlerinden ışın atan bu uzaylı kimdir?", "Jetray", ["Şimşek Hız", "Astrodactyl", "Pul Kanat"], 2, "Uzaylılar", "", "asset:bn75"],
["mc", "Madde emme gücüne sahip olan Ben'in bu yakın dostu kimdir?", "Kevin Levin", ["Rook Blonko", "Cooper", "Albedo"], 2, "Karakterler", "", "asset:bn76"],
["mc", "Devasa boyutuyla gökdelenleri aşan bu kozmik uzaylı kimdir?", "Büyük Yön (Way Big)", ["İnsanazor", "Atomix", "Gravattack"], 2, "Uzaylılar", "", "asset:bn77"],
["mc", "Öfkeli mizacı ve güreş hareketleriyle tanınan bu uzaylı kimdir?", "Rath", ["Yaban Köpek", "Blitzwolfer", "Shocksquatch"], 2, "Uzaylılar", "", "asset:bn78"],
["mc", "Omnitrix'ten kaçan bu ürkütücü hayalet düşman kimdir?", "Zs'Skayr", ["Hex", "Vilgax", "Dr. Animo"], 2, "Kötüler", "", "asset:bn79"],
["mc", "Enerji ışınlarını emip yansıtabilen bu kristal uzaylı kimdir?", "Krom Taş", ["Elmas Kafa", "Feedback", "NRG"], 2, "Uzaylılar", "", "asset:bn80"],
["mc", "Uzaylı X'in (Alien X) ait olduğu Celestialsapien ırkının yaşadığı, evrenin dışındaki kozmik yerin adı nedir?", "Yaratılış Ocağı (Forge of Creation)", ["Ledgerdomain", "Primus", "Perplexahedron"], 3, "Örgütler & Mekânlar", ""],
["mc", "Azmuth'un Omnitrix'ten binlerce yıl önce yarattığı ve evrenin en güçlü silahı sayılan kılıcın adı nedir?", "Ascalon", ["Excalibur", "Potis Altiare", "Proto-Kılıç"], 3, "Cihazlar & Eşyalar", ""],
["mc", "Ben 10: Ultimate Alien finalinde Vilgax'ın gücünü emerek neredeyse yenilmez hale geldiği kadim boyutlararası varlık kimdir?", "Dagon (Diagon)", ["Maltruant", "Aggregor", "Eon"], 3, "Kötüler", ""],
["mc", "Omnitrix'in DNA örneklerini depoladığı ve Azmuth'un kontrolündeki yapay gezegenin adı nedir?", "Primus", ["Galvan Prime", "Galvan B", "Revonnah"], 3, "Örgütler & Mekânlar", ""],
["mc", "Uzaylı X'in zihnindeki \"Öfke ve Saldırganlık\" ile \"Sevgi ve Şefkat\" kişiliklerinin adları sırasıyla nelerdir?", "Bellicus ve Serena", ["Azmuth ve Myaxx", "Maltruant ve Paradox", "Sugilite ve Tetrax"], 3, "Seri Bilgisi", ""],
["mc", "Nemetrix cihazını tasarlayıp Khyber için uzaylı yırtıcı DNA'larını işleyen Cerebrocrustacean bilim insanı kimdir?", "Dr. Psychobos", ["Albedo", "Dr. Animo", "Inspektor 13"], 3, "Kötüler", ""],
["mc", "Ben 10: Omniverse'te evreni yok eden ve Ben'in Uzaylı X olarak evreni yeniden yaratmasına neden olan cihazın adı nedir?", "Annihilargh", ["Chronosapien Zaman Bombası", "Sub-Energy", "Alpha Rune"], 3, "Cihazlar & Eşyalar", ""],
["mc", "Gelecekteki Ben 10.000'in (Omniverse versiyonu) iki farklı uzaylıyı birleştirip füzyon formları oluşturmak için kullandığı çift cihazın adı nedir?", "Biomnitrix", ["Ultimatrix", "Unitrix", "Nemetrix"], 3, "Cihazlar & Eşyalar", ""],
["mc", "Büyük Yön (Way Big) uzaylısının ait olduğu To'kustar ırkı hangi kozmik olaydan doğar?", "Kozmik Fırtınalar (Cosmic Storms)", ["Kara Delikler", "Süpernova Patlamaları", "Zaman Yarıkları"], 3, "Seri Bilgisi", ""],
["mc", "Ben 10: Ultimate Alien'da ilk kez görünen ve aslında Azmuth'un yarattığı \"Unitrix\" prototipi insan formunda hangi ismi almıştır?", "Eunice", ["Elena", "Ester", "Kai"], 3, "Karakterler", ""],
["tf", "Galvanic Mechamorph (Güncelleme) ırkı, Azmuth'un Galvan B uydusunu yaşanabilir hale getirme deneyi sırasında kazara ortaya çıkmıştır.", true, [], 3, "Seri Bilgisi", ""],
["tf", "Vilgax'ın ana gezegeninin adı Galvan Prime'dır.", false, [], 3, "Örgütler & Mekânlar", "Vilgax'ın gezegeni Vilgaxia'dır; Galvan Prime Azmuth'un gezegenidir."],
["tf", "Chronosapien Zaman Bombası, Omniverse'te alternatif zaman çizgilerindeki tüm Ben'leri silmek için kullanılmıştır.", true, [], 3, "Cihazlar & Eşyalar", ""],
["tf", "Ben, Omniverse finalinde Maltruant'ın başlattığı Büyük Patlama'yı (Big Bang) durdurmak için Feedback ile patlama enerjisini emmiştir.", true, [], 3, "Seri Bilgisi", ""],
["tf", "Eon, aslında başka bir zaman çizgisinden gelen kötü bir Ben Tennyson versiyonudur.", true, [], 3, "Kötüler", ""],
["tf", "Elmas Kafa'nın (Diamondhead) gezegeni Petropia'yı Vilgax yok etmiş, daha sonra Sugilite (Krom Taş'ın koruyucusu) yeniden canlandırmıştır.", true, [], 3, "Örgütler & Mekânlar", ""],
["tf", "Tetrax Shard, Ben'in azılı düşmanı olan kötü bir Petrosapien'dir.", false, [], 3, "Karakterler", "Tetrax, Ben'e akıl hocalığı yapan müttefik bir ödül avcısıdır."],
["tf", "Zs'Skayr'ın gezegeni Anur Phaetos, karanlık Anur Sistemi'nde yer alır.", true, [], 3, "Örgütler & Mekânlar", ""],
["tf", "Gwen Tennyson'ın büyü güçlerini geliştirdiği alternatif büyü boyutunun adı \"Null Void\"dir.", false, [], 3, "Örgütler & Mekânlar", "Doğru ad Ledgerdomain'dir; Null Void Tesisatçıların hapishane boyutudur."],
["tf", "Ben 10: Alien Force dizisinde Kevin Levin'in babasının adının Devin Levin olduğu ve Büyükbaba Max'in eski ortağı olduğu belirtilir.", true, [], 3, "Karakterler", ""],
["txt", "Omnitrix'in yaratıcısı Azmuth'un Galvan toplumundaki unvanı ______'dür.", "İlk Düşünür (First Thinker)", ["İlk Düşünür", "First Thinker"], 3, "Karakterler", ""],
["txt", "Elmas Kafa'nın (Diamondhead) ait olduğu kristal ırkının adı ______'dir.", "Petrosapien", [], 3, "Seri Bilgisi", ""],
["txt", "Ateş Topu'nun (Heatblast) yaşadığı yıldız benzeri ateş gezegeninin adı ______'tur.", "Pyros", [], 3, "Örgütler & Mekânlar", ""],
["txt", "Şimşek Hız'ın (XLR8) ait olduğu süper hızlı sürüngen ırkının adı ______'dır.", "Kineceleran", [], 3, "Seri Bilgisi", ""],
["txt", "Ultimate Alien'da Dagon'u yüzyıllar önce yenen Sonsuzluk Şövalyeleri'nin kurucusunun adı ______'dür.", "Sir George", ["George", "Sör George", "Şövalye George"], 3, "Karakterler", ""],
["txt", "Omniverse'te alternatif boyuttaki Ben 23'ün taktığı mavi Omnitrix'in adı ______'tür.", "Hero Watch", ["Hero Watch Omnitrix"], 3, "Cihazlar & Eşyalar", ""],
["txt", "Ben Tennyson'ın çoklu evrendeki orijinal ana versiyonuna ______ denir.", "Ben Prime", ["Prime Ben"], 3, "Karakterler", ""],
["txt", "Aggregor'un evrenin yaratıldığı yere ulaşmak için peşine düştüğü dört parçalı kozmik haritanın adı ______'dır.", "Sonsuzluk Haritası (Map of Infinity)", ["Sonsuzluk Haritası", "Map of Infinity"], 3, "Cihazlar & Eşyalar", ""],
["txt", "Dört Kol'un (Four Arms) gezegeni olan ve güçlü savaşçıların yaşadığı çöl gezegeninin adı ______'tur.", "Khoros", [], 3, "Örgütler & Mekânlar", ""],
["txt", "Omniverse'te evrenin yaratılışında rol oynayan beşinci boyutsal varlıklara ______ adı verilir.", "Contumelia", [], 3, "Seri Bilgisi", ""],
["mc", "İçindeki iki kişilikle evreni yeniden yaratabilen bu kozmik uzaylı kimdir?", "Uzaylı X", ["Clockwork", "Atomix", "Gravattack"], 3, "Uzaylılar", "", "asset:bn111"],
["mc", "Zamanı manipüle edebilen Chronosapien ırkından bu uzaylı kimdir?", "Clockwork", ["Feedback", "Güncelleme", "NRG"], 3, "Uzaylılar", "", "asset:bn112"],
["mc", "Bozuk bir Galvanic Mechamorph olup Feedback'i yok eden bu düşman kimdir?", "Malware", ["Maltruant", "Khyber", "Dr. Psychobos"], 3, "Kötüler", "", "asset:bn113"],
["mc", "Parmak uçlarından ve antenlerinden elektrik emip fırlatan bu uzaylı kimdir?", "Feedback", ["AmpFibian", "Buzzshock", "Shocksquatch"], 3, "Uzaylılar", "", "asset:bn114"],
["mc", "Nükleer enerji üretebilen bu son derece güçlü uzaylı kimdir?", "Atomix", ["NRG", "Water Hazard", "Gutrot"], 3, "Uzaylılar", "", "asset:bn115"],
["mc", "Yerçekimini kontrol edebilen ve gezegene dönüşebilen bu uzaylı kimdir?", "Gravattack", ["Bloxx", "Armodrillo", "Terraspin"], 3, "Uzaylılar", "", "asset:bn116"],
["mc", "Omnitrix'i icat eden bu Galvanlı dahi kimdir?", "Azmuth", ["Albedo", "Driba", "Blukic"], 3, "Karakterler", "", "asset:bn117"],
["mc", "Zaman Savaşı'nı başlatan bu kötü Chronosapien kimdir?", "Maltruant", ["Eon", "Vilgax", "Aggregor"], 3, "Kötüler", "", "asset:bn118"],
["mc", "Zaman ve çoklu evrenler arasında yolculuk yapan bu gizemli müttefik kimdir?", "Profesör Paradox", ["George", "Max Tennyson", "Eon"], 3, "Karakterler", "", "asset:bn119"],
["mc", "Uzaylıların doğal yırtıcılarına dönüşmeyi sağlayan bu cihaz hangisidir?", "Nemetrix", ["Ultimatrix", "Biomnitrix", "Unitrix"], 3, "Cihazlar & Eşyalar", "", "asset:bn120"]
]}
];

const QZ_RANK_DEF=['Çaylak','Çırak','Usta','Uzman','Efsane'];
const QZ_RANK_MIN=[0,25,50,75,92];                   // rütbe eşikleri (yüzde)
const QZ_DIFF=[null,['⭐','Kolay',1],['⭐⭐','Orta',1.5],['⭐⭐⭐','Zor',2]];   // [yıldız, ad, puan çarpanı]
const QZ_MODES=[['classic','🎯','Klasik','Seçtiğin sayıda rastgele soru. Hızlı bildikçe puan artar.'],['master','🧙','Evren Ustası','Kolaydan zora tüm sorular. 3 canın var; can bitince oyun biter.'],['time','⏱️','Zamana karşı','60 saniye. Doğru puan getirir, yanlış −5 sn götürür.']];
const QZ_QN=[5,10,15,20,0];                          // 0 = hepsi
const QZ_TIME=60;
const QZ_LIM={packs:20,qs:200};
// Var olan paketlere sonradan eklenen hazır sorular: [tür, soru, cevap, şıklar/öğeler, zorluk, kategori, açıklama, görsel, anahtar]
// Anahtar paket içinde kimlik olur ("st"+sid+anahtar). Her kimlik bir cihazda yalnızca bir kez eklenir; silinen soru geri gelmez.
const QZ_ADDS={
mcu:[
['ord','Vizyon tarihine göre eskiden yeniye sırala: MCU’nun ilk filmleri','',['Iron Man','Thor','Avengers','Guardians of the Galaxy','Black Panther','Avengers: Endgame'],1,'Filmler','Iron Man 2008, Thor 2011, Avengers 2012, Guardians of the Galaxy 2014, Black Panther 2018, Endgame ise 2019’da vizyona girdi.','','o1'],
['ord','Vizyon tarihine göre eskiden yeniye sırala: MCU’nun orta dönem filmleri','',['Doctor Strange','Thor: Ragnarok','Avengers: Infinity War','Captain Marvel','Shang-Chi'],2,'Filmler','Doctor Strange 2016, Thor: Ragnarok 2017, Infinity War 2018, Captain Marvel 2019, Shang-Chi ise 2021’de vizyona girdi.','','o2'],
['ord','Vizyon tarihine göre eskiden yeniye sırala: MCU’nun son dönem filmleri','',['Doctor Strange in the Multiverse of Madness','Thor: Love and Thunder','Black Panther: Wakanda Forever','Ant-Man and the Wasp: Quantumania','Guardians of the Galaxy Vol. 3'],3,'Filmler','Sırayla Mayıs 2022, Temmuz 2022, Kasım 2022, Şubat 2023 ve Mayıs 2023’te vizyona girdiler.','','o3']
],
hp:[
['ord','Harry Potter kitaplarını yayın sırasına göre sırala (ilkten sona).','',['Felsefe Taşı','Sırlar Odası','Azkaban Tutsağı','Ateş Kadehi','Zümrüdüanka Yoldaşlığı'],1,'Kitaplar','İlk kitap 1997’de çıktı. Zümrüdüanka Yoldaşlığı beşinci kitaptır ve 2003’te yayımlandı.','','o1'],
['ord','Üç Büyücü Turnuvası’nın görevlerini yapılış sırasına göre diz.','',['Ejderhadan altın yumurtayı almak','Gölün dibinden kurtarılacak kişiyi çıkarmak','Labirentin ortasındaki kupaya ulaşmak'],2,'Hogwarts','Turnuvanın görevleri sırasıyla ejderha, göl ve labirenttir.','','o2'],
['ord','Voldemort’un Hortkuluklarının yok edilme sırasını diz (ilkten sona).','',['Tom Riddle’ın Günlüğü','Marvolo’nun Yüzüğü','Slytherin’in Madalyonu','Hufflepuff’ın Kadehi','Ravenclaw’ın Tacı','Nagini'],3,'Karakterler','Günlüğü Harry, yüzüğü Dumbledore, madalyonu Ron, kadehi Hermione yok etti. Taç Crabbe’in yaktığı büyülü ateşte, Nagini ise Neville’in kılıcıyla yok oldu.','','o3']
],
bb:[
['ord','İlk yayın tarihine göre eskiden yeniye sırala.','',['Breaking Bad','Better Call Saul','El Camino'],1,'Dizi','Breaking Bad 2008’de, Better Call Saul 2015’te, El Camino filmi ise 2019’da yayımlandı.','','o1'],
['ord','Walter White’ın hikâyesindeki bu olayları yaşanma sırasına göre diz.','',['Kanser teşhisi konur','Tuco Salamanca ile karşılaşır','Gus Fring için çalışmaya başlar','Gus Fring ölür','Hank, Walt’ın Heisenberg olduğunu öğrenir'],2,'Dizi','Teşhis pilot bölümde, Tuco 1. sezonda, Gus ile çalışma 3. sezonda, Gus’ın ölümü 4. sezon finalinde, Hank’in gerçeği öğrenmesi ise 5. sezonda yaşanır.','','o2'],
['ord','Bu Breaking Bad bölümlerini yayın sırasına göre diz.','',['Pilot','Fly','Crawl Space','Ozymandias','Felina'],3,'Dizi','Pilot 1. sezonun ilk bölümü, Fly 3. sezonun 10., Crawl Space 4. sezonun 11., Ozymandias 5. sezonun 14., Felina ise 16. ve son bölümdür.','','o3']
],
dc:[
['ord','Vizyon tarihine göre eskiden yeniye sırala.','',['Batman Begins','The Dark Knight','The Dark Knight Rises','Man of Steel','Wonder Woman'],1,'Filmler','Sırayla 2005, 2008, 2012, 2013 ve 2017’de vizyona girdiler.','','o1'],
['ord','Çizgi romanlardaki ilk çıkış yıllarına göre eskiden yeniye sırala.','',['Superman','Batman','Wonder Woman','Supergirl','Cyborg'],2,'Çizgi Roman Tarihi','Superman 1938, Batman 1939, Wonder Woman 1941, Supergirl (Kara Zor-El) 1959, Cyborg ise 1980’de ilk kez göründü.','','o2']
],
ben:[
['ord','Ben 10 serilerini ilk yayın tarihine göre eskiden yeniye sırala.','',['Ben 10','Ben 10: Alien Force','Ben 10: Ultimate Alien','Ben 10: Omniverse'],1,'Seriler','Sırayla 2005, 2008, 2010 ve 2012’de yayın hayatına başladılar.','','o1']
]};
const qzAddRows=sid=>QZ_ADDS[sid]||[];
const QZ_TYPES=[['mc','4 şıklı'],['tf','Doğru / Yanlış'],['txt','Yazarak'],['ord','Sıralama']];
const QZ_LEGACY_SIDS=['mcu','hp','bb'];               // DC paketinden önce sunulan hazır paketler
// Uygulamaya gömülü görseller: "asset:dc31" gibi kısa bir başvuru saklanır, görsel QZ_ASSETS içinde durur
const qzAssetKey=v=>{ const m=/^asset:([a-z0-9]{1,16})$/.exec(String(v||'').trim()); return (m&&window.QZ_ASSETS&&window.QZ_ASSETS[m[1]])?m[1]:''; };
const qzUrl=v=>{ const k=qzAssetKey(v); return k?'asset:'+k:(safeUrl(v)||''); };
const qzImgSrc=v=>{ const k=qzAssetKey(v); if(k){ qzWarmLater(k); return window.QZ_ASSETS[k]; } return safeUrl(v); };
const qzCoverHTML=(p,size)=>{ const k=qzAssetKey(p.cover); return k?`<img class="mv-poster-img" src="${window.QZ_ASSETS[k]}" alt="" decoding="async" data-e="${_tx(p.emoji||'🧠')}" onerror="this.replaceWith(document.createTextNode(this.dataset.e))">`:mvPosterImg(p.cover,size,false); };
// ---- Çevrimdışı görseller (paket ilk açıldığında indirilir) ----
// "gorseller/*.webp" açılışta topluca DEĞİL, ihtiyaç oldukça Cache Storage'a yazılır:
//  • bir paket ilk açıldığında paketin görselleri (kapak + soru görselleri) indirilir → paket sonradan internetsiz de oynanır,
//  • Bilgi Yarışması listesi ilk görününce yalnızca paket kapakları (küçük) indirilir,
//  • ekranda gösterilen ama önbellekte olmayan tek bir görsel (ör. Günün Sorusu) arka planda önbelleğe alınır,
//  • önbellekte olanlar internet kullanmadan blob adresine çevrilir (açılışta, paket açılırken).
// Service worker dosyasına dokunmaya gerek yok. Yeni görsel eklenince QZ_ASSETS'e yazmak yeter; aynı adlı dosya DEĞİŞTİRİLİRSE QZ_AC_NAME'in sürümünü artır.
const QZ_AC_NAME='bobin-gorseller-v1';
let _qzAcP=null; const _qzBusy=new Set(); let _qzLater=new Set(), _qzLaterT=null;
function qzAc(){ return _qzAcP||(_qzAcP=(async()=>{ try{ return ('caches' in window&&window.URL&&URL.createObjectURL)?await caches.open(QZ_AC_NAME):null; }catch(e){ return null; } })()); }
const qzRawKey=k=>!!(window.QZ_ASSETS&&/^gorseller\//.test(window.QZ_ASSETS[k]||''));
// keys: anahtar listesi (yoksa hepsi) · net: önbellekte yoksa indir (false = yalnızca önbellekten oku)
async function qzAssetsWarm(keys,net){
  const c=await qzAc(); if(!c||!window.QZ_ASSETS) return 0;
  const todo=(keys||Object.keys(window.QZ_ASSETS)).filter(k=>qzRawKey(k)&&!_qzBusy.has(k));
  todo.forEach(k=>_qzBusy.add(k));
  let n=0, i=0;
  const one=async()=>{
    while(i<todo.length){
      const k=todo[i++], u=window.QZ_ASSETS[k];
      try{
        let r=await c.match(u);
        if(!r&&net&&navigator.onLine!==false){
          const f=await fetch(u);
          if(f&&f.ok&&/^image\//.test(f.headers.get('content-type')||'')){ await c.put(u,f.clone()); r=f; }
        }
        if(r){ window.QZ_ASSETS[k]=URL.createObjectURL(await r.blob()); n++; }
      }catch(e){}
      _qzBusy.delete(k);
    }
  };
  await Promise.all([one(),one(),one(),one()]);
  return n;
}
// bir paketin (kapak + soru) görsel anahtarları
function qzPackKeys(p){ const s=new Set(); const add=v=>{ const k=qzAssetKey(v); if(k) s.add(k); }; if(p){ add(p.cover); (p.qs||[]).forEach(q=>add(q&&q.img)); } return [...s]; }
// paket ilk açıldığında: paketin görsellerini indir/önbelleğe al
function qzPackWarm(p){ const ks=qzPackKeys(p).filter(qzRawKey); if(ks.length) qzAssetsWarm(ks,true); }
// görsel adresi alınırken önbellekte değilse arka planda önbelleğe al (kısa bir gecikmeyle toplu)
function qzWarmLater(k){
  if(!qzRawKey(k)||_qzBusy.has(k)) return;
  _qzLater.add(k); clearTimeout(_qzLaterT);
  _qzLaterT=setTimeout(()=>{ const ks=[..._qzLater]; _qzLater=new Set(); qzAssetsWarm(ks,true); },1200);
}
let _qzCovDone=false;
function qzCoversWarm(){ if(_qzCovDone) return; _qzCovDone=true; try{ qzAssetsWarm([...new Set(qzPacks().map(p=>qzAssetKey(p.cover)).filter(Boolean))],true); }catch(e){ _qzCovDone=false; } }
// games.js yüklenirken: daha önce önbelleğe alınmış görselleri (internet kullanmadan) blob adresine çevir.
// index.html'deki gmLoad bu işin bitmesini (en fazla 1,5 sn) bekler; oyunlar ilk çizildiğinde görseller hazır olur.
window.__gmWarm=qzAssetsWarm(null,false);

let QZ=null, _qzPack=null, _qzCfg={mode:'classic',qn:10,cat:'',d:0}, _qzRef=null, _qzSaveT=null;

// ---------- veri ----------
function qzStr(s,n){ return _clean(s).replace(/\s+/g,' ').trim().slice(0,n); }
function qzNorm(s){ return String(s||'').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N}]+/gu,''); }
function qzLev(a,b){
  if(a===b) return 0; const m=a.length, n=b.length; if(!m) return n; if(!n) return m;
  let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur; }
  return prev[n];
}
// yazılı cevap: Türkçe karakter/büyük-küçük harf/noktalama farkı yok; uzun cevaplarda 1–2 harflik yazım hatası tolere edilir
function qzMatch(q,input){
  const x=qzNorm(input); if(!x) return false;
  return [q.a].concat(q.alt||[]).some(a=>{
    const y=qzNorm(a); if(!y) return false; if(x===y) return true;
    const tol=y.length>=12?2:y.length>=7?1:0; return tol>0&&qzLev(x,y)<=tol;
  });
}
function qzCleanQ(x){
  if(!x||typeof x!=='object') return null;
  const type=x.type==='tf'||x.type==='txt'||x.type==='ord'?x.type:'mc';
  const q={id:String(x.id||'').replace(/[^\w-]/g,'')||gtUid('q'),type,t:qzStr(x.t,300),a:'',w:[],alt:[],d:[1,2,3].indexOf(+x.d)>=0?+x.d:2,cat:qzStr(x.cat,24),img:qzUrl(x.img),exp:qzStr(x.exp,400)};
  if(!q.t) return null;
  if(type==='ord'){   // sıralama: w = öğeler DOĞRU sırayla (3–6), a = okunur özet
    const sn=new Set(), w=[];
    (Array.isArray(x.w)?x.w:[]).forEach(v=>{ v=qzStr(v,60); const k=qzNorm(v); if(v&&k&&!sn.has(k)&&w.length<6){ sn.add(k); w.push(v); } });
    if(w.length<3) return null;
    q.w=w; q.a=w.join(' → '); return q;
  }
  if(type==='tf'){ q.a=(x.a===true||x.a==='true'); return q; }
  q.a=qzStr(x.a,120); if(!q.a) return null;
  const seen=new Set([qzNorm(q.a)]);
  if(type==='mc'){
    (Array.isArray(x.w)?x.w:[]).forEach(v=>{ v=qzStr(v,120); const k=qzNorm(v); if(v&&k&&!seen.has(k)&&q.w.length<3){ seen.add(k); q.w.push(v); } });
    if(!q.w.length) return null;
  } else {
    (Array.isArray(x.alt)?x.alt:[]).forEach(v=>{ v=qzStr(v,120); const k=qzNorm(v); if(v&&k&&!seen.has(k)&&q.alt.length<8){ seen.add(k); q.alt.push(v); } });
  }
  return q;
}
function qzCleanBest(b){
  const o={}; if(!b||typeof b!=='object') return o;
  ['classic','master','time'].forEach(k=>{
    const x=b[k]; if(!x||typeof x!=='object') return;
    const n=v=>Math.max(0,Math.min(1e7,Math.round(+v)||0));
    o[k]={score:n(x.score),correct:n(x.correct),total:n(x.total),rank:Number.isInteger(x.rank)&&x.rank>=0&&x.rank<=4?x.rank:-1,at:+x.at||0};
  });
  return o;
}
function qzCleanPack(x,keep){
  if(!x||typeof x!=='object') return null;
  const p={id:keep?String(x.id||'').replace(/[^\w-]/g,''):'',sid:/^[a-z]{1,8}$/.test(x.sid||'')?x.sid:'',name:qzStr(x.name,40)||'Adsız paket',
    emoji:[...qzStr(x.emoji,8)].slice(0,2).join('')||'🎬',color:gtColor(x.color,'#d4a24e'),desc:qzStr(x.desc,140),cover:qzUrl(x.cover),
    ranks:QZ_RANK_DEF.map((d,i)=>qzStr(Array.isArray(x.ranks)?x.ranks[i]:'',20)||d),created:+x.created||Date.now(),updated:+x.updated||Date.now(),qs:[],best:{},wrong:[],plays:0};
  if(!p.id) p.id=gtUid('p');
  const seen=new Set();
  (Array.isArray(x.qs)?x.qs:[]).slice(0,QZ_LIM.qs).forEach(r=>{ const c=qzCleanQ(r); if(!c) return; if(seen.has(c.id)) c.id=gtUid('q'); seen.add(c.id); p.qs.push(c); });
  if(keep){
    p.best=qzCleanBest(x.best); p.plays=Math.max(0,Math.min(1e6,Math.round(+x.plays)||0));
    p.wrong=(Array.isArray(x.wrong)?x.wrong:[]).map(String).filter((id,i,a)=>seen.has(id)&&a.indexOf(id)===i).slice(0,100);
  }
  return p;
}
function qzData(){
  S.games=S.games||{};
  let g=S.games.quiz;
  if(!g||typeof g!=='object'||Array.isArray(g)||!Array.isArray(g.packs)) g=S.games.quiz={packs:[],seeded:false};
  if(g!==_qzRef){   // yeni ya da buluttan gelen veri: bir kez temizle
    _qzRef=g; const ids=new Set();
    g.packs=g.packs.map(p=>qzCleanPack(p,true)).filter(Boolean).slice(0,QZ_LIM.packs).map(p=>{ if(ids.has(p.id)) p.id=gtUid('p'); ids.add(p.id); return p; });
    if(Array.isArray(g.offered)) g.offered=g.offered.filter(s=>/^[a-z]{1,8}$/.test(s)).slice(0,50); else delete g.offered;
    if(Array.isArray(g.added)) g.added=g.added.filter(s=>/^[\w-]{1,40}$/.test(s)).slice(-300); else delete g.added;
  }
  return g;
}
function qzPacks(){ return qzData().packs; }
function qzPack(id){ return qzPacks().find(p=>p.id===id); }
function qzSaveSoon(){ clearTimeout(_qzSaveT); _qzSaveT=setTimeout(qzSaveNow,400); }
function qzSaveNow(){ if(_qzSaveT){ clearTimeout(_qzSaveT); _qzSaveT=null; } saveS(); }
window.addEventListener('pagehide',()=>{ if(_qzSaveT) qzSaveNow(); });
function qzFromStarter(st){
  return qzCleanPack({name:st.name,emoji:st.emoji,color:st.color,desc:st.desc,cover:st.cover,ranks:st.ranks,sid:st.sid,qs:st.qs.concat(qzAddRows(st.sid)).map(r=>qzRowObj(r,st.sid))},false);
}
function qzRowObj(r,sid){
  const [type,t,a,w,d,cat,exp,img]=r;
  const o=type==='tf'?{type,t,a,d,cat,exp,img}:type==='txt'?{type,t,a,alt:w,d,cat,exp,img}:{type,t,a,w,d,cat,exp,img};
  if(r[8]) o.id='st'+sid+r[8];
  return o;
}
const qzOffered=d=>new Set(Array.isArray(d.offered)?d.offered:(d.seeded?QZ_LEGACY_SIDS:[]));
function qzInit(){   // hazır paketleri her paket için bir kez sunar (silinen paket kendiliğinden geri gelmez)
  const d=qzData(), off=qzOffered(d), first=!d.seeded; let n=0;
  QZ_STARTERS.forEach(st=>{
    if(off.has(st.sid)) return; off.add(st.sid);
    if(d.packs.some(p=>p.sid===st.sid)||d.packs.length>=QZ_LIM.packs) return;
    const p=qzFromStarter(st); if(first) d.packs.push(p); else d.packs.unshift(p); n++;
  });
  const was=Array.isArray(d.offered)?d.offered.length:-1, was2=Array.isArray(d.added)?d.added.length:-1;
  d.seeded=true; d.offered=[...off];
  const done=new Set(Array.isArray(d.added)?d.added:[]); let nAdd=0;     // var olan paketlere yeni hazır soruları bir kez ekle
  Object.keys(QZ_ADDS).forEach(sid=>{
    const p=d.packs.find(x=>x.sid===sid); if(!p) return;
    QZ_ADDS[sid].forEach(r=>{
      const o=qzRowObj(r,sid); if(done.has(o.id)) return; done.add(o.id);
      if(p.qs.some(q=>q.id===o.id)||p.qs.length>=QZ_LIM.qs) return;
      const c=qzCleanQ(o); if(c){ p.qs.push(c); nAdd++; }
    });
  });
  d.added=[...done].slice(-300);
  if(n||nAdd||was!==d.offered.length||was2!==d.added.length) qzSaveNow();
}
const qzCats=p=>{ const m=new Map(); p.qs.forEach(q=>{ const c=q.cat||'Genel'; m.set(c,(m.get(c)||0)+1); }); return [...m.entries()]; };
const qzAnsText=q=>q.type==='tf'?(q.a?'Doğru':'Yanlış'):q.a;
// ---------- sıralama sorusu: ortak arayüz ----------
// Oyuncuya öğeler karışık gelir; doğru sırayla dokunur (dokunulan satıra 1, 2, 3… yazılır), "Onayla" ile gönderir.
// picks = dokunma sırasıyla satır indeksleri · lock = joker ile açılıp kilitlenen baştaki satır sayısı · ks[i] = i. satırın doğru sırası
const qoLetter=i=>String.fromCharCode(65+i);
function qoRows(o){
  const n=o.items.length;
  return `<div class="qo" id="qoBox">${o.items.map((t,i)=>{ const k=o.picks.indexOf(i), pk=k>=0;
    return `<button type="button" class="qo-row${pk?' pk':''}${pk&&k<o.lock?' lk':''}" data-i="${i}" onclick="qoPick(${i})"><span class="qo-no">${pk?k+1:qoLetter(i)}</span><span class="qo-t">${_tx(t)}</span></button>`; }).join('')}
    <div class="qo-bar"><button type="button" class="btn btn-g" id="qoReset" onclick="qoReset()" ${o.picks.length<=o.lock?'disabled':''}>↺ Sıfırla</button><button type="button" class="btn btn-p" id="qoOk" onclick="qoSubmit()" ${o.picks.length<n?'disabled':''}>Onayla ✓</button></div></div>`;
}
function qoRevealHTML(items,ks,picks){
  const order=items.map((t,i)=>i).sort((a,b)=>ks[a]-ks[b]);
  return `<div class="qo" id="qoBox">${order.map(i=>{ const k=picks?picks.indexOf(i):-1, right=k===ks[i];
    return `<div class="qo-row${picks?(right?' ok':' bad'):''}"><span class="qo-no">${ks[i]+1}</span><span class="qo-t">${_tx(items[i])}</span>${(picks&&!right&&k>=0)?`<small>sen: ${k+1}</small>`:''}</div>`; }).join('')}</div>`;
}
function qoCtx(){
  if(_gmView==='rmroom'&&RM&&RM.room&&RM.room.status==='q'&&RM.room.round&&RM.room.round.k==='ord'&&RM.my&&!RM.my.done&&Array.isArray(RM.room.round.opts)){
    const m=RM.my; if(!Array.isArray(m.picks)) m.picks=[];
    return {o:{items:RM.room.round.opts,picks:m.picks,lock:m.lock|0},kind:'rm'};
  }
  const g=QZ;
  if(_gmView==='qzpack'&&g&&g.phase==='play'&&g.cur&&g.cur.q.type==='ord'&&!g.answered&&!g.hand){
    const c=g.cur; if(!Array.isArray(c.picks)) c.picks=[];
    return {o:{items:c.opts.map(x=>x.t),picks:c.picks,lock:c.lock|0},kind:'qz'};
  }
  return null;
}
function qoRefresh(x){
  const box=document.getElementById('qoBox'); if(!box) return;
  box.querySelectorAll('.qo-row').forEach(b=>{ const i=+b.dataset.i, k=x.o.picks.indexOf(i), pk=k>=0;
    b.classList.toggle('pk',pk); b.classList.toggle('lk',pk&&k<x.o.lock); const no=b.querySelector('.qo-no'); if(no) no.textContent=pk?(k+1):qoLetter(i); });
  const r=document.getElementById('qoReset'); if(r) r.disabled=x.o.picks.length<=x.o.lock;
  const ok=document.getElementById('qoOk'); if(ok) ok.disabled=x.o.picks.length<x.o.items.length;
}
function qoPick(i){
  const x=qoCtx(); if(!x) return; const p=x.o.picks, k=p.indexOf(i|0);
  if(k>=0){ if(k<x.o.lock) return; p.splice(k,1); } else if(p.length<x.o.items.length&&(i|0)>=0&&(i|0)<x.o.items.length) p.push(i|0);
  qoRefresh(x);
}
function qoUndo(){ const x=qoCtx(); if(!x||x.o.picks.length<=x.o.lock) return; x.o.picks.pop(); qoRefresh(x); }
function qoReset(){ const x=qoCtx(); if(!x) return; x.o.picks.length=Math.min(x.o.picks.length,x.o.lock); qoRefresh(x); }
function qoSubmit(){
  const x=qoCtx(); if(!x||x.o.picks.length<x.o.items.length) return;
  if(x.kind==='rm') rmAnswer(x.o.picks.slice()); else qzAnswer(x.o.picks.slice());
}
function qoKey(e,rm){   // klavye: A–F seç · Backspace geri al · Enter onayla
  if(/^[a-fA-F]$/.test(e.key)){ e.preventDefault(); qoPick(e.key.toUpperCase().charCodeAt(0)-65); return true; }
  if(e.key==='Backspace'){ e.preventDefault(); qoUndo(); return true; }
  if(e.key==='Enter'){ e.preventDefault(); qoSubmit(); return true; }
  return false;
}
function qzRankIdx(pct){ let r=0; QZ_RANK_MIN.forEach((m,i)=>{ if(pct*100>=m) r=i; }); return r; }

// ---------- oyun motoru ----------
function qzStop(){
  const g=QZ; if(!g) return;
  g.dead=true; clearTimeout(g.tm); clearTimeout(g.adv); clearInterval(g.tick); QZ=null;
  if(g.phase==='play'&&g.log.length) qzSaveNow();
}
function qzPool(p){ return p.qs.filter(q=>(!_qzCfg.cat||(q.cat||'Genel')===_qzCfg.cat)&&(!_qzCfg.d||q.d===_qzCfg.d)); }
function qzT(q){ return (q.type==='tf'?15:q.type==='txt'?35:q.type==='ord'?30+5*Math.max(0,q.w.length-3):(q.t.length>140?30:25))+(q.img?5:0); }
function qzOpts(q){
  if(q.type==='tf') return [{t:'Doğru',ok:q.a===true},{t:'Yanlış',ok:q.a===false}];
  if(q.type==='mc') return gmShuffle([{t:q.a,ok:true}].concat(q.w.map(t=>({t,ok:false}))));
  if(q.type==='ord'){   // k = doğru sıra; karışık sıra doğru sıradan farklı olsun
    let o; for(let n=0;n<10;n++){ o=gmShuffle(q.w.map((t,k)=>({t,k}))); if(o.some((x,i)=>x.k!==i)) break; }
    return o;
  }
  return [];
}
function qzStart(mode){
  const p=qzPack(_qzPack); if(!p) return;
  mode=(typeof mode==='string'&&mode)?mode:_qzCfg.mode;
  const pool=mode==='review'?p.qs.filter(q=>p.wrong.indexOf(q.id)>=0):qzPool(p);
  if(!pool.length){ toast(mode==='review'?'Yanlış yaptığın soru kalmadı':'Bu filtreyle soru yok','error'); return; }
  qzStop();
  let list;
  if(mode==='master') list=[1,2,3].reduce((a,d)=>a.concat(gmShuffle(pool.filter(q=>q.d===d))),[]);
  else {
    list=gmShuffle(pool.slice());
    const n=mode==='review'?Math.min(list.length,20):(mode==='classic'&&_qzCfg.qn?_qzCfg.qn:list.length);
    list=list.slice(0,n);
  }
  const g=QZ={phase:'play',mode,pid:p.id,list,i:0,n:0,score:0,correct:0,wrong:0,skipped:0,streak:0,best:0,lives:3,jokers:mode==='time'?0:mode==='master'?2:3,skips:mode==='time'?0:1,log:[],
    cur:null,answered:false,advanced:false,usedJ:false,t0:0,T:0,tm:null,adv:null,tick:null,endsAt:0,dead:false,exh:false,rec:false,sum:null,pct:0,rank:-1,lvlNew:false,lastD:0};
  gtTop(); qzNext(g);
}
function qzNext(g){
  if(QZ!==g||g.dead||g.phase!=='play') return;
  if(g.mp){ qzNextMp(g); return; }
  if(g.i>=g.list.length){ qzFinish(g,true); return; }
  if(g.mode==='time'&&g.n>0&&Date.now()>=g.endsAt){ qzFinish(g); return; }
  const q=g.list[g.i++]; g.n++;
  g.lvlNew=g.mode==='master'&&g.n>1&&q.d!==g.lastD; g.lastD=q.d;
  g.cur={q,opts:qzOpts(q),picks:[],lock:0}; g.answered=false; g.advanced=false; g.usedJ=false; g.t0=Date.now(); g.T=qzT(q);
  if(g.mode==='time'&&g.n===1){ g.endsAt=g.t0+QZ_TIME*1000; qzTickStart(g); }
  renderGamesPage();
}
// ---------- çok oyunculu (aynı cihazda sırayla) ----------
function qzMpOpen(){
  const p=qzPack(_qzPack); if(!p) return;
  if(qzPool(p).length<MP_MIN){ toast('Çok oyunculu için en az '+MP_MIN+' soru gerekir','error'); return; }
  mpOpenSetup('qz');
}
function qzStartMp(sess){
  const p=qzPack(_qzPack); if(!p||!sess) return;
  const pool=qzPool(p), want=Math.min(_qzCfg.qn||pool.length,pool.length), Q=mpQ(sess,want);
  if(!Q){ _gmView='qzpack'; renderGamesPage(); toast('Bu ayarla '+sess.n+' oyuncu için yeterli soru yok','error'); return; }
  qzStop();
  const list=gmShuffle(pool.slice()).slice(0,Q);
  sess.s=-1;
  const g=QZ={phase:'play',mode:'classic',pid:p.id,list,i:0,n:0,score:0,correct:0,wrong:0,skipped:0,streak:0,best:0,lives:0,jokers:0,skips:0,log:[],
    cur:null,answered:false,advanced:false,usedJ:false,t0:0,T:0,tm:null,adv:null,tick:null,endsAt:0,dead:false,exh:false,rec:false,sum:null,pct:0,rank:-1,lvlNew:false,lastD:0,
    mp:sess,pos:null,hand:false,round:[]};
  _gmView='qzpack'; gtTop(); qzNext(g);
}
function qzNextMp(g){
  const pos=mpStep(g.mp);
  if(!pos){ qzFinish(g,true); return; }
  const q=g.list[pos.q]; if(!q){ qzFinish(g,true); return; }
  const keep=!pos.first&&g.cur&&g.cur.q===q;               // "Herkes aynı soru": şıklar herkes için aynı sırada
  g.pos=pos; g.n=pos.q+1;
  if(pos.first) g.round=[];
  g.cur={q,opts:keep?g.cur.opts:qzOpts(q),picks:[],lock:0};
  g.answered=false; g.advanced=false; g.usedJ=false; g.T=qzT(q); g.hand=true;
  renderGamesPage(); gtTop();
}
function qzGo(){ const g=QZ; if(!g||!g.mp||!g.hand||g.phase!=='play') return; g.hand=false; g.t0=Date.now(); renderGamesPage(); gtTop(); }

function qzTickStart(g){
  clearInterval(g.tick);
  const upd=()=>{
    if(QZ!==g||g.phase!=='play'){ clearInterval(g.tick); return; }
    const left=Math.max(0,g.endsAt-Date.now());
    const c=document.getElementById('qzClock'); if(c) c.textContent=Math.ceil(left/1000)+' sn';
    const b=document.getElementById('qzTB'); if(b) b.style.transform='scaleX('+Math.min(1,left/(QZ_TIME*1000))+')';
    if(left<=0) qzFinish(g);
  };
  upd(); g.tick=setInterval(upd,250);
}
function qzAfter(){
  const g=QZ; if(!g||g.phase!=='play'||!g.cur||g.answered||g.hand) return;
  const inp=document.getElementById('qzIn'); if(inp){ try{ inp.focus({preventScroll:true}); }catch(e){ inp.focus(); } }
  if(g.mode==='time') return;
  const b=document.getElementById('qzTB'), ms=g.T*1000;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(QZ!==g||g.answered) return;
    if(b){ b.style.transition='transform '+(ms/1000)+'s linear'; b.style.transform='scaleX(0)'; }
  }));
  clearTimeout(g.tm); g.tm=setTimeout(()=>qzAnswer(-1),ms);
}
function qzMark(g,q,ok){
  const p=qzPack(g.pid); if(!p) return;
  const i=p.wrong.indexOf(q.id);
  if(ok){ if(i>=0) p.wrong.splice(i,1); }
  else if(i<0){ p.wrong.unshift(q.id); if(p.wrong.length>100) p.wrong.length=100; }
}
function qzSubmit(){ const i=document.getElementById('qzIn'); if(i) qzAnswer(i.value); }
function qzAnswer(v){
  const g=QZ; if(!g||g.phase!=='play'||!g.cur||g.answered||g.hand) return;
  const c=g.cur, q=c.q, timeout=(v===-1);
  let ok=false, pick='';
  if(!timeout){
    if(q.type==='txt'){ pick=String(v==null?'':v).trim(); if(!pick) return; ok=qzMatch(q,pick); }
    else if(q.type==='ord'){
      if(!Array.isArray(v)||v.length!==c.opts.length||new Set(v).size!==v.length||v.some(ix=>!c.opts[ix])) return;
      ok=v.every((ix,pos)=>c.opts[ix].k===pos); pick=v.map(ix=>c.opts[ix].t).join(' → ');
    }
    else { const o=c.opts[v]; if(!o) return; ok=!!o.ok; pick=o.t; }
  }
  g.answered=true; clearTimeout(g.tm);
  const ms=Date.now()-g.t0, mult=QZ_DIFF[q.d][2];
  let pts=0;
  const P=g.mp?g.mp.players[g.pos.pi]:g, hide=!!g.mp&&g.mp.mode==='all'&&!g.pos.last;   // çok oyunculuda puan oyuncuya yazılır
  if(ok){
    P.correct++; P.streak++; P.best=Math.max(P.best,P.streak);
    if(g.mode==='time') pts=Math.round(mult*100)+10*Math.min(P.streak-1,10);
    else {
      const rem=Math.max(0,g.T*1000-ms)/(g.T*1000);
      pts=Math.round(mult*(100+100*rem)*(g.usedJ?0.5:1))+(g.mode==='master'?10*Math.min(P.streak-1,10):0);
    }
    P.score+=pts;
  } else {
    P.wrong++; P.streak=0;
    if(g.mode==='time') g.endsAt-=5000;
    if(g.mode==='master') g.lives--;
  }
  if(g.mp){ P.n++; P.ms+=ms; g.round.push({color:P.color,emoji:P.emoji,name:P.name,ok,pts,timeout}); mpSync(g.mp,g.pos); }
  else qzMark(g,q,ok);
  g.log.push({id:q.id,t:q.t,type:q.type,d:q.d,cat:q.cat||'Genel',a:qzAnsText(q),exp:q.exp,ok,timeout,pts,ms,pick,skip:false,pi:g.mp?g.pos.pi:0});
  // arayüz
  document.querySelectorAll('#gamesPageBody .gq-opt').forEach((b,j)=>{ b.disabled=true; b.classList.remove('off'); b.classList.add(hide?(j===v?'sel':'dim'):(c.opts[j]&&c.opts[j].ok?'ok':(j===v?'bad':'dim'))); });
  if(q.type==='ord'){
    const box=document.getElementById('qoBox');
    if(box){ if(hide){ box.querySelectorAll('.qo-row').forEach(b=>{ b.disabled=true; }); const bar=box.querySelector('.qo-bar'); if(bar) bar.style.display='none'; }
      else box.outerHTML=qoRevealHTML(c.opts.map(o=>o.t),c.opts.map(o=>o.k),timeout?null:v); }
  }
  const inp=document.getElementById('qzIn'); if(inp){ inp.disabled=true; inp.classList.add(hide?'sel':(ok?'ok':'bad')); }
  const sb=document.getElementById('qzSubmit'); if(sb) sb.disabled=true;
  const tb=document.getElementById('qzTB'); if(tb&&g.mode!=='time'){ tb.style.transition='none'; tb.style.transform='scaleX('+Math.max(0,1-ms/(g.T*1000))+')'; }
  const manual=!!q.exp&&g.mode!=='time';
  const head=ok?`✅ Doğru! <span class="gq-pts">+${pts}</span>`:timeout?'⏰ Süre doldu':(g.mode==='time'?'❌ Yanlış <span class="gq-pts bad">−5 sn</span>':'❌ Yanlış');
  const ans=((!ok&&q.type!=='ord')||q.type==='txt')?`<div class="qz-ra">Doğru cevap: <b>${_tx(qzAnsText(q))}</b></div>`:'';
  const lost=g.mode==='master'&&g.lives<=0?'<div class="qz-ra">💔 Canların bitti.</div>':'';
  const rev=document.getElementById('qzRev');
  if(rev){ rev.className='qz-rev show '+(ok?'ok':'bad'); rev.innerHTML=`<div class="qz-rh">${head}</div>${ans}${manual?`<div class="qz-exp">💡 ${_tx(q.exp)}</div>`:''}${lost}`; }
  const sc=document.getElementById('qzSub'); if(sc) sc.innerHTML=qzSubHTML(g);
  if(g.mp){
    if(hide&&rev){ rev.className='qz-rev show'; rev.innerHTML='<div class="qz-rh">🔒 Cevabın kaydedildi</div><div class="qz-ra">Cihazı sıradaki oyuncuya ver.</div>'; }
    else if(rev&&g.mp.mode==='all') rev.innerHTML+=mpRoundHTML(g.round);
    mpBarRefresh(g.mp,g.pos.pi);
  }
  const needNext=g.mp?(!hide&&(g.mp.mode==='all'||manual)):manual;
  try{ if(navigator.vibrate) navigator.vibrate(hide?10:(ok?12:[30,40,30])); }catch(e){}
  if(needNext){
    const nb=document.getElementById('qzNext');
    if(nb){ nb.style.display=''; nb.textContent=g.mp?(g.mp.s>=mpTotal(g.mp)-1?'Sonucu gör ▶':'Sonraki ▶'):((g.mode==='master'&&g.lives<=0)||g.i>=g.list.length?'Sonucu gör ▶':'Sonraki ▶'); try{ nb.focus({preventScroll:true}); }catch(e){} }
  } else g.adv=setTimeout(qzContinue,hide?700:g.mode==='time'?(ok?420:950):q.type==='ord'?(ok?1500:3600):(ok?900:1800));
}
function qzContinue(){
  const g=QZ; if(!g||g.phase!=='play'||!g.answered||g.advanced) return;
  g.advanced=true; clearTimeout(g.adv);
  if(g.mode==='master'&&g.lives<=0) qzFinish(g); else qzNext(g);
}
function qzSkip(){
  const g=QZ; if(!g||g.phase!=='play'||!g.cur||g.answered) return;
  if(g.mode==='time') g.endsAt-=3000; else if(g.skips>0) g.skips--; else return;
  const q=g.cur.q; g.answered=true; g.advanced=true; clearTimeout(g.tm); g.skipped++; g.streak=0;
  g.log.push({id:q.id,t:q.t,type:q.type,d:q.d,cat:q.cat||'Genel',a:qzAnsText(q),exp:q.exp,ok:false,timeout:false,pts:0,ms:Date.now()-g.t0,pick:'',skip:true});
  qzNext(g);
}
function qzJoker(){
  const g=QZ; if(!g||g.phase!=='play'||!g.cur||g.answered||g.usedJ||g.jokers<=0) return;
  const q=g.cur.q;
  if(q.type==='tf'){ toast('Doğru/Yanlış sorusunda joker kullanılamaz','info'); return; }
  if(q.type==='ord'){   // joker: doğru sıradaki ilk öğeyi yerleştirir ve kilitler
    const f=g.cur.opts.findIndex(o=>o.k===0); if(f<0) return;
    if(g.cur.picks[0]!==f) g.cur.picks=[f];   // ilk seçim zaten doğruysa diğer seçimler korunur
    g.cur.lock=1; const x=qoCtx(); if(x) qoRefresh(x);
  } else if(q.type==='mc'){
    const wrong=g.cur.opts.map((o,i)=>o.ok?-1:i).filter(i=>i>=0);
    if(wrong.length<2){ toast('Bu soruda joker kullanılamaz','info'); return; }
    const off=gmShuffle(wrong).slice(0,2), els=document.querySelectorAll('#gamesPageBody .gq-opt');
    off.forEach(j=>{ if(els[j]){ els[j].classList.add('off'); els[j].disabled=true; } });
  } else {
    const h=document.getElementById('qzHint');
    if(h) h.textContent='İpucu: '+String(q.a).split(/\s+/).map(w=>w.split('').map((c,i)=>i===0?c:(/[\p{L}\p{N}]/u.test(c)?'_':c)).join(' ')).join('   ');
  }
  g.usedJ=true; g.jokers--;
  const jb=document.getElementById('qzJoker'); if(jb){ jb.disabled=true; jb.innerHTML='🃏 Joker · '+g.jokers; }
}
function qzQuit(){ const g=QZ; if(!g) return; if(g.phase==='play'&&g.log.length) qzFinish(g); else { qzStop(); renderGamesPage(); gtTop(); } }
function qzExit(){ qzStop(); renderGamesPage(); gtTop(); }
function qzSaveBest(p,g){
  const prev=p.best[g.mode], cur={score:g.score,correct:g.correct,total:g.mode==='master'?g.list.length:g.log.length,rank:g.rank,at:Date.now()};
  const better=g.mode==='classic'?(!prev||cur.score>prev.score):(!prev||cur.correct>prev.correct||(cur.correct===prev.correct&&cur.score>prev.score));
  if(cur.score>0&&better){ p.best[g.mode]=cur; return true; }
  return false;
}
function qzFinish(g,exh){
  if(QZ!==g||g.phase==='result') return;
  clearTimeout(g.tm); clearTimeout(g.adv); clearInterval(g.tick);
  g.phase='result'; g.exh=!!exh;
  if(g.mp){ g.sum={mode:'classic',score:0,correct:0,total:g.log.length}; mpFinish(g.mp); renderGamesPage(); gtTop(); return; }
  const p=qzPack(g.pid);
  g.pct=(g.mode==='classic'||g.mode==='review')?(g.log.length?g.correct/g.log.length:0):g.mode==='master'?(g.list.length?g.correct/g.list.length:0):0;
  g.rank=(g.mode==='time'||g.mode==='review'||!g.log.length)?-1:qzRankIdx(g.pct);
  g.sum={mode:g.mode,score:g.score,correct:g.correct,total:g.log.length};
  if(p){
    if(g.log.length){ p.plays=(p.plays||0)+1; if(g.mode!=='review') g.rec=qzSaveBest(p,g); }
    qzSaveNow();
  }
  renderGamesPage(); gtTop();
}


// ---------- arayüz: paket listesi ----------
let _qzImp=false;
function qzHubHTML(){
  const d=qzData(), packs=d.packs;
  const hero=`<div class="gm-hero" style="background:linear-gradient(135deg,rgba(232,106,168,.2),rgba(232,106,168,.04));border-color:rgba(232,106,168,.38);"><div class="gm-hero-ico">🧠</div><div><h2>Bilgi Yarışması</h2><p>Her evren için ayrı bir soru paketi. Hazır paketleri oyna, soruları düzenle ya da kendi paketini yaz. Rütbeni kazan, yanlışlarını tekrar çalış.</p></div></div>`;
  const missing=QZ_STARTERS.filter(st=>!packs.some(p=>p.sid===st.sid));
  const top=`<div class="qz-toprow"><button class="btn btn-p" onclick="qzNewPack()">＋ Yeni Paket</button><button class="btn btn-g" onclick="qzImportToggle()">📥 İçe aktar</button>${missing.length?`<button class="btn btn-g" onclick="qzAddStarters()">📦 Hazır paketleri ekle (${missing.length})</button>`:''}</div>`;
  const imp=_qzImp?`<div class="qz-card"><div class="gm-lbl" style="margin-top:0">Paket dosyası seç (.json)</div><input type="file" accept=".json,application/json" onchange="qzImpFile(this)">
    <div class="gm-lbl">…ya da paket metnini yapıştır</div><textarea id="qzImpTxt" class="inp" rows="5" placeholder='{"bobinQuiz":1,"pack":{ … }}'></textarea>
    <div style="display:flex;gap:10px;margin-top:10px;"><button class="btn btn-p" onclick="qzImportRun(document.getElementById('qzImpTxt').value)">İçe aktar</button><button class="btn btn-g" onclick="qzImportToggle()">Kapat</button></div></div>`:'';
  const cards=packs.map(p=>{
    const br=Math.max(-1,...['classic','master'].map(k=>p.best[k]?p.best[k].rank:-1));
    const ico=p.cover?qzCoverHTML(p,'w92'):_tx(p.emoji);
    return `<div class="qz-pcard" style="--qc:${gtColor(p.color)}" onclick="qzOpenPack('${p.id}')"><div class="qz-pico${p.cover?' cov':''}">${ico}</div>
      <div class="qz-pbody"><div class="qz-pname">${_tx(p.name)}</div><div class="qz-pmeta">${p.qs.length} soru${p.plays?' · '+p.plays+' kez oynandı':''}${br>=0?` · <b class="qz-rk">🏅 ${_tx(p.ranks[br])}</b>`:''}</div>${p.desc?`<div class="qz-pdesc">${_tx(p.desc)}</div>`:''}</div>
      <div class="qz-pact"><button class="gt-ib" title="Düzenle" aria-label="Düzenle" onclick="event.stopPropagation();qzEditOpen('${p.id}','hub')">✏️</button></div></div>`;
  }).join('');
  const list=packs.length?`<div class="cdp-sec">Paketlerin <span style="font-family:var(--font);font-size:12px;color:var(--text2);">${packs.length}</span></div><div class="qz-pcards">${cards}</div>`:`<div class="gt-pool-msg">Henüz paketin yok.<br>Yukarıdan yeni bir paket oluştur ya da hazır paketleri ekle.</div>`;
  setTimeout(qzCoversWarm,300);
  return hero+top+imp+list;
}
function qzOpenPack(id){ const pk=qzPack(id); if(!pk) return; qzPackWarm(pk); _qzPack=id; _qzCfg.cat=''; _qzCfg.d=0; gmGoto('qzpack'); }
function qzNewPack(){
  const d=qzData(); if(d.packs.length>=QZ_LIM.packs){ toast('En fazla '+QZ_LIM.packs+' paket olabilir. Birini silip tekrar dene.','error'); return; }
  const used=new Set(d.packs.map(p=>p.color.toLowerCase()));
  const p=qzCleanPack({name:'Yeni paket',emoji:'🎬',color:GT_COLORS.find(c=>!used.has(c))||GT_COLORS[d.packs.length%GT_COLORS.length],qs:[]},false);
  d.packs.unshift(p); qzSaveNow(); qzEditOpen(p.id,'hub');
  setTimeout(()=>{ const i=document.getElementById('qzMName'); if(i){ i.focus(); i.select(); } },60);
}
function qzAddStarters(){
  const d=qzData(); let n=0;
  QZ_STARTERS.forEach(st=>{ if(!d.packs.some(p=>p.sid===st.sid)&&d.packs.length<QZ_LIM.packs){ d.packs.unshift(qzFromStarter(st)); n++; } });
  if(n){ qzSaveNow(); renderGamesPage(); toast(n+' hazır paket eklendi','success'); } else toast('Eklenecek hazır paket yok ya da paket sınırı dolu','info');
}
function qzDup(id){
  const p=qzPack(id), d=qzData(); if(!p) return;
  if(d.packs.length>=QZ_LIM.packs){ toast('En fazla '+QZ_LIM.packs+' paket olabilir','error'); return; }
  const c=qzCleanPack(Object.assign(JSON.parse(JSON.stringify(p)),{name:(p.name+' (kopya)').slice(0,40),sid:''}),false);
  d.packs.unshift(c); qzSaveNow(); renderGamesPage(); toast('Kopya oluşturuldu','success',1600);
}
function qzDel(id){
  const p=qzPack(id); if(!p) return;
  if(!confirm('“'+p.name+'” paketi ve içindeki '+p.qs.length+' soru silinsin mi? Bu işlem geri alınamaz.')) return;
  const d=qzData(); d.packs=d.packs.filter(x=>x.id!==id); qzSaveNow();
  if(_gmView==='qzpack'||_gmView==='qzedit'){ qzStop(); _qzEd=null; _gmView='qzhub'; }
  renderGamesPage(); gtTop(); toast('Paket silindi','info',1600);
}
function qzImportToggle(){ _qzImp=!_qzImp; renderGamesPage(); }
function qzImpFile(inp){
  const f=inp&&inp.files&&inp.files[0]; if(!f) return;
  if(f.size>3e6){ toast('Dosya çok büyük (en fazla 3 MB)','error'); return; }
  const r=new FileReader(); r.onload=()=>qzImportRun(String(r.result||'')); r.onerror=()=>toast('Dosya okunamadı','error'); r.readAsText(f);
}
function qzImportRun(text){
  text=String(text||'').trim();
  if(!text){ toast('Önce paket metnini yapıştır ya da dosya seç','info'); return; }
  if(text.length>3e6){ toast('Metin çok büyük','error'); return; }
  let o; try{ o=JSON.parse(text); }catch(e){ toast('Geçerli bir paket dosyası değil (JSON okunamadı)','error'); return; }
  const arr=Array.isArray(o)?o:(o&&Array.isArray(o.packs))?o.packs:(o&&o.pack)?[o.pack]:[o];
  const d=qzData(); let n=0, skip=0;
  arr.slice(0,10).forEach(x=>{
    const p=qzCleanPack(x,false);
    if(!p||!p.qs.length||d.packs.length>=QZ_LIM.packs){ skip++; return; }
    p.sid=''; d.packs.unshift(p); n++;
  });
  if(n){ qzSaveNow(); _qzImp=false; renderGamesPage(); toast(n+' paket içe aktarıldı'+(skip?' · '+skip+' atlandı':''),'success'); }
  else toast('İçe aktarılacak geçerli soru bulunamadı','error');
}
function qzExportObj(p){
  return {bobinQuiz:1,pack:{name:p.name,emoji:p.emoji,color:p.color,desc:p.desc,cover:p.cover,ranks:p.ranks,
    qs:p.qs.map(q=>{ const o={type:q.type,t:q.t,a:q.a,d:q.d}; if(q.w.length) o.w=q.w; if(q.alt.length) o.alt=q.alt; if(q.cat) o.cat=q.cat; if(q.img) o.img=q.img; if(q.exp) o.exp=q.exp; return o; })}};
}
function qzDownload(name,text){
  const b=new Blob([text],{type:'application/json'}), a=document.createElement('a');
  a.href=URL.createObjectURL(b); a.download=name; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },600);
}
function qzExport(id){
  const p=qzPack(id); if(!p) return;
  const slug=p.name.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'paket';
  qzDownload('bobin-bilgi-'+slug+'.json',JSON.stringify(qzExportObj(p),null,1)); toast('Paket dosyası indirildi','success',1800);
}
function qzCopy(id){
  const p=qzPack(id); if(!p) return; const txt=JSON.stringify(qzExportObj(p),null,1);
  const ok=()=>toast('Paket metni kopyalandı. “İçe aktar”a yapıştırabilirsin.','success',2400);
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok,()=>toast('Kopyalanamadı','error'));
  else { const t=document.createElement('textarea'); t.value=txt; document.body.appendChild(t); t.select(); try{ document.execCommand('copy'); ok(); }catch(e){ toast('Kopyalanamadı','error'); } t.remove(); }
}

// ---------- arayüz: paket sayfası ----------
function qzCfgSet(k,v){ _qzCfg[k]=v; renderGamesPage(); }
function qzCatSet(i){ const p=qzPack(_qzPack); if(!p) return; const c=qzCats(p); _qzCfg.cat=i>0&&c[i-1]?c[i-1][0]:''; renderGamesPage(); }
function qzPackHTML(p){
  const cats=qzCats(p); if(_qzCfg.cat&&!cats.some(c=>c[0]===_qzCfg.cat)) _qzCfg.cat='';
  const pool=qzPool(p), dc=[1,2,3].map(d=>p.qs.filter(q=>q.d===d).length);
  const ico=p.cover?qzCoverHTML(p,'w185'):_tx(p.emoji);
  const hero=`<div class="qz-hero" style="--qc:${gtColor(p.color)}"><div class="qz-hico${p.cover?' cov':''}">${ico}</div><div class="qz-htxt"><h2>${_tx(p.name)}</h2>${p.desc?`<p>${_tx(p.desc)}</p>`:''}<div class="qz-hst"><span>${p.qs.length} soru</span><span>⭐ ${dc[0]}</span><span>⭐⭐ ${dc[1]}</span><span>⭐⭐⭐ ${dc[2]}</span>${p.plays?`<span>${p.plays} oyun</span>`:''}</div></div></div>`;
  const acts=`<div class="qz-acts"><button class="mv-hbtn" onclick="qzEditOpen('${p.id}','pack')">✏️ Soruları düzenle</button><button class="mv-hbtn" onclick="qzExport('${p.id}')">⬇️ Dışa aktar</button><button class="mv-hbtn" onclick="qzCopy('${p.id}')">📋 Kopyala</button><button class="mv-hbtn" onclick="qzDup('${p.id}')">⧉ Çoğalt</button><button class="mv-hbtn" onclick="qzDel('${p.id}')">🗑 Sil</button></div>`;
  if(!p.qs.length) return `${hero}${acts}<div class="gt-pool-msg">Bu pakette henüz soru yok.<br>Başlamak için soru ekle.</div><button class="btn btn-p gm-start" onclick="qzEditOpen('${p.id}','pack')">＋ Soru ekle</button>`;
  const modes=QZ_MODES.map(([k,ic,l,d])=>`<button type="button" class="gq-mode${_qzCfg.mode===k?' on':''}" onclick="qzCfgSet('mode','${k}')"><span>${ic}</span><b>${l}</b><small>${d}</small></button>`).join('');
  const qn=_qzCfg.mode==='classic'?`<div class="gm-lbl">Soru sayısı</div><div class="gm-chips">${QZ_QN.map(n=>`<button type="button" class="mv-filter-btn${_qzCfg.qn===n?' active':''}" onclick="qzCfgSet('qn',${n})">${n?n:'Hepsi'}</button>`).join('')}</div>`:'';
  const catChips=cats.length>1?`<div class="gm-lbl">Kategori</div><div class="gm-chips"><button type="button" class="mv-filter-btn${!_qzCfg.cat?' active':''}" onclick="qzCatSet(0)">Hepsi</button>${cats.map(([c,n],i)=>`<button type="button" class="mv-filter-btn${_qzCfg.cat===c?' active':''}" onclick="qzCatSet(${i+1})">${_tx(c)} · ${n}</button>`).join('')}</div>`:'';
  const dChips=`<div class="gm-lbl">Zorluk</div><div class="gm-chips"><button type="button" class="mv-filter-btn${!_qzCfg.d?' active':''}" onclick="qzCfgSet('d',0)">Hepsi</button>${[1,2,3].map(d=>`<button type="button" class="mv-filter-btn${_qzCfg.d===d?' active':''}" ${dc[d-1]?'':'disabled'} onclick="qzCfgSet('d',${d})">${QZ_DIFF[d][0]} ${QZ_DIFF[d][1]} · ${dc[d-1]}</button>`).join('')}</div>`;
  const rule={classic:'Soru başına 15–45 sn (türüne göre) · 3 joker · 1 atla hakkı',master:'Kolaydan zora doğru ilerler · 3 can · 2 joker · 1 atla hakkı',time:`Toplam ${QZ_TIME} sn · yanlış −5 sn · atla −3 sn`}[_qzCfg.mode];
  const wn=p.wrong.length;
  const b=p.best||{};
  const recs=`<div class="cdp-sec">🏅 Rekorların</div><div class="gq-recs">
    <div class="gq-rec"><b>${b.classic?gqNum(b.classic.score):'—'}</b><small>🎯 Klasik${b.classic&&b.classic.rank>=0?' · '+_tx(p.ranks[b.classic.rank]):''}</small></div>
    <div class="gq-rec"><b>${b.master?b.master.correct+'/'+b.master.total:'—'}</b><small>🧙 Evren Ustası${b.master&&b.master.rank>=0?' · '+_tx(p.ranks[b.master.rank]):''}</small></div>
    <div class="gq-rec"><b>${b.time?b.time.correct:'—'}</b><small>⏱️ 60 sn’de doğru</small></div></div>`;
  return `${hero}${acts}<div class="gm-lbl">Oyun biçimi</div><div class="gq-modes">${modes}</div>${qn}${catChips}${dChips}
    <div class="gm-info-line" style="margin-bottom:12px;">Bu ayarla havuzda <b style="color:var(--text);">${pool.length}</b> soru var. ${rule}</div>
    <button class="btn btn-p gm-start" ${pool.length?'':'disabled'} onclick="qzStart()">🏁 Yarışmayı Başlat</button>
    <button class="btn btn-g qz-review" ${pool.length>=MP_MIN?'':'disabled'} onclick="qzMpOpen()">👥 Arkadaşlarla Oyna · 2–${MP_MAX} kişi</button>
    <button class="btn btn-g qz-review" ${pool.length>=MP_MIN?'':'disabled'} onclick="rmCreate('qz')">🌐 Canlı Oda Kur · herkes kendi cihazından</button>
    ${wn?`<button class="btn btn-g qz-review" onclick="qzStart('review')">📚 Yanlışlarımı çalış · ${wn} soru</button>`:''}${recs}`;
}

// ---------- arayüz: oyun ----------
function qzSubHTML(g){
  if(g.mp&&g.pos){ const P=g.mp.players[g.pos.pi]; return `${P.emoji} <b>${_tx(P.name)}</b> cevaplıyor`; }
  const hearts=g.mode==='master'?' · '+'❤️'.repeat(Math.max(0,g.lives))+'🖤'.repeat(Math.max(0,3-g.lives)):'';
  return `Skor <b>${gqNum(g.score)}</b> · Doğru <b>${g.correct}</b>${g.wrong?' · Yanlış <b>'+g.wrong+'</b>':''}${hearts}`;
}
function qzPlayHTML(){
  const g=QZ, c=g.cur, p=qzPack(g.pid);
  if(!c) return `<div class="gq-wrap"><div class="gq-load"><div class="gq-spin">🧠</div>Hazırlanıyor…</div></div>`;
  const q=c.q, tm=g.mode==='time', left=tm?Math.max(0,g.endsAt-Date.now()):0;
  const title=tm?`<div class="gm-round">⏱️ <span id="qzClock">${Math.ceil(left/1000)} sn</span></div>`:
    g.mode==='master'?`<div class="gm-round">🧙 SORU ${g.n}</div>`:g.mode==='review'?`<div class="gm-round">📚 TEKRAR ${g.n} / ${g.list.length}</div>`:`<div class="gm-round">SORU ${g.n} / ${g.list.length}</div>`;
  const joker=(tm||g.mp)?'':`<button class="mv-hbtn" id="qzJoker" ${(g.jokers<=0||g.usedJ||q.type==='tf')?'disabled':''} onclick="qzJoker()">🃏 Joker · ${g.jokers}</button>`;
  const skip=g.mp?'':`<button class="mv-hbtn" id="qzSkip" ${(!tm&&g.skips<=0)?'disabled':''} onclick="qzSkip()">⏭️ Atla${tm?' −3 sn':' · '+g.skips}</button>`;
  const bar=`<div class="gq-tbar"><i id="qzTB" class="${tm?'gq-tb-time':''}" style="transform:scaleX(${tm?Math.min(1,left/(QZ_TIME*1000)):1})"></i></div>`;
  const dd=QZ_DIFF[q.d];
  const lvl=g.lvlNew?`<div class="qz-lvl">${dd[0]} ${dd[1].toUpperCase()} SEVİYE</div>`:'';
  const img=q.img?`<div class="qz-img"><img src="${_tx(qzImgSrc(q.img))}" alt="" onerror="this.parentNode.remove()"></div>`:'';
  let ans;
  if(q.type==='txt') ans=`<div class="qz-ans"><input id="qzIn" class="inp" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="120" placeholder="Cevabını yaz…" onkeydown="if(event.key==='Enter'){event.preventDefault();qzSubmit();}"><button id="qzSubmit" class="btn btn-p" onclick="qzSubmit()">Cevapla</button></div><div class="qz-hint" id="qzHint"></div>`;
  else if(q.type==='ord') ans=qoRows({items:c.opts.map(o=>o.t),picks:c.picks||[],lock:c.lock|0});
  else if(q.type==='tf') ans=`<div class="gq-opts qz-tf">${c.opts.map((o,i)=>`<button type="button" class="gq-opt" onclick="qzAnswer(${i})"><span>${i===0?'✅':'❌'} ${o.t}</span></button>`).join('')}</div>`;
  else ans=`<div class="gq-opts">${c.opts.map((o,i)=>`<button type="button" class="gq-opt" onclick="qzAnswer(${i})"><kbd>${i+1}</kbd><span>${_tx(o.t)}</span></button>`).join('')}</div>`;
  const tip=q.type==='txt'?'Cevabı yazıp Enter’a bas':q.type==='ord'?'Doğru sırayla dokun · yanlışı tekrar dokunup geri al<span class="gq-kh"> · A–F: seç · Backspace: geri al · Enter: onayla'+(g.mp?'':' · J: joker')+'</span>':'Bir şıkka dokun<span class="gq-kh"> ya da '+(q.type==='tf'?'D / Y':'1–4')+' tuşlarını kullan'+(g.mp?'':' · J: joker · S: atla')+'</span>';
  return `<div class="gq-wrap qz-wrap${g.mp?' mp':''}" style="--qc:${p?gtColor(p.color):'#d4a24e'}"><div class="gm-top"><div>${title}<div class="gm-count" id="qzSub">${qzSubHTML(g)}</div></div><div class="gm-tools">${joker}${skip}<button class="mv-hbtn" onclick="qzQuit()">✕ Bitir</button></div></div>
    ${g.mp?mpBarHTML(g.mp,g.pos.pi):''}${bar}${lvl}<div class="qz-meta"><span class="qz-cat">${_tx(q.cat||'Genel')}</span><span class="qz-diff">${dd[0]} ${dd[1]}</span></div>${img}
    <div class="qz-q">${_tx(q.t)}</div>${ans}<div class="qz-rev" id="qzRev"></div>
    <div class="qz-nextrow"><button id="qzNext" class="btn btn-p" style="display:none" onclick="qzContinue()">Sonraki ▶</button></div><div class="gm-hint">${tip}</div></div>`;
}
function qzResultHTML(){
  const g=QZ, p=qzPack(g.pid), s=g.sum;
  const mm=g.mode==='review'?['📚','YANLIŞLARIM']:(()=>{ const m=QZ_MODES.find(x=>x[0]===g.mode)||QZ_MODES[0]; return [m[1],m[2].toUpperCase()]; })();
  const acc=s.total?Math.round(s.correct/s.total*100):0;
  const rank=(g.rank>=0&&p)?`<div class="qz-rank" style="--qc:${gtColor(p.color)}"><small>RÜTBEN</small><b>${_tx(p.ranks[g.rank])}</b><div class="qz-rdots">${[0,1,2,3,4].map(i=>`<i class="${i<=g.rank?'on':''}"></i>`).join('')}</div></div>`:'';
  const msg=g.exh&&g.mode!=='classic'?'🏆 Paketteki tüm soruları bitirdin!':g.mode==='master'&&g.lives<=0?'💔 Canların bitti. Bir dahaki sefere!':acc>=90?'Tam bir uzmansın! 🎬':acc>=70?'Harika gidiyorsun! 🍿':acc>=40?'Fena değil, devam! 👍':'Biraz daha çalışmalı 😄';
  const cm=new Map(); g.log.filter(l=>!l.skip).forEach(l=>{ const o=cm.get(l.cat)||{ok:0,n:0}; o.n++; if(l.ok) o.ok++; cm.set(l.cat,o); });
  const cl=[...cm.entries()].sort((a,b)=>b[1].n-a[1].n);
  const weak=cl.filter(([c,o])=>o.n>=2&&o.ok<o.n).sort((a,b)=>a[1].ok/a[1].n-b[1].ok/b[1].n)[0];
  const cats=cl.length>1||(cl.length===1&&cl[0][0]!=='Genel')?`<div class="cdp-sec" style="align-self:flex-start;">Kategori analizi</div><div class="qz-cats">${cl.map(([c,o])=>`<div class="qz-catrow"><span>${_tx(c)}</span><div class="qz-cbar"><i style="width:${Math.round(o.ok/o.n*100)}%"></i></div><b>${o.ok}/${o.n}</b></div>`).join('')}</div>${weak?`<div class="gm-info-line" style="margin-top:8px;">📉 En çok zorlandığın alan: <b style="color:var(--text);">${_tx(weak[0])}</b> (${weak[1].ok}/${weak[1].n})</div>`:''}`:'';
  const rows=g.log.map(r=>`<div class="qz-rrow ${r.skip?'skip':r.ok?'ok':'bad'}${r.exp?' hasexp':''}" onclick="this.classList.toggle('open')"><div class="qz-rn">${r.skip?'⏭':r.ok?'✓':'✗'}</div><div class="qz-rb"><div class="qz-rt">${_tx(r.t)}</div><div class="qz-ra2">Doğru cevap: <b>${_tx(r.a)}</b></div>${g.mp?`<div class="qz-wp">${g.mp.players[r.pi]?g.mp.players[r.pi].emoji+' '+_tx(g.mp.players[r.pi].name):''}${!r.ok?(r.timeout?' · ⏰ Süre doldu':r.pick?' · cevabı: '+_tx(r.pick):''):''}</div>`:((!r.ok&&!r.skip)?`<div class="qz-wp">${r.timeout?'⏰ Süre doldu':r.pick?'Senin cevabın: '+_tx(r.pick):''}</div>`:'')}${r.exp?`<div class="qz-exp">💡 ${_tx(r.exp)}</div>`:''}</div><div class="gq-rnote">${r.ok?`<span class="gq-pts">+${r.pts}</span>`:''}</div></div>`).join('');
  if(g.mp) return mpResultHTML(g.mp,{head:'🧠 BİLGİ YARIŞMASI',exit:'qzExit()',exitLabel:'⚙️ Paket Sayfası',extra:rows?`<div class="cdp-sec" style="align-self:flex-start;">Sorular <small>dokununca açıklama açılır</small></div><div class="qz-rows">${rows}</div>`:''});
  const wn=p?p.wrong.length:0;
  return `<div class="gm-result gq-resbox"><div class="gm-crown">${mm[0]} ${mm[1]}</div>${rank}
    <div class="gq-bignum">${gqNum(s.score)}</div><div class="gq-bigl">puan${g.rec?' · <b class="gq-newrec">🏅 YENİ REKOR</b>':''}</div><div class="gq-msg">${msg}</div>
    <div class="gq-stats"><div><b>${s.correct}/${s.total}</b><small>Doğru</small></div><div><b>%${acc}</b><small>İsabet</small></div><div><b>${g.best}</b><small>En uzun seri</small></div><div><b>${g.skipped}</b><small>Atlanan</small></div></div>
    <div class="gm-actions"><button class="btn btn-p" onclick="qzStart('${g.mode}')">🔁 Tekrar Oyna</button>${wn?`<button class="btn btn-g" onclick="qzStart('review')">📚 Yanlışlarım · ${wn}</button>`:''}<button class="btn btn-g" onclick="qzExit()">⚙️ Paket Sayfası</button></div>
    ${cats}${rows?`<div class="cdp-sec" style="align-self:flex-start;">Soruların <small>dokununca açıklama açılır</small></div><div class="qz-rows">${rows}</div>`:''}</div>`;
}
document.addEventListener('keydown',e=>{
  if(!gmIsOpen()||_gmView!=='qzpack'||!QZ||QZ.phase!=='play'||!QZ.cur||QZ.hand) return;
  if(document.querySelector('.mov.open')) return;
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const t=e.target; if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
  const g=QZ, ty=g.cur.q.type;
  if(g.answered){ if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){ e.preventDefault(); qzContinue(); } return; }
  if(ty==='ord'){ if(qoKey(e)) return; }
  if(ty!=='txt'&&ty!=='ord'&&/^[1-4]$/.test(e.key)){ e.preventDefault(); qzAnswer(+e.key-1); }
  else if(ty==='tf'&&/^[dD]$/.test(e.key)) qzAnswer(0);
  else if(ty==='tf'&&/^[yY]$/.test(e.key)) qzAnswer(1);
  else if(/^[jJ]$/.test(e.key)) qzJoker();
  else if(/^[sS]$/.test(e.key)) qzSkip();
});

// ---------- arayüz: paket / soru editörü ----------
let _qzEd=null;
const qzEdNew=from=>({from:from||'pack',qid:null,f:null,bulk:false,bulkMsg:'',search:'',img:{open:false,target:'',res:[],busy:false,q:''}});
function qzEditOpen(id,from){ if(!qzPack(id)) return; qzStop(); _qzPack=id; _qzEd=qzEdNew(from); gmGoto('qzedit'); }
function qzEditLeave(){
  const p=qzPack(_qzPack);
  if(p){ if(!p.name) p.name='Adsız paket'; if(!p.emoji) p.emoji='🎬'; p.ranks=p.ranks.map((r,i)=>r||QZ_RANK_DEF[i]); }
  qzSaveNow();
}
function qzMeta(k,v){
  const p=qzPack(_qzPack); if(!p) return;
  if(k==='name') p.name=qzStr(v,40); else if(k==='desc') p.desc=qzStr(v,140);
  else if(k==='emoji') p.emoji=[...qzStr(v,8)].slice(0,2).join('');
  else if(k==='color'){ p.color=gtColor(v,p.color); }
  p.updated=Date.now(); qzSaveSoon();
  if(k==='color'){ qzCapture(); renderGamesPage(); }
}
function qzRank(i,v){ const p=qzPack(_qzPack); if(!p) return; p.ranks[i]=qzStr(v,20); p.updated=Date.now(); qzSaveSoon(); }
function qzEdSearch(v){ _qzEd.search=v; qzRenderList(); }
function qzCapture(){
  const E=_qzEd; if(!E||!E.f) return; const f=E.f, g=id=>{ const e=document.getElementById(id); return e?e.value:null; }; let v;
  if((v=g('qzfT'))!==null) f.t=v;
  if((v=g('qzfA'))!==null) f.a=v;
  [0,1,2].forEach(i=>{ if((v=g('qzfW'+i))!==null) f.w[i]=v; });
  [0,1,2,3,4,5].forEach(i=>{ if((v=g('qzfO'+i))!==null) f.o[i]=v; });
  if((v=g('qzfAlt'))!==null) f.alt=v;
  if((v=g('qzfCat'))!==null) f.cat=v;
  if((v=g('qzfImg'))!==null) f.img=v;
  if((v=g('qzfExp'))!==null) f.exp=v;
}
function qzQNew(){ const E=_qzEd; E.qid='new'; E.bulk=false; E.img.open=false; E.f={type:'mc',t:'',a:'',w:['','',''],o:['','','','','',''],alt:'',tf:true,d:2,cat:'',img:'',exp:''}; renderGamesPage(); setTimeout(()=>{ const t=document.getElementById('qzfT'); if(t){ t.focus(); t.scrollIntoView({block:'center',behavior:'smooth'}); } },60); }
function qzQEdit(id){
  const p=qzPack(_qzPack), q=p&&p.qs.find(x=>x.id===id); if(!q) return; const E=_qzEd;
  E.qid=id; E.bulk=false; E.img.open=false;
  E.f={type:q.type,t:q.t,a:(q.type==='tf'||q.type==='ord')?'':q.a,w:q.type==='ord'?['','','']:[q.w[0]||'',q.w[1]||'',q.w[2]||''],o:[0,1,2,3,4,5].map(i=>q.type==='ord'?(q.w[i]||''):''),alt:q.alt.join(', '),tf:q.type==='tf'?q.a:true,d:q.d,cat:q.cat,img:q.img,exp:q.exp};
  renderGamesPage(); setTimeout(()=>{ const t=document.getElementById('qzfT'); if(t) t.scrollIntoView({block:'center',behavior:'smooth'}); },60);
}
function qzQCancel(){ _qzEd.qid=null; _qzEd.f=null; _qzEd.img.open=false; renderGamesPage(); }
function qzFType(t){ qzCapture(); _qzEd.f.type=t; renderGamesPage(); }
function qzFD(d){ qzCapture(); _qzEd.f.d=d; renderGamesPage(); }
function qzFTf(v){ qzCapture(); _qzEd.f.tf=!!v; renderGamesPage(); }
function qzQSave(){
  const p=qzPack(_qzPack), E=_qzEd; if(!p||!E||!E.f) return; qzCapture(); const f=E.f;
  if(!qzStr(f.t,300)){ toast('Soru metni boş olamaz','error'); return; }
  if(f.type==='ord'){ const kk=new Set(); (f.o||[]).forEach(v=>{ v=qzStr(v,60); if(v) kk.add(qzNorm(v)); }); if(kk.size<3){ toast('En az 3 farklı öğe yaz (doğru sırayla)','error'); return; } }
  else if(f.type!=='tf'&&!qzStr(f.a,120)){ toast('Doğru cevabı yaz','error'); return; }
  if(f.type==='mc'&&!f.w.some(x=>qzStr(x,120)&&qzNorm(x)!==qzNorm(f.a))){ toast('En az bir yanlış şık yaz (doğru cevaptan farklı olmalı)','error'); return; }
  const img=(f.img||'').trim();
  if(img&&!qzUrl(img)){ toast('Görsel adresi geçersiz (https://… olmalı)','error'); return; }
  if(E.qid==='new'&&p.qs.length>=QZ_LIM.qs){ toast('Bir pakette en fazla '+QZ_LIM.qs+' soru olabilir','error'); return; }
  const q=qzCleanQ({id:E.qid==='new'?'':E.qid,type:f.type,t:f.t,a:f.type==='tf'?f.tf:f.a,w:f.type==='ord'?f.o:f.w,alt:String(f.alt||'').split(/[,;\n]/).map(s=>s.trim()).filter(Boolean),d:f.d,cat:f.cat,img,exp:f.exp});
  if(!q){ toast('Soru kaydedilemedi','error'); return; }
  if(E.qid==='new') p.qs.unshift(q); else { const i=p.qs.findIndex(x=>x.id===E.qid); if(i>=0) p.qs[i]=q; else p.qs.unshift(q); }
  p.updated=Date.now(); qzSaveNow(); E.qid=null; E.f=null; E.img.open=false; renderGamesPage(); toast('Soru kaydedildi','success',1500);
}
function qzQDel(id){
  const p=qzPack(_qzPack), E=_qzEd; if(!p) return;
  if(!confirm('Bu soru silinsin mi?')) return;
  p.qs=p.qs.filter(q=>q.id!==id); p.wrong=p.wrong.filter(x=>x!==id); p.updated=Date.now(); qzSaveNow();
  if(E.qid===id){ E.qid=null; E.f=null; } renderGamesPage();
}
function qzBulkToggle(){ const E=_qzEd; qzCapture(); E.bulk=!E.bulk; E.bulkMsg=''; if(E.bulk){ E.qid=null; E.f=null; } renderGamesPage(); }
function qzParseBulk(text){
  const out=[], errs=[];
  String(text||'').split(/\r?\n/).forEach((line,i)=>{
    line=line.trim(); if(!line||line[0]==='#') return;
    const c=line.split('|').map(s=>s.trim());
    if(c.length<2||!c[0]||!c[1]){ errs.push('Satır '+(i+1)+': “soru | cevap” gerekli'); return; }
    const ordp=c[1].split(/\s*(?:>|→)\s*/).map(x=>x.trim()).filter(Boolean);
    if(ordp.length>=3){   // sıralama: soru | A > B > C | açıklama | zorluk | kategori
      const dv0=(c[3]||'').toLocaleLowerCase('tr'), d0=/^[123]$/.test(dv0)?+dv0:/^kolay/.test(dv0)?1:/^orta/.test(dv0)?2:/^zor/.test(dv0)?3:2;
      const oq=qzCleanQ({type:'ord',t:c[0],w:ordp,d:d0,cat:c[4]||'',exp:c[2]||''});
      if(oq) out.push(oq); else errs.push('Satır '+(i+1)+': sıralama için 3–6 farklı öğe gerekir');
      return;
    }
    const w=c.slice(2,5).filter(Boolean), exp=c[5]||'', dv=(c[6]||'').toLocaleLowerCase('tr'), cat=c[7]||'';
    const d=/^[123]$/.test(dv)?+dv:/^kolay/.test(dv)?1:/^orta/.test(dv)?2:/^zor/.test(dv)?3:2, a=c[1];
    let q;
    if(w.length) q={type:'mc',t:c[0],a,w,d,cat,exp};
    else if(/^(doğru|dogru|d|true|evet)$/i.test(a)) q={type:'tf',t:c[0],a:true,d,cat,exp};
    else if(/^(yanlış|yanlis|y|false|hayır|hayir)$/i.test(a)) q={type:'tf',t:c[0],a:false,d,cat,exp};
    else { const parts=a.split('/').map(s=>s.trim()).filter(Boolean); q={type:'txt',t:c[0],a:parts[0],alt:parts.slice(1),d,cat,exp}; }
    const cq=qzCleanQ(q); if(cq) out.push(cq); else errs.push('Satır '+(i+1)+': soru eklenemedi');
  });
  return {qs:out,errs};
}
function qzBulkAdd(){
  const p=qzPack(_qzPack), E=_qzEd, ta=document.getElementById('qzBulk'); if(!p||!ta) return;
  const r=qzParseBulk(ta.value), room=QZ_LIM.qs-p.qs.length;
  if(!r.qs.length){ E.bulkMsg='❌ Eklenecek geçerli satır bulunamadı.'+(r.errs.length?' '+r.errs.slice(0,3).join(' · '):''); renderGamesPage(); return; }
  const add=r.qs.slice(0,Math.max(0,room));
  p.qs=add.concat(p.qs); p.updated=Date.now(); qzSaveNow();
  E.bulkMsg='✅ '+add.length+' soru eklendi'+(r.qs.length>add.length?' · '+(r.qs.length-add.length)+' tanesi paket sınırı yüzünden eklenmedi':'')+(r.errs.length?' · '+r.errs.length+' satır atlandı: '+r.errs.slice(0,3).join(' · '):'')+'.';
  renderGamesPage();
}
// TMDB'den görsel seç (kapak / soru görseli)
function qzImgOpen(target){ const E=_qzEd; qzCapture(); E.img.open=!(E.img.open&&E.img.target===target); E.img.target=target; renderGamesPage(); }
async function qzImgRun(){
  const E=_qzEd, i=document.getElementById('qzImgQ'); if(!E) return;
  const q=((i&&i.value)||'').trim(); E.img.q=q;
  if(q.length<2){ toast('En az 2 harf yaz','info'); return; }
  qzCapture(); E.img.busy=true; renderGamesPage();
  try{
    const d=await tmdbFetch('search/multi',{query:q,include_adult:'false'}), okp=s=>/^\/[\w.\-]+$/.test(s||'')?s:'';
    E.img.res=(d.results||[]).filter(r=>r&&(r.media_type==='movie'||r.media_type==='tv')).map(r=>({title:_clean(r.title||r.name)||'Adsız',poster:okp(r.poster_path),backdrop:okp(r.backdrop_path)})).filter(r=>r.poster||r.backdrop).slice(0,8);
    if(!E.img.res.length) toast('Sonuç bulunamadı','info');
  }catch(e){ toast(_tx(tmdbErrMsg(e)),'error'); }
  E.img.busy=false; if(_qzEd===E) renderGamesPage();
}
function qzImgPick(i,kind){
  const E=_qzEd, r=E.img.res[i]; if(!r) return; const path=kind==='b'?r.backdrop:r.poster; if(!path) return;
  const url='https://image.tmdb.org/t/p/'+(kind==='b'?'w780':'w500')+path;
  if(E.img.target==='cover'){ const p=qzPack(_qzPack); if(p){ p.cover=url; p.updated=Date.now(); qzSaveNow(); } }
  else if(E.f) E.f.img=url;
  E.img.open=false; renderGamesPage();
}
function qzImgClear(target){ const E=_qzEd; qzCapture(); if(target==='cover'){ const p=qzPack(_qzPack); if(p){ p.cover=''; qzSaveNow(); } } else if(E.f) E.f.img=''; renderGamesPage(); }
function qzImgPanel(target){
  const E=_qzEd; if(!E.img.open||E.img.target!==target) return '';
  const res=E.img.busy?'<div class="qz-ihint">⏳ Aranıyor…</div>':E.img.res.map((r,i)=>`<div class="qz-ires"><span>${_tx(r.title)}</span><div>${r.poster?`<button type="button" class="qz-ithumb" onclick="qzImgPick(${i},'p')"><img src="https://image.tmdb.org/t/p/w185${r.poster}" alt="Poster"></button>`:''}${r.backdrop?`<button type="button" class="qz-ithumb wide" onclick="qzImgPick(${i},'b')"><img src="https://image.tmdb.org/t/p/w300${r.backdrop}" alt="Sahne"></button>`:''}</div></div>`).join('');
  return `<div class="qz-imgp"><div class="qz-imgrow"><input class="inp" id="qzImgQ" placeholder="Film ya da dizi adı…" value="${_tx(E.img.q)}" onkeydown="if(event.key==='Enter'){event.preventDefault();qzImgRun();}"><button type="button" class="btn btn-g btn-sm" onclick="qzImgRun()">Ara</button></div>${res}</div>`;
}
function qzFormHTML(){
  const E=_qzEd, f=E.f, p=qzPack(_qzPack), isNew=E.qid==='new';
  const tseg=QZ_TYPES.map(([k,l])=>`<button type="button" class="mv-filter-btn${f.type===k?' active':''}" onclick="qzFType('${k}')">${l}</button>`).join('');
  let ans;
  if(f.type==='mc') ans=`<div class="gm-lbl">Doğru cevap</div><input class="inp" id="qzfA" maxlength="120" value="${_tx(f.a)}" placeholder="Doğru şık">
    <div class="gm-lbl">Yanlış şıklar <span class="qz-sm">· en az 1, en çok 3</span></div>${[0,1,2].map(i=>`<input class="inp qz-w" id="qzfW${i}" maxlength="120" value="${_tx(f.w[i]||'')}" placeholder="Yanlış şık ${i+1}">`).join('')}`;
  else if(f.type==='ord') ans=`<div class="gm-lbl">Doğru sıra <span class="qz-sm">· ilk satır 1. sırada olmalı · en az 3, en çok 6 öğe</span></div>${[0,1,2,3,4,5].map(i=>`<div class="qo-edrow"><b>${i+1}</b><input class="inp" id="qzfO${i}" maxlength="60" value="${_tx((f.o&&f.o[i])||'')}" placeholder="${i<3?'Zorunlu':'İsteğe bağlı'}"></div>`).join('')}<div class="qz-sm" style="margin-top:6px;">Oyuncuya öğeler karışık gelir, doğru sırayla dokunur. Sıralama ölçütünü soru metnine yaz (ör. “Vizyon tarihine göre eskiden yeniye sırala”). Öğelere yıl gibi ipuçları yazma.</div>`;
  else if(f.type==='tf') ans=`<div class="gm-lbl">Önerme doğru mu?</div><div class="gm-chips"><button type="button" class="mv-filter-btn${f.tf?' active':''}" onclick="qzFTf(true)">✅ Doğru</button><button type="button" class="mv-filter-btn${!f.tf?' active':''}" onclick="qzFTf(false)">❌ Yanlış</button></div>`;
  else ans=`<div class="gm-lbl">Cevap</div><input class="inp" id="qzfA" maxlength="120" value="${_tx(f.a)}" placeholder="Doğru cevap">
    <div class="gm-lbl">Kabul edilen diğer yazımlar <span class="qz-sm">· virgülle ayır, isteğe bağlı</span></div><input class="inp" id="qzfAlt" maxlength="300" value="${_tx(f.alt)}" placeholder="Örn. Stark, Tony Stark">
    <div class="qz-sm" style="margin-top:6px;">Büyük/küçük harf, Türkçe karakter ve noktalama farkı, uzun cevaplarda küçük yazım hataları otomatik tolere edilir.</div>`;
  const cats=[...new Set(p.qs.map(q=>q.cat).filter(Boolean))];
  const pv=qzImgSrc((f.img||'').trim());
  return `<div class="qz-card qz-form"><div class="qz-fhead"><b>${isNew?'＋ Yeni soru':'✏️ Soruyu düzenle'}</b></div>
    <div class="gm-lbl" style="margin-top:0">Soru türü</div><div class="gm-chips">${tseg}</div>
    <div class="gm-lbl">Soru</div><textarea class="inp" id="qzfT" rows="3" maxlength="300" placeholder="Sorunu yaz…">${_tx(f.t)}</textarea>
    ${ans}
    <div class="gm-lbl">Zorluk</div><div class="gm-chips">${[1,2,3].map(d=>`<button type="button" class="mv-filter-btn${f.d===d?' active':''}" onclick="qzFD(${d})">${QZ_DIFF[d][0]} ${QZ_DIFF[d][1]}</button>`).join('')}</div>
    <div class="gm-lbl">Kategori <span class="qz-sm">· isteğe bağlı (Karakterler, Filmler, Sahne arkası…)</span></div><input class="inp" id="qzfCat" maxlength="24" list="qzCatList" value="${_tx(f.cat)}" placeholder="Genel"><datalist id="qzCatList">${cats.map(c=>`<option value="${_tx(c)}">`).join('')}</datalist>
    <div class="gm-lbl">Görsel <span class="qz-sm">· isteğe bağlı (afiş, sahne…)</span></div>
    <div class="qz-imgrow"><input class="inp" id="qzfImg" maxlength="400" value="${_tx(f.img)}" placeholder="https://…"><button type="button" class="btn btn-g btn-sm" onclick="qzImgOpen('q')">🔎 TMDB’den seç</button>${f.img?`<button type="button" class="btn btn-g btn-sm" onclick="qzImgClear('q')">✕</button>`:''}</div>
    ${qzImgPanel('q')}${pv?`<div class="qz-prev"><img src="${_tx(pv)}" alt="" onerror="this.parentNode.remove()"></div>`:''}
    <div class="gm-lbl">💡 Biliyor muydun? <span class="qz-sm">· cevaptan sonra gösterilir</span></div><textarea class="inp" id="qzfExp" rows="2" maxlength="400" placeholder="İlginç bir bilgi ekle…">${_tx(f.exp)}</textarea>
    <div class="qz-fbtns"><button class="btn btn-p" onclick="qzQSave()">💾 Kaydet</button><button class="btn btn-g" onclick="qzQCancel()">Vazgeç</button>${isNew?'':`<button class="btn btn-g" style="margin-left:auto;" onclick="qzQDel('${E.qid}')">🗑 Sil</button>`}</div></div>`;
}
function qzListHTML(){
  const p=qzPack(_qzPack), E=_qzEd, s=qzNorm(E.search||'');
  const items=p.qs.filter(q=>!s||qzNorm(q.t+' '+q.a+' '+q.cat).indexOf(s)>=0);
  if(!p.qs.length) return '<div class="gt-pool-msg">Bu pakette henüz soru yok.</div>';
  if(!items.length) return '<div class="gt-pool-msg">Aramaya uyan soru yok.</div>';
  const tl={mc:'4 ŞIK',tf:'D / Y',txt:'YAZ',ord:'SIRALA'};
  return items.map(q=>`<div class="qz-qrow${E.qid===q.id?' on':''}" onclick="qzQEdit('${q.id}')"><span class="qz-tb">${tl[q.type]}</span><div class="qz-qb"><div class="qz-qt">${_tx(q.t)}</div><div class="qz-qm">${QZ_DIFF[q.d][0]}${q.cat?' · '+_tx(q.cat):''} · <b>${_tx(qzAnsText(q))}</b>${q.img?' · 🖼️':''}${q.exp?' · 💡':''}</div></div><button class="gt-ib del" title="Sil" aria-label="Sil" onclick="event.stopPropagation();qzQDel('${q.id}')">🗑</button></div>`).join('');
}
function qzRenderList(){ const el=document.getElementById('qzList'); if(el) el.innerHTML=qzListHTML(); }
function qzEditHTML(){
  const p=qzPack(_qzPack), E=_qzEd; if(!p||!E) return '';
  const col=gtColor(p.color);
  const pal=GT_COLORS.map(x=>`<button type="button" class="gt-dot${x.toLowerCase()===col.toLowerCase()?' on':''}" style="background:${x}" onclick="qzMeta('color','${x}')" aria-label="${x}"></button>`).join('')+`<label class="gt-dot custom" title="Özel renk"><input type="color" value="${col.toLowerCase()}" onchange="qzMeta('color',this.value)"></label>`;
  const meta=`<div class="qz-card"><div class="qz-fhead"><b>📦 Paket bilgileri</b></div>
    <div class="qz-mrow"><div style="flex:1;min-width:0"><div class="gm-lbl" style="margin-top:0">Paket adı</div><input class="inp" id="qzMName" maxlength="40" value="${_tx(p.name)}" oninput="qzMeta('name',this.value)"></div><div style="width:84px"><div class="gm-lbl" style="margin-top:0">Emoji</div><input class="inp" id="qzMEmo" maxlength="8" value="${_tx(p.emoji)}" style="text-align:center;font-size:20px;" oninput="qzMeta('emoji',this.value)"></div></div>
    <div class="gm-lbl">Açıklama</div><input class="inp" maxlength="140" value="${_tx(p.desc)}" placeholder="Kısa bir tanıtım yaz" oninput="qzMeta('desc',this.value)">
    <div class="gm-lbl">Renk</div><div class="gt-pal" style="display:flex;flex-wrap:wrap;gap:8px;">${pal}</div>
    <div class="gm-lbl">Kapak <span class="qz-sm">· isteğe bağlı, emojinin yerine geçer</span></div>
    <div class="qz-imgrow">${p.cover?`<div class="qz-cover">${qzCoverHTML(p,'w92')}</div>`:''}<button type="button" class="btn btn-g btn-sm" onclick="qzImgOpen('cover')">🔎 TMDB’den seç</button>${p.cover?`<button type="button" class="btn btn-g btn-sm" onclick="qzImgClear('cover')">✕ Kaldır</button>`:''}</div>${qzImgPanel('cover')}
    <div class="gm-lbl">Rütbeler <span class="qz-sm">· düşükten yükseğe (%0, %25, %50, %75, %92 ve üzeri)</span></div>
    <div class="qz-ranks">${p.ranks.map((r,i)=>`<input class="inp" maxlength="20" value="${_tx(r)}" placeholder="${_tx(QZ_RANK_DEF[i])}" aria-label="Rütbe ${i+1}" oninput="qzRank(${i},this.value)">`).join('')}</div></div>`;
  const bulk=E.bulk?`<div class="qz-card"><div class="qz-fhead"><b>📋 Toplu soru ekle</b></div>
    <div class="qz-sm" style="line-height:1.55;margin-bottom:8px;">Her satıra bir soru yaz. Alanları <b>|</b> ile ayır:<br><code>soru | doğru cevap | yanlış1 | yanlış2 | yanlış3 | açıklama | zorluk | kategori</code><br>• Yanlış şık varsa <b>4 şıklı</b> olur. • Cevap “Doğru/Yanlış” ise <b>Doğru-Yanlış</b>. • Başka bir cevapsa <b>yazarak</b> cevaplanır (“Tony Stark / Stark” gibi / ile alternatif yazım ekleyebilirsin). • <b>Sıralama</b> sorusu için cevap yerine doğru sırayı <b>&gt;</b> ile yaz (3–6 öğe): <code>soru | A &gt; B &gt; C &gt; D | açıklama | zorluk | kategori</code> • Zorluk: 1-3 ya da kolay/orta/zor. • # ile başlayan satırlar yok sayılır.</div>
    <textarea class="inp" id="qzBulk" rows="8" placeholder="Iron Man’in gerçek adı nedir? | Tony Stark | Steve Rogers | Bruce Banner | Peter Parker | Iron Man 2008’de çıktı. | kolay | Karakterler&#10;Hulk mor renge döner. | Yanlış | | | | Hulk yeşildir. | 1 | Karakterler&#10;Groot’un tek cümlesi nedir? | I am Groot | | | | | 2 | Karakterler"></textarea>
    ${E.bulkMsg?`<div class="qz-bmsg">${_tx(E.bulkMsg)}</div>`:''}
    <div class="qz-fbtns"><button class="btn btn-p" onclick="qzBulkAdd()">➕ Ekle</button><button class="btn btn-g" onclick="qzBulkToggle()">Kapat</button></div></div>`:'';
  return `<div class="qz-ed"><div class="gm-hero qz-edhero" style="--qc:${col}"><div class="gm-hero-ico">${_tx(p.emoji)}</div><div><h2>${_tx(p.name||'Adsız paket')}</h2><p>Paketin bilgilerini ve sorularını düzenle. Değişiklikler otomatik kaydedilir.</p></div></div>
    ${meta}
    <div class="cdp-sec">Sorular <span style="font-family:var(--font);font-size:12px;color:var(--text2);">${p.qs.length} / ${QZ_LIM.qs}</span></div>
    <div class="qz-toprow"><button class="btn btn-p" onclick="qzQNew()">＋ Soru ekle</button><button class="btn btn-g" onclick="qzBulkToggle()">📋 Toplu ekle</button></div>
    ${bulk}${E.f?qzFormHTML():''}
    ${p.qs.length>5?`<input class="inp gt-search" style="margin:12px 0 0;width:100%;" placeholder="🔍 Sorularda ara…" value="${_tx(E.search)}" oninput="qzEdSearch(this.value)" aria-label="Sorularda ara">`:''}
    <div class="qz-qlist" id="qzList">${qzListHTML()}</div></div>`;
}

window.__gmReady=true;
//# gmEnd
