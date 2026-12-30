let cur="";
/* యాప్ iframe లో (EMB) location.hash మార్చం – లోపలి స్టాక్ STK + window.rvBack (యాప్ బ్యాక్ బటన్) */
const QS=new URLSearchParams(location.search),EMB=(()=>{try{return window.top!==window}catch(e){return true}})();let HS="",STK=[];
const nav=(h,back)=>{if(!EMB){if(location.hash==h||(h=="#"&&!location.hash))route();else location.hash=h;return}if(h=="#")h="";if(h!=HS&&!back)STK.push(HS);HS=h;route()};
function go(s,t){nav("#"+(s?s+"/"+(t||SEC.find(x=>x.id==s).t[0][0]):""))}
if(EMB){document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){e.preventDefault();nav(a.getAttribute("href"))}});window.rvBack=()=>{if($("#menu").classList.contains("on")){menu(false);return true}if(STK.length){nav(STK.pop(),1);return true}return false}}
function route(){const[s,t]=(EMB?HS:location.hash).slice(1).split("/"),x=SEC.find(a=>a.id==s);const nw=x&&x.o[t]?s+"/"+t:"";if(nw!=cur){try{speechSynthesis.cancel()}catch(e){}scrollTo(0,0)}cur=nw;if(cur)S("last",cur);render()}
function render(){const[s,t]=cur.split("/"),x=SEC.find(a=>a.id==s),R=document.documentElement.style;stopAll();R.setProperty("--c",x?x.c:HC[0]);R.setProperty("--cl",x?x.l:HC[1]);$("#ttl").textContent=x?x.i+" "+x.n:TITLE;
 const sc=$(".chips");const sx=sc&&sc.dataset.s==s?sc.scrollLeft:0;
 if(!x){const l=G("last","");const lx=l&&SEC.find(a=>a.id==l.split("/")[0]);$("#app").innerHTML=`<div class="intro">${HOME()}${lx?`<div class="row"><button class="btn o" onclick="nav('#${l}')">▶ ఆపిన చోటు: ${lx.n}</button></div>`:""}</div><div class="home">${SEC.map(a=>`<button style="--c:${a.c};--cl:${a.l}" onclick="go('${a.id}')"><i>${a.i}</i><span><b class="hd">${a.n}</b><span>${a.d}</span></span></button>`).join("")}</div>`;return}
 $("#app").innerHTML=(x.t.length>1?`<div class="chips" data-s="${s}">${x.t.map(([k,l])=>`<button class="${k==t?"on":""}" ${k==t?'aria-current="page"':""} onclick="go('${s}','${k}')">${l}</button>`).join("")}</div>`:"")+(x.grp&&x.grp.includes(t)?grpBar():"")+x.o[t]();
 const c2=$("#app>.chips");if(c2){c2.scrollLeft=sx;const o=$(".on",c2);if(o){const a=o.offsetLeft-c2.offsetLeft;if(a<c2.scrollLeft||a+o.offsetWidth>c2.scrollLeft+c2.clientWidth)c2.scrollLeft=a-40}}
 if(AFTER[cur])AFTER[cur]();}
function menu(on){const m=$("#menu"),v=on==null?!m.classList.contains("on"):on;if(v)$("#menu nav").innerHTML=`<a href="#" onclick="menu(false)">🏠 మొదటి పేజీ</a>`+SEC.map(s=>`<b style="--c:${s.c}">${s.i} ${s.n}</b>`+(s.t.length?s.t.map(([k,l])=>`<a style="--cl:${s.l}" class="${cur==s.id+"/"+k?"on":""}" href="#${s.id}/${k}" onclick="menu(false)">${l}</a>`).join(""):"")).join("");m.classList.toggle("on",v);if(v)($("#menu a.on")||$("#menu a")).focus()}
function voice(){vOn=!vOn;S("voice",vOn);vIcon();toast(vOn?"ఆటో వాయిస్ ఆన్":"ఆటో వాయిస్ ఆఫ్");if(!vOn)try{speechSynthesis.cancel()}catch(e){}}
const vIcon=()=>{$("#vb").textContent=vOn?"🔊":"🔇";$("#vb").setAttribute("aria-pressed",vOn)};
addEventListener("hashchange",route);
addEventListener("keydown",e=>{const a=document.activeElement,ed=a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!="checkbox";
 if(e.key=="Escape"||(e.key=="Backspace"&&!ed)){if(EMB)return;e.preventDefault();menu();return}if(ed||e.ctrlKey||e.metaKey||e.altKey)return;
 const ar={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],mo=$("#menu").classList.contains("on");
 if(/^[1-6]$/.test(e.key)&&!cur&&!mo){go(SEC[e.key-1].id);return}
 if(ar){const L=$$(mo?"#menu a":"main button:not([disabled]),main a,main input,main select,main summary,header button").filter(x=>x.offsetParent!==null||mo);if(!L.length)return;e.preventDefault();const i=L.indexOf(a),r=a&&i>=0?a.getBoundingClientRect():null;
  if(!r||mo){L[(i+(ar[0]+ar[1]>0?1:-1)+L.length)%L.length].focus();return}
  const cx=r.left+r.width/2,cy=r.top+r.height/2;let b=null,bd=1e9;L.forEach(x=>{if(x==a)return;const q=x.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy,f=ar[0]?dx*ar[0]:dy*ar[1],s=ar[0]?Math.abs(dy):Math.abs(dx);if(f>8){const d=f+s*2.5;if(d<bd){bd=d;b=x}}});if(b){b.focus();b.scrollIntoView({block:"nearest"})}}});
if(typeof INIT=="function")INIT();
/* యాప్ నుండి: ?s=పాఠశాల పేరు, ?c=తరగతి */
if(QS.get("s")&&G("schA","")!=QS.get("s")){F.school=QS.get("s");S("schA",F.school);S("school",F.school);sF()}else if(EMB&&!G("school",""))F.school=QS.get("s")||"";
if(QS.get("c")){if(typeof CL!="undefined"&&CL.includes(+QS.get("c"))&&F.cls!=+QS.get("c"))setCls(+QS.get("c"));if(EMB)HS="#p/new";else if(!location.hash)history.replaceState(null,"","#p/new")}
vIcon();route();
if(/(^|\.)github\.io$|(^|\.)raayeducation\.in$/.test(location.hostname)&&!EMB){const g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id=G-6ZG763KFGF";document.head.append(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","G-6ZG763KFGF")}
