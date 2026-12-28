const fs=require('fs'),vm=require('vm');const path=require('path');const W=__dirname+'/',R=path.resolve(__dirname,'../..')+'/';/* repo లో: node tools/bitbank/build.js → రెండు టూల్స్ (3–5, 6–9) */
const nrm=s=>String(s).replace(/[\s.,?!“”"'‘’\-–—()]/g,'').toLowerCase();
const SEM1={tel:5,eng:4,mat:4,evs:6};
const SUBS={3:['tel','eng','mat','evs'],6:['tel','te2','hin','eng','mat','sci','soc'],8:['tel','te2','hin','eng','mat','phy','bio','soc']};SUBS[4]=SUBS[5]=SUBS[3];SUBS[7]=SUBS[6];SUBS[9]=SUBS[8];
const TOOLS=[
{cls:[3,4,5],out:'basics/Class3-4-5-All-Subjects-Bit-Bank-Quiz-Tool.html',pre:'rbb_',title:'3–5 తరగతుల బిట్ బ్యాంక్ – అన్ని సబ్జెక్టులు | రాయ్ ఎడ్యుకేషన్',sub:'3, 4, 5 తరగతులు – అన్ని సబ్జెక్టులు',wb:'📒 వర్క్‌బుక్',ex:'ఉదా: సాధన, Raju, చుట్టుకొలత',font:'',tf:'1.1rem'},
{cls:[6,7,8,9],out:'basics/Class6-7-8-9-All-Subjects-Bit-Bank-Quiz-Tool.html',pre:'rbb69_',title:'6–9 తరగతుల బిట్ బ్యాంక్ – అన్ని సబ్జెక్టులు | రాయ్ ఎడ్యుకేషన్',sub:'6, 7, 8, 9 తరగతులు – అన్ని సబ్జెక్టులు',wb:'📘 అభ్యాసాలు',ex:'ఉదా: చుట్టుకొలత, అశోకుడు, adjective',font:'&family=Noto+Sans+Devanagari:wght@400;600;700',tf:'.98rem'}];
/* 6–9: బొమ్మ/పటం/ముందు ప్రశ్న చూస్తేనే అర్థమయ్యే ప్రశ్నలు – 0 = వదిలేయి, 'text' = స్పష్టమైన ప్రశ్న. కీ = తరగతి-సబ్జెక్టు-పాఠం + q (qz) / w (wb.qz) + స్థానం */
const PID={'6-sci-s6n7 w4':0,'7-mat-m7n5 w3':0,'7-mat-m7n5 w4':0,'7-mat-m7n5 w5':0,'7-mat-m7n5 w6':0,'7-mat-m7n5 w7':0,'7-mat-m7n13 w4':0,'8-mat-m8n12 q10':0,'8-mat-m8n12 w0':0,'8-mat-m8n12 w4':0,'8-mat-m8n14 w2':0,'9-mat-m9n13 q7':0,'9-mat-m9n13 q13':0,'9-mat-m9n13 w4':0,
'6-mat-m6n8 q11':'7 సెం.మీ. × 4 సెం.మీ. దీర్ఘచతురస్రంలో ఎదురెదురు చిన్న భుజాలపై X, Y బిందువులు ఉంటే XY కనిష్ఠ పొడవు?','6-mat-m6n8 q12':'దీర్ఘచతురస్రం ఎదురెదురు భుజాలపై ఉన్న X, Y బిందువుల మధ్య గరిష్ఠ దూరం దేనికి సమానం?',
'7-mat-m7n5 w0':'సమాంతర రేఖల్లో 48° కోణానికి ఏకాంతర కోణం?','7-mat-m7n5 w2':'సమాంతర రేఖల్లో తిర్యగ్రేఖకు ఒకే వైపు ఉన్న అంతర కోణాల్లో ఒకటి 42° అయితే రెండోది?','7-mat-m7n13 q6':'555, 670, 226, 213, 240, 750 సగటు (సుమారుగా)?','7-mat-m7n14 w0':'లంబ సమద్విఖండన రేఖ గీసేటప్పుడు రేఖాఖండానికి పై వైపు, కింది వైపు చాపాల జతలకు ఒకే వ్యాసార్థం తప్పనిసరా?','7-soc-so7n3 q18':'చెట్లు, ఇళ్లు నీటిలో మునిగిపోయాయి – ఇది ఏ విపత్తు?',
'7-hin-h7l9 w0':'“దుకాణం” అర్థం ఇచ్చే హిందీ పదం – सही वर्तनी?','7-hin-h7l9 w1':'“ప్రకటన” అర్థం ఇచ్చే హిందీ పదం – सही वर्तनी?','7-hin-h7l12 w3':'“బ్యాటరీ” – सही वर्तनी?','7-hin-h7l13 w2':'“ప్రదేశం / రాష్ట్రం” అర్థం ఇచ్చే హిందీ పదం – सही वर्तनी?','7-hin-h7l14 w2':'“నాట్యకత్తె” అర్థం ఇచ్చే హిందీ పదం – सही वर्तनी?',
'8-mat-m8n13 q1':'x ను రెట్టింపు చేసి, ఒక సంఖ్య కూడి, 2 తో భాగించి, x తీసేస్తే 5 రావాలి. కూడవలసిన సంఖ్య?','8-mat-m8n13 q2':'తేదీ ట్రిక్‌లో జవాబు = 100 × నెల + తేదీ + 165. జవాబు 1390 అయితే తేదీ?','8-mat-m8n13 q3':'తేదీ ట్రిక్‌లో జవాబు = 100 × నెల + తేదీ + 165. జవాబు 394 అయితే తేదీ?','8-mat-m8n13 w0':'8x = 7s (x, s ధన పూర్ణసంఖ్యలు) అయితే x కనిష్ఠ విలువ?','8-mat-m8n13 w4':'కరీం నాణేలు ప్రతిసారీ రెట్టింపవుతాయి, వెంటనే 8 ఇచ్చేస్తాడు. 3 సార్ల తర్వాత ఏమీ మిగలకపోతే మొదట ఉన్న నాణేలు?',
'8-mat-m8n14 q6':'ఒకే భూమి, ఒకే ఎత్తు గల త్రిభుజాల్లో కనిష్ఠ చుట్టుకొలత గలది?','8-mat-m8n14 w1':'సమాంతర చతుర్భుజ వైశాల్యం 72 cm², భూమి 7.6 cm అయితే ఎత్తు?','8-mat-m8n14 w3':'ΔXYZ లో XY, XZ ల మధ్య బిందువులు M, N. ΔXMN వైశాల్యం ΔXYZ లో ఎంత భాగం?','8-mat-m8n14 w4':'క్రమ షడ్భుజిని ట్రెపీజియం, త్రిభుజం, రాంబస్‌గా కోస్తే వాటి వైశాల్యాల నిష్పత్తి (అదే క్రమంలో)?','8-tel-t8l13 w1':0,
'9-mat-m9n6 q15':0,'9-mat-m9n9 w2':'సమాంతర చతుర్భుజం ABCD లో AB, CD ల మధ్య బిందువులు E, F. AF, EC లు కర్ణం BD ని?','9-mat-m9n10 q4':'O కేంద్రం; A, B, C వృత్తంపై, D అధిక చాపంపై. ∠BOC = 30°, ∠AOB = 60° అయితే ∠ADC?','9-mat-m9n10 w2':'ABCD చక్రీయ చతుర్భుజ కర్ణాలు E వద్ద ఖండిస్తాయి. ∠DBC = 70°, ∠BAC = 30°, AB = BC అయితే ∠ECD?','9-mat-m9n11 w2':'పొలంలో సుమారు 697 m² లో గోధుమ. 100 m² కు 5 kg విత్తనాలు అయితే కావలసిన విత్తనాలు?','9-mat-m9n13 w3':'తరగతి 0.5–6.5 మధ్య విలువ?'};
const PQ={'∠PQR = 100° అయితే ∠OPR?':'O కేంద్రం; P, Q, R వృత్తంపై (Q అల్ప చాపంపై). ∠PQR = 100° అయితే ∠OPR?','∠ABC = 69°, ∠ACB = 31° అయితే ∠BDC?':'A, B, C, D వృత్తంపై (A, D లు BC కి ఒకే వైపు). ∠ABC = 69°, ∠ACB = 31° అయితే ∠BDC?','∠BEC = 130°, ∠ECD = 20° అయితే ∠BAC?':'A, B, C, D వృత్తంపై; AC, BD లు E వద్ద ఖండిస్తాయి. ∠BEC = 130°, ∠ECD = 20° అయితే ∠BAC?','∠DBC = 70°, ∠BAC = 30° అయితే ∠BCD?':'ABCD చక్రీయ చతుర్భుజం. ∠DBC = 70°, ∠BAC = 30° అయితే ∠BCD?','∠AOC + ∠BOE = 70°, ∠BOD = 40° అయితే ∠BOE?':'AB, CD రేఖలు O వద్ద ఖండిస్తాయి. ∠AOC + ∠BOE = 70°, ∠BOD = 40° అయితే ∠BOE?','AB ∥ CD, ∠APQ = 50°, ∠PRD = 127° అయితే y?':'AB ∥ CD; P బిందువు AB పై, Q, R లు CD పై. ∠APQ = 50°, ∠PRD = 127° అయితే ∠QPR?'};
const DROP=[/^రమణ (ఎన్ని టెడ్డీ|కొన్న మొత్తం|తక్కువగా)/,/^బెలూన్ ఆటలో/,/^శ్రీకరి కంటే సాయి/,/^సమాన సంఖ్యలో బెలూన్లు/,/^3వ తరగతి సేకరించిన/,/^పై వైపు నుండి చూసిన/,/^పై వాక్యంలో నామవాచకం/,/^పాచిక \(డైస్\) ను ఎన్నిసార్లు/];
const PATCH=[['ఆ వారం అమ్మిన ఐస్‌క్రీముల మొత్తం?','ఐస్‌క్రీములు: సోమ 50, మంగళ 40, బుధ 60, గురు 80, శుక్ర 50, శని 30. మొత్తం?'],['కవిత అలీ కంటే ఎన్ని స్టాంపులు ఎక్కువ సేకరించింది?','స్టాంపులు: అలీ 10, కవిత 25. కవిత ఎన్ని ఎక్కువ సేకరించింది?'],
['ఈ పాటను మొదటిసారి మధురంగా పాడినది?','“మా తెలుగు తల్లికి మల్లెపూదండ” పాటను మొదటిసారి మధురంగా పాడినది?'],
['లైన్ 1 లో 4 కార్లు – సరైన గణన చిహ్నం?','4 కార్లు – సరైన గణన చిహ్నం?'],
['పై పట్టికలో ఎక్కువసార్లు వచ్చిన రంగు?','రంగులు: ఎరుపు 6, ఆకుపచ్చ 8, గులాబీ 10, నలుపు 4, గోధుమ 3. ఎక్కువసార్లు వచ్చిన రంగు?'],
['పై పట్టికలో అతి తక్కువసార్లు వచ్చిన రంగు?','రంగులు: ఎరుపు 6, ఆకుపచ్చ 8, గులాబీ 10, నలుపు 4, గోధుమ 3. అతి తక్కువసార్లు వచ్చిన రంగు?'],
['పై గ్రాఫ్ లో అతి తక్కువ పూలు వాడినవి?','పూలు: గులాబీ 30, మల్లె 40, లిల్లీ 60, బంతి 90. అతి తక్కువ పూలు ఏవి?']];
const fix=x=>String(x).replace(/దప్పు/g,'డప్పు').replace(/^SA1 2026–27 • మోడల్ \d+ • ప్ర\. \d+ • \d+ మార్కులు\s*/,'').replace(/^ప్ర\. \d+ \(\d+ మార్కులు\) — /,'').trim();
const usedP=new Set();
for(const T of TOOLS){
// my bits
const MY={};
for(const c of T.cls)for(const s of SUBS[c]){let id='';
 for(let l of fs.readFileSync(`${W}b/${c}-${s}.txt`,'utf8').split('\n')){l=l.trim();if(!l)continue;
  if(l[0]=='@'){id=`${c}-${s}-${l.slice(1)}`;MY[id]={f:[],t:[]};continue}
  if(l.startsWith('+ ')){MY[id].t.push(['t',l.slice(2),1]);continue}
  if(l.startsWith('- ')){const [a,b]=l.slice(2).split('=>').map(x=>x.trim());MY[id].t.push(['t',a,0,b]);continue}
  const m=l.match(/^(.*?)\[([^\]]*)\](.*)$/);const o=m[2].split('|').map(x=>x.trim().replace(/¦/g,'|'));
  MY[id].f.push(['f',m[1]+'___'+m[3],...o]);}}
const out=[];const cnt={m:0,f:0,t:0,w:0};let dropped=0,dups=0,patched=0;const per={};
for(const c of T.cls){const w={};const ctx={window:w};vm.createContext(ctx);vm.runInContext(fs.readFileSync(R+`notes-${c}.js`,'utf8'),ctx);const d=w.RAAY_TB[c];
for(const s of SUBS[c])for(const l of d[s]){const id=`${c}-${s}-${l.id}`;const b=[],seen=new Set();
 const add=(q,wb,i)=>{q=q.map(fix);const pk=id+(wb?' w':' q')+i;if(pk in PID){usedP.add(pk);if(!PID[pk]){dropped++;return}q[0]=PID[pk];patched++}if(PQ[q[0]]){usedP.add(q[0]);q[0]=PQ[q[0]];patched++}if(DROP.some(r=>r.test(q[0]))){dropped++;return}
  for(const p of PATCH)if(q[0]===p[0]){q[0]=p[1];patched++}
  const k=nrm(q[0]);if(seen.has(k)){dups++;return}seen.add(k);b.push(wb?['m',...q,1]:['m',...q])};
 (l.qz||[]).forEach((q,i)=>add(q.slice(0,5),0,i));((l.wb&&l.wb.qz)||[]).forEach((q,i)=>add(q.slice(0,5),1,i));
 const my=MY[id]||(l.no>100?{f:[],t:[]}:0);if(!my)throw id;b.push(...my.f);
 // interleave true/false so answers are not in a block
 const T=my.t.filter(x=>x[2]),N=my.t.filter(x=>!x[2]),mix=[];while(T.length||N.length){if(T.length)mix.push(T.shift());if(N.length)mix.push(N.shift())}b.push(...mix);
 (l.w||[]).forEach(x=>b.push(['w',fix(x[0]),fix(x[1])]));
 b.forEach(x=>cnt[x[0]]++);per[`${c}-${s}`]=(per[`${c}-${s}`]||0)+b.length;
 out.push({c,s,n:+l.no,t:fix(l.t).replace(' — పాయింట్‌వైజ్ సాధనలు',''),e:(c<6?+l.no<=SEM1[s]:+(l.m||[0])[0]>=6&&+l.m[0]<=10)?1:2,m:l.m||[],b});delete MY[id];}}
if(Object.keys(MY).length)throw 'unused '+Object.keys(MY);
console.log('lessons',out.length,cnt,'total',Object.values(cnt).reduce((a,b)=>a+b),'dropped',dropped,'dups',dups,'patched',patched,per);
let tpl=fs.readFileSync(W+'tpl.html','utf8');
const V={TITLE:T.title,SUBT:T.sub,FONT:T.font,NC:T.cls.length,TF:T.tf};tpl=tpl.replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in V))throw m;return V[k]});
tpl=tpl.replace('/*CFG*/{}',()=>JSON.stringify({cls:T.cls,pre:T.pre,wb:T.wb,ex:T.ex}));
const O=R+T.out;fs.writeFileSync(O,tpl.replace('/*DATA*/[]',()=>JSON.stringify(out).replace(/</g,'\\u003c')));console.log(O,fs.statSync(O).size);
}
for(const k of [...Object.keys(PID),...Object.keys(PQ)])if(!usedP.has(k))throw 'patch వాడలేదు: '+k;
