const fs=require('fs');process.chdir(__dirname);const RP=require('path').resolve(__dirname,'../../..')+'/';const BB=f=>{const s=fs.readFileSync(RP+'basics/'+f,'utf8'),i=s.indexOf('id="bits">')+10;return JSON.parse(s.slice(i,s.indexOf('</script>',i)))};const D=BB('Class3-4-5-All-Subjects-Bit-Bank-Quiz-Tool.html').filter(x=>x.c==3);global.window={};require(RP+'notes-3.js');const N=window.RAAY_TB[3];
const SUBS={tel:0,eng:0,mat:0,evs:0};const DROP={te1:[22],te2:[16,20],te3:[12,13,14],te4:[13,14,16,21],te5:[22,23,24],en2:[18,19,12],en3:[18],en4:[21],en6:[14,15],en1:[12]};
const S1={tel:['పాఠం అవగాహన','పదజాలం, అర్థాలు','భాషాంశాలు','కవులు, రచనలు'],eng:['Comprehension','Vocabulary','Grammar'],
ma1:['స్థాన విలువ, విస్తరణ','సంఖ్యలు చదవడం, రాయడం','పోల్చడం, క్రమం','దగ్గరి వందకు సవరణ'],ma2:['కూడికలు','పద సమస్యలు','భావనలు, అంచనా'],ma3:['తీసివేతలు','పద సమస్యలు','భావనలు, అంచనా'],ma4:['గుణకారాలు','పద సమస్యలు','భావనలు, ఎక్కాలు'],ma5:['భాగహారాలు','పద సమస్యలు','భావనలు, సరి–బేసి'],ma6:['భిన్న భావన','సగం, పావు లెక్కలు'],ma7:['గణన చిహ్నాలు','దత్తాంశం, పట్టికలు'],ma8:['ఘనాకారాలు (3D)','సమతల ఆకారాలు, సౌష్ఠవం'],ma9:['పొడవు','బరువు, ద్రవ పరిమాణం','కాలం, తేదీలు'],
ev1:['కుటుంబం','వృత్తులు','ఇల్లు, మంచి అలవాట్లు'],ev2:['మొక్క భాగాలు, పనులు','మొక్కల రకాలు','ఉపయోగాలు, సంరక్షణ'],ev3:['జంతువుల రకాలు','ఆహారపు అలవాట్లు','నివాసాలు','పక్షులు, సంరక్షణ'],ev4:['శరీరం, జ్ఞానేంద్రియాలు','పరిశుభ్రత','భద్రత, స్పర్శ'],ev5:['ఆహార వనరులు','ఆరోగ్యకర అలవాట్లు'],ev6:['నీటి వనరులు','ఉపయోగం, శుద్ధి','పొదుపు, కాలుష్యం'],ev7:['ఇళ్ళ రకాలు','జంతువుల నివాసాలు','వృత్తులు, విపత్తులు'],ev8:['రవాణా రకాలు','రోడ్డు భద్రత','AP విశేషాలు, ప్రత్యేక వాహనాలు'],ev9:['సమాచార మార్పిడి రకాలు','ప్రాచీన, ఆధునిక సాధనాలు','సురక్షిత వాడకం'],ev10:['ఇంటి, బయటి ఆటలు','క్రీడాకారులు, నియమాలు','ఆటల విలువలు'],ev11:['దిక్కులు, మూలలు','పటం, గుర్తింపు ప్రదేశాలు']};
const RX={ev1:[[1,/వృత్తి|దర్జీ|క్షురక|టీచర్|డాక్టర్|కార్మిక|Profession|Sanit|వృత్తులనూ/],[2,/ఉపకరణ|వాషింగ్|ఫ్రిజ్|అలవాటు|పండుగ|మొక్క నాట|పుట్టినరోజు|ఎగతాళి|స్వీట్|పనుల|Home app|Festival|రంగు/]],
ev2:[[2,/ఉపయోగ|మందు|సంరక్ష|పేడ్|కిచెన్|పెరగడానికి|కలప|పాస్‌పోర్ట్|నరిక|వేపాకు|వాడిపో/],[1,/రకం|చెట్టు|చెట్లు|తీగ|పొద|Shrub|Herb|Climb|Creep|Tree|అతి పెద్ద|అతి చిన్న|పొడవైన|మెత్తటి|త్వరగా/]],
ev3:[[3,/పక్షి|పక్షుల|రాబందు|రాళ్లు|డాన్స్|అరవడం|తోక/],[2,/నివాసం|Den|Burrow|Shelter|గుహ/],[1,/తినే|తింటు|Herbi|Carni|Omni|ాహారి|ాహారులు|మాంస/]],
ev4:[[2,/స్పర్శ (?!తెలిపే)|1098|తాకితే|దివ్యాంగ|చైల్డ్|పెద్దలు|తెలియని వ్యక్తి|Touch/],[1,/కడగ|కడుక్కో|తోమ|శుభ్రత|అలవాటు|Hygiene|Clean/]],
ev5:[[1,/జంక్|మంచి|అలవాటు|ఆరోగ్య|ఎందుకు|వృథా|చాక్లెట్|వృద్ధ|పథకం|దాటవేయ|శక్తి|పచ్చిగా|Junk|Healthy|ఎముక/]],
ev6:[[2,/వృథా|ఆదా|పొదుపు|కలుషి|కాలుష్య|కొరత|కట్టేయ|కుళాయి|మోటార్|Scarc|Pollut|Save/],[1,/శుద్ధి|తాగ|కాచి|ఉపయోగ|బాటిల్|బెల్|ఎందుకు|కావాలి|నిల్వ|కడిగిన|తెరిచి/]],
ev7:[[1,/గుర్ర|కుక్క|కుందేలు|చీమ|తేనె|పక్షి|ఆవు|సింహం|కోడి|కెనెల్|Kennel|Stable|పాక|పుట్ట|గూడు/],[2,/పైపు|ప్లాను|గోడలు కట్ట|కరెంటు|తలుపులు|తుఫాను|వరద|మేస్త్రి|ప్లంబర్|పెయింట|ఎలక్ట్రీ|వడ్రంగి|కుళాయి|Mason|Plumb/]],
ev8:[[1,/సిగ్నల్|రోడ్డు దాట|జీబ్రా|Signal|Zebra|భద్రత/],[2,/AP |అంబులెన్స్|108|మంటలు|కనుగొన|వివేక్|కాలుష్య|విశాఖ|కృష్ణపట్నం|Ambul|Fire/]],
ev9:[[2,/అపరిచిత|పర్యవేక్షణ|తెలియని/],[1,/టెలిఫోన్|ప్రాచీన|ఆధునిక|బూత్|ఫోన్|పావురం|డప్పు|వీడియో|వార్తాపత్రిక|దిష్టి|Telephone|Pigeon/]],
ev10:[[2,/చేయకూడ|స్క్రీన్|స్ఫూర్తి|గెలుపు|ఓడి|సమానంగా|ఆరోగ్య|ఏకాగ్రత|Team/],[1,/సింధు|గుకేష్|నీరజ్|మంధాన|పాయింట్|ఆటగాళ్ళు|ఒలింపిక్|రైడర్|ఎంతమంది|జట్లకు/]],
ev11:[[1,/పటం|పటంలో|మ్యాప్|GPS|గుర్తింపు|పరిసర|ఇరుగు|Map|Landmark|దారి|Neigh/]]};
const has=(r,s)=>r.test(s);
function sub(s,id,q,a){const x=q+' '+a;
 if(s=='tel'){if(/^(ఆమె|అతను|అతడు|అది|మీరు|అవి|వారు)$/.test(a)||/పదాలను ఏమంటారు|ఎలాంటి వాక్యం|ప్రశ్నార్థక|ఒకటి కంటే ఎక్కువ/.test(q+a))return 2;if(has(/బహువచన|ఏకవచన|నామవాచక|సర్వనామ|క్రియా|అనుకరణ|విరామ|గుర్తు|ప్రశ్నార్థక|ఆశ్చర్యార్థక|సంయుక్తాక్షర|వచనం|వాక్యం చివర|“!”/,q)||has(/విరామ|నామవాచక|సర్వనామ|క్రియా/,a))return 2;if(has(/రాసిన|రచించ|రచన|ప్రక్రియ|ఇతివృత్త|మకుటం|జిల్లాకు|పూర్తి పేరు|స్వీయ|రాసింది|మధురంగా పాడినది|ఊరు \[|ప్రతిపాదించిన|గేయం రాసిన/,q))return 3;if(has(/అంటే|అర్థం|సమానార్థ|వ్యతిరేక|మరో పేరు|మరో పదం|మాండలిక|ప్రాస|జత అయ్యే/,q))return 1;return 0}
 if(s=='eng'){if(has(/plural|pronoun|noun|adjective|verb|tense|capital|question mark|entence|preposition|article|Which mark|full stop|Change into|→|I like apples|tea ___|swims ___|sits ___ the tree|letters ___|The hen|The cat is|___ sun|___ ant|I ate|I saw|moon shines|a insect|vowel|farmer saw a rabbit|“Or”|ordinal|formed by|Choose the (correct article|prep)|likes chess|Look at the stove|is inside|is kind\.|a glass|glass, two|Names of|“I” is/i,q))return 2;if(has(/means|meaning|pposite|ynonym|spel|Odd one|omplete the word|Word chain|Words that|number word|is third|number word|___ letter|ingular|tastes/i,q))return 1;return 0}
 if(id=='ma1')return has(/సవరి/,q)?3:has(/క్రమం|పెద్ద|చిన్న|ఎక్కువ|మధ్య|తర్వాత|ఏది సరైన|□/,q)&&!has(/స్థాన/,q)?2:has(/పదాల్లో|అంకెల్లో|hundred|Thousand and|ఇంగ్లీష్|Fifty/i,q)?1:0;
 if(/ma[2345]/.test(id)){const te=(q.replace(/[^\u0C00-\u0C7F]/g,'').length),nu=(q.match(/\d+/g)||[]).length;if(has(/సరి సంఖ్య|బేసి|అంచనా|అంటారు|గుర్తు|అంటే|జవాబు|స్థానం|క్రమం|సంఖ్యకు 0|సరిచూ|ఎక్కం|లబ్ధం|గుణ్య|విభాజ|శేషం\?|ఫలిత|తేడా|మొత్తం మార|అనే మాటలు|అడిగితే|ఒకట్ల|అప్పు|పంచడాన్ని|నిశ్శేష/,q))return 2;return te>12&&nu>=1&&!/^\d+ [+−×÷]/.test(q)?1:0}
 if(id=='ma6')return has(/లో సగం|లో పావు|లో ½|లో ¼|ఒక్కొక్కరికి|పిజ్జా|చాక్లెట్/,q)?1:0;if(id=='ma7')return has(/గణన|卌|\|\|/,q)?0:1;if(id=='ma8')return has(/ఘన|స్థూప|శంఖ|గోళ|ముఖాలు|అంచు|శీర్ష|ఇటుక|పాచిక|బంతి|బ్యాటరీ|టోపీ/,q)?0:1;
 if(id=='ma9')return has(/నిమిష|గంట|రోజు|నెల|తేదీ|వారం|జనన|గడియార|కలాం/,q)?2:has(/గ్రా|లీ|బరువు|పాల/,q)?1:0;
 for(const[i,r]of RX[id]||[])if(r.test(x))return i;return 0}
function lvl(s,id,q,a,ty,sb){ // [bloom 0-5, diff 0-2]
 if(ty=='w')return[0,0];
 if(s=='mat'){
  const O=[[/ఏ సంఖ్య తీస్తే|పొరపాటున|ఇంకా ఎన్ని\?|వచ్చే జత|అతిపెద్ద 3 అంకెల (\+|−)|తేడా 289|లబ్ధం 168|\?8 =|5000–6000|12 వందలు|2 × 2 గడుల/,[3,2]],[/^(454|205) కంటే|^88|భాగాల్లో 1 భాగం|½ \+ ½|¼ \+ ¼/,[2,0]],[/అయితే \d+ ÷|ఎన్ని 1\/7|భాగాల్లో 3 భాగాలు|ఏది పెద్దది|రమ్య|175 నుంచి|÷ 89|క్రమం మార్చినా|ఇది ఏం చెబుతుంది|అతిపెద్ద 3 అంకెల సంఖ్య \+ 1|అనవచ్చా|నీడ|సౌష్ఠవ|ఎన్ని ముఖాలు, అంచులు/,[1,1]],[/వారాలు\?.*రోజులు|365/,[2,2]]];
  for(const[r,v]of O)if(r.test(q))return v;
  const mm=q.replace(/₹/g,'').match(/^(\d+) ([+−÷×]) (\d+) = (\?|___)/);if(mm&&/ma[2-5]/.test(id)){const x=+mm[1],y=+mm[3],o=mm[2],D=n=>[n%10,(n/10|0)%10,(n/100|0)%10];if(o=='+'||o=='−'){const a1=D(x),b1=D(y),c=a1.filter((v,i)=>o=='+'?v+b1[i]>9:v<b1[i]).length;return[2,Math.max(x,y)<100?(c?1:0):c>=2||/1000/.test(q)&&c?2:c||Math.min(x,y)>99&&!(x%100==0&&y%100==0)?1:0]}if(o=='÷')return[2,x/y<=10&&x%y==0?0:x<100?1:2];return[2,x>10&&y>10?2:x<=10&&y<=10||y==10?0:1]}const nu=(q.match(/\d+/g)||[]).map(Number),big=Math.max(0,...nu),op=/[×]/.test(q)?'x':/÷/.test(q)?'d':/[−]/.test(q)?'-':/\+/.test(q)?'+':'';const isWord=/ma[2-5]/.test(id)&&sb==1;
  if(isWord)return[2,nu.length>2&&!/\(ఒక్కో/.test(q)||nu.filter(x=>x>400).length>1||id=='ma5'&&big>400||nu.filter(x=>x>12).length>1&&/(పెట్టెలు|బస్తాలు|బస్సు)/.test(q)?2:1];
  if(/ఏర్పడే|లతో|□|ఏ సంఖ్య తీస్తే|పొరపాటున|, ___|మధ్య|తర్వాత సంఖ్య|గడుల|తదుపరి/.test(q))return[3,2];
  if(/ma[2-5]/.test(id)&&op&&sb==0){let d=0;if(op=='x')d=nu.filter(x=>x>10).length>1?2:big>12?1:0;else if(op=='d')d=big>=100?2:big>50?1:0;else d=nu.filter(x=>x>99).length>1?(String(q).match(/1000|400 − 156|941|432|783|869|845|438|456/)?2:1):0;return[2,d]}
  if(/ఎందుకు|ఏం చేయాలి|చెబుతుంది|అంచనా|సరిచూ|సవరి/.test(q))return[1,1];
  if(id=='ma9'&&nu.length&&!/^1 /.test(q))return[2,/ప్యాకెట్|బాటిళ్|950|1 రోజు|తర్వాత/.test(q)?2:1];if(id=='ma6'&&sb==1)return[2,/¼|పావు|గురికి/.test(q)?1:0];if(id=='ma1'&&/స్థాన|విస్తరణ|\+|వందలు,/.test(q))return[1,/12 వందలు|Eleven/.test(q)?2:nu.length>2?1:0];return[0,0]}
 if(s=='tel'&&/ఎప్పుడు, ఎక్కడ/.test(q)||/who said this|ఎలాంటి/.test(q))return[0,0];if(/వేటితో పోల్చ|దేనితో పోల్చ/.test(q))return[1,1];if(/ఎందుకు|కారణం|ఎలా |నీతి|Why|lesson|moral|How did|మేలు చే|తేడా|భావం|message of|teach us/i.test(q))return[1,1];
 if(s=='tel'&&sb==2&&/ఏమంటారు|వాచకం అంటే|చిహ్నం|పదాలు ___|పదం ___\.|పదాలు\?|ఉంటే ___|వాడతారు/.test(q))return[0,0];
 if(/వేరుగా|కానిది|చేరనిది|లేని వాక్యం|సరైన జత|Odd one|This shows|best describes|is to home|This means|ప్రభావిత|వాడనిది|సామాన్య|This is.*show/i.test(q))return[3,2];
 if((s=='tel'||s=='eng')&&sb==2)return[2,/వాక్యం\?|entence|Change|Correct|Fill|ఖాళీ|→|క్రియా పదం|భాషాభాగం/i.test(q)?1:0];
 if(/అలవాటు|ఏం చేయాలి|మంచిదా|ప్రాధాన్యం|గురించి సరైన|షవర్ కంటే|మంచి కుటుంబ|చేయకూడ|ఉండాలి\?|ఇది\?|సరైనద|ఆరోగ్యకరమా|good habit|బదులు మంచి/.test(q))return[4,1];
 if(/ఎండిపోతే|వృథా చేస్తే|పోయకపోతే|పనిచేయకపోతే|మూసుకుపోతే|ఆపకపోతే|చేస్తే\?|నిలబడితే/.test(q))return[3,1];
 if(ty=='t')return[1,0];return[0,0]}
const fix=q=>q.replace('గీత గీసిన “సౌమ్య” ','“సౌమ్య” ').replace(/దప్పు/g,'డప్పు').replace('తప్పిపో','తప్పిపో');
const HI={};let c='';for(const l of fs.readFileSync('hi.txt','utf8').split('\n')){if(!l)continue;if(l[0]=='@'){c=l.slice(1);HI[c]=[];continue}HI[c].push(l.split('|'))}
const out=[],stat={};const BL={R:0,U:1,A:2,N:3,E:4,C:5},DL={E:0,M:1,H:2};
for(const l of D){const n=N[l.s].find(x=>+x.no==l.n),id=n.id,I=[];const S=S1[id]||S1[l.s];const seen=new Set();
 const add=(t,q,o,x,sb,b,d)=>{q=fix(q);const k=t+q.replace(/[\s.,?!“”'‘’\-–—()]/g,'');if(seen.has(k))return;seen.add(k);I.push([t,sb,b,d,q,o,x||''])};
 let mi=-1;l.b.forEach(b=>{if(b[0]=='m'){mi++;if((DROP[id]||[]).includes(mi))return;const o=b.slice(2,6).filter(x=>x!==''&&typeof x=='string'||typeof x=='number').map(String);const sb=sub(l.s,id,b[1],o[0]);add(0,b[1],o,'',sb,...lvl(l.s,id,b[1],o[0],'m',sb))}
  else if(b[0]=='f'){const sb=sub(l.s,id,b[1],b[2]);add(1,b[1],b.slice(2).map(String),'',sb,...lvl(l.s,id,b[1],b[2],'f',sb))}
  else if(b[0]=='t'){const sb=sub(l.s,id,b[1],b[3]||'');const v=lvl(l.s,id,b[1],'','t',sb);add(2,b[1],[b[2]],b[3]||'',sb,v[0]>1?1:v[0],Math.min(v[1],1))}
  else{const sb=l.s=='tel'||l.s=='eng'?1:sub(l.s,id,b[1],b[2]);if(String(b[2]).length<48)add(3,b[1],[b[2]],'',sb,0,0)}});
 const BAD=/రమణ ఎక్కువగా|బెలూన్ ఆటలో|3వ తరగతి విద్యార్థులు ఎన్ని/;
 n.qa.forEach(q=>{if(BAD.test(q[0]))return;const sb=sub(l.s,id,q[0],'');const v=lvl(l.s,id,q[0],q[1],'q',sb);add(4,q[0],[fix(q[1])],'',sb,v[0],Math.max(v[1],q[1].length>70?1:0))});
 HI[id].forEach(h=>{const sb=l.s=='tel'||l.s=='eng'?(h[0]=='A'&&id!='te9'||['te1','te3','te5'].includes(id)&&h[0]=='N'?2:id=='te4'&&h[0]=='N'?1:0):sub(l.s,id,h[2],h[3]||'');if(h[0]=='C')add(5,h[2],[''],h[3]||'',l.s=='tel'||l.s=='eng'?0:sb,5,2);else add(0,h[2],h.slice(3),'',sb,BL[h[0]],DL[h[1]])});
 for(const i of I){const k=l.s+' d'+i[3];stat[k]=(stat[k]||0)+1;const j=l.s+' b'+i[2];stat[j]=(stat[j]||0)+1;if(i[0]<2&&(i[5].length<2||new Set(i[5]).size!=i[5].length))console.log('BADOPT',id,i)}
 out.push({id,s:l.s,n:l.n,t:l.t,e:l.e,m:l.m,S,I})}
fs.writeFileSync('bank.json',JSON.stringify(out));console.log(out.reduce((a,l)=>a+l.I.length,0),stat,fs.statSync('bank.json').size);
if(process.argv[2]){for(const l of out)if(l.id.startsWith(process.argv[2])){console.log('@@'+l.id,l.S.map((x,i)=>x+':'+l.I.filter(y=>y[1]==i).length).join(' | '));l.I.filter(i=>i[0]!=3).forEach(i=>console.log(l.id,'t'+i[0],'s'+i[1],'RUANEC'[i[2]]+'EMH'[i[3]],i[4].slice(0,70)))}}
