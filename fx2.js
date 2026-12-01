/* Tawasol premium add-ons: confetti rewards, word counter, daily reminder, mouth animations, certificate, auto-playback */
(function(){
"use strict";
function AR(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
function ready(fn){var t=0;var h=setInterval(function(){t++;
  if(window.go&&window.EXLIB&&window.libLoad&&document.getElementById("s2")){clearInterval(h);try{fn()}catch(e){}}
  else if(t>240){clearInterval(h)}},150)}

var CSS=[
".fx-words{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#FFF6E3,#FFEDC6);border:1.5px solid #F3D49A;border-radius:16px;padding:10px 14px;margin:10px 0;cursor:pointer;font-weight:800;color:#8A5A00;font-size:14px}",
".fx-words b{font-size:16px;color:#6B4400}",
".fx-words .fx-tag{margin-inline-start:auto;font-size:11px;color:#B08A3E;font-weight:800}",
".fx-banner{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#E8F8F0,#D3F1E1);border:1.5px solid #9FDCC0;border-radius:16px;padding:11px 14px;margin:10px 0;font-weight:800;color:#14573B;font-size:13.5px}",
".fx-banner .fx-go{margin-inline-start:auto;background:#1FA874;color:#fff;border:0;border-radius:12px;padding:8px 14px;font-weight:800;font-family:inherit;cursor:pointer;font-size:13px}",
".fx-card{background:#fff;border:1.5px solid #EDE4D6;border-radius:18px;padding:14px;margin:12px 0;box-shadow:0 4px 14px rgba(120,90,40,.07)}",
".fx-card h4{margin:0 0 6px;font-size:15px;color:#5B4A2F;display:flex;align-items:center;gap:8px}",
".fx-card p{margin:0 0 10px;font-size:12.5px;color:#8A7A60;line-height:1.7}",
".fx-btn{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#35C28A,#1FA874);color:#fff;border:0;border-radius:14px;padding:11px 18px;font-weight:800;font-size:14px;font-family:inherit;cursor:pointer}",
".fx-btn.fx-o{background:#fff;color:#1FA874;border:1.5px solid #1FA874}",
".fx-toggle{position:relative;width:46px;height:26px;border-radius:13px;background:#D8D0C0;border:0;cursor:pointer;transition:.2s;flex:0 0 auto}",
".fx-toggle.on{background:#2BB673}",
".fx-toggle::after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.2)}",
".fx-toggle.on::after{left:23px}",
".fx-row{display:flex;align-items:center;gap:10px}",
".fx-row .fx-toggle{margin-inline-start:auto}",
".fx-cf{position:absolute;pointer-events:none;z-index:9999;animation:fxfall 1.15s ease-in forwards}",
"@keyframes fxfall{0%{transform:translateY(-6px) rotate(0);opacity:1}80%{opacity:1}100%{transform:translateY(230px) rotate(320deg);opacity:0}}",
".fx-ov{position:fixed;inset:0;background:rgba(60,40,10,.45);z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px}",
".fx-ovc{background:#FFFDF6;border-radius:22px;padding:16px;max-width:340px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)}",
".fx-ovc canvas{width:100%;border-radius:14px;box-shadow:0 4px 16px rgba(120,90,40,.15)}",
".fx-ovc .fx-btns{display:flex;gap:8px;margin-top:12px;justify-content:center;flex-wrap:wrap}",
".fx-mouths{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 8px}",
".fx-mouth{flex:0 0 112px;background:#FBF6EC;border:1.5px solid #EFE3CC;border-radius:16px;padding:8px 6px;text-align:center}",
".fx-mouth div{font-size:11.5px;font-weight:800;color:#7A6540;margin-top:4px;line-height:1.5}",
"@keyframes fxBlow{0%,100%{transform:scale(1)}50%{transform:scale(1.16)}}",
"@keyframes fxPuff{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(-30px,-4px);opacity:0}}",
"@keyframes fxTongue{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}",
"@keyframes fxLick{0%,100%{transform:rotate(0)}50%{transform:rotate(30deg)}}",
".fx-cheeks{transform-origin:60px 46px;animation:fxBlow 1.7s ease-in-out infinite}",
".fx-puff{animation:fxPuff 1.7s linear infinite}",
".fx-puff2{animation:fxPuff 1.7s .55s linear infinite}",
".fx-puff3{animation:fxPuff 1.7s 1.1s linear infinite}",
".fx-tng{transform-origin:60px 64px;animation:fxTongue 1.7s ease-in-out infinite}",
".fx-lck{transform-origin:60px 44px;animation:fxLick 1.9s ease-in-out infinite}"
].join("\n");

var STAR='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="fxg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD964"/><stop offset="1" stop-color="#F0A92E"/></linearGradient></defs><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17l-5.7 3 1.2-6.3L2.8 9.3l6.4-.8z" fill="url(#fxg1)" stroke="#D98E12" stroke-width="1"/></svg>';
var BELL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1FA874" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
var MEDAL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="#FFD964" stroke="#D98E12" stroke-width="1.4"/><path d="M8.5 14L7 21l5-2.6L17 21l-1.5-7" fill="#F27E63" stroke="#D95F45" stroke-width="1.2" stroke-linejoin="round"/><path d="M12 6l1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4z" fill="#FFF3C4"/></svg>';

/* ---------- confetti + chime ---------- */
var actx=null;
function chime(){try{
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==="suspended")actx.resume();
  var t0=actx.currentTime;
  [[659.25,0],[880,0.09],[1046.5,0.18]].forEach(function(n){
    var o=actx.createOscillator(),g=actx.createGain();
    o.type="sine";o.frequency.value=n[0];
    g.gain.setValueAtTime(0.0001,t0+n[1]);
    g.gain.exponentialRampToValueAtTime(0.12,t0+n[1]+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+n[1]+0.22);
    o.connect(g);g.connect(actx.destination);
    o.start(t0+n[1]);o.stop(t0+n[1]+0.26);
  });
}catch(e){}}
var CF_COLORS=["#35C28A","#F5B93F","#F27E63","#6FB7F2","#B78CF0","#FFD964"];
function confettiAt(el){try{
  var host=document.getElementById("phone")||document.body;
  var cs=getComputedStyle(host);if(cs.position==="static")host.style.position="relative";
  var hr=host.getBoundingClientRect(),r=el.getBoundingClientRect();
  var cx=r.left-hr.left+r.width/2, cy=r.top-hr.top+r.height/2;
  for(var i=0;i<20;i++){
    var p=document.createElement("div");p.className="fx-cf";
    var sz=6+Math.random()*6;
    p.style.width=sz+"px";p.style.height=(sz*(Math.random()<.5?1:.55))+"px";
    p.style.background=CF_COLORS[i%CF_COLORS.length];
    p.style.left=(cx-70+Math.random()*140)+"px";
    p.style.top=(cy-14+Math.random()*10)+"px";
    p.style.borderRadius=Math.random()<.4?"50%":"2px";
    p.style.animationDelay=(Math.random()*.18)+"s";
    host.appendChild(p);
    (function(pp){setTimeout(function(){pp.remove()},1500)})(p);
  }
  chime();
}catch(e){}}
function watchWins(){
  var obs=new MutationObserver(function(ms){
    ms.forEach(function(m){
      if(m.type!=="attributes")return;
      var t=m.target;
      if(!t||!t.classList||t.__fxcf)return;
      if(t.classList.contains("ok")&&(t.matches(".ex-card,.ex-mem,.ex-chip,.ex-bucket,.mem-c,.cell"))){
        t.__fxcf=1;confettiAt(t);
      }
    });
  });
  obs.observe(document.body,{subtree:true,attributes:true,attributeFilter:["class"]});
}

/* ---------- learned words counter ---------- */
function learnedWords(){
  var words={};
  try{
    var p=libLoad();
    Object.keys(p||{}).forEach(function(k){
      var m=k.match(/^(.+)#(\d+)$/);if(!m)return;
      for(var bi=0;bi<EXLIB.length;bi++){
        if(EXLIB[bi].code!==m[1])continue;
        var ex=EXLIB[bi].ex[+m[2]];if(!ex)return;
        if(ex.t==="echoMe"||ex.t==="sayWord")words[ex.q]=1;
        return;
      }
    });
  }catch(e){}
  return Object.keys(words).length;
}
function kidName(){var e=document.getElementById("homeName");var n=e?e.textContent.trim():"";return(!n||n==="طفلك")?"طفلك":n}
function patchHome(){
  var s=document.getElementById("s2");if(!s)return;
  var tb=s.querySelector(".topbar");if(!tb)return;
  var w=document.getElementById("fxWords");
  if(!w){
    w=document.createElement("div");w.className="fx-words";w.id="fxWords";
    w.innerHTML=STAR+'<span>كلمات <span id="fxKidW">طفلك</span>: <b id="fxWCount">٠</b></span><span class="fx-tag">ألبوم كلماتي ←</span>';
    w.onclick=function(){go("s11")};
    tb.insertAdjacentElement("afterend",w);
  }
  var kEl=document.getElementById("fxKidW");if(kEl)kEl.textContent=kidName();
  var cEl=document.getElementById("fxWCount");if(cEl)cEl.textContent=AR(learnedWords());
  patchReminderBanner(s,tb);
}

/* ---------- daily reminder ---------- */
function remOn(){try{return localStorage.getItem("tw_remind_v1")==="1"}catch(e){return false}}
function doneToday(){
  try{
    var a=JSON.parse(localStorage.getItem("tws_usage_v1")||"[]");
    var d=new Date();d.setHours(0,0,0,0);
    return a.some(function(x){return x[0]>=d.getTime()});
  }catch(e){return false}
}
function patchReminderBanner(s,tb){
  var old=document.getElementById("fxRem");if(old)old.remove();
  if(!remOn()||doneToday())return;
  var b=document.createElement("div");b.className="fx-banner";b.id="fxRem";
  b.innerHTML=BELL+'<span>جلسة اليوم بانتظار '+kidName()+" — خمس دقائق تكفي</span>"+'<button class="fx-go">نبدأ</button>';
  b.querySelector(".fx-go").onclick=function(){go("s3")};
  var w=document.getElementById("fxWords");
  (w||tb).insertAdjacentElement("afterend",b);
  try{
    if(window.Notification&&Notification.permission==="granted"){
      var today=new Date().toDateString();
      if(localStorage.getItem("tw_notif_day")!==today){
        localStorage.setItem("tw_notif_day",today);
        new Notification("تواصل طفلي",{body:"جلسة اليوم بانتظار "+kidName()});
      }
    }
  }catch(e){}
}
function patchParents(){
  var s=document.getElementById("s18");if(!s||document.getElementById("fxRemCard"))return;
  var card=document.createElement("div");card.className="fx-card";card.id="fxRemCard";
  card.innerHTML='<div class="fx-row"><h4 style="margin:0">'+BELL+' تذكير يومي</h4><button class="fx-toggle" id="fxRemTgl" aria-label="تذكير يومي"></button></div><p style="margin-top:8px">يظهر تذكير لطيف في التطبيق إذا مرّ يوم بلا تدريب، وإشعار من المتصفح إن سمحتِ له.</p>';
  s.appendChild(card);
  var t=document.getElementById("fxRemTgl");
  if(remOn())t.classList.add("on");
  t.onclick=function(){
    var on=!t.classList.contains("on");
    if(on){
      t.classList.add("on");
      try{localStorage.setItem("tw_remind_v1","1")}catch(e){}
      try{if(window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}
      toast("التذكير اليومي مُفعّل ✓".replace(" ✓",""));
    }else{
      t.classList.remove("on");
      try{localStorage.setItem("tw_remind_v1","0")}catch(e){}
    }
  };
}

/* ---------- certificate ---------- */
window.fxCert=function(){
  var name=kidName();
  var words=learnedWords();
  var done=0;try{done=Object.keys(libLoad()||{}).length}catch(e){}
  var ov=document.createElement("div");ov.className="fx-ov";
  ov.innerHTML='<div class="fx-ovc"><canvas id="fxCv" width="640" height="880"></canvas><div class="fx-btns"><button class="fx-btn" id="fxDl">تحميل الشهادة</button><button class="fx-btn fx-o" id="fxWa">مشاركة</button><button class="fx-btn fx-o" id="fxCls">إغلاق</button></div></div>';
  document.body.appendChild(ov);
  var cv=document.getElementById("fxCv"),c=cv.getContext("2d");
  c.direction="rtl";
  var g=c.createLinearGradient(0,0,0,880);g.addColorStop(0,"#FFF9EC");g.addColorStop(1,"#FDEFD2");
  c.fillStyle=g;c.fillRect(0,0,640,880);
  c.strokeStyle="#E4B04A";c.lineWidth=10;c.strokeRect(24,24,592,832);
  c.strokeStyle="#F6DC9A";c.lineWidth=3;c.strokeRect(42,42,556,796);
  function star(cx,cy,r,col){c.save();c.translate(cx,cy);c.beginPath();
    for(var i=0;i<10;i++){var rr=i%2?r*0.45:r;var a=-Math.PI/2+i*Math.PI/5;
      c[i?"lineTo":"moveTo"](Math.cos(a)*rr,Math.sin(a)*rr)}
    c.closePath();c.fillStyle=col;c.fill();c.restore()}
  star(320,140,52,"#F5B93F");star(320,140,30,"#FFD964");
  c.fillStyle="#8A5A00";c.textAlign="center";
  c.font="800 30px Cairo,Tajawal,sans-serif";c.fillText("تواصل طفلي",320,230);
  c.fillStyle="#5B4A2F";c.font="800 44px Cairo,Tajawal,sans-serif";c.fillText("شهادة إنجاز",320,300);
  c.strokeStyle="#E4B04A";c.lineWidth=2;c.beginPath();c.moveTo(170,330);c.lineTo(470,330);c.stroke();
  c.fillStyle="#1FA874";c.font="800 52px Cairo,Tajawal,sans-serif";c.fillText(name,320,420);
  c.fillStyle="#5B4A2F";c.font="700 27px Cairo,Tajawal,sans-serif";
  c.fillText("أتمّ "+AR(done)+" من التدريبات",320,490);
  c.fillText("وتعلّم "+AR(words)+" من الكلمات",320,535);
  c.font="700 22px Cairo,Tajawal,sans-serif";c.fillStyle="#8A7A60";
  c.fillText("واصلنا اليوم خطوة جديدة في رحلة الكلام",320,600);
  var d=new Date();
  c.font="700 20px Cairo,Tajawal,sans-serif";
  c.fillText(AR(d.getDate())+" / "+AR(d.getMonth()+1)+" / "+AR(d.getFullYear()),320,660);
  star(120,760,22,"#F5B93F");star(520,760,22,"#F5B93F");
  document.getElementById("fxDl").onclick=function(){
    var a=document.createElement("a");a.download="شهادة-"+name+".png";
    a.href=cv.toDataURL("image/png");a.click();
  };
  document.getElementById("fxWa").onclick=function(){
    var txt="شهادة إنجاز: "+name+" أتمّ "+AR(done)+" من التدريبات وتعلّم "+AR(words)+" من الكلمات في تطبيق تواصل طفلي";
    window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank");
  };
  document.getElementById("fxCls").onclick=function(){ov.remove()};
  ov.onclick=function(e){if(e.target===ov)ov.remove()};
};
function patchAch(){
  var s=document.getElementById("s17");if(!s||document.getElementById("fxCertCard"))return;
  var card=document.createElement("div");card.className="fx-card";card.id="fxCertCard";
  card.innerHTML='<h4>'+STAR+' شهادة إنجاز طفلك</h4><p>شهادة باسم طفلك بعدد التدريبات والكلمات، جاهزة للتحميل أو المشاركة مع العائلة.</p><button class="fx-btn" onclick="fxCert()">اعرضي الشهادة</button>';
  s.appendChild(card);
}

/* ---------- mouth-movement animations ---------- */
function mouthSVG(kind){
  var head='<svg width="108" height="82" viewBox="0 0 120 90" aria-hidden="true">';
  var bg='<rect x="2" y="2" width="116" height="86" rx="16" fill="#FDEBDD"/>';
  if(kind==="blow"){
    return head+bg
      +'<g class="fx-cheeks"><circle cx="42" cy="46" r="17" fill="#F6C39E"/><circle cx="78" cy="46" r="17" fill="#F6C39E"/></g>'
      +'<ellipse cx="60" cy="46" rx="34" ry="26" fill="#F9D4B8"/>'
      +'<ellipse cx="60" cy="47" rx="9" ry="6.5" fill="#C14A63"/>'
      +'<ellipse cx="60" cy="45.5" rx="9" ry="5" fill="#E2677E"/>'
      +'<circle class="fx-puff" cx="46" cy="46" r="3.2" fill="#BFE3F5"/>'
      +'<circle class="fx-puff2" cx="46" cy="50" r="2.4" fill="#BFE3F5"/>'
      +'<circle class="fx-puff3" cx="46" cy="42" r="2.8" fill="#D8EEFA"/>'
      +'</svg>';
  }
  if(kind==="up"){
    return head+bg
      +'<ellipse cx="60" cy="48" rx="34" ry="27" fill="#F9D4B8"/>'
      +'<path d="M38 44 Q60 30 82 44 Q60 40 38 44z" fill="#fff"/>'
      +'<path d="M38 44 Q60 62 82 44 Q60 86 38 44z" fill="#C14A63"/>'
      +'<g class="fx-tng"><path d="M52 62 Q60 34 68 62 Q60 70 52 62z" fill="#F48CA0"/></g>'
      +'</svg>';
  }
  return head+bg
    +'<ellipse cx="60" cy="48" rx="34" ry="27" fill="#F9D4B8"/>'
    +'<path d="M36 44 Q60 32 84 44 Q60 42 36 44z" fill="#E2677E"/>'
    +'<path d="M36 44 Q60 58 84 44 Q60 74 36 44z" fill="#C14A63"/>'
    +'<g class="fx-lck"><ellipse cx="60" cy="50" rx="12" ry="6.5" fill="#F48CA0"/></g>'
    +'</svg>';
}
function patchMouth(){
  var s=document.getElementById("s14");
  if(!s||!s.classList.contains("active"))return;
  if(document.getElementById("fxMouthCard"))return;
  var txt=s.textContent||"";
  if(!/فقاعات|التنفس والصوت|الشفتين|اللسان|النفخ/.test(txt))return;
  var card=document.createElement("div");card.className="fx-card";card.id="fxMouthCard";
  card.innerHTML='<h4>'+STAR+' شاهدي الحركة</h4><p>حركات بطيئة يقلّدها طفلك: النفخ، واللسان إلى أعلى، ولعق الشفتين.</p>'
    +'<div class="fx-mouths">'
    +'<div class="fx-mouth">'+mouthSVG("blow")+'<div>النفخ بقوة</div></div>'
    +'<div class="fx-mouth">'+mouthSVG("up")+'<div>اللسان إلى أعلى</div></div>'
    +'<div class="fx-mouth">'+mouthSVG("lick")+'<div>لعق الشفتين</div></div>'
    +'</div>';
  s.appendChild(card);
}

/* ---------- router hook ---------- */
function patch(id){
  try{
    if(id==="s2")patchHome();
    else if(id==="s17")patchAch();
    else if(id==="s18")patchParents();
    else if(id==="s14")setTimeout(patchMouth,60);
  }catch(e){}
}

ready(function(){
  var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
  var oldGo=window.go;
  window.go=function(id){var r=oldGo.apply(this,arguments);setTimeout(function(){patch(id)},80);return r};
  watchWins();
  var act=document.querySelector(".screen.active");
  if(act)setTimeout(function(){patch(act.id)},400);
});
})();

;(function(){try{var s=document.createElement('script');s.src='care.js?v=1';document.body.appendChild(s)}catch(e){}})();
