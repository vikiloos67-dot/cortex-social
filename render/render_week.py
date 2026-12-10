"""Rendu générique d'une semaine : python3 render_week.py <dossier_sortie> PREFIXE=sous-dossier [...]
Ex. : python3 render_week.py weeks/S02 S2-Mar=02-Mar-Reel-venus-plans S2-Story=03b-Mer-Quiz-stories
Les images sont référencées en file:// (assets/pd) ; les cadres « Sticker » des stories sont effacés au rendu."""
import re, glob, os, sys, asyncio
from playwright.async_api import async_playwright
P='/home/claude/cortex-posts/project/'
FD='/home/claude/render/node_modules/@fontsource/dm-sans/files/'
ff=''.join(f"@font-face{{font-family:'DM Sans';font-weight:{w};src:url('file://{FD}dm-sans-{s}-{w}-normal.woff2') format('woff2');}}" for w in (500,600,700,800,900) for s in ('latin','latin-ext'))
def conv(path):
    s=open(path).read()
    inner=re.search(r'<x-dc>(.*)</x-dc>',s,re.S).group(1)
    inner=re.sub(r'<helmet>.*?</helmet>','',inner,flags=re.S)
    if '/_blob/' in inner: raise Exception('blob non résolu dans '+path)
    inner=re.sub(r'(<div style="align-self: stretch; height: \d+px;) border-radius: 40px; border: 4px dashed [^;]+;([^"]*)">Sticker[^<]*</div>',r'\1"></div>',inner)
    w,h=1080,1350
    mm=re.search(r'"\$preview":\{"width":(\d+),"height":(\d+)\}',s)
    if mm: w,h=int(mm.group(1)),int(mm.group(2))
    return f'<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>{ff} body{{margin:0}}</style></head><body>{inner}</body></html>',w,h
async def main(groups,base):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        for pre,sub in groups:
            out=os.path.join(base,sub); os.makedirs(out,exist_ok=True)
            for n in sorted(glob.glob1(P,f'{pre}-*.dc.html'),key=lambda x:int(re.search(r'-(\d+)\.dc',x).group(1))):
                html,w,h=conv(P+n)
                hp=f'/home/claude/render/tmp_{n}.html'; open(hp,'w').write(html)
                pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
                await pg.goto('file://'+hp); await pg.wait_for_timeout(400)
                await pg.evaluate('document.fonts.ready')
                await pg.screenshot(path=os.path.join(out,n.replace('.dc.html','.png')),clip={'x':0,'y':0,'width':w,'height':h})
                await pg.close()
        await b.close()
if __name__=='__main__':
    asyncio.run(main([a.split('=',1) for a in sys.argv[2:]],sys.argv[1]))
    print('ok')
