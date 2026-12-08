import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900'
OUT='/home/claude/cortex-posts/project/'
IMG={'b_portrait':'/_blob/668cb49370559ea6709a7e0243d21a3f','b_jeune':'/_blob/73185771c76d30b84d3577c27de9c370','b_enfance':'/_blob/91e42b554bc9a28b5e706fca0c700410','a_iceberg':'/_blob/c03f4c879b97238a114fd9ad7b38b4b0','a_terranova':'/_blob/d1e7d02a2fd9744db58a64da0c95ee9f','a_banquise':'/_blob/0de8c9d1fe2190ad59622ec002d709ca','c_monde':'/_blob/83df465b603caf7b214fe3c45406325c','c_australie':'/_blob/7fbbf4b49ec0f2bede691b288c9c716b','c_ontario':'/_blob/bc5961f0ff6b0ee6f110746ba58e85f5','c_turquie':'/_blob/9f520eb91c47034c8fbbd1dbaa117ac0','c_bresil':'/_blob/f398e954e9070fb456b080c8799fa16a','c_suisse':'/_blob/8b3da828512fff96b964abef5b7551e8','pole':'/_blob/dce803386b57a026ae6f6430edaefd6e','carte':'/_blob/f827f8d70a77edf4d85e0d883c00eecc','partition':'/_blob/7dd1a6ef370ee844e3e4876153784911','bug':'/_blob/b9273a3f7d0a602c4ab0e4df27684d69','ok':'/_blob/c870a67a7d796d5ab5dec1daea4189f3','cuivre':'/_blob/68838381c80da9e5b91b3fcf3f6ae725','globules':'/_blob/eb3ed9905e51fd014f29dcdebad70353','lune':'/_blob/a2a73d6b0207161f4b6c47fa54027dfc','alveoles':'/_blob/1c7b2071c4d6b9db6ac8db4fca1230dc','marbre':'/_blob/3fbd6b6ce9e7e562c00fdd9076ecdd73','pellicule':'/_blob/9f68f6b4ac99054878ebcda7a3ad5473'}
ALT={'b_portrait':'Portrait gravé de Ludwig van Beethoven','b_jeune':'Portrait de Beethoven jeune','b_enfance':'Gravure ancienne : Beethoven enfant','a_iceberg':'Iceberg en Antarctique, photographie de 1910-1913','a_terranova':'Le navire Terra Nova au loin, Antarctique','a_banquise':'Banquise en Antarctique','c_monde':'Carte du monde, atlas de 1886','c_australie':'Carte de l\'Australie, atlas de 1886','c_ontario':'Carte de l\'Ontario, atlas de 1886','c_turquie':'Carte de la Turquie, atlas de 1886','c_bresil':'Carte du Brésil, atlas de 1886','c_suisse':'Carte de la France et de la Suisse, atlas de 1886','pole':'Tente et drapeau norvégien au pôle Sud','carte':'Carte ancienne avec des repères','partition':'Partition de musique','bug':'Cahier de bord avec une mite collée','ok':'Page de journal de 1839 avec O.K.','cuivre':'Plaque de monnaie en cuivre suédoise','globules':'Globules rouges','lune':'La Lune','alveoles':"Alvéoles de cire d'une ruche",'marbre':'Le mot philosophie gravé en grec dans le marbre','pellicule':'Pellicule de film ancien'}
class Th:
    def __init__(s,name,A,INK,BG,LINE,BACK,icon): s.name,s.A,s.INK,s.BG,s.LINE,s.BACK,s.icon=name,A,INK,BG,LINE,BACK,icon
def badge(t,uid):
    return f'''<svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Cortex, le saviez-vous" style="position: absolute; left: 456px; top: 146px">
      <defs><path id="arc{uid}" d="M84,84 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs>
      <circle cx="84" cy="84" r="80" fill="{t.LINE}"/>
      <text font-family="DM Sans, system-ui, sans-serif" font-weight="800" font-size="17" letter-spacing="3.2" fill="{t.INK}"><textPath href="#arc{uid}">CORTEX · LE SAVIEZ-VOUS · CORTEX · </textPath></text>
      <rect x="62" y="62" width="44" height="44" rx="12" fill="{t.INK}"/>
      <text x="84" y="94" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-weight="900" font-size="28" fill="{t.BG}">C</text>
    </svg>'''
def photo(t,k,style): return f'<div style="position: absolute; {style}; border-radius: 36px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.14); background: {t.BACK}"><img src="{IMG[k]}" alt="{ALT[k]}" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>'
def pill(t,text,icon):
    return f'''<div style="display: flex; align-items: center">
        <span style="height: 84px; padding: 0 40px; border-radius: 999px; background: {t.LINE}; display: flex; align-items: center; font-weight: 600; font-size: 28px; white-space: nowrap">{text}</span>
        <span style="width: 84px; height: 84px; margin-left: 8px; border-radius: 999px; background: {t.INK}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic(icon,32)}</span>
      </div>'''
def chip(t,text): return f'<span style="display: inline-flex; align-items: center; gap: 10px; padding: 10px 22px; border-radius: 999px; background: {t.BG}; color: {t.A}; font-weight: 800; font-size: 24px; letter-spacing: 0.4px">{ic(t.icon,26)}{text}</span>'
W=1080
def panels_html(t,i,panels):
    out=''
    for (k,gx,y,w,h,rot,pos) in panels:
        lx=gx-i*W
        if lx+w< -200 or lx> W+200: continue
        out+=f'<div style="position: absolute; left: {lx}px; top: {y}px; width: {w}px; height: {h}px; transform: rotate({rot}deg); border-radius: 36px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.14); background: {t.BACK}"><img src="{IMG[k]}" alt="{ALT[k]}" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: {pos}"></div>'
    return out
def thread(t,i,n):
    d="M -200 1250 C 300 1330, 700 1150, 1080 1220 S 1800 1310, 2160 1200 S 2800 1120, 3240 1240 S 4000 1320, 4400 1200"
    return f'<svg aria-hidden="true" width="1080" height="1350" viewBox="{i*W} 0 1080 1350" style="position: absolute; left: 0; top: 0"><path d="{d}" fill="none" stroke="{t.A}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" opacity="0.7"/></svg>'
def wordmark(c):
    return f'<div style="position: absolute; left: 0; right: 0; top: 1246px; display: flex; justify-content: center; color: {c}"><span style="position: relative; font-weight: 900; font-size: 52px; letter-spacing: -2.4px; line-height: 1">cortex<span style="position: absolute; right: -24px; top: -8px">{ic("star-four",20,c)}</span></span></div>'
def frame(t,title,uid,i,n,panels,inner,card_rot=4):
    body=f'''<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background-color: {t.BG}; background-image: linear-gradient({t.LINE} 2px, transparent 2px), linear-gradient(90deg, {t.LINE} 2px, transparent 2px); background-size: 120px 120px; background-position: 0 0; {F}; color: {t.INK}">
  {thread(t,i,n)}
  {panels_html(t,i,panels)}
  <div style="position: absolute; left: 230px; top: 262px; width: 680px; height: 880px; background: {t.BACK}; border-radius: 48px; transform: rotate({card_rot}deg); box-shadow: 0 20px 50px rgba(0,0,0,0.08)"></div>
  <div style="position: absolute; left: 190px; top: 226px; width: 700px; height: 900px; box-sizing: border-box; background: #FFFFFF; border-radius: 48px; box-shadow: 0 24px 60px rgba(0,0,0,0.12); padding: 120px 64px 72px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 36px; text-align: center">
{inner}
  </div>
  {badge(t,uid)}
  {wordmark(t.INK)}
</div>'''
    return page(title,body,FONTS)
def cover(t,h,p):
    return ('Couverture',4,f'''      {chip(t,t.name)}
      <h1 style="margin: 0; font-weight: 800; font-size: {72 if len(h)<60 else 58}px; line-height: 0.98; letter-spacing: -{3 if len(h)<60 else 2.2}px; text-wrap: balance">{h}</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.35; max-width: 500px">{p}</p>
      {pill(t,'Glissez pour la suite','arrow-up-right')}''')
def pair(t,a_lab,a_big,b_lab,b_big,foot):
    big=lambda x,c: f'<span style="font-weight: 800; font-size: 66px; line-height: 0.95; letter-spacing: -2.8px; color: {c}; text-wrap: balance">{x}</span>'
    lab=lambda x: f'<span style="font-weight: 600; font-size: 28px; color: {t.A}; text-transform: uppercase; letter-spacing: 1.2px">{x}</span>'
    return ('Deux idées',-4,f'''      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(a_lab)}{big(a_big,t.INK)}</div>
      <span style="font-weight: 500; font-size: 56px; line-height: 1; color: {t.A}">+</span>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(b_lab)}{big(b_big,t.INK)}</div>
      <p style="margin: 8px 0 0; font-weight: 500; font-size: 28px; line-height: 1.35; max-width: 500px; color: #525252">{foot}</p>''')
def number(t,num,text):
    return ('Grand chiffre',4,f'''      {chip(t,'le repère')}
      <span style="font-weight: 900; font-size: 190px; line-height: 0.85; letter-spacing: -10px; color: {t.A}">{num}</span>
      <p style="margin: 0; font-weight: 600; font-size: 40px; line-height: 1.2; letter-spacing: -1px; max-width: 540px">{text}</p>''')
def quote(t,q,author):
    return ('Citation',-3,f'''      <span aria-hidden="true" style="font-weight: 900; font-size: 160px; line-height: 0.6; color: {t.A}; margin-top: 40px">«</span>
      <p style="margin: 0; font-weight: 700; font-size: 58px; line-height: 1.05; letter-spacing: -2.2px">{q}</p>
      <span style="font-weight: 600; font-size: 28px; color: {t.A}">{author}</span>''')
def myth(t,a,b):
    return ('Idée reçue',4,f'''      {chip(t,'idée reçue')}
      <p style="margin: 0; font-weight: 600; font-size: 40px; line-height: 1.2; letter-spacing: -1px; color: #737373">{a}</p>
      <span aria-hidden="true" style="width: 120px; height: 4px; border-radius: 4px; background: {t.LINE}"></span>
      <p style="margin: 0; font-weight: 800; font-size: 56px; line-height: 1.05; letter-spacing: -2.2px">{b}</p>''')
def recap(t,items,cta='Enregistrez pour le retenir'):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 20px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 64px; height: 64px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center">{ic("check",32)}</span><span style="font-weight: 700; font-size: 34px; line-height: 1.15; letter-spacing: -0.8px">{x}</span></div>' for x in items)
    return ('À retenir',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 76px; line-height: 1; letter-spacing: -3.2px">À retenir</h2>
      <div style="display: flex; flex-direction: column; gap: 26px; align-self: stretch">{rows}</div>
      {pill(t,cta,'bookmark-simple')}''')
def text(t,h,p):
    return ('Explication',-3,f'''      {chip(t,'en détail')}
      <h2 style="margin: 0; font-weight: 800; font-size: 60px; line-height: 1; letter-spacing: -2.4px">{h}</h2>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.4; text-align: left">{p}</p>''')
def single(t,h,num,cap):
    return ('Post unique',4,f'''      {chip(t,t.name)}
      <h1 style="margin: 0; font-weight: 800; font-size: 56px; line-height: 1; letter-spacing: -2.2px; text-wrap: balance">{h}</h1>
      <span style="font-weight: 900; font-size: 104px; line-height: 0.9; letter-spacing: -5px; color: {t.A}; white-space: nowrap">{num}</span>
      <p style="margin: 0; font-weight: 600; font-size: 32px; line-height: 1.25; max-width: 520px">{cap}</p>
      {pill(t,'Enregistrez pour le retenir','bookmark-simple')}''')
LAY=[(120,560,720,-6,'30% 40%'),(640,500,640,5,'70% 60%'),(90,480,600,-5,'50% 20%'),(600,520,660,6,'20% 70%'),(140,500,640,-4,'60% 30%')]
def carousel(key,t,img,slides):
    n=len(slides)
    if img is None: P=[]
    elif n==1: P=[(img,760,80,480,620,-6,'50% 50%')]
    else: P=[((img[k%len(img)] if isinstance(img,list) else img),(k+1)*1080-LAY[k%5][1]//2,LAY[k%5][0],LAY[k%5][1],LAY[k%5][2],LAY[k%5][3],LAY[k%5][4]) for k in range(n-1)]
    P=[p for p in P if p[0]]
    for i,(title,rot,inner) in enumerate(slides):
        open(OUT+f'{key}-{i+1}.dc.html','w').write(frame(t,title,f'{key}{i}',i,n,P,inner,rot))
def quizq(t,k,country,opts):
    o=''.join(f'<span style="display: flex; align-items: center; justify-content: center; height: 76px; border-radius: 999px; background: {t.BG}; font-weight: 700; font-size: 32px">{x}</span>' for x in opts)
    return ('Question',(-3,4)[k%2],f'''      {chip(t,f'question {k} sur 5')}
      <h1 style="margin: 0; font-weight: 900; font-size: 96px; line-height: 0.95; letter-spacing: -4.4px">{country}</h1>
      <p style="margin: 0; font-weight: 600; font-size: 34px">Quelle est sa capitale&nbsp;?</p>
      <div style="display: flex; flex-direction: column; gap: 14px; align-self: stretch">{o}</div>''')
def answers(t,items,note,cta):
    rows=''.join(f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 2px solid {t.BG}"><span style="font-weight: 600; font-size: 30px">{a}</span><span style="font-weight: 800; font-size: 34px; color: {t.A}">{b}</span></div>' for a,b in items)
    return ('Réponses',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 64px; line-height: 1; letter-spacing: -2.6px">Les réponses</h2>
      <div style="display: flex; flex-direction: column; align-self: stretch; text-align: left">{rows}</div>
      <p style="margin: 0; font-weight: 500; font-size: 24px; line-height: 1.35; color: #525252">{note}</p>
      {pill(t,cta,'chat-circle')}''')
def flash(tt,k,q):
    return ('Flashcard',(-3,4)[k%2],f'''      {chip(tt,f'carte {k} · '+tt.name)}
      <span aria-hidden="true" style="width: 120px; height: 120px; border-radius: 999px; background: {tt.BG}; color: {tt.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 72px">?</span>
      <p style="margin: 0; font-weight: 800; font-size: 52px; line-height: 1.08; letter-spacing: -2px">{q}</p>
      <span style="font-weight: 500; font-size: 26px; color: #737373">Répondez dans votre tête, la réponse est à la fin.</span>''')
def flash_answers(t,items,cta):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 18px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 56px; height: 56px; border-radius: 999px; background: {tt.BG}; color: {tt.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 26px">{i+1}</span><span style="font-weight: 700; font-size: 30px; line-height: 1.15; letter-spacing: -0.6px">{a}</span></div>' for i,(tt,a) in enumerate(items))
    return ('Réponses',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 64px; line-height: 1; letter-spacing: -2.6px">Les réponses</h2>
      <div style="display: flex; flex-direction: column; gap: 22px; align-self: stretch">{rows}</div>
      {pill(t,cta,'bookmark-simple')}''')
his=Th('Histoire','#DC2626','#7F1D1D','#FEE2E2','#FECACA','#FCA5A5','hourglass-high')
geo=Th('Géographie &amp; Monde','#0284C7','#0C4A6E','#E0F2FE','#BAE6FD','#7DD3FC','globe-hemisphere-west')
mus=Th('Arts &amp; littérature','#DB2777','#500724','#FCE7F3','#FBCFE8','#F9A8D4','music-notes')
sci=Th('Sciences','#4F46E5','#1E1B4B','#E0E7FF','#C7D2FE','#A5B4FC','brain')
rev=Th('Révision du dimanche','#171717','#171717','#F5F5F5','#E5E5E5','#D4D4D4','cards')
CTA='Enregistrez · Abonnez-vous'

IMG['c_asie']='/_blob/a64fda35eb6e81ce7904bcb11d166c30'; ALT['c_asie']="Carte de l'Asie, atlas de 1886"
IMG['syl']='/_blob/e42ddd33ce4c41cbb9c427f31d876444'; ALT['syl']="Syllabes sans sens, comme celles qu'apprenait Ebbinghaus"
wrd=Th('Le mot','#A16207','#422006','#FEF9C3','#FEF08A','#FDE047','book-open')
def vframe(t,title,uid,inner,img=None,rot=3):
    ph=''
    if img: ph=f'<div style="position: absolute; left: 640px; top: 90px; width: 480px; height: 560px; transform: rotate(-6deg); border-radius: 36px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.14); background: {t.BACK}"><img src="{IMG[img]}" alt="{ALT[img]}" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>'
    body=f'''<div style="position: relative; width: 1080px; height: 1920px; overflow: hidden; background-color: {t.BG}; background-image: linear-gradient({t.LINE} 2px, transparent 2px), linear-gradient(90deg, {t.LINE} 2px, transparent 2px); background-size: 120px 120px; {F}; color: {t.INK}">
  <svg aria-hidden="true" width="1080" height="1920" viewBox="0 0 1080 1920" style="position: absolute; left: 0; top: 0"><path d="M -100 1760 C 300 1840, 700 1660, 1180 1740" fill="none" stroke="{t.A}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" opacity="0.7"/></svg>
  {ph}
  <div style="position: absolute; left: 170px; top: 340px; width: 780px; height: 1300px; background: {t.BACK}; border-radius: 56px; transform: rotate({rot}deg); box-shadow: 0 20px 50px rgba(0,0,0,0.08)"></div>
  <div style="position: absolute; left: 140px; top: 300px; width: 800px; height: 1300px; box-sizing: border-box; background: #FFFFFF; border-radius: 56px; box-shadow: 0 24px 60px rgba(0,0,0,0.12); padding: 150px 72px 90px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 44px; text-align: center">
{inner}
  </div>
  <svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Cortex, le saviez-vous" style="position: absolute; left: 456px; top: 216px"><defs><path id="arc{uid}" d="M84,84 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs><circle cx="84" cy="84" r="80" fill="{t.LINE}"/><text font-family="DM Sans, system-ui, sans-serif" font-weight="800" font-size="17" letter-spacing="3.2" fill="{t.INK}"><textPath href="#arc{uid}">CORTEX · LE SAVIEZ-VOUS · CORTEX · </textPath></text><rect x="62" y="62" width="44" height="44" rx="12" fill="{t.INK}"/><text x="84" y="94" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-weight="900" font-size="28" fill="{t.BG}">C</text></svg>
  <div style="position: absolute; left: 0; right: 0; top: 1800px; display: flex; justify-content: center; color: {t.INK}"><span style="position: relative; font-weight: 900; font-size: 56px; letter-spacing: -2.6px; line-height: 1">cortex<span style="position: absolute; right: -26px; top: -8px">{ic("star-four",22,t.INK)}</span></span></div>
</div>'''
    return page(title,body,FONTS).replace('"$preview":{"width":1080,"height":1350}','"$preview":{"width":1080,"height":1920}')
def vsave(name,t,frames):
    for i,(title,inner,img) in enumerate(frames):
        open(OUT+f'{name}-{i+1}.dc.html','w').write(vframe(t,title,f'{name}{i}',inner,img,(3,-3)[i%2]))
def big(t,h,size=84): return f'<h1 style="margin: 0; font-weight: 800; font-size: {size}px; line-height: 1; letter-spacing: -3.4px; text-wrap: balance">{h}</h1>'
def para(x,size=38): return f'<p style="margin: 0; font-weight: 500; font-size: {size}px; line-height: 1.35">{x}</p>'
def curve(t,reviews=False):
    if reviews:
        d="M60 40 C 120 170, 170 200, 230 210 L 230 60 C 300 150, 360 170, 430 175 L 430 50 C 500 110, 560 120, 640 122"
        dots=''.join(f'<circle cx="{x}" cy="{y}" r="10" fill="{t.A}"/>' for x,y in [(230,60),(430,50)])
    else:
        d="M60 40 C 110 200, 180 260, 300 285 S 520 300, 640 305"; dots=''
    labs=''.join(f'<text x="{x}" y="372" font-family="DM Sans, system-ui, sans-serif" font-size="26" font-weight="600" fill="#525252" text-anchor="middle">{l}</text>' for x,l in ([(60,'J1'),(230,'J2'),(430,'J7'),(640,'J30')] if reviews else [(60,'J1'),(230,'J2'),(430,'J7'),(640,'J30')]))
    lab='Courbe de l’oubli avec révisions' if reviews else 'Courbe de l’oubli'
    return f'<svg width="660" height="390" viewBox="0 0 680 390" role="img" aria-label="{lab}"><path d="M40 20 V 330 H 670" fill="none" stroke="#A3A3A3" stroke-width="3"/><path d="{d}" fill="none" stroke="{t.A}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>{dots}{labs}</svg>'
# Mardi : Reel courbe de l'oubli
vsave('S1-Mar',sci,[
 ('Reel, plan 1',chip(sci,'Sciences')+big(sci,"Demain, vous aurez oublié l'essentiel de ce post.",88)+para('Sauf si…',44),None),
 ('Reel, plan 2',chip(sci,'1885')+big(sci,'Hermann Ebbinghaus teste sa propre mémoire.',72)+para("Il apprend des listes de syllabes sans aucun sens, puis mesure ce qu'il en retient."),'syl'),
 ('Reel, plan 3',big(sci,"La courbe de l'oubli",72)+curve(sci)+para('Sans révision, on oublie très vite, surtout les premiers jours.'),None),
 ('Reel, plan 4',big(sci,'Le remède&nbsp;: réviser au bon moment',72)+curve(sci,True)+para("Chaque révision fait remonter la courbe, et l'oubli ralentit."),None),
 ('Reel, plan 5',chip(sci,'astuce')+big(sci,'Se tester plutôt que relire.',80)+para("Chercher la réponse dans sa tête ancre mieux que relire ses notes."),None),
 ('Reel, plan 6',big(sci,"On révise ensemble dimanche.",80)+para("Enregistrez ce post pour le retrouver.")+pill(sci,'Enregistrez · Abonnez-vous','bookmark-simple'),None)])
# Mercredi : stories quiz
def sq(k,country):
    return (f'Story, question {k}',chip(geo,f'quiz · question {k} sur 5')+big(geo,country,110)+para('Quelle est sa capitale&nbsp;?',40)+f'<div style="align-self: stretch; height: 300px; border-radius: 40px; border: 4px dashed {geo.LINE}; display: flex; align-items: center; justify-content: center; color: {geo.A}; font-weight: 700; font-size: 28px">Sticker quiz Instagram</div>',None)
vsave('S1-Story',geo,[sq(1,'Australie'),sq(2,'Canada'),sq(3,'Turquie'),sq(4,'Brésil'),sq(5,'Suisse'),
 ('Story, réponses',big(geo,'Les réponses sont dans le carrousel du jour.',72)+para('Combien en avez-vous trouvé&nbsp;?')+f'<div style="align-self: stretch; height: 200px; border-radius: 40px; border: 4px dashed {geo.LINE}; display: flex; align-items: center; justify-content: center; color: {geo.A}; font-weight: 700; font-size: 28px">Sticker lien vers le post</div>','c_monde')])
# Vendredi : Reel Russie
clock=lambda h,city: f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; flex: 1"><span style="font-weight: 900; font-size: 120px; letter-spacing: -6px; line-height: 1; color: {geo.A}">{h}</span><span style="font-weight: 700; font-size: 30px">{city}</span></div>'
vsave('S1-Ven',geo,[
 ('Reel, plan 1',f'<div style="display: flex; gap: 24px; align-self: stretch">{clock("8 h","Kaliningrad")}{clock("18 h","Kamtchatka")}</div>'+big(geo,'Même heure. Même pays.',76),None),
 ('Reel, plan 2',chip(geo,'Russie')+f'<span style="font-weight: 900; font-size: 260px; letter-spacing: -14px; line-height: 0.85; color: {geo.A}">11</span>'+big(geo,'fuseaux horaires',72),'c_asie'),
 ('Reel, plan 3',big(geo,'Pourquoi autant&nbsp;?',80)+para("D'ouest en est, la Russie s'étend sur près de 9&nbsp;000&nbsp;km. Entre ses deux extrémités, il y a 10 heures de décalage."),'c_asie'),
 ('Reel, plan 4',chip(geo,'le record')+big(geo,'La France fait mieux&nbsp;: 12 fuseaux.',76)+para("Grâce à ses territoires d'outre-mer, de la Polynésie à La Réunion."),None),
 ('Reel, plan 5',big(geo,'Une curiosité de carte chaque vendredi.',76)+pill(geo,'Abonnez-vous','arrow-up-right'),None)])
# Samedi : post statique
carousel('S1-Sam',wrd,None,[single(wrd,"« Réveillon » vient d'un verbe que vous utilisez tous les matins.",'réveiller',"Au sens ancien de veiller tard&nbsp;: le réveillon est le repas pris pendant la nuit de Noël.")])
print('ok')
