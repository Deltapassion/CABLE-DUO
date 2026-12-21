 var SHOTS=["01-ecran","02-recepteur","03-etude","04-k2","05-chute","06-boucherot","10-seul","07-eleve","08-dossier","09-reglages"];
 var NAMES = {"win":"Windows","win-zip":"Windows","mac-arm":"Mac Apple Silicon","mac-intel":"Mac Intel","appimage":"Linux","deb":"Linux","targz":"Linux","rpi-deb":"Raspberry Pi","rpi-app":"Raspberry Pi"};
 var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
 function t(k){ var v = D[lang][k]; return v == null ? D.fr[k] : v; }
 var $=function(id){return document.getElementById(id);};

 /* ---------- titre lettre par lettre */
 document.querySelectorAll("h1 .w").forEach(function(w,wi){var s=w.textContent;w.textContent="";s.split("").forEach(function(c,i){var e=document.createElement("span");e.className="ch";e.textContent=c;e.style.animationDelay=(0.15+wi*0.35+i*0.09)+"s"+(w.classList.contains("duo")?", "+(1.5+i*0.1)+"s":"");w.appendChild(e);});});

 /* ---------- diaporama de l'en-tête */
 var slides=[].slice.call(document.querySelectorAll(".slide")), si=0, dots=$("dots"), sTimer;
 slides.forEach(function(s,i){var b=document.createElement("button");b.setAttribute("aria-label",String(i+1));b.onclick=function(){show(i);};dots.appendChild(b);});
 function show(i){si=(i+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle("on",k===si);});[].forEach.call(dots.children,function(b,k){b.classList.toggle("on",k===si);});
  var c=$("credit");c.style.opacity=0;setTimeout(function(){c.textContent=slides[si].dataset.c;c.style.opacity=1;},400);
  clearTimeout(sTimer);if(!REDUCE)sTimer=setTimeout(function(){show(si+1);},7000);}
 show(0);

 /* ---------- poussière de lumière */
 (function(){var c=$("dust"),x=c.getContext("2d"),P=[],W,H,dpr=Math.min(2,window.devicePixelRatio||1);
  function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  rs();addEventListener("resize",rs);
  for(var i=0;i<70;i++)P.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.2,v:.00015+Math.random()*.0005,a:Math.random()*6.28,h:Math.random()<.5?48:Math.random()<.5?330:195});
  var mx=.5,my=.3;addEventListener("mousemove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;});
  function fr(){if(document.hidden||c.getBoundingClientRect().bottom<0){requestAnimationFrame(fr);return;}
   x.clearRect(0,0,W,H);x.globalCompositeOperation="lighter";
   P.forEach(function(p){p.y-=p.v;p.a+=.01;if(p.y<-.05){p.y=1.05;p.x=Math.random();}
    var px=(p.x+Math.sin(p.a)*.01+(mx-.5)*.02*p.r)*W,py=(p.y+(my-.5)*.015*p.r)*H,g=x.createRadialGradient(px,py,0,px,py,p.r*6);
    g.addColorStop(0,"hsla("+p.h+",100%,80%,.9)");g.addColorStop(1,"hsla("+p.h+",100%,70%,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,p.r*6,0,6.3);x.fill();});
   requestAnimationFrame(fr);}
  if(!REDUCE)requestAnimationFrame(fr);})();

 /* ---------- texte tournant (machine à écrire) */
 var rotI=0,rotTimer;
 function typeRot(){clearTimeout(rotTimer);var words=t("rot")||[],w=words[rotI%words.length]||"",el=$("rotT"),i=0,del=false;
  if(REDUCE){el.textContent=w;rotTimer=setTimeout(function(){rotI++;typeRot();},3000);return;}
  (function step(){if(!del){i++;el.textContent=w.slice(0,i);if(i>=w.length){del=true;rotTimer=setTimeout(step,1800);return;}rotTimer=setTimeout(step,45);}
   else{i--;el.textContent=w.slice(0,i);if(i<=0){rotI++;typeRot();return;}rotTimer=setTimeout(step,22);}})();}

 /* ---------- défilement : barre, menu, parallaxe, apparitions */
 var nav=$("nav"),prog=$("prog"),par=[[".dl .dbg",.15],[".support .sbg",.2]].map(function(a){return [document.querySelector(a[0]),a[1]];});
 function onScroll(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?y/h*100:0)+"%";
  nav.classList.toggle("solid",y>innerHeight*.6);
  if(!REDUCE)par.forEach(function(p){if(!p[0])return;var r=p[0].parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;p[0].style.transform="translate3d(0,"+((r.top+r.height/2-innerHeight/2)*-p[1]).toFixed(1)+"px,0)";});}
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target,sib=[].slice.call(el.parentElement.children).filter(function(n){return n.classList.contains("rv");}),k=Math.max(0,sib.indexOf(el));el.style.transitionDelay=(k%8*0.07)+"s";el.classList.add("in");io.unobserve(el);
   el.querySelectorAll&&count(el);}});},{threshold:.15});
 document.querySelectorAll(".rv").forEach(function(e){io.observe(e);});
 function anim(el,to,ms){if(REDUCE||!to){el.textContent=fmt(to);return;}var t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(to*e));if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
 function count(el){el.querySelectorAll("[data-n]").forEach(function(b){anim(b,+b.dataset.n,1400);});}
 /* cartes inclinées */
 document.querySelectorAll(".card").forEach(function(c){if(REDUCE)return;c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="rotateX("+(-y*10).toFixed(1)+"deg) rotateY("+(x*12).toFixed(1)+"deg) translateZ(6px)";});
  c.addEventListener("mouseleave",function(){c.style.transform="";});});

 /* ---------- carrousel 3D avec reflet */
 var c3=$("c3"),ring=$("c3ring"),cards=[],N=SHOTS.length,TH=360/N,ang=0,tgt=0,R=500,CW=500,drag=null,hover=false,inView=false,front=-1,aTimer=null,raf=0;
 var dots=$("c3dots");
 function card(){var f=document.createElement("figure");f.className="c3-card";
  var face='<div class="c3-bar"><i></i><i></i><i></i><span>CÂBLE DUO</span></div><div class="c3-shot"><img alt="" draggable="false"></div><div class="c3-dim"></div>';
  var back='<img src="icon.png" alt="">';
  f.innerHTML='<div class="c3-face">'+face+'</div><div class="c3-refl" aria-hidden="true">'+face+'</div><div class="c3-back" aria-hidden="true">'+back+'</div><div class="c3-back c3-brefl" aria-hidden="true">'+back+'</div>';return f;}
 SHOTS.forEach(function(s,i){var f=card();f.dataset.i=i;ring.appendChild(f);cards.push(f);
  var b=document.createElement("button");b.setAttribute("aria-label",String(i+1));b.onclick=function(){go(i);};dots.appendChild(b);});
 function layout(){var w=c3.clientWidth;CW=Math.round(Math.max(230,Math.min(500,w*(w<700?.62:.31))));var CH=Math.round(CW*.68);
  c3.style.setProperty("--cw",CW+"px");c3.style.setProperty("--ch",CH+"px");
  R=Math.round(CW/2/Math.tan(Math.PI/N)*1.05);c3.style.perspective=Math.round(R*(w<700?2.1:2.9))+"px";
  cards.forEach(function(f,i){f.style.transform="rotateY("+(i*TH)+"deg) translateZ("+R+"px)";});paint();}
 function norm(a){a%=360;return a>180?a-360:a<-180?a+360:a;}
 function paint(){ring.style.transform="translateZ("+(-R)+"px) rotateY("+(-ang)+"deg)";
  cards.forEach(function(f,i){var d=Math.abs(norm(i*TH-ang)),k=Math.max(0,Math.cos(d*Math.PI/180));
   var dim=1-(.25+.75*Math.pow(k,1.6));f.querySelectorAll(".c3-dim").forEach(function(e){e.style.opacity=dim.toFixed(3);});f.style.zIndex=String(Math.round(k*100));});
  var fi=((Math.round(ang/TH)%N)+N)%N;if(fi!==front){front=fi;cap();}}
 function cap(){var c=$("c3cap"),sh=t("shots")||[];c.classList.remove("on");void c.offsetWidth;c.textContent=(front+1)+" / "+N+" — "+(sh[front]||"");c.classList.add("on");
  [].forEach.call(dots.children,function(b,k){b.classList.toggle("on",k===front);});cards.forEach(function(f,k){f.classList.toggle("front",k===front);});}
 function loop(){raf=0;if(!drag){var d=tgt-ang;ang+=d*(REDUCE?1:.11);if(Math.abs(d)<.02)ang=tgt;}paint();if(drag||ang!==tgt)raf=requestAnimationFrame(loop);}
 function kick(){if(!raf)raf=requestAnimationFrame(loop);}
 function go(i){var cur=Math.round(tgt/TH),d=((i-cur)%N+N)%N;if(d>N/2)d-=N;tgt=(cur+d)*TH;kick();auto();}
 function step(n){tgt=(Math.round(tgt/TH)+n)*TH;kick();auto();}
 function auto(){clearTimeout(aTimer);if(REDUCE||hover||drag||!inView||document.hidden)return;aTimer=setTimeout(function(){step(1);},4200);}
 function gsrc(){SHOTS.forEach(function(s,i){var f="img/"+s+"-"+(lang==="fr"?"fr":"en")+".jpg";cards[i].querySelectorAll("img").forEach(function(m){m.src=f;});});front=-1;paint();}
 $("c3prev").onclick=function(e){e.stopPropagation();step(-1);};$("c3next").onclick=function(e){e.stopPropagation();step(1);};
 c3.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){step(1);e.preventDefault();}else if(e.key==="ArrowLeft"){step(-1);e.preventDefault();}else if(e.key==="Enter"){zoom(front);}});
 c3.addEventListener("pointerdown",function(e){if(e.button!==0||e.target.closest("button"))return;drag={x:e.clientX,a:ang,t:performance.now(),v:0,lx:e.clientX,lt:performance.now(),moved:false,id:e.pointerId};clearTimeout(aTimer);});
 c3.addEventListener("pointermove",function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)>6){drag.moved=true;c3.classList.add("drag");try{c3.setPointerCapture(e.pointerId);}catch(_){}}
  if(!drag.moved)return;var now=performance.now(),k=TH/(CW*.75);ang=drag.a-dx*k;var dt=Math.max(1,now-drag.lt);drag.v=-(e.clientX-drag.lx)*k/dt;drag.lx=e.clientX;drag.lt=now;kick();});
 function end(e){if(!drag)return;var d=drag;drag=null;c3.classList.remove("drag");
  if(!d.moved){var f=e.target.closest&&e.target.closest(".c3-card");if(f){var i=+f.dataset.i;if(i===front)zoom(i);else go(i);}auto();return;}
  var proj=ang+Math.max(-TH*3,Math.min(TH*3,d.v*260));tgt=Math.round(proj/TH)*TH;kick();auto();}
 c3.addEventListener("pointerup",end);c3.addEventListener("pointercancel",end);
 c3.addEventListener("mouseenter",function(){hover=true;clearTimeout(aTimer);});c3.addEventListener("mouseleave",function(){hover=false;auto();});
 document.addEventListener("visibilitychange",auto);
 new IntersectionObserver(function(es){inView=es[0].isIntersecting;auto();},{threshold:.35}).observe(c3);
 addEventListener("resize",layout);layout();
 function zoom(i){var lb=$("lb");lb.firstChild.src=cards[i].querySelector("img").src;lb.firstChild.alt=(t("shots")||[])[i]||"";lb.classList.add("on");}
 $("lb").onclick=function(){this.classList.remove("on");};addEventListener("keydown",function(e){if(e.key==="Escape")$("lb").classList.remove("on");});

 /* ---------- téléchargements et compteur (repris du site GRAFCET DUO) */
 function isAppleSilicon(){
  try { var c = document.createElement("canvas").getContext("webgl"), x = c && c.getExtension("WEBGL_debug_renderer_info");
   var r = x ? c.getParameter(x.UNMASKED_RENDERER_WEBGL) : ""; if (/apple m\d|apple gpu/i.test(r)) return true; if (/intel|amd|radeon|nvidia/i.test(r)) return false; } catch(e) {}
  return true;
 }
 function detect(){
  var ua = navigator.userAgent || "", p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  if (/android|iphone|ipad|ipod/i.test(ua) || (/mac/i.test(p) && navigator.maxTouchPoints > 1)) return "mobile";
  if (/win/i.test(p) || /windows/i.test(ua)) return "win";
  if (/mac/i.test(p) || /mac os x/i.test(ua)) return isAppleSilicon() ? "mac-arm" : "mac-intel";
  if (/aarch64|arm/i.test(p + ua) && /linux/i.test(p + ua)) return "rpi-deb";
  if (/linux|x11|cros/i.test(p + ua)) return /ubuntu|debian|mint/i.test(ua) ? "deb" : "appimage";
  return null;
 }
 var mine = detect(), mineOk = true, counts = null, cached = false, shown = -1;
 var CACHE = "cableduo.release-counts.v1", RELEASES = "https://github.com/"+REPO+"/releases";
 var ALIAS = {"CABLE-DUO-Linux-x86_64.AppImage":"CABLE-DUO-Linux-x64.AppImage", "CABLE-DUO-Linux-amd64.deb":"CABLE-DUO-Linux-x64.deb", "CABLE-DUO-Linux-aarch64.AppImage":"CABLE-DUO-Linux-arm64.AppImage"};
 function canonical(name){return ALIAS[name] || name;}
 function useLatest(release){
  var byName={};
  (release.assets||[]).forEach(function(a){var k=canonical(a.name); if(!byName[k] || a.name===k) byName[k]=a;});
  document.querySelectorAll(".dlc[data-asset]").forEach(function(el){
   var a=byName[el.dataset.asset]; el.classList.toggle("soon",!a);
   if(a){delete el.dataset.soon; el.dataset.actual=a.name; el.href=BASE+encodeURIComponent(a.name);}
   else{el.dataset.soon="1";delete el.dataset.actual;el.href=RELEASES;}
  });
  var mc=mine && document.querySelector('.dlc[data-os="'+mine+'"]'); mineOk=!!(mc && !mc.dataset.soon);
 }
 function summarize(rel){
  var total=0,per=Object.create(null),seen=new Set();
  rel.filter(function(r){return !r.draft;}).forEach(function(r){(r.assets||[]).forEach(function(a){
   if(a.id!=null){if(seen.has(a.id))return;seen.add(a.id);}
   if(!Number.isFinite(a.download_count)||a.download_count<0||/^SHA256SUMS\.txt$/i.test(a.name))return;
   var k=canonical(a.name); total+=a.download_count; per[k]=(per[k]||0)+a.download_count;
  });});
  return {total:total,per:per};
 }
 function fmt(n){ try { return n.toLocaleString(t("loc")); } catch(e) { return String(n); } }
 function render(){
  var card = mine && document.querySelector('.dlc[data-os="' + mine + '"]');
  document.querySelectorAll(".dlc.mine").forEach(function(c){ c.classList.remove("mine"); });
  var btns = [$("heroDl"), $("mainDl")], note = $("heroNote"), alt = $("mainAlt");
  if (!card || !mineOk){
   btns.forEach(function(b){ b.href = "#telecharger"; b.removeAttribute("data-asset"); b.querySelector(".dltxt").textContent = t("dl"); });
   alt.textContent = mine === "mobile" ? t("mob") : t("pick"); note.innerHTML = mine === "mobile" ? t("mob") : "";
  } else {
   card.classList.add("mine");
   btns.forEach(function(b){ b.href = card.href; b.dataset.asset = card.dataset.actual || card.dataset.asset; b.querySelector(".dltxt").textContent = t("dlFor") + NAMES[mine]; });
   alt.textContent = t("ok"); note.innerHTML = '<a href="#telecharger">' + t("allv") + ' →</a>';
  }
  document.querySelectorAll(".dlc[data-asset]").forEach(function(el){
   var em = el.querySelector("em");
   if (el.dataset.soon) em.textContent = t("soon");
   else {var name=el.dataset.actual || el.dataset.asset; var n=counts && counts.per[el.dataset.asset]; em.textContent = name + (n !== undefined && n !== null ? " · " + fmt(n) + " " + (n === 1 ? t("d1") : t("dn")) : ""); em.title=cached?t("cached"):t("counter_title");}
  });
  document.querySelectorAll(".counter").forEach(function(c){
   c.hidden=!counts; if(!counts)return;
   var b=c.querySelector(".total"); if(shown!==counts.total){anim(b,counts.total,1600);} else b.textContent=fmt(counts.total);
   c.querySelector(".cntl").textContent=(counts.total===1?t("d1"):t("dn"))+(cached?" · "+t("cached"):"");
   c.title=cached?t("cached"):t("counter_title");
  });
  if(counts)shown=counts.total;
 }
 function set(l){
  if (L.indexOf(l) < 0) l = "fr"; lang = l; var d = D[l];
  document.querySelectorAll('[data-i]').forEach(function(e){
   var k = e.dataset.i.split('.'), v = d[k[0]]; if (v == null) v = D.fr[k[0]]; if (k.length > 1) v = v[+k[1]]; if (v != null) e.textContent = v;
  });
  ["navNotice","heroNotice","dlNotice"].forEach(function(id){var a=$(id);if(a)a.href='notice/'+l+'.html';});
  document.querySelectorAll('a[href^="app/"]').forEach(function(a){ a.href = 'app/CABLE-DUO.html?lang=' + l; });
  document.querySelector(".feat .bgpan").style.backgroundImage="url('img/01-ecran-"+(l==="fr"?"fr":"en")+".jpg')";
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  $('lang').value = l;
  try { localStorage.setItem('cableduo.site.lang', l); } catch(e) {}
  shown=-1; render(); rotI=0; typeRot(); gsrc();
 }
 function first(){
  var q = new URLSearchParams(location.search).get('lang'); if (L.indexOf(q) >= 0) return q;
  try { var s = localStorage.getItem('cableduo.site.lang'); if (L.indexOf(s) >= 0) return s; } catch(e) {}
  var n = navigator.languages || [navigator.language || 'fr'];
  for (var i = 0; i < n.length; i++) { var c = String(n[i]).slice(0, 2).toLowerCase(); if (L.indexOf(c) >= 0) return c; }
  return 'fr';
 }
 $('lang').addEventListener('change', function(){ set(this.value); });
 set(first());
 // Les compteurs viennent uniquement des fichiers des Releases GitHub, jamais des clics ni des visites.
 try {var old=JSON.parse(localStorage.getItem(CACHE)||"null"); if(old&&Number.isFinite(old.total)&&old.total>=0&&old.per){counts=old;cached=true;render();}} catch(e){}
 var API="https://api.github.com/repos/"+REPO+"/releases";
 async function getJSON(url){var r=await fetch(url,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!r.ok)throw Error("GitHub HTTP "+r.status);return r.json();}
 async function getAll(){var all=[],page=1;while(true){var part=await getJSON(API+"?per_page=100&page="+page);if(!Array.isArray(part))throw Error("Invalid release list");all.push.apply(all,part);if(part.length<100)return all;page++;}}
 getJSON(API+"/latest").then(function(r){if(r&&Array.isArray(r.assets)){useLatest(r);render();}}).catch(function(){});
 getAll().then(function(rel){counts=summarize(rel);cached=false;try{localStorage.setItem(CACHE,JSON.stringify(counts));}catch(e){}render();}).catch(function(){render();});
 document.querySelectorAll(".dlc[data-asset], #heroDl, #mainDl").forEach(function(el){
  el.addEventListener("click", function(){
   if (!el.dataset.asset || el.dataset.soon) return;
   if (window.goatcounter && goatcounter.count) goatcounter.count({path: "cable-duo-telechargement-" + (el.dataset.actual || el.dataset.asset), title: el.dataset.actual || el.dataset.asset, event: true});
  });
 });
})();
