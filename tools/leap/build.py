#!/usr/bin/env python3
"""LEAP + పాఠ్యపుస్తకం + వర్క్‌బుక్ ప్రశ్నల నిధి – తరగతి ఫైళ్లు మళ్ళీ తయారు చేయడం.
  python3 tools/leap/build.py                 # ttools/leap/Class3..10 అన్నీ
  python3 tools/leap/build.py 4               # ఒక తరగతి
  python3 tools/leap/build.py 4 --out DIR     # యూజర్‌కు పంపే విడి ఫైళ్లు (direct-link guard లేకుండా) + --all = అన్నీ కలిపిన ఫైల్
  python3 tools/leap/build.py 4 --todo        # తెలుగు లేని LEAP ప్రశ్నల జాబితా (te/<c>.txt రాయడానికి)
LEAP ప్రశ్నలు, బొమ్మలు = ఇప్పటి ttools/leap/Class<c>…html లోని JSON blocks నుంచే (అవే మూలం). తెలుగు = te/<c>.txt."""
import sys,os,re,json,subprocess,tempfile
H=os.path.dirname(os.path.abspath(__file__));APP=os.path.join(H,'../../ttools/leap')
NM=lambda c:f'Class{c}-LEAP-Textbook-Workbook-Question-Bank-Quiz-Paper-Maker-Tool.html'
ALLN='LEAP-Class3-to-10-All-Subjects-Question-Bank-Quiz-Paper-Maker-Telugu-Tool.html'
GUARD="""if(window.top===window&&/github\\.io$|raayeducation\\.in$/.test(location.hostname)){document.body.innerHTML='<main style="text-align:center;padding:60px 18px"><h1 style="color:var(--p)">🔒 టీచర్ టూల్</h1><p>ఇది రాయ్ విద్యార్థి app లో టీచర్ ప్యానెల్ → 📝 ప్రశ్నాపత్రం లో తెరుచుకుంటుంది.</p><p><a href="https://www.raayeducation.in/app" style="color:var(--o);font-weight:700">📱 రాయ్ విద్యార్థి App తెరవండి</a></p></main>'}"""
rd=lambda f:open(os.path.join(H,f),encoding='utf8').read()
js=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
tag=lambda i,o:f'<script type="application/json" id="{i}">{js(o)}</script>'
def load(c):
    s=open(os.path.join(APP,NM(c)),encoding='utf8').read()
    return {k:json.loads(v) for k,v in re.findall(r'<script type="application/json" id="(\w+)">(.*?)</script>',s,re.S)}
def te(c,IT,PS={}):
    """te/<c>.txt: #id / T: ప్రశ్న (బొమ్మ గుర్తులు ⟨1⟩ ⟨~1⟩ అలాగే, \\n = కొత్త వరుస) / O: a | b | c | d (అవసరమైతే) / X: తెలుగు వివరణ / E: English వివరణ
    Q: = ఇంగ్లీషు ప్రశ్నను సరిచేయాలంటే (బొమ్మ గుర్తులు తప్పు చోట ఉంటే)
    OE: a | b | c | d = ఇంగ్లీషు ఆప్షన్లను సరిచేయాలంటే (అదనపు అక్షరాలు చేరినప్పుడు)
    P: - = సంబంధం లేని ఉమ్మడి సమాచారం (passage) తీసేయడం
    ఉమ్మడి సమాచారం (passage) కు: #p4s2-11 / T: తెలుగు (బొమ్మ గుర్తులు లేకుండా)"""
    p=os.path.join(H,'te',f'{c}.txt');D={};cur=None
    if not os.path.exists(p): return D
    M=lambda s:sorted(re.findall(r'⟨~?\d+⟩',s))
    for ln in open(p,encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln.strip(): continue
        if ln[0]=='#': cur=ln[1:].strip();assert cur in IT or cur in PS,cur;D[cur]={};continue
        k,v=ln.split(': ',1);v=v.replace('\\n','\n').strip()
        if k in('O','OE'): v=[a.strip() for a in v.split(' | ')];assert len(v)==4,(cur,v)
        D[cur][{'T':'t','O':'ot','X':'x','E':'e','Q':'q','P':'p','OE':'o'}[k]]=v
    for i in [i for i in D if i in PS]: PS[i]['te']=D.pop(i)['t']
    for i,d in D.items():
        assert {'t','x','e'}<=set(d),i;assert M(d['t'])==M(d.get('q',IT[i]['q'])),(i,'picture marks')
        bad=[ch for ch in json.dumps(d,ensure_ascii=False) if 0x900<=ord(ch)<0xC00 or 0xC80<=ord(ch)<0xE00];assert not bad,(i,bad)
    return D
def prep(c,tb):
    B=load(c);L=[x for x in B['items'] if not x.get('r')];IT={x['i']:x for x in L};D=te(c,IT,B['passages'])
    for i,d in D.items():
        IT[i].update(d)
        if d.get('p')=='-': del IT[i]['p']
    for x in L:
        d=IT.get(x.get('d'))
        if d and 't' not in x and 't' in d:
            for k in('t','ot','x','e','dg'):
                if k in d: x[k]=d[k]
    N=json.load(open(f'{tb}/{c}.json'));return L,N['it'],N['les'],B['passages'],{k[2:]:v for k,v in B.items() if re.fullmatch(r'im\d+',k)}
def write(path,title,items,ps,bl,les,guard):
    T=rd('template.html').replace('/*TRAIN*/',rd('crq.js')+rd('train.js')).replace('/*EXTRA*/',rd('extra.js'))
    B='\n'.join([tag('items',items),tag('passages',ps)]+([tag('lessons',les)] if les else [])+[tag('im'+k,bl[k]) for k in sorted(bl,key=int)])
    open(path,'w',encoding='utf8').write(T.replace('/*TITLE*/',title).replace('/*GUARD*/',guard).replace('/*BLOCKS*/',B));print(os.path.basename(path),round(os.path.getsize(path)/1e6,2),'MB')
if __name__=='__main__':
    a=sys.argv[1:];out=a[a.index('--out')+1] if '--out' in a else None;cs=[int(x) for x in a if x.isdigit()] or list(range(3,11))
    tb=tempfile.mkdtemp();subprocess.run(['node',os.path.join(H,'textbook_mcq.js'),tb],check=True,stdout=subprocess.DEVNULL)
    if '--todo' in a:
        for c in cs:
            L,_,_,ps,_=prep(c,tb)
            for x in L:
                if 't' not in x and not x.get('d'): print('#'+x['i'],'ABCD'[x['a']],('[P '+ps[x['p']]['h'].replace('\n',' / ')+'] ' if x.get('p') in ps else '')+x['q'].replace('\n','\\n'),'||',' | '.join(x['o']))
        sys.exit()
    ttl=lambda c:f'{c}వ తరగతి ప్రశ్నల నిధి – LEAP + పాఠ్యపుస్తకం + వర్క్‌బుక్'
    for c in cs:
        L,N,les,ps,bl=prep(c,tb)
        if out: write(os.path.join(out,NM(c)),ttl(c),L+N,ps,bl,les,'')
        else: write(os.path.join(APP,NM(c)),ttl(c),L+N,ps,bl,les,GUARD)
    if out and '--all' in a:
        A=[];P={};I={}
        for c in range(3,11):
            L,_,_,ps,bl=prep(c,tb);A+=L;P.update(ps)
            for k in bl: I.setdefault(k,{}).update(bl[k])
        write(os.path.join(out,ALLN),'LEAP ప్రశ్నల నిధి 3–10 తరగతులు – అన్ని విషయాలు',A,P,I,None,'')
