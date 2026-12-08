import re,glob,os,asyncio
from playwright.async_api import async_playwright
P='/home/claude/cortex-posts/project/'
A='/home/claude/assets/'
BL={'c03f4c879b97238a114fd9ad7b38b4b0':A+'pd/antarctique-iceberg.jpg','d1e7d02a2fd9744db58a64da0c95ee9f':A+'pd/antarctique-terra-nova.jpg','0de8c9d1fe2190ad59622ec002d709ca':A+'pd/antarctique-banquise.jpg','83df465b603caf7b214fe3c45406325c':A+'pd/carte-monde-1886.jpg','7fbbf4b49ec0f2bede691b288c9c716b':A+'pd/carte-australie-1886.jpg','bc5961f0ff6b0ee6f110746ba58e85f5':A+'pd/carte-ontario-1886.jpg','9f520eb91c47034c8fbbd1dbaa117ac0':A+'pd/carte-turquie-1886.jpg','f398e954e9070fb456b080c8799fa16a':A+'pd/carte-bresil-1886.jpg','8b3da828512fff96b964abef5b7551e8':A+'pd/carte-suisse-1886.jpg','668cb49370559ea6709a7e0243d21a3f':A+'pd/beethoven-portrait.jpg','73185771c76d30b84d3577c27de9c370':A+'pd/beethoven-jeune.jpg','91e42b554bc9a28b5e706fca0c700410':A+'pd/beethoven-enfance.jpg','6ec4ce8d84df446718e2f2401adf09bf':A+'vermeer-jeune-fille-perle.jpg','a64fda35eb6e81ce7904bcb11d166c30':A+'pd/carte-asie-1886.jpg','e42ddd33ce4c41cbb9c427f31d876444':A+'psy-syllabes.jpg'}
FD='/home/claude/render/node_modules/@fontsource/dm-sans/files/'
ff=''.join(f"@font-face{{font-family:'DM Sans';font-weight:{w};src:url('file://{FD}dm-sans-{s}-{w}-normal.woff2') format('woff2');}}" for w in (500,600,700,800,900) for s in ('latin','latin-ext'))
def conv(path):
    s=open(path).read()
    m=re.search(r'<x-dc>(.*)</x-dc>',s,re.S); inner=m.group(1)
    inner=re.sub(r'<helmet>.*?</helmet>','',inner,flags=re.S)
    def rb(mm):
        k=mm.group(1)
        if k not in BL: raise Exception('missing blob '+k+' in '+path)
        return 'file://'+BL[k]
    inner=re.sub(r'/_blob/([0-9a-f]{32})',rb,inner)
    inner=re.sub(r'(<div style="align-self: stretch; height: \d+px;) border-radius: 40px; border: 4px dashed [^;]+;([^"]*)">Sticker[^<]*</div>',r'\1">'+'</div>',inner)
    w,h=1080,1350
    mm=re.search(r'"\$preview":\{"width":(\d+),"height":(\d+)\}',s)
    if mm: w,h=int(mm.group(1)),int(mm.group(2))
    return f'<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>{ff} body{{margin:0}}</style></head><body>{inner}</body></html>',w,h
async def main(names,out):
    os.makedirs(out,exist_ok=True)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        for n in names:
            html,w,h=conv(P+n)
            hp=f'/home/claude/render/tmp_{n}.html'; open(hp,'w').write(html)
            pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
            await pg.goto('file://'+hp); await pg.wait_for_timeout(400)
            await pg.evaluate('document.fonts.ready')
            await pg.screenshot(path=os.path.join(out,n.replace('.dc.html','.png')),clip={'x':0,'y':0,'width':w,'height':h})
            await pg.close()
        await b.close()
import sys
groups={'03b-Mer-Quiz-stories':sorted(glob.glob1(P,'S1-Story-*.dc.html'))}
ALL={'00-Presentation':sorted(glob.glob1(P,'S0-Presentation-*.dc.html')),'01-Lun-Amundsen':sorted(glob.glob1(P,'S1-Lun-*.dc.html')),'02-Mar-Reel-oubli-plans':sorted(glob.glob1(P,'S1-Mar-*.dc.html')),'03-Mer-Quiz-carrousel':sorted(glob.glob1(P,'S1-Mer-*.dc.html')),'03b-Mer-Quiz-stories':sorted(glob.glob1(P,'S1-Story-*.dc.html')),'04-Jeu-Beethoven':sorted(glob.glob1(P,'S1-Jeu-*.dc.html')),'05-Ven-Reel-fuseaux-plans':sorted(glob.glob1(P,'S1-Ven-*.dc.html')),'06-Sam-Reveillon':sorted(glob.glob1(P,'S1-Sam-*.dc.html')),'07-Dim-Revision':sorted(glob.glob1(P,'S1-Dim-*.dc.html'))}
async def run():
    for g,ns in groups.items(): await main(ns,'/home/claude/render/out/'+g)
asyncio.run(run())
print('ok')
