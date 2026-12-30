#!/usr/bin/env python3
# ప్రశ్నపత్రం+ టూల్స్ (3, 4–9) తయారీ: python3 tools/qpaper/build.py  (notes/bit bank మారితే మళ్ళీ నడపాలి)
import os,subprocess
D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(D,'../../ttools')
rd=lambda f:open(os.path.join(D,f),encoding='utf8').read()
css=rd('style.css')
T=[('c3','Class3-All-Subjects-Question-Paper-Maker-Telugu-English-Maths-EVS-Tool.html','c3qp:','3వ తరగతి ప్రశ్నపత్రం','3వ తరగతి ప్రశ్నపత్రం తయారీ','3వ తరగతి తెలుగు, English, గణితం, EVS ప్రశ్నపత్రాలు, జవాబుల కీ'),
('c49','Class4-to-9-All-Subjects-Question-Paper-Maker-Tool.html','c49qp:','ప్రశ్నపత్రం 4–9','4 నుండి 9 తరగతుల ప్రశ్నపత్రం తయారీ','4–9 తరగతుల అన్ని సబ్జెక్టుల ప్రశ్నపత్రాలు, జవాబుల కీ')]
for k,n,key,tt,title,desc in T:
    subprocess.run(['node',f'{D}/{k}/mk.js'],check=True,stdout=subprocess.DEVNULL)
    bank=rd(k+'/bank.json').replace('<','\\u003c')
    gen=rd('c3/gen.js') if k=='c3' else 'const {GEN,mkGen,P1}=(()=>{'+rd('c49/gh.js')+rd('c49/gm.js')+rd('c49/gt.js')+'\nreturn{GEN,mkGen,P1}})();'
    js=f'const KEY="{key}",TITLE="{tt}",HC=["#1F3A8A","#E6ECFA"];\nconst BANK=JSON.parse(document.getElementById("bk").textContent);\n'+'\n'.join([rd('core.js'),gen,rd(k+'/app.js'),rd(k+'/res.js'),rd(k+'/app4.js'),rd('router.js')])
    h=f'''<!DOCTYPE html>
<html lang="te"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | రాయ్ ఎడ్యుకేషన్</title><meta name="description" content="{desc}"><meta name="theme-color" content="#1F3A8A">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+Tamma+2:wght@700&family=Noto+Sans+Telugu:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&display=swap" rel="stylesheet">
<style>{css}
:root{{--p:#1F3A8A;--pd:#0008}}</style></head><body>
<header><button onclick="menu()" aria-label="మెను">☰</button><h1 id="ttl"></h1><button id="vb" onclick="voice()" aria-label="ఆటో వాయిస్"></button><button onclick="go('')" aria-label="మొదటి పేజీ">🏠</button></header>
<div id="menu"><div class="bk" onclick="menu(false)"></div><nav aria-label="విభాగాలు"></nav></div>
<main id="app"></main>
<footer><a class="br" href="https://raayeducation.in" target="_blank" rel="noopener">రాయ్ ఎడ్యుకేషన్</a><a class="ap" href="https://www.raayeducation.in/app" target="_blank" rel="noopener">📱 రాయ్ ఎడ్యుకేషన్ App: www.raayeducation.in/app</a></footer>
<div id="sheet"></div><div id="toast" role="status"></div>
<script type="application/json" id="bk">{bank}</script>
<script>
{js}
</script></body></html>'''
    p=os.path.join(O,n);open(p,'w',encoding='utf8').write(h);print(n,os.path.getsize(p)//1024,'KB')
