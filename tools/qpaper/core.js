/* ---------- ప్రధాన భాగం ---------- */
const $=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>[...(e||document).querySelectorAll(s)];
const H=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const G=(k,d)=>{try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v)}catch(e){return d}},S=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}};
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let tT;function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>e.classList.remove("on"),2200)}
let vOn=G("voice",true),noV=false;
function say(t,l){if(!("speechSynthesis" in window)){if(!noV)toast("ఈ ఫోన్‌లో వాయిస్ లేదు");noV=true;return}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,""));u.lang=l||(/[\u0C00-\u0C7F]/.test(t)?"te-IN":"en-IN");u.rate=.85;const v=speechSynthesis.getVoices().find(x=>x.lang.replace("_","-")==u.lang);if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const auto=(t,l)=>{if(vOn)say(t,l)};
async function copy(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement("textarea");a.value=t;document.body.append(a);a.select();try{document.execCommand("copy")}catch(_){}a.remove()}toast("కాపీ అయింది ✓")}
const wa=t=>window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener");
function printSheet(h){$("#sheet").innerHTML=h.includes('class="ph"')?h.replace(/<div class="ph">/g,'<div class="ph"><div class="pf" style="margin:0;text-align:right">రాయ్ ఎడ్యుకేషన్ | www.raayeducation.in</div>'):h+'<div class="pf">రాయ్ ఎడ్యుకేషన్ | www.raayeducation.in</div>';setTimeout(()=>window.print(),60)}
const sel=(id,arr,v,on)=>`<select id="${id}" onchange="${on||""}">${arr.map(a=>{const[x,l]=Array.isArray(a)?a:[a,a];return`<option value="${H(x)}"${String(x)==String(v)?" selected":""}>${H(l)}</option>`}).join("")}</select>`;
const card=(h,b,x)=>`<section class="card" ${x||""}>${h?`<h2>${h}</h2>`:""}${b}</section>`;
const list=a=>a.map(([i,t,d])=>`<div class="li"><i>${i}</i><div><b>${H(t)}</b><br>${H(d)}</div></div>`).join("");
const tbl=(h,r,c)=>`<div class="tw"><table class="${c||""}"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(x=>`<tr${x.now?' class="now"':""}>${x.map(y=>`<td>${y}</td>`).join("")}</tr>`).join("")}</table></div>`;
const keep=f=>{const y=scrollY;f();render();scrollTo(0,y)};
function saveFile(n,t,m){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const csv=r=>"\ufeff"+r.map(x=>x.map(y=>'"'+String(y).replace(/"/g,'""')+'"').join(",")).join("\r\n");
