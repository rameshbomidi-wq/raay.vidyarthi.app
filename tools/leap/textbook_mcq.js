// textbook (qz) + workbook (wb.qz) MCQs from the app notes -> tb/<c>.json
const fs=require('fs'),vm=require('vm'),crypto=require('crypto');global.window={};
const R=require('path').join(__dirname,'../../'),M={mat:'m',eng:'e',evs:'s',sci:'s',soc:'o',tel:'t',hin:'h',phy:'p',bio:'y',te2:'u'};
const SP=/^(పైవన్నీ|పైవి అన్నీ|అన్నీ|అన్నీ సరైనవే|ఏదీ కాదు|ఏవీ కావు|రెండూ|రెండూ కాదు|చెప్పలేం|all of (these|the above)|none( of these)?|both|all|इनमें से कोई नहीं|सभी)\.?$/i;
const H=s=>parseInt(crypto.createHash('sha1').update(s).digest('hex').slice(0,8),16);
const OUT=process.argv[2]||'/tmp/leap_tb';fs.mkdirSync(OUT,{recursive:true});let tot=0;
for(let c=3;c<=10;c++){vm.runInThisContext(fs.readFileSync(R+`notes-${c}.js`,'utf8'));const T=window.RAAY_TB[c],it=[],les={},cn={};
 for(const sub in T){const s=M[sub];if(!s)throw sub;const L=T[sub];if(!Array.isArray(L))continue;
  L.forEach(l=>{const k='L_'+l.id;if(les[k])throw 'dup '+k;let hit=0;
   for(const[r,Z]of[['T',l.qz||[]],['W',(l.wb&&l.wb.qz)||[]]])Z.forEach((q,i)=>{hit=1;const n=cn[r+s]=(cn[r+s]||0)+1,id=`${r}${c}-${l.id}-${i+1}`,o=q.slice(1,5).map(x=>String(x).trim()),cor=o[0],h=H(id);
     const sp=o.filter(x=>SP.test(x)),no=o.filter(x=>!SP.test(x));for(let j=no.length-1,z=h;j>0;j--){const t=z%(j+1);z=Math.floor(z/(j+1))+j*7;[no[j],no[t]]=[no[t],no[j]]}
     const O=no.concat(sp),Q=String(q[0]).trim().replace(/^(ప్ర|Q)\.?\s*\d+\s*\([^)]*(మార్కు|mark)[^)]*\)\s*[—–-]\s*/i,''),x={i:id,c,r,s,n,k,q:Q,f:[],o:O,a:O.indexOf(cor)};
     x.v=/ఎందుకు|ఎలా|కారణం|\bwhy\b|\bhow\b|क्यों|कैसे/i.test(Q)||Q.length>95?3:Q.length<32?1:2;if(sp.length)x.z=1;if(x.a<0||O.length!=4)throw id;it.push(x)});
   if(hit)les[k]=[s,(l.no?l.no+'. ':'')+l.t.replace(/\s*\([^)]*\)\s*$/,m=>/[ఀ-౿]/.test(l.t.replace(m,''))||s=='h'?m:m)]})}
 const pos=[0,0,0,0];it.forEach(x=>pos[x.a]++);tot+=it.length;fs.writeFileSync(OUT+`/${c}.json`,JSON.stringify({it,les}));console.log(c,it.length,Object.keys(les).length,'ans pos',pos.join(' '),fs.statSync(OUT+`/${c}.json`).size>>10,'KB')}
console.log(tot)
