/* ---------- levels, rating, own items ---------- */
const LV=['','సులభం','మధ్యస్థం','కఠినం'],LE=['','Easy','Moderate','Difficult'],LD=['','🟢','🟡','🔴'];
const lvT=n=>`<span class="lv l${n}">${LD[n]} ${lang=='en'?LE[n]:LV[n]}</span>`;
const SL={m:'M',e:'E',s:'S',o:'SS',t:'T',h:'H',u:'T2',p:'P',y:'B'};
const code=it=>it.u?(it.cr?'నా CRQ-':'నా-')+it.n:it.r?(it.r=='T'?'TB-':'WB-')+SL[it.s]+it.n:it.cr?'CRQ-'+it.n:({m:'M',e:'E',s:'S',o:'SS'})[it.s]+(it.b==2?'2':'')+'-'+it.n;
const cod2=it=>(it.c||3)+'వ తరగతి • '+code(it);
const CB={};CRQ.forEach((c,i)=>{c.n=i+1;c.f=[];c.cr=1;CB[c.i]=c});
let own=S.g('own',[]),rate=S.g('rate',{});
function regOwn(){Object.keys(BY).forEach(i=>{if(BY[i].u)delete BY[i]});Object.keys(CB).forEach(i=>{if(CB[i].u)delete CB[i]});for(let i=Q.length-1;i>=0;i--)if(Q[i].u)Q.splice(i,1);
 let a=0,b=0;own.forEach(x=>{x.u=1;x.f=[];if(x.cr){x.n=++b;CB[x.i]=x}else{x.n=++a;BY[x.i]=x;Q.push(x)}})}
regOwn();
const ANY=i=>BY[i]||CB[i];
const poor=i=>{const r=rate[i];return r&&r[0]+r[1]+r[2]<=5};
const RC=[['స్పష్టత','Clarity',['స్పష్టం','కొంత','అస్పష్టం']],['సంబంధం','Relevance',['పూర్తి','పాక్షికం','లేదు']],['భాష','Language',['సరళం','కొంత క్లిష్టం','క్లిష్టం']]];
const rtS=r=>r&&r.every(x=>x)?`<b class="${r[0]+r[1]+r[2]<=5?'rb':'rg'}">${r[0]+r[1]+r[2]}/9</b>`:'';
const rtR=(r,at)=>RC.map((c,i)=>`<div class="rr"><span>${tt(c[0],c[1])}</span>${[3,2,1].map((v,j)=>`<button class="${r&&r[i]==v?'on':''}" ${at}="${i}:${v}"><b>${v}</b>${c[2][j]}</button>`).join('')}</div>`).join('');
const rtH=id=>`<details class="rt" data-rt="${id}"><summary>⭐ నాణ్యత రేటింగ్ <span class="rs">${rtS(rate[id])}</span></summary>${rtR(rate[id],'data-rv')}</details>`;
function setRate(b){const d=b.closest('.rt'),id=d.dataset.rt,[i,v]=b.dataset.rv.split(':').map(Number);const r=rate[id]||[0,0,0];r[i]=v;rate[id]=r;S.s('rate',rate);d.innerHTML=`<summary>⭐ నాణ్యత రేటింగ్ <span class="rs">${rtS(r)}</span></summary>`+rtR(r,'data-rv');if(poor(id)&&r.every(x=>x))toast('5 లేదా తక్కువ – ఈ ప్రశ్న ఆటోమేటిక్ పేపరులోకి రాదు')}
/* ---------- diagnosis ---------- */
const opS=(it,o)=>it.of&&it.of[o].length?L4[o]+' బొమ్మ':pl((lang!='en'&&it.ot?it.ot:it.o)[o]);
function diagH(it,pk){if(!it.dg||lang=='en')return'';
 if(pk!==undefined)return pk!==it.a&&it.dg[pk]?`<div class="dg"><b>🩺 పొరపాటు ఎక్కడ?</b> ${esc(it.dg[pk])}</div>`:'';
 return `<div class="dg"><b>🩺 తప్పు జవాబు ఏమి చెబుతుంది?</b><ul>${Object.keys(it.dg).map(o=>`<li><b>${esc(opS(it,o))}</b> ఎంచుకుంటే → ${esc(it.dg[o])}</li>`).join('')}</ul></div>`}
/* ---------- CRQ ---------- */
const mk2=c=>c.mk+(c.mk==1?' మార్కు':' మార్కులు');
const rubT=c=>`<div class="tbl"><table class="t"><tr><th>రూబ్రిక్ (ఏ అంశానికి ఎన్ని మార్కులు)</th><th class="n">మార్కులు</th></tr>${c.r.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${r[1]}</td></tr>`).join('')}<tr><th>మొత్తం</th><th class="n">${c.mk}</th></tr></table></div>`;
const crA=c=>`<div class="exp"><h3>✅ మాదిరి జవాబు</h3>${c.u?`<p>${esc(c.x)}</p>`:(lang!='en'?`<p>${esc(c.x)}</p>`:'')+(lang!='te'&&c.e!=c.x?`<p class="qs" lang="en">${esc(c.e)}</p>`:'')}</div>${rubT(c)}`;
function crqC(c){const on=basket.includes(c.i);return `<div class="card q">${c.p?pasH(c.p,true):''}<div class="top"><div class="tg"><span class="qno">${code(c)}</span>${lvT(c.lv)}<span class="tag">${SK[c.k][2]} ${SK[c.k][0]}</span><span class="tag y">${mk2(c)}${c.ty?' • '+CT[c.ty][0]:''}</span></div><button class="ic ${on?'on':''}" data-bk="${c.i}" aria-label="ప్రశ్నపత్రానికి చేర్చు">${on?'✓':'➕'}</button></div>${body(c)}<div class="ew"></div><div class="row" style="margin-top:12px"><button class="btn l" data-ca="${c.i}">👁️ జవాబు + రూబ్రిక్</button>${c.u?ownB(c):''}</div></div>`}
const ownB=c=>`<button class="btn w" data-ed="${c.i}">✏️ మార్చు</button><button class="btn r" data-dl="${c.i}">🗑</button>`;
function srcTabs(){const n=own.length,B=SRC.length>1?SRC.map(s=>`<button class="${bf.src=='leap'&&SR==s[0]?'on':''}" data-sr="${s[0]}">${s[1]} ${s[2]} <small>${CN[CL+s[0]].b}</small></button>`).join(''):`<button class="${bf.src=='leap'?'on':''}" data-src="leap">📘 LEAP ప్రశ్నలు <small>${CC().b}</small></button>`;return `<div class="seg">${B}${[ONE&&ONE!=3?0:['crq','✍️ CRQ + రూబ్రిక్',CL==3?CRQ.length:0],['mine','✏️ నా ప్రశ్నలు',n]].filter(Boolean).map(s=>`<button class="${bf.src==s[0]?'on':''}" data-src="${s[0]}">${s[1]} <small>${s[2]}</small></button>`).join('')}</div>`}
function bankC(){ // CRQ and own views
 const mine=bf.src=='mine';S.s('bf',bf);
 const L=mine?own:CRQ.filter(c=>CL==3&&c.s==bf.sub&&(bf.sk=='all'||c.k==bf.sk)&&(bf.lv=='all'||c.lv==bf.lv));
 $('#main').innerHTML=`<div class="card"><h2>📚 ప్రశ్నల నిధి</h2>${srcTabs()}${mine?`<div class="row"><button class="btn o" data-go="make">✏️ కొత్త ప్రశ్న</button>${own.length?'<button class="btn w" id="oex">⬇ బ్యాకప్</button>':''}<label class="btn w" style="display:inline-grid;place-items:center">⬆ బ్యాకప్ తెరువు<input type="file" id="oim" accept=".json" hidden></label></div>`:`${subC(bf).replace(/<span class="mut">\d+ ప్రశ్నలు<\/span>/g,'')}<div class="grid g2" style="margin-top:12px"><label class="f">నైపుణ్యం${skSel(bf,'bsk')}</label>${lvSel(bf,'blv')}</div><p class="mut">ఈ CRQ లు LEAP PDF లోవి కావు; 3వ తరగతి కోసం కొత్తగా రాసినవి.</p>`}</div>
 ${L.map(x=>x.cr?crqC(x):mcqC(x,'')).join('')||`<div class="card">${mine?'ఇంకా మీ సొంత ప్రశ్నలు లేవు. "కొత్త ప్రశ్న" నొక్కి తయారు చేయండి. క్విజ్‌లో, ప్రశ్నపత్రంలో వాడుకోవచ్చు.':(CL==3?'ఈ ఎంపికకు CRQ లు లేవు.':'CRQ లు ప్రస్తుతం 3వ తరగతికి మాత్రమే ఉన్నాయి. "నా ప్రశ్న తయారీ" లో మీ CRQ రాసుకోవచ్చు.')}</div>`}
 ${basket.length?`<div class="card row"><b class="sp">🧺 ప్రశ్నపత్రానికి ఎంచినవి: ${basket.length}</b><button class="btn o" data-go="paper">📄 ప్రశ్నపత్రం చేయండి</button></div>`:''}`}
const lvSel=(f,id)=>`<label class="f">కఠినత<select id="${id}"><option value="all">అన్ని స్థాయిలు</option>${[1,2,3].map(n=>`<option value="${n}" ${f.lv==n?'selected':''}>${LD[n]} ${LV[n]}</option>`).join('')}</select></label>`;
function mcqC(it,p){const on=basket.includes(it.i);return `<div class="card q" data-q="${it.i}">${p}<div class="top"><div class="tg"><span class="qno">${it.u?cod2(it):code(it)}</span>${lvT(it.v)}<span class="tag">${SK[it.k][2]} ${SK[it.k][0]}</span>${it.d?`<span class="tag y">🔁 ${code(BY[it.d])} లాంటిదే</span>`:''}</div><button class="ic" data-say="${it.i}" aria-label="వినండి">🔊</button><button class="ic ${on?'on':''}" data-bk="${it.i}" aria-label="ప్రశ్నపత్రానికి చేర్చు">${on?'✓':'➕'}</button></div>${body(it)}${nox(it)}<div class="ow">${optsH(it,[0,1,2,3],{})}</div><div class="ew"></div><div class="row" style="margin-top:12px"><button class="btn l" data-ans="${it.i}">👁️ జవాబు చూపు</button>${it.u?ownB(it):!it.t&&!it.r&&lang!='en'?gt(it):''}</div>${rtH(it.i)}</div>`}
function delOwn(i){delete rate[i];S.s('rate',rate);own=own.filter(x=>x.i!=i);S.s('own',own);basket=basket.filter(x=>x!=i);S.s('basket',basket);if(pap&&pap.includes(i)){pap=null;S.s('pap',null)}if(pcr.includes(i)){pcr=pcr.filter(x=>x!=i);S.s('pcr',pcr)}if(quiz&&quiz.ids.includes(i)){quiz=null;S.s('quiz',null)}mk.sets=null;S.s('wrong',S.g('wrong',[]).filter(x=>x!=i));regOwn();bank()}
function exOwn(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({g3own:own})],{type:'application/json'}));a.download='LEAP-Naa-Prashnalu-Backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function imOwn(f){const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result).g3own;if(!Array.isArray(d))throw 0;const ok=d.filter(x=>x&&/^u\w+$/.test(x.i)&&typeof x.t=='string'&&SK[x.k]&&SKA[x.s]&&(x.cr?Array.isArray(x.r)&&+x.mk>0:Array.isArray(x.o)&&x.o.length==4&&x.o.every(y=>typeof y=='string')&&x.a>=0&&x.a<4));const h=new Set(own.map(x=>x.i));const nw=ok.filter(x=>!h.has(x.i));nw.forEach(x=>{x.q=x.t;x.x=String(x.x||'');x.e=x.x;x.v=+x.v||2;x.lv=x.lv=+x.lv||2;delete x.dg;delete x.of;x.c=+x.c||3;delete x.p;delete x.oi;delete x.ot;if(x.cr){x.mk=+x.mk;x.r=x.r.map(y=>[String(y[0]),+y[1]||0]);delete x.ty}});own=own.concat(nw);S.s('own',own);regOwn();bank();toast(nw.length+' ప్రశ్నలు చేరాయి')}catch(e){toast('ఈ ఫైల్ సరైన బ్యాకప్ కాదు')}};r.readAsText(f)}
/* ---------- make a question ---------- */
const MK0=()=>({ty:'mcq',s:'m',k:'num',lo:'',v:2,t:'',o:['','','',''],a:-1,x:'',mk:2,r:[['',1],['',1]],rt:[0,0,0],id:''});
let mf=Object.assign(MK0(),S.g('mf',{}));
function val(s){s=s.replace(/[−–]/g,'-').replace(/[×xX*]/g,'*').replace(/÷/g,'/').replace(/\s+/g,'');if(!/^\d+(\.\d+)?([-+*/]\d+(\.\d+)?)*$/.test(s))return null;
 const t=s.match(/\d+(\.\d+)?|[-+*/]/g),a=[+t[0]],p=[];for(let i=1;i<t.length;i+=2){const n=+t[i+1];if(t[i]=='*')a[a.length-1]*=n;else if(t[i]=='/')a[a.length-1]/=n;else{p.push(t[i]);a.push(n)}}return a.slice(1).reduce((x,n,i)=>p[i]=='+'?x+n:x-n,a[0])}
function check(m){ // returns [level, error index, message, fix?]
 const R=[],w=(l,n,t,f)=>R.push([l,n,t,f]),q=m.t.replace(/<\/?u>/g,'').trim();
 if(!q){w('stop',-1,'ప్రశ్న రాయండి.');return R}
 if(m.ty=='crq'){
  const sum=m.r.reduce((a,r)=>a+(r[0].trim()?+r[1]||0:0),0);
  if(sum!=m.mk)w('stop',8,`రూబ్రిక్ మార్కుల మొత్తం ${sum}; ప్రశ్నకు ${m.mk}. రెండూ సమానంగా ఉండాలి.`);
  if(/అంతా|everything|all about/i.test(q))w('warn',1,'ప్రశ్న పరిధి చాలా పెద్దది. ఒక అంశానికి పరిమితం చేయండి.');
  else if(/గురించి\s*(వివరించ|రాయ|చెప్ప)/.test(q)||/^(write|explain) (about )?\w+\.?$/i.test(q))w('warn',0,'దేని గురించి? ఏ అంశం? (లక్షణాలా, ఉపయోగాలా) స్పష్టంగా చెప్పండి.');
  if(/\sమరియు\s/.test(q))w('warn',2,'"మరియు" ఉంది. రెండు వేర్వేరు అంశాలు అయితే రెండు ప్రశ్నలుగా విడగొట్టండి.');
  if(/కదా|isn't it|don't we|right\?/i.test(q))w('warn',3,'ప్రశ్నలోనే జవాబు సూచన ఉంది. "కదా" తీసేయండి.');
  if(/అంటే ఏమిటి.*(అర్థ|నిర్వచ)/.test(q))w('warn',4,'రెండు వాక్యాలూ ఒకే విషయాన్ని అడుగుతున్నాయి. ఒకటి చాలు.');
  if(!/\d|ఒక|రెండు|మూడు|నాలుగు|ఐదు|ఎన్ని|ఎంత|ఎందుకు|ఎలా|గీసి|one|two|three|four|five|how|why|draw/i.test(q))w('warn',7,'ఎంత రాయాలి? "రెండు కారణాలు", "ఐదు వాక్యాలు" వంటి సూచన ఇవ్వండి.');
  if(m.mk<=2&&(q.length>130||(q.match(/,/g)||[]).length>=3))w('warn',6,`${m.mk} మార్కులకు ఇది పెద్ద ప్రశ్న. మార్కులు పెంచండి లేదా ప్రశ్న తగ్గించండి.`);
  if(/నిర్వచించ|నిర్వచనం|\bdefine\b/i.test(q))w('warn',9,'కేవలం జ్ఞాపకశక్తిని పరీక్షిస్తుంది. "ఎందుకు / ఎలా / ఉదాహరణతో" అని అడగండి.');
  return R}
 const o=m.o.map(x=>x.trim()),e=o.filter(x=>!x).length,key=o[m.a];
 if(e)w('stop',-1,`ఇంకా ${e} ఎంపికలు రాయాలి.`);
 if(!(m.a>=0))w('stop',2,'సరైన జవాబు ఏదో గుర్తించండి (ఎంపిక పక్కన ఉన్న వృత్తం నొక్కండి).');
 if(!e&&new Set(o).size<4)w('stop',9,'రెండు ఎంపికలు ఒకేలా ఉన్నాయి. ఒకటి మార్చండి.');
 const rg=o.map(x=>x.replace(/[–−]/g,'-').match(/^(\d+)\s*-\s*(\d+)(?!.*[=+*×])/)),isR=!e&&rg.every(x=>x&&+x[1]<+x[2]);
 const ma=/ఎక్కువ|తక్కువ|కంటే|□|more|less/i.test(q)?null:q.match(/((?:\d+\s*[-+−–×xX*÷/]\s*)+\d+)\s*(?:=\s*[?_\s]*$|ఎంత\s*\??$|is equal to\s*[?_]*$)/),sv=ma?val(ma[1]):null,ov=o.map(val);
 if(isR){const s=rg.map(x=>[+x[1],+x[2]]).sort((a,b)=>a[0]-b[0]);if(s.some((x,i)=>i&&x[0]<=s[i-1][1]))w('warn',9,'పరిధులు కలుస్తున్నాయి. 10–14, 15–19 లాగా విడదీయండి.')}
 else if(!e&&sv!==null&&ov.some(x=>x!==null)){const h=ov.map((x,i)=>x===sv?i:-1).filter(i=>i>=0);
  if(!h.length)w('bad',2,`లెక్క ప్రకారం జవాబు ${sv}. అది ఎంపికల్లో లేదు.`);else if(h.length>1)w('bad',1,`${h.map(i=>L4[i]).join(', ')} – ఇవన్నీ సరైనవే (${sv}).`);else if(m.a>=0&&h[0]!=m.a)w('bad',2,`లెక్క ప్రకారం సరైనది ${L4[h[0]]} (${sv}). మీరు ${L4[m.a]} గుర్తించారు.`)}
 if(!isR&&!e&&sv===null){const g={};ov.forEach((x,i)=>{if(x!==null)(g[x]=g[x]||[]).push(i)});Object.values(g).forEach(a=>{if(a.length<2)return;const n=a.map(i=>L4[i]).join(', ');a.includes(m.a)?w('warn',1,`${n} – ఈ ఎంపికల విలువ ఒకటే. ఒకటి కంటే ఎక్కువ సరైనవి అవుతాయి.`):w('warn',9,`${n} – ఈ ఎంపికల విలువ ఒకటే. విద్యార్థి వాటిని ఒకేసారి తీసేయగలడు.`)})}
 if(o.some(x=>/పైవన్నీ|పైవి అన్నీ|all of (the|these)/i.test(x)))w('warn',1,'"పైవన్నీ" ఉంటే ఒకటి కంటే ఎక్కువ సరైన జవాబులు వస్తాయి. దాని బదులు మరో తప్పు ఎంపిక రాయండి.');
 if(!ma&&(q.split(/\s+/).length<3||/మంచిది|ఉత్తమమైన|అత్యుత్తమ|^ఏది (పెద్దది|చిన్నది)|best thing/i.test(q)))w('warn',0,'ప్రశ్న అస్పష్టంగా ఉంది. "దేనిలో? ఏ ఆధారంగా?" అని చెప్పండి.');
 if(!/[?:=]|_{2,}|ఏది|ఎంత|ఎన్ని|ఎవరు|ఎక్కడ|ఎప్పుడు|ఏమిటి|ఎంచుకో|గుర్తించ|\b(choose|select|find|pick|tick|which|what)\b|\b(is|are|the|as|that)\s*$/i.test(q))w('warn',0,'చివర ప్రశ్న గుర్తు (?) లేదా ఖాళీ (____) పెడితే ఇంకా స్పష్టంగా ఉంటుంది.');
 const ar=q.match(/\b(an?)\s*(?:_{2,}|[.?]?$)/i);if(ar&&key&&!e){const vw=/^[aeiou]/i,an=ar[1].toLowerCase()=='an',ft=o.filter(x=>vw.test(x)==an);if(ft.length==1&&ft[0]==key)w('warn',3,`"${ar[1]}" కి ఒక్క ఎంపికే సరిపోతుంది. ప్రశ్నలో "${ar[1]}" తీసి, ఎంపికల్లో పెట్టండి.`)}
 if(key&&!e){const ot=o.filter((_,i)=>i!=m.a),av=Math.max(...ot.map(x=>x.length));if(key.length>av*1.4&&key.length-av>6)w('warn',4,'సరైన జవాబు మిగిలిన వాటికంటే చాలా పొడవుగా ఉంది. అన్నిటినీ ఒకే పొడవులో రాయండి.');
  const ws=q.split(/[\s,.?!:()"']+/).filter(x=>x.length>=4&&!/^\d+$/.test(x)),rp=ot.some(y=>ws.some(x=>y.includes(x)))?0:ws.find(x=>key.includes(x));if(rp)w('warn',5,`"${esc(rp)}" పదం ప్రశ్నలోనూ, సరైన జవాబులోనూ ఉంది. జవాబు తెలిసిపోతుంది.`);
  const nm=o.filter(x=>/^[₹\d\s.,+−×÷=-]+$/.test(x)).length;if(nm&&nm<4)w('warn',6,'కొన్ని ఎంపికలు సంఖ్యలు, కొన్ని మాటలు. అన్నీ ఒకే రకంగా ఉండాలి.')}
 const ng=m.t.match(/కానిది|కానివి|లేనిది|లేనివి|కాదు|\bnot\b|\bexcept\b|\bnever\b/i);if(ng&&!/<u>/.test(m.t)&&ng[0]!=ng[0].toUpperCase()|| (ng&&!/<u>/.test(m.t)&&/[\u0c00-\u0c7f]/.test(ng[0])))w('warn',7,`"${ng[0]}" పదాన్ని విద్యార్థి దాటేయవచ్చు. గీత గీసి చూపండి.`,ng[0]);
 if(!ma&&q.length>220||(ma&&q.split(/[.।?]\s/).length>3))w('warn',8,'ప్రశ్న చాలా పొడవుగా ఉంది. లెక్కకు అవసరం లేని సమాచారం ఉంటే తీసేయండి.');
 return R}
function chkH(){const R=check(mf),E=ERR[mf.ty=='crq'?'c':'m'],b=R.filter(x=>x[0]=='stop').length;
 const el=$('#chk');if(!el)return;
 el.innerHTML=(R.length?R.map(r=>`<div class="ck1 ${r[0]=='stop'?'bad':r[0]}"><b>${r[0]=='warn'?'⚠️':'⛔'} ${r[1]>=0?`దోషం ${r[1]+1}: ${E[r[1]][0]}`:'పూర్తి కాలేదు'}</b><div>${esc(r[2]).replace(/&amp;quot;/g,'&quot;')}${r[3]?` <button class="lk" data-fx="${esc(r[3])}">గీత గీయి</button>`:''}</div></div>`).join(''):`<div class="ck1 ok"><b>✅ దోషాలు కనిపించలేదు</b><div>ఇప్పుడు కింద రేటింగ్ ఇచ్చి సేవ్ చేయండి.</div></div>`);
 const s=$('#mks');if(s){s.disabled=!!b;s.dataset.c='';s.textContent=SVL()}}
const SVL=()=>'💾 '+(mf.id?'మార్పులు సేవ్ చేయి':'నా ప్రశ్నల్లో సేవ్ చేయి');
function make(){
 const c=mf.ty=='crq',ks=SKA[mf.s];if(!ks.includes(mf.k))mf.k=ks[0];S.s('mf',mf);
 $('#main').innerHTML=`<div class="card"><h2>✏️ ${mf.id?'ప్రశ్న మార్పు':'నా ప్రశ్న తయారీ'} – 5 దశలు</h2><p class="mut">మీరు రాస్తుండగానే 10 రకాల దోషాలను tool తనిఖీ చేస్తుంది. <button class="lk" data-tt="err">దోషాల వివరాలు</button></p>
 <h3 class="stp"><i>1</i> అంశం ఎంచుకోండి</h3><div class="grid g3 c"><label class="f">తరగతి<select data-m="c">${[1,2,3,4,5,6,7,8,9,10].map(c=>`<option ${c==(mf.c||CL)?'selected':''}>${c}</option>`).join('')}</select></label><label class="f">విషయం<select data-m="s">${SO.map(s=>`<option value="${s}" ${mf.s==s?'selected':''}>${sbn(s,mf.c||CL)}</option>`).join('')}</select></label><label class="f">నైపుణ్యం<select data-m="k">${ks.map(k=>`<option value="${k}" ${k==mf.k?'selected':''}>${SK[k][0]}</option>`).join('')}</select></label></div>
 <h3 class="stp"><i>2</i> అభ్యసన ఫలితం</h3><label class="f">విద్యార్థి ఏమి చేయగలగాలి?<input data-m="lo" value="${esc(mf.lo)}" placeholder="ఉదా: రెండంకెల సంఖ్యలను తీసివేయగలడు"></label>
 <h3 class="stp"><i>3</i> ప్రశ్న రకం, కఠినత</h3><div class="seg"><button class="${c?'':'on'}" data-mt="mcq">🅰️ MCQ</button><button class="${c?'on':''}" data-mt="crq">✍️ CRQ</button></div><div class="seg">${[1,2,3].map(n=>`<button class="${mf.v==n?'on':''}" data-ml="${n}">${LD[n]} ${LV[n]}</button>`).join('')}</div>
 <h3 class="stp"><i>4</i> ప్రశ్న రాయండి</h3><label class="f">ప్రశ్న<textarea data-m="t" rows="3" placeholder="${c?'ఉదా: చతురస్రం, దీర్ఘచతురస్రం మధ్య రెండు తేడాలు రాయండి.':'ఉదా: 73 − 48 = ?'}">${esc(mf.t)}</textarea></label>
 ${c?`<label class="f" style="margin-top:8px">మార్కులు<select data-m="mk">${[1,2,3,4,5,8].map(n=>`<option ${n==mf.mk?'selected':''}>${n}</option>`).join('')}</select></label><label class="f" style="margin-top:8px">మాదిరి జవాబు<textarea data-m="x" rows="3">${esc(mf.x)}</textarea></label><b class="f" style="display:block;margin-top:12px;font-size:.9em">రూబ్రిక్ – ఏ అంశానికి ఎన్ని మార్కులు?</b>${mf.r.map((r,i)=>`<div class="rbr"><input data-r="${i}:0" value="${esc(r[0])}" placeholder="అంశం ${i+1}" aria-label="రూబ్రిక్ అంశం ${i+1}"><input data-r="${i}:1" type="number" inputmode="decimal" step="0.5" min="0" value="${r[1]}" aria-label="మార్కులు"><button class="ic" data-rx="${i}" aria-label="తీసేయి">✕</button></div>`).join('')}<button class="btn l" id="radd">➕ అంశం</button>`
 :`<p class="mut" style="margin:10px 0 4px">ఎంపికలు రాసి, సరైనదాని పక్కన ఉన్న వృత్తం నొక్కండి:</p>${mf.o.map((x,i)=>`<div class="mo"><button class="${mf.a==i?'on':''}" data-ma="${i}" aria-label="${L4[i]} సరైన జవాబు">${mf.a==i?'✓':L4[i]}</button><input data-o="${i}" value="${esc(x)}" placeholder="ఎంపిక ${L4[i]}" aria-label="ఎంపిక ${L4[i]}"></div>`).join('')}<label class="f" style="margin-top:8px">వివరణ (జవాబు ఎందుకు సరైనది?)<textarea data-m="x" rows="2">${esc(mf.x)}</textarea></label>`}
 <h3 class="stp"><i>5</i> పరిశీలన</h3><div id="chk"></div><div class="rt2">${rtR(mf.rt,'data-mr')}</div>
 <div class="row" style="margin-top:14px"><button class="btn o sp" id="mks">${SVL()}</button><button class="btn w" id="mkx">ఖాళీ చేయి</button></div></div>
 <div class="card"><h2>ప్రయత్నించండి</h2><p class="mut">దోషం ఉన్న ప్రశ్న తెచ్చి, tool ఎలా పట్టుకుంటుందో చూడండి:</p><div class="row">${DEM.map((d,i)=>`<button class="btn l" data-dm="${i}">${d[0]}</button>`).join('')}</div></div>`;
 chkH()}
const DEM=[['దోషం 3',{ty:'mcq',s:'m',k:'add',t:'73 − 48 = ?',o:['35','121','31','26'],a:0}],['దోషం 5, 6',{ty:'mcq',s:'m',k:'geo',t:'చతురస్రం అంటే ఏమిటి?',o:['గుండ్రం','నాలుగు సమాన భుజాలు, మూలలు ఉన్న చతురస్రం ఆకారం','గీత','చుక్క'],a:1}],['దోషం 8, 10',{ty:'mcq',s:'m',k:'mul',t:'12 కు సమానం కానిది ఏది?',o:['3 × 4','2 × 5','6 + 6','4 × 3'],a:1}],['CRQ దోషాలు',{ty:'crq',s:'m',k:'geo',t:'ఆకారాల గురించి వివరించండి.',mk:5,r:[['',1],['',1]]}]];
function saveM(){
 const ck=check(mf),sb=$('#mks');if(ck.some(x=>x[0]=='stop'))return;if(ck.length&&!sb.dataset.c){sb.dataset.c=1;sb.textContent=`⚠️ ${ck.length} దోషాలు ఉన్నాయి – అయినా సేవ్ చేయాలా?`;return}const c=mf.ty=='crq',id=mf.id||'u'+Date.now().toString(36);
 const it={i:id,u:1,c:+(mf.c||CL),s:mf.s,k:mf.k,lo:mf.lo.trim(),t:mf.t.trim(),q:mf.t.trim(),x:mf.x.trim(),e:mf.x.trim(),v:mf.v,lv:mf.v};
 if(c){it.cr=1;it.mk=+mf.mk;it.r=mf.r.filter(r=>r[0].trim()).map(r=>[r[0].trim(),+r[1]||0])}else{it.o=mf.o.map(x=>x.trim());it.a=mf.a}
 const at=own.findIndex(x=>x.i==id);at<0?own.push(it):own[at]=it;S.s('own',own);if(mf.rt.every(x=>x)){rate[id]=mf.rt.slice();S.s('rate',rate)}
 if(quiz&&quiz.ids.includes(id)){quiz=null;S.s('quiz',null)}
 regOwn();mk.sets=null;mf=MK0();S.s('mf',mf);bf.src='mine';go('bank');toast('మీ ప్రశ్న సేవ్ అయింది')}
function editOwn(i){const x=own.find(y=>y.i==i);if(!x)return;mf=Object.assign(MK0(),{id:i,c:x.c||3,ty:x.cr?'crq':'mcq',s:x.s,k:x.k,lo:x.lo||'',v:x.v||2,t:x.t,x:x.x||'',rt:(rate[i]||[0,0,0]).slice()});if(x.cr){mf.mk=x.mk;mf.r=x.r.map(r=>r.slice())}else{mf.o=x.o.slice();mf.a=x.a}go('make')}
/* ---------- item analysis ---------- */
function iaH(L){const A={};L.forEach(r=>{if(r.p)Object.keys(r.p).forEach(i=>{const it=BY[i];if(!it)return;const a=A[i]||(A[i]={n:0,ok:0,w:{}});a.n++;const k=r.p[i];if(k===it.a)a.ok++;else if(k!==null)a.w[k]=(a.w[k]||0)+1})});
 const K=Object.keys(A);if(!K.length)return'';K.sort((x,y)=>A[x].ok/A[x].n-A[y].ok/A[y].n||A[y].n-A[x].n);
 return `<div class="card"><h2>🔬 ప్రశ్నల వారీ విశ్లేషణ</h2><p class="mut">ఎక్కువమంది తప్పు చేసినవి ముందు. ఏ తప్పు ఎంపిక ఎక్కువ ఎంచుకున్నారో చూస్తే ఏమి మళ్ళీ నేర్పాలో తెలుస్తుంది.</p>${K.slice(0,25).map(i=>{const a=A[i],it=BY[i],p=Math.round(a.ok/a.n*100),w=Object.keys(a.w).sort((x,y)=>a.w[y]-a.w[x])[0],q=pl(lang=='en'||it.s=='e'||!it.t?it.q:it.t);
 return `<div class="ia"><div class="row"><button class="lk" data-item="${i}">${cod2(it)}</button>${lvT(it.v)}<span class="sp"></span><b class="num">${p}%</b><span class="mut">${a.ok}/${a.n} సరైనవి</span></div><div>${esc(q.length>95?q.slice(0,95)+'…':q)}</div>${w!==undefined?`<div class="dg">ఎక్కువ ఎంచుకున్న తప్పు: <b>${esc(opS(it,w))}</b> (${a.w[w]} సార్లు)${it.dg&&it.dg[w]&&lang!='en'?' → '+esc(it.dg[w]):''}</div>`:''}</div>`}).join('')}${K.length>25?`<p class="mut">మొత్తం ${K.length} ప్రశ్నల్లో మొదటి 25 చూపించాం.</p>`:''}</div>`}
/* ---------- training ---------- */
let tt_=S.g('tt','les'),tdone=S.g('tdone',[]),tsc=S.g('tsc',{}),mon=Object.assign({n:'',t:['','','','',''],f:['','','','',''],u:'',i:'',r:''},S.g('mon',{})),et='m',rn=null,opn=0,backT=false;
const TT=[['les','📖','పాఠాలు'],['err','⚠️','దోషాలు'],['spot','🕵️','దోషం కనిపెట్టు'],['test','📝','పరీక్ష'],['iq','✍️','ముఖ్య ప్రశ్నలు'],['mon','📋','పర్యవేక్షణ']];
function train(){
 S.s('tt',tt_);let h='';
 if(tt_=='les')h=`<div class="card"><div class="row"><b class="sp">9 దశల్లో ${tdone.length} పూర్తి</b></div><div class="bar" style="margin-top:8px"><i style="width:${tdone.length/9*100}%"></i></div></div>`+TR.map((t,i)=>`<details class="card les" data-les="${i}" ${opn===i?'open':''}><summary><span class="li">${t[0]}</span><span class="sp"><b>${i+1}. ${lang=='en'?t[2]:t[1]}</b>${lang=='both'?`<small lang="en">${t[2]}</small>`:''}</span>${tdone.includes(i)?'<span class="dn">✓</span>':''}</summary><div class="lb">${t[3]()}</div><div class="row np" style="margin-top:12px"><button class="btn l" data-rd="1">🔊 వినండి</button><button class="btn ${tdone.includes(i)?'w':'g'}" data-td="${i}">${tdone.includes(i)?'↩ మళ్ళీ చదవాలి':'✓ పూర్తయింది'}</button></div></details>`).join('');
 if(tt_=='err')h=`<div class="card"><div class="seg"><button class="${et=='m'?'on':''}" data-et="m">MCQ – 10 దోషాలు</button><button class="${et=='c'?'on':''}" data-et="c">CRQ – 10 దోషాలు</button></div><p class="mut">ప్రతి దోషానికి PDF ఉదాహరణ, సవరణ, 3వ తరగతి ఉదాహరణ ఉన్నాయి. PDF లో సవరణ లేనిచోట సవరణ మేము రాశాం.</p></div>`+ERR[et].map((e,i)=>`<div class="card lb"><h3 class="eh"><i>${i+1}</i><span>${e[0]}<small lang="en">${e[1]}</small></span></h3><p>${e[2]}</p>${bg(e[3],e[4])}<div class="g3x"><b>3వ తరగతి ఉదాహరణ</b><div>❌ ${e[5]}</div><div>✅ ${e[6]}</div></div><button class="btn l np" data-rd="1" style="margin-top:10px">🔊 వినండి</button></div>`).join('')+`${AUD.some(a=>BY[a[0]])?'':'<div hidden>'}<div class="card"><h2>🔎 మన ప్రశ్నల నిధిలోనే నిజమైన ఉదాహరణలు</h2>${AUD.filter(a=>BY[a[0]]).map(a=>`<div class="ia"><div class="row"><button class="lk" data-item="${a[0]}">👉 ${code(BY[a[0]])}</button><b>${a[1]}</b></div><div class="mut">${a[2]}</div></div>`).join('')}</div>`;
 if(tt_=='spot'||tt_=='test')h=runH();
 if(tt_=='iq')h=`<div class="card"><p class="mut" style="margin:0">PDF లోని 10 ముఖ్యమైన ప్రశ్నలు, పాయింట్ల వారీగా జవాబులతో.</p></div>`+IQ.map((q,i)=>`<details class="card les"><summary><span class="li num">${i+1}</span><span class="sp"><b>${q[0]}</b>${lang!='te'?`<small lang="en">${q[1]}</small>`:''}</span></summary><div class="lb"><ol class="tl">${q[2].map(x=>`<li>${x}</li>`).join('')}</ol></div><button class="btn l np" data-rd="1">🔊 వినండి</button></details>`).join('');
 if(tt_=='mon')h=monH();
 $('#main').innerHTML=`<div class="card np"><h2>🎓 మూల్యాంకన శిక్షణ</h2><div class="seg t6">${TT.map(t=>`<button class="${t[0]==tt_?'on':''}" data-tt="${t[0]}">${t[1]} ${t[2]}</button>`).join('')}</div></div>${h}`;
 $$('#main [data-item]').forEach(b=>{if(!BY[b.dataset.item])b.remove()});
 const d=$('#dgc');if(d){const n=Q.filter(x=>x.dg).length;d.textContent=n;const u=d.closest('.use');if(!n&&u)u.remove()}}
/* runner for spot game and pre/post test */
function runNew(k){let L;
 if(k=='spot')L=shuf(SPOT).map(s=>{const E=ERR[s[1]],o=shuf([s[2]].concat(s[3]));return{q:s[0],tg:s[1]=='m'?'MCQ':'CRQ',o:o.map(i=>E[i][0]),a:o.indexOf(s[2]),w:s[4]}});
 else L=TQ.map(t=>{const o=shuf([0,1,2,3]);return{q:t[0],o:o.map(i=>t[1][i]),a:o.indexOf(t[2]),w:t[3]}});
 rn={k,L,i:0,p:[]};train();scrollTo(0,0)}
function runH(){
 if(rn&&(rn.k=='spot')!=(tt_=='spot'))rn=null;
 if(!rn){if(tt_=='spot')return `<div class="card"><h2>🕵️ దోషం కనిపెట్టు</h2><p>${SPOT.length} ప్రశ్నలు. ఒక్కోదానిలో ఒక దోషం ఉంది. అది ఏ దోషమో గుర్తించండి.</p>${tsc.spot?`<p class="mut">ఇంతకుముందు మార్కులు: ${tsc.spot.sc}/${SPOT.length}</p>`:''}<button class="btn o big" data-rs="spot">▶ ఆట ప్రారంభించు</button></div>`;
  return `<div class="card"><h2>📝 శిక్షణకు ముందు – తర్వాత పరీక్ష</h2><p>ఒకే 20 ప్రశ్నలు. ముందస్తు పరీక్షలో జవాబులు చూపించదు. పాఠాలు చదివాక తర్వాతి పరీక్ష రాస్తే జవాబులు, వివరణ కనిపిస్తాయి.</p>${cmpH()}<div class="row"><button class="btn sp" data-rs="pre">1️⃣ ముందస్తు పరీక్ష</button><button class="btn o sp" data-rs="post">2️⃣ తర్వాతి పరీక్ష</button></div></div>`}
 const n=rn.L.length,T={spot:'🕵️ దోషం కనిపెట్టు',pre:'1️⃣ ముందస్తు పరీక్ష',post:'2️⃣ తర్వాతి పరీక్ష'}[rn.k];
 if(rn.i>=n){const sc=rn.L.filter((x,i)=>rn.p[i]===x.a).length;
  return `<div class="card" style="text-align:center"><h2>${T} – ఫలితం</h2><div class="score num">${sc} / ${n}</div>${rn.k!='spot'?cmpH():''}<div class="row" style="justify-content:center"><button class="btn o" data-rs="${rn.k}">🔄 మళ్ళీ</button>${rn.k=='pre'?'<button class="btn" data-tt="les">📖 పాఠాలు చదవండి</button>':''}<button class="btn w" data-rs="x">ముగించు</button></div></div>${rn.k=='post'?rn.L.map((x,i)=>rn.p[i]===x.a?'':`<div class="card"><b>${x.q}</b><p>❌ ${esc(x.o[rn.p[i]])}</p><p>✅ <b>${esc(x.o[x.a])}</b></p><p class="mut">${x.w}</p></div>`).join(''):''}`}
 const x=rn.L[rn.i],pk=rn.p[rn.i],fb=rn.k=='spot'&&pk!==undefined;
 return `<div class="card" style="padding:10px 14px"><div class="row"><b>${T}</b><span class="sp"></span><b>${rn.i+1} / ${n}</b></div><div class="bar" style="margin-top:8px"><i style="width:${(rn.i+1)/n*100}%"></i></div></div><div class="card q">${x.tg?`<span class="tag y">${x.tg}</span>`:''}<div class="qt" style="margin-top:6px;${rn.k=='spot'?'background:#fdf3f2;border-radius:12px;padding:12px':''}">${x.q}</div>${rn.k=='spot'?'<p style="margin:12px 0 0"><b>ఇందులో ఏ దోషం ఉంది?</b></p>':''}<div class="opts">${x.o.map((o,i)=>`<button class="op ${fb?(i==x.a?'ok':i==pk?'no':''):pk===i?'pick':''}" data-rp="${i}" ${fb?'disabled':''}><span class="l">${L4[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>${fb?`<div class="exp"><h3>${pk==x.a?'✅ సరిగ్గా కనిపెట్టారు!':'✅ సరైన జవాబు: '+esc(x.o[x.a])}</h3><p>${x.w}</p></div>`:''}</div><div class="row">${rn.k!='spot'?`<button class="btn w" data-rn="-1" ${rn.i?'':'disabled'}>◀ వెనుక</button>`:''}<span class="sp"></span><button class="btn o" data-rn="1" ${pk===undefined?'disabled':''}>${rn.i<n-1?'తర్వాత ▶':'🏁 ఫలితం'}</button></div>`}
function runGo(d){rn.i+=d;if(rn.i>=rn.L.length){tsc[rn.k]={sc:rn.L.filter((x,i)=>rn.p[i]===x.a).length,d:Date.now()};S.s('tsc',tsc)}train();scrollTo(0,0)}
function cmpH(){const a=tsc.pre,b=tsc.post;if(!a&&!b)return'';const r=(l,x)=>`<div class="cmp"><span>${l}</span><div class="bar"><i style="width:${x?x.sc/20*100:0}%"></i></div><b class="num">${x?x.sc+'/20':'–'}</b></div>`;return `<div style="margin:10px 0 14px;text-align:left">${r('ముందు',a)}${r('తర్వాత',b)}${a&&b?`<p><b>${b.sc>a.sc?`🎉 ${b.sc-a.sc} మార్కులు పెరిగాయి`:b.sc==a.sc?'మార్కులు సమానంగా ఉన్నాయి':'పాఠాలు మరోసారి చదివి మళ్ళీ రాయండి'}</b></p>`:''}</div>`}
const MT=['మూల్యాంకనం (Assessment)','MCQ లు','CRQ లు','రూబ్రిక్‌లు','డిజిటల్ మూల్యాంకనం'],FT=['శిక్షణ అంశాలు ఉపయోగపడ్డాయి','ఉదాహరణలు స్పష్టంగా ఉన్నాయి','MCQ ల తయారీ అర్థమైంది','CRQ, రూబ్రిక్ అర్థమైంది','తరగతిలో అమలు చేయగలను'];
function monH(){return `<div class="card"><h2>📋 పర్యవేక్షణ పట్టిక</h2><label class="f">ఉపాధ్యాయుని పేరు<input data-mo="n" value="${esc(mon.n)}"></label><div class="tbl" style="margin-top:12px"><table class="t"><tr><th>అంశం</th><th>స్థితి</th></tr>${MT.map((t,i)=>`<tr><td>${t}</td><td><select data-mo="t:${i}" aria-label="${t}">${['','పూర్తయింది ✓','జరుగుతోంది','మెరుగు కావాలి'].map(o=>`<option ${mon.t[i]==o?'selected':''}>${o}</option>`).join('')}</select></td></tr>`).join('')}<tr><td>పాఠాలు చదివినవి</td><td>${tdone.length} / 9</td></tr><tr><td>ముందస్తు → తర్వాతి పరీక్ష</td><td>${tsc.pre?tsc.pre.sc+'/20':'–'} → ${tsc.post?tsc.post.sc+'/20':'–'}</td></tr><tr><td>సొంతంగా తయారు చేసిన ప్రశ్నలు</td><td>${own.length}</td></tr><tr><td>రేటింగ్ ఇచ్చిన ప్రశ్నలు</td><td>${Object.keys(rate).filter(i=>rate[i].every(x=>x)).length}</td></tr></table></div></div>
 <div class="card"><h2>🗒️ అభిప్రాయ పత్రం</h2><div class="tbl"><table class="t"><tr><th>అంశం</th><th>5 కి మార్కులు</th></tr>${FT.map((t,i)=>`<tr><td>${t}</td><td><select data-mo="f:${i}" aria-label="${t}">${['','5','4','3','2','1'].map(o=>`<option ${mon.f[i]==o?'selected':''}>${o}</option>`).join('')}</select></td></tr>`).join('')}</table></div><label class="f" style="margin-top:10px">ఏది ఉపయోగపడింది?<textarea data-mo="u" rows="2">${esc(mon.u)}</textarea></label><label class="f" style="margin-top:10px">ఏది మెరుగుపరచాలి?<textarea data-mo="i" rows="2">${esc(mon.i)}</textarea></label></div>
 <div class="card"><h2>💭 స్వీయ సమీక్ష</h2><label class="f">ఇకపై నా తరగతిలో నేను చేసేది:<textarea data-mo="r" rows="3" placeholder="ఉదా: అభ్యసన ఫలితాల ఆధారంగా ప్రశ్నలు తయారు చేస్తాను. CRQ లకు రూబ్రిక్ వాడతాను.">${esc(mon.r)}</textarea></label><button class="btn g np" id="mpr" style="margin-top:12px">🖨️ ప్రింట్ / PDF</button></div>`}
function rdL(b){if(!('speechSynthesis'in window)){toast('ఈ బ్రౌజర్‌లో వాయిస్ లేదు');return}if(speechSynthesis.speaking)return hush();const c=b.closest('.card').cloneNode(true);$$('button,small[lang=en],.use,.dn,i',c).forEach(x=>x.remove());$$('p,li,td,th,h3,h4,div,br',c).forEach(x=>x.after('. '));say([[c.textContent.replace(/[❌✅👉•→]/g,', ').replace(/(\.\s*)+/g,'. ').replace(/\s+/g,' '),lang=='en'?'en':'te']])}
function item(i){const it=BY[i];if(!it)return;if(it.u){bf.src='mine';backT=view;return go('bank')}const v=view;if(it.c!=CL)setC(it.c);setSR(it.r||'');Object.assign(bf,{src:'leap',bk:String(it.b||1),sub:it.s,sk:'all',lv:'all',from:it.n,to:it.n,pg:0,find:'',pic:false,rep:false});go('bank');backT=v;bank()}
/* extra click handling; returns true when handled */
function xClick(b,d){
 if(d.src){bf.src=d.src;bf.pg=0;bf.sk='all';if(bf.src=='leap'&&bf.from==bf.to){bf.from=1;bf.to=999;bf.bk='all'}view=='bank'?bank():go('bank');return 1}
 if(d.item){item(d.item);return 1}
 if(b.id=='bkT'){const v=backT;backT=false;bf.from=1;bf.to=999;bf.bk='all';S.s('bf',bf);go(v);return 1}
 if(d.rv){setRate(b);return 1}
 if(d.ca){const c=b.closest('.q'),e=$('.ew',c),s=!e.innerHTML;e.innerHTML=s?crA(CB[d.ca]):'';b.textContent=s?'🙈 దాచు':'👁️ జవాబు + రూబ్రిక్';return 1}
 if(d.ed){editOwn(d.ed);return 1}
 if(d.dl){if(!d.c){d.c=1;b.textContent='🗑 నిజంగా తొలగించాలా?'}else delOwn(d.dl);return 1}
 if(b.id=='oex'){exOwn();return 1}
 if(d.mt){mf.ty=d.mt;make();return 1}if(d.ml){mf.v=+d.ml;const y=scrollY;make();scrollTo(0,y);return 1}
 if(d.ma!==undefined&&view=='make'){mf.a=+d.ma;const y=scrollY;make();scrollTo(0,y);return 1}
 if(d.rx!==undefined){mf.r.splice(+d.rx,1);if(!mf.r.length)mf.r=[['',1]];const y=scrollY;make();scrollTo(0,y);return 1}
 if(b.id=='radd'){mf.r.push(['',1]);const y=scrollY;make();scrollTo(0,y);return 1}
 if(d.mr){const[i,v]=d.mr.split(':').map(Number);mf.rt[i]=v;S.s('mf',mf);$('.rt2').innerHTML=rtR(mf.rt,'data-mr');return 1}
 if(d.fx){mf.t=mf.t.replace(d.fx,`<u>${d.fx}</u>`);const y=scrollY;make();scrollTo(0,y);return 1}
 if(d.dm!==undefined){mf=Object.assign(MK0(),JSON.parse(JSON.stringify(DEM[+d.dm][1])));make();$('#chk').scrollIntoView({block:'center'});return 1}
 if(b.id=='mks'){saveM();return 1}if(b.id=='mkx'){mf=MK0();make();return 1}
 if(d.tt){tt_=d.tt;rn=null;opn=null;view=='train'?(hush(),train(),scrollTo(0,0)):go('train');return 1}
 if(d.et){et=d.et;train();return 1}
 if(d.td!==undefined){const i=+d.td,a=tdone.indexOf(i);a<0?tdone.push(i):tdone.splice(a,1);S.s('tdone',tdone);opn=a<0&&i<8?i+1:i;hush();train();const e=$(`[data-les="${opn}"]`);e&&e.scrollIntoView({block:'start'});return 1}
 if(d.rs){if(d.rs=='x'){rn=null;train()}else runNew(d.rs);return 1}
 if(d.rp!==undefined){rn.p[rn.i]=+d.rp;const y=scrollY;train();scrollTo(0,y);const e=$('.exp');e&&e.scrollIntoView({block:'nearest'});return 1}
 if(d.rn){runGo(+d.rn);return 1}if(d.rd){rdL(b);return 1}if(b.id=='mpr'){window.print();return 1}
 return 0}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.m&&t.tagName!='SELECT'){mf[d.m]=t.value;S.s('mf',mf);chkH()}
 if(d.o!==undefined&&view=='make'){mf.o[+d.o]=t.value;S.s('mf',mf);chkH()}
 if(d.r&&view=='make'){const[i,j]=d.r.split(':').map(Number);mf.r[i][j]=j?+t.value||0:t.value;S.s('mf',mf);chkH()}
 if(d.mo){const[k,i]=d.mo.split(':');if(i===undefined)mon[k]=t.value;else mon[k][+i]=t.value;S.s('mon',mon)}});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.m&&t.tagName=='SELECT'){mf[d.m]=d.m=='mk'?+t.value:t.value;const y=scrollY;make();scrollTo(0,y)}
 if(t.id=='oim'&&t.files[0])imOwn(t.files[0])});
document.addEventListener('toggle',e=>{const l=e.target.dataset&&e.target.dataset.les;if(l!==undefined&&e.target.open)opn=+l},true);
