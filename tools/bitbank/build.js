const fs=require('fs'),vm=require('vm');const path=require('path');const W=__dirname+'/',R=path.resolve(__dirname,'../..')+'/';/* repo లో: node tools/bitbank/build.js */
const nrm=s=>String(s).replace(/[\s.,?!“”"'‘’\-–—()]/g,'').toLowerCase();
const SEM1={tel:5,eng:4,mat:4,evs:6};
const DROP=[/^రమణ (ఎన్ని టెడ్డీ|కొన్న మొత్తం|తక్కువగా)/,/^బెలూన్ ఆటలో/,/^శ్రీకరి కంటే సాయి/,/^సమాన సంఖ్యలో బెలూన్లు/,/^3వ తరగతి సేకరించిన/,/^పై వైపు నుండి చూసిన/,/^పై వాక్యంలో నామవాచకం/,/^పాచిక \(డైస్\) ను ఎన్నిసార్లు/];
const PATCH=[['ఆ వారం అమ్మిన ఐస్‌క్రీముల మొత్తం?','ఐస్‌క్రీములు: సోమ 50, మంగళ 40, బుధ 60, గురు 80, శుక్ర 50, శని 30. మొత్తం?'],['కవిత అలీ కంటే ఎన్ని స్టాంపులు ఎక్కువ సేకరించింది?','స్టాంపులు: అలీ 10, కవిత 25. కవిత ఎన్ని ఎక్కువ సేకరించింది?'],
['ఈ పాటను మొదటిసారి మధురంగా పాడినది?','“మా తెలుగు తల్లికి మల్లెపూదండ” పాటను మొదటిసారి మధురంగా పాడినది?'],
['లైన్ 1 లో 4 కార్లు – సరైన గణన చిహ్నం?','4 కార్లు – సరైన గణన చిహ్నం?'],
['పై పట్టికలో ఎక్కువసార్లు వచ్చిన రంగు?','రంగులు: ఎరుపు 6, ఆకుపచ్చ 8, గులాబీ 10, నలుపు 4, గోధుమ 3. ఎక్కువసార్లు వచ్చిన రంగు?'],
['పై పట్టికలో అతి తక్కువసార్లు వచ్చిన రంగు?','రంగులు: ఎరుపు 6, ఆకుపచ్చ 8, గులాబీ 10, నలుపు 4, గోధుమ 3. అతి తక్కువసార్లు వచ్చిన రంగు?'],
['పై గ్రాఫ్ లో అతి తక్కువ పూలు వాడినవి?','పూలు: గులాబీ 30, మల్లె 40, లిల్లీ 60, బంతి 90. అతి తక్కువ పూలు ఏవి?']];
const fix=x=>String(x).replace(/దప్పు/g,'డప్పు').trim();
// my bits
const MY={};
for(const c of [3,4,5])for(const s of ['tel','eng','mat','evs']){let id='';
 for(let l of fs.readFileSync(`${W}b/${c}-${s}.txt`,'utf8').split('\n')){l=l.trim();if(!l)continue;
  if(l[0]=='@'){id=`${c}-${s}-${l.slice(1)}`;MY[id]={f:[],t:[]};continue}
  if(l.startsWith('+ ')){MY[id].t.push(['t',l.slice(2),1]);continue}
  if(l.startsWith('- ')){const [a,b]=l.slice(2).split('=>').map(x=>x.trim());MY[id].t.push(['t',a,0,b]);continue}
  const m=l.match(/^(.*?)\[([^\]]*)\](.*)$/);const o=m[2].split('|').map(x=>x.trim().replace(/¦/g,'|'));
  MY[id].f.push(['f',m[1]+'___'+m[3],...o]);}}
const out=[];const cnt={m:0,f:0,t:0,w:0};let dropped=0,dups=0,patched=0;const per={};
for(const c of [3,4,5]){const w={};const ctx={window:w};vm.createContext(ctx);vm.runInContext(fs.readFileSync(R+`notes-${c}.js`,'utf8'),ctx);const d=w.RAAY_TB[c];
for(const s of ['tel','eng','mat','evs'])for(const l of d[s]){const id=`${c}-${s}-${l.id}`;const b=[],seen=new Set();
 const add=(q,wb)=>{q=q.map(fix);if(DROP.some(r=>r.test(q[0]))){dropped++;return}
  for(const p of PATCH)if(q[0]===p[0]){q[0]=p[1];patched++}
  const k=nrm(q[0]);if(seen.has(k)){dups++;return}seen.add(k);b.push(wb?['m',...q,1]:['m',...q])};
 (l.qz||[]).forEach(q=>add(q.slice(0,5),0));((l.wb&&l.wb.qz)||[]).forEach(q=>add(q.slice(0,5),1));
 const my=MY[id];if(!my)throw id;b.push(...my.f);
 // interleave true/false so answers are not in a block
 const T=my.t.filter(x=>x[2]),N=my.t.filter(x=>!x[2]),mix=[];while(T.length||N.length){if(T.length)mix.push(T.shift());if(N.length)mix.push(N.shift())}b.push(...mix);
 (l.w||[]).forEach(x=>b.push(['w',fix(x[0]),fix(x[1])]));
 b.forEach(x=>cnt[x[0]]++);per[`${c}-${s}`]=(per[`${c}-${s}`]||0)+b.length;
 out.push({c,s,n:+l.no,t:fix(l.t),e:(+l.no<=SEM1[s])?1:2,m:l.m||[],b});delete MY[id];}}
if(Object.keys(MY).length)throw 'unused '+Object.keys(MY);
console.log('lessons',out.length,cnt,'total',Object.values(cnt).reduce((a,b)=>a+b),'dropped',dropped,'dups',dups,'patched',patched,per);
const tpl=fs.readFileSync(W+'tpl.html','utf8');
const O=R+'basics/Class3-4-5-All-Subjects-Bit-Bank-Quiz-Tool.html';
fs.writeFileSync(O,tpl.replace('/*DATA*/[]',()=>JSON.stringify(out).replace(/<\//g,'<\\/')));console.log(O,fs.statSync(O).size);
