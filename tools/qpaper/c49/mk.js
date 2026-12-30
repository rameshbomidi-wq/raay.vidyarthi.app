const fs=require('fs');process.chdir(__dirname);const RP=require('path').resolve(__dirname,'../../..')+'/';const BB=f=>{const s=fs.readFileSync(RP+'basics/'+f,'utf8'),i=s.indexOf('id="bits">')+10;return JSON.parse(s.slice(i,s.indexOf('</script>',i)))};const R=RP;global.window={};
const A=[...BB('Class3-4-5-All-Subjects-Bit-Bank-Quiz-Tool.html'),...BB('Class6-7-8-9-All-Subjects-Bit-Bank-Quiz-Tool.html')].filter(x=>x.c>3);for(let i=4;i<10;i++)require(R+`notes-${i}.js`);const N=window.RAAY_TB;
const SB={};for(const f of ['sub1.txt','sub2.txt'])for(const l of fs.readFileSync(f,'utf8').trim().split('\n')){const [k,...r]=l.split('|');SB[k]=r}
const GSB=(()=>{const o={};for(const m of fs.readFileSync('gm.js','utf8').matchAll(/\["(\dmat\d+)",(\d),\d,\d,/g))(o[m[1]]=o[m[1]]||[]).push(+m[2]);return o})();const HO={};if(fs.existsSync('hots.txt'))for(const l of fs.readFileSync('hots.txt','utf8').trim().split('\n')){const[k,b,q,a]=l.split('|');if(!k)continue;(HO[k]=HO[k]||[]).push([b,q,a||''])}
const key=l=>l.c<6?l.c+({mat:'ma',evs:'ev'}[l.s]||l.s)+l.n:l.c+l.s+l.n;
const LANG={tel:['పాఠం అవగాహన','పదజాలం, అర్థాలు','భాషాంశాలు, వ్యాకరణం','కవి, రచయిత'],eng:['Comprehension','Vocabulary','Grammar','Author, Poet'],hin:['पाठ बोध','शब्दार्थ','व्याकरण, वर्ण','कवि, लेखक']};LANG.te2=LANG.tel;
const disp=s=>{const p=s.split(', ');let r=p[0];for(const x of p.slice(1)){if((r+', '+x).length>32)break;r+=', '+x}return r};
const norm=s=>String(s).toLowerCase().replace(/[^\p{L}\p{M}\p{N}√²³+×÷]+/gu,' ').trim();
const grams=s=>{const o={};for(const w of norm(s).split(' ')){const x=[...w];if(x.length<3){if(x.length)o[w]=1;continue}for(let i=0;i<=x.length-4||i==0;i++)o[x.slice(i,i+4).join('')]=1}return o};
const stem=w=>[...w].slice(0,Math.max(4,Math.min(6,[...w].length-1))).join('');
function assign(names,items,extra){ // items: strings
 const seeds=names.map(n=>norm(n).split(' ').filter(w=>[...w].length>=2).map(w=>[...w].length<=4?w:stem(w)));
 const score=t=>{const ws=norm(t).split(' ');return seeds.map(s=>s.reduce((a,x)=>a+(ws.some(w=>[...x].length<=3?w==x||w.startsWith(x)&&[...w].length<=[...x].length+3:w.startsWith(x))?1/(seeds.filter(z=>z.includes(x)).length):0),0))};
 const cen=names.map(n=>({...grams(n)})),df={};let N0=0;const add=(i,t,w)=>{for(const g in grams(t))cen[i][g]=(cen[i][g]||0)+w};
 const all=[...extra,...items];all.forEach(t=>{N0++;for(const g in grams(t))df[g]=(df[g]||0)+1});
 const first=all.map(t=>{const s=score(t),m=Math.max(...s);if(m<=0)return -1;const i=s.indexOf(m);return s.filter(x=>x==m).length>1?-1:i});
 first.forEach((i,k)=>{if(i>=0)add(i,all[k],1)});
 const cos=(t)=>{const g=grams(t);return cen.map(c=>{let d=0,n=0;for(const x in c)n+=(c[x]*Math.log(1+N0/(df[x]||1)))**2;for(const x in g)if(c[x])d+=c[x]*Math.log(1+N0/(df[x]||1))**2;return n?d/Math.sqrt(n):0})};
 let un=0;const r=items.map((t,k)=>{const f=first[extra.length+k];if(f>=0)return f;const c=cos(t),m=Math.max(...c);if(m<=0){un++;return 0}return c.indexOf(m)});return[r,un]}
const TEK=/సంధి|సమాస|విభక్తి|వ్యతిరేక|పర్యాయ|నానార్థ|ప్రకృతి|వికృతి|వచనం|బహువచన|ఏకవచన|విశేషణ|క్రియ|సర్వనామ|నామవాచక|అవ్యయ|విరామ|ఆశ్చర్యార్థక|ప్రశ్నార్థక|ఛందస్సు|గణ(ం|ాలు)|యతి|ప్రాస|అలంకార|వాక్య|కాలం|లింగ|సంయుక్త|ద్విత్వ|గుణింత|ఒత్తు|అక్షర|పదాన్ని విడ|జాతీయ(ం|ాలు)|సామెత|నుడికార|పురుష|తత్సమ|తద్భవ|అచ్చు|హల్లు|సరళ|పరుష|మహాప్రాణ|గురువు|లఘువు|వ్యుత్పత్త|గుడి|కొమ్ము|ఎత్వ|ఏత్వ|ఒత్వ|ఓత్వ|ఐత్వ|ఔత్వ|దీర్ఘం|సున్న/;
const TEV=/అంటే\??$|అర్థం|అర్థమ|పదానికి|సమానార్థ|అనగా|మాటకు/, TEP=/కవి(?!త)|రచయిత|రచించ|రాసిన(ది|వారు)|బిరుదు|కలం పేరు|జన్మించ|రచన|కావ్యం|శతకకారు|ప్రక్రియ|ఇతివృత్త/;
const EGR=/tense|verb|noun|adjective|adverb|preposition|article|plural|singular|pronoun|conjunction|punctuat|passive|active voice|reported|question tag|sentence|correct form|degree|comparative|superlative|prefix|suffix|contraction|Expand|clause|modal|gerund|fill in|determiner|apostrophe|capital|Choose the correct|linker|past of|past form/i,EVO=/mean|synonym|antonym|opposite|rhym|spel|word for|one word|same as|closest|refers? to|idiom|phrase|compound|homophone|means$/i,EPO=/\bpoet\b|author|written by|wrote|writer|genre/i;
const HGR=/संज्ञा|सर्वनाम|विशेषण|क्रिया|लिंग|वचन|विलोम|उल्टा|विराम|मात्रा|वर्ण|अक्षर|व्यंजन|स्वर|संधि|समास|काल|उपसर्ग|प्रत्यय|कारक|बहुवचन|पर्याय|वाक्य|शुद्ध|संयुक्त|जोड़|पुल्लिंग|स्त्रीलिंग|\+|तुक/,HVO=/अर्थ|मतलब|कहते हैं|అంటే|తెలుగు|అర్థ/,HPO=/कवि |कवि(ता)? के|कवि कौन|लेखक|किसने लिख|रचनाकार|रचना|विधा/;
function lang(s,a){const q=a[1];if(a[0]=='w')return 1;if(s=='eng'){if(EPO.test(q))return 3;if(EVO.test(q))return 1;if(EGR.test(q)||a[0]=='f'&&a.slice(2).every(o=>String(o).length<6)&&/\b(is|are|was|were|has|have|in|on|at|a|an|the|to|of)\b/.test(a.slice(2).join(' ')))return 2;return 0}
 if(s=='hin'){if(HPO.test(q))return 3;if(HGR.test(q))return 2;if(HVO.test(q))return 1;return 0}
 if(TEP.test(q))return 3;if(TEK.test(q))return 2;if(TEV.test(q))return 1;return 0}
const BE=/మీరైతే|నీవైతే|ఏం చేస్తావు|ఏం చేయాలి|ఏమి చేయాలి|ఉత్తమ(ం|మైన)|ఏది మంచిది|సరైనదేనా|నిజమేనా|సమంజస|మంచి అలవాటు|should you|what would you|best way|best describes|wise|उचित|चाहिए/,BA=/తేడా|భేదం ఏ|పోల్చ|వేరుగా|భిన్నమైన|సరిపోని|కానిది|కానివి|కాని(ది|వి) ఏ|చెందనిది|తప్పు జత|సరైన జత|సరికాని|సరైన క్రమం|వరుస క్రమం|ముందు జరిగిన|తప్పు ఏది|సరైన (వాక్యం|ప్రవచనం|వ్యాఖ్య)|వర్గీకర|సంబంధం|odd one|differen|compare|not true|incorrect|infer|suggest|shows? that|quality|character|अंतर|अलग|बेमेल|सही क्रम|कैसा (था|है)|విశ్లేష/i,BU=/ఎందుకు|కారణం|ఎలా|వల్ల|ఏమవుతుంది|ఏం జరుగుతుంది|భావం|సందేశం|నీతి|ఉద్దేశ|ప్రయోజనం|అర్థమయ్యేది|సూచిస్తుంది|why|how (did|do|does|can|was|were|is)|theme|message|moral|central idea|reason|because|क्यों|कैसे|कारण|भाव|संदेश|शिक्षा|सीख/i,BP=/ఉదాహరణ|సందర్భ|ఉపయోగిస్తా|వాడతా|పరికర|పనిముట్టు|example|use |ఏ సూత్రం|उदाहरण/i;
function bloom(l,a,sub){const q=a[1],t=a[0];if(t=='w')return 0;if(t=='t')return a[2]?0:1;if(BE.test(q))return 4;if(BA.test(q))return 3;if(BU.test(q))return 1;
 const lg=LANG[l.s];if(lg&&sub==2&&t!='t')return /అంటారు|అంటే|ఎన్ని|ఏమని|called|कहते|कितने/.test(q)?0:2;
 if(l.s=='mat')return /\d|[xyab]\b|√/.test(q)&&!/అంటారు|నిర్వచన|ఎవరు/.test(q)?2:/అంటారు|ఎవరు|ఎన్ని/.test(q)?0:1;
 if(['sci','phy','bio','evs'].includes(l.s)){if(/\d.*(\d|=|\?)/.test(q)&&/మీ\.|కి\.|గ్రా|సె|N\b|kg|m\/s|°|J\b|Pa|సెకన్|వడి|లీ/.test(q))return 2;if(BP.test(q))return 2}
 if(t=='m'&&/అంటే|అర్థం/.test(q)&&l.s!='tel')return 1;return 0}
const W=[0,1.6,1.9,2.9,3.2,4];
function mscore(a,b){const q=a[1]+' '+a.slice(2).join(' '),nu=(a[1].match(/\d+/g)||[]),big=nu.reduce((x,y)=>x+Math.min(4,y.length)*.25,0),ops=(a[1].match(/[+−×÷√²³%\/()=]|కూడి|తీసి|భాగ|గుణ|మొత్తం|శాతం|లాభ|నష్ట|వడ్డీ|వైశాల్య|ఘనపరి/g)||[]).length;let s=big+ops*.35+Math.min(2,a[1].length/55)+(a[6]===1&&a.length==7?.8:0)+[0,.4,.6,1.5,1.6,2][b];if(a[0]=='w')s=0;if(a[0]=='t')s=Math.min(s,1.2);if(!nu.length)s*=.75;return s}
const PICQ=/బొమ్మలో|పటంలో చూ|చిత్రంలో|పట్టిక \d|పుట \d|కృత్యం \d|పై (బొమ్మ|పటం|పద్యం|వాక్య)|ఈ (బొమ్మ|పటం|చిత్రం|పట్టిక)|picture|passage|above|given (table|poem)|ऊपर|चित्र (देख|में)|గళ్ళలో|ఇచ్చిన (పేరా|పట్టిక|బొమ్మ)/i;
const GEN_=/ముఖ్య|గుర్తుంచుకో|ఆలోచించండి|సూత్రాలు$|Concepts|Remember|Key|భావనలు|याद/i;
const out=[];let st={};let un=0,tot=0;
for(const l of A){const L=(N[l.c][l.s]||[]).find(x=>x.no==l.n);if(!L){console.log('no note',l.c,l.s,l.n);continue}const k=key(l),lg=LANG[l.s];
 const its=[];const T={m:0,f:1,t:2,w:3};
 for(const a of l.b)its.push({a,t:T[a[0]],q:a[1],o:a[0]=='m'?a.slice(2,6):a[0]=='f'?a.slice(2):a[0]=='t'?[a[2]]:[a[2]],x:a[0]=='t'?a[3]||'':''});
 const mc=new Set(its.map(x=>norm(x.q)));
 for(const [q,an] of L.qa||[]){if(!an||PICQ.test(q)||/⁂/.test(an))continue;if(/మాడల్|SA1/.test(q))continue;its.push({a:['s',q,an],t:4,q,o:[an],x:''})}
 const names=SB[k]||(lg||['మోడల్ పేపర్ ప్రశ్నలు']);let subs;
 const txt=x=>x.q+' '+(x.t==2?x.x:x.t==0||x.t==1?x.o[0]:x.o[0]);
 if(lg)subs=its.map(x=>x.t==4?lang(l.s,['q',x.q]):lang(l.s,x.a));else if(names.length==1)subs=its.map(()=>0);else{const[r,u]=assign(names,its.map(txt),[...(L.pts||[]),...(L.w||[]).map(w=>w.join(' ')),...String(L.th).split(/[;,]/)]);subs=r;un+=u}
 its.forEach((x,i)=>{x.s=subs[i];x.b=x.t==4?bloom(l,['s',x.q,x.o[0]],x.s):bloom(l,x.a,x.s);if(x.t==4&&x.b==0&&!/అంటే|ఎవరు|ఏది|ఎక్కడ|ఎప్పుడు|ఎన్ని|పేరు|who|when|where|what is|name|कौन|कहाँ|कब|कितन/i.test(x.q))x.b=1;
  if(l.s=='mat')x.v=mscore(x.a,x.b)+(x.t==4?.5:0);else x.v=W[x.b]+(x.a[0]=='m'&&x.a[6]?.5:0)+Math.min(1.1,x.q.length/90)+(x.t==4?.5+Math.min(1,x.o[0].length/160):0)+(x.t==0?Math.min(.5,x.o.join('').length/200):0)-(x.t==3?1:0)-(x.t==2?.4:0)});
 if(l.s=='mat'){const v=its.filter(x=>x.t!=3).map(x=>x.v).sort((a,b)=>a-b),q=p=>v[Math.floor(v.length*p)]||9;const m=Math.max(1.3,q(.5)),h=Math.max(2,q(.8));its.forEach(x=>x.d=x.t==3?0:x.v>=h?2:x.v>=m?1:0)}
 else{its.forEach((x,i)=>{if(x.t<3){const O=x.o.map(String);if(x.t==0&&O.every(z=>/\d/.test(z)))x.v+=.7;if(x.t==2&&!x.o[0])x.v+=.5;x.v+=Math.min(.6,i/its.length*.6)}});const vo=its.filter(x=>x.t<3).map(x=>x.v).sort((a,b)=>b-a);const mo=Math.min(2.1,vo[Math.floor(vo.length*.3)]||2.1),ho=Math.min(3.1,Math.max(1.5,vo[Math.floor(vo.length*.1)]||3.1));const v=its.map(x=>x.v).sort((a,b)=>b-a),h=Math.min(4.1,Math.max(3.1,v[Math.floor(v.length*.09)]||4));its.forEach(x=>x.d=x.t<3?(x.v>=ho?2:x.v>=mo?1:0):x.v>=h?2:x.v>=2.1?1:0)}
 // పెద్ద ప్రశ్నలు
 const T5=(q,b,d,x,s)=>its.push({t:5,q,b,d,o:[x?(l.s=='hin'?'భావం (తెలుగులో): '+x:x):''],x:'',s:s||0});
 if(lg&&L.sum&&(l.s!='te2'||l.c>6)){const ti=L.t.replace(/\s*\(.*$/,'').split(' – ')[0].trim();if(l.s=='eng')T5(/Poem/i.test(L.ty)?`Write the summary of the poem “${ti}” in your own words.`:`Write the summary of the lesson “${ti}” in your own words.`,1,1,L.sum);else if(l.s=='hin')T5(`‘${ti}’ पाठ का सारांश अपने शब्दों में लिखिए।`,1,1,L.sum);else T5(`‘${ti}’ పాఠ సారాంశాన్ని సొంత మాటల్లో రాయండి.`,1,1,L.sum)}
 if(!lg&&L.gr&&L.gr.p&&L.gr.p.length>2&&!GEN_.test(L.gr.t)&&!L.gr.p.some(z=>PICQ.test(z)))T5(`కింది అంశాన్ని పాయింట్లుగా లేదా పట్టికగా రాయండి: ${L.gr.t}.`,1,1,L.gr.p.join('; '),0);
 for(const[b,q,a]of HO[k]||[])T5(q,{U:1,P:2,A:3,E:4,C:5}[b],2,a);
 const se=(L.act||'').replace(/సెం\.మీ\./g,'సెం§మీ§').replace(/(మీ|కి|గ్రా|లీ|ని|మి|డా|శ్రీ|ఉదా|Dr|Mr|e|g|P|V|పి|వి|సి|బి|ఎ|కు|రూ)\./g,'$1§').split(/(?<=[.!?।])\s+(?=[^)])/).map(x=>x.replace(/§/g,'.').trim()).filter(x=>x&&!/maze|role.?play|\benact|\brecite|\bsing\b|tongue twister|\bmime|play the game|JAM\b|in pairs|భూల్|भूल-भुलैया|अभिनय|गाइए|गाओ|खेल(िए|ो)|अंत्याक्षरी|అంత్యాక్షరి|అభినయ|నటించ|నాటికగా|రాగయుక్త|పాడండి|పాడాలి|ఆడండి|ఆడాలి|ఆట ఆడ|పోటీ పెట్ట|రంగులు వేయండి|వీడియో|పాత్రలు ధరిం|బొమ్మకు రంగు/i.test(x));
 let ch=[],cu='';for(const s of se){if(cu&&(cu+' '+s).length>150){ch.push(cu);cu=s}else cu=cu?cu+' '+s:s}if(cu)ch.push(cu);
 ch.filter((c,i)=>!/^[–—-]/.test(c)&&!/[–—-]$/.test(c)&&c.length>=30&&c.length<=330&&!/పుట \d|QR|⁂|జతగా ఆడ|answers?-/.test(c)&&(i==0||!/^(దాని|వాటి|తర్వాత|ఆ |ఈ |ఒకదాని|సగం|రెండో|అందులో|ఇది|అప్పుడు|It |They |Then |Now |उस|फिर|అలాగే|ఇలా)/.test(c))).slice(0,3).forEach(c=>T5(c,5,2,''));
 const subIdx=names.map(disp);
 // వాడని ఉప అంశం తొలగింపు
 const cntS=subIdx.map((_,i)=>its.filter(x=>x.s==i).length),keep=cntS.map((c,i)=>c>=3||(GSB[key(l)==l.c+'ma'+l.n?l.c+'mat'+l.n:key(l)]||[]).includes(i)?i:-1).filter(i=>i>=0),mp={};keep.forEach((i,j)=>mp[i]=j);const S=keep.length?keep.map(i=>subIdx[i]):[subIdx[0]];
 const I=its.map(x=>{const r=[x.t,mp[x.s]==null?0:mp[x.s],x.b,x.d,x.q,x.o];if(x.x)r.push(x.x);return r});
 out.push({id:l.c+l.s+l.n,c:l.c,s:l.s,n:l.n>100?'SA1':l.n,t:l.t.replace(/ – (భూగోళం|చరిత్ర|పౌరశాస్త్రం|అర్థశాస్త్రం)$/,''),g:(l.t.match(/ – (భూగోళం|చరిత్ర|పౌరశాస్త్రం|అర్థశాస్త్రం)$/)||[])[1],e:l.e,m:l.m,S,I,...(GSB[l.c+l.s+l.n]?{K:mp}:{})});
 const z=l.c+l.s;st[z]=st[z]||{les:0,n:0,E:0,M:0,H:0,R:0,U:0,P:0,A:0,V:0,C:0,minH:99,minM:99};const o=st[z];o.les++;I.forEach(i=>{o.n++;o['EMH'[i[3]]]++;o['RUPAVC'[i[2]]]++});o.minH=Math.min(o.minH,I.filter(i=>i[3]==2&&i[0]<5).length);o.minM=Math.min(o.minM,I.filter(i=>i[3]==1&&i[0]<5).length);tot+=I.length}
console.table(st);console.log('total',tot,'unassigned',un,'KB',JSON.stringify(out).length>>10,Buffer.byteLength(JSON.stringify(out))>>10);fs.writeFileSync('bank.json',JSON.stringify(out));
const F=process.argv[2];if(F)for(const l of out.filter(x=>x.id==F))for(let s=0;s<l.S.length;s++){console.log('##',l.S[s]);l.I.filter(i=>i[1]==s&&i[0]!=3).slice(0,40).forEach(i=>console.log('  ',i[0],'RUPAEC'[i[2]]+'/'+'EMH'[i[3]],i[4].slice(0,110)))}
