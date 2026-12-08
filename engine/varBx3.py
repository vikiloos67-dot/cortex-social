import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900'
OUT='/home/claude/cortex-posts/project/'
IMG={'bug':'/_blob/b9273a3f7d0a602c4ab0e4df27684d69','ok':'/_blob/c870a67a7d796d5ab5dec1daea4189f3','cuivre':'/_blob/68838381c80da9e5b91b3fcf3f6ae725','globules':'/_blob/eb3ed9905e51fd014f29dcdebad70353','lune':'/_blob/a2a73d6b0207161f4b6c47fa54027dfc','alveoles':'/_blob/1c7b2071c4d6b9db6ac8db4fca1230dc','marbre':'/_blob/3fbd6b6ce9e7e562c00fdd9076ecdd73','pellicule':'/_blob/9f68f6b4ac99054878ebcda7a3ad5473'}
ALT={'bug':'Cahier de bord avec une mite collée','ok':'Page de journal de 1839 avec O.K.','cuivre':'Plaque de monnaie en cuivre suédoise','globules':'Globules rouges','lune':'La Lune','alveoles':"Alvéoles de cire d'une ruche",'marbre':'Le mot philosophie gravé en grec dans le marbre','pellicule':'Pellicule de film ancien'}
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
      <h1 style="margin: 0; font-weight: 800; font-size: 72px; line-height: 0.98; letter-spacing: -3px; text-wrap: balance">{h}</h1>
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
def recap(t,items):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 20px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 64px; height: 64px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center">{ic("check",32)}</span><span style="font-weight: 700; font-size: 34px; line-height: 1.15; letter-spacing: -0.8px">{x}</span></div>' for x in items)
    return ('À retenir',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 76px; line-height: 1; letter-spacing: -3.2px">À retenir</h2>
      <div style="display: flex; flex-direction: column; gap: 26px; align-self: stretch">{rows}</div>
      {pill(t,'Enregistrez pour le retenir','bookmark-simple')}''')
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
    if n==1: P=[(img,760,80,480,620,-6,'50% 50%')]
    else: P=[(img,(k+1)*1080-LAY[k%5][1]//2,LAY[k%5][0],LAY[k%5][1],LAY[k%5][2],LAY[k%5][3],LAY[k%5][4]) for k in range(n-1)]
    for i,(title,rot,inner) in enumerate(slides):
        open(OUT+f'B-{key}-{i+1}.dc.html','w').write(frame(t,title,f'{key}{i}',i,n,P,inner,rot))
tec=Th('Technologie & IA','#0891B2','#164E63','#CFFAFE','#A5F3FC','#67E8F9','cpu')
lit=Th('Littérature & Langues','#A16207','#422006','#FEF9C3','#FEF08A','#FDE047','book-open')
eco=Th('Économie & Finance','#059669','#064E3B','#D1FAE5','#A7F3D0','#6EE7B7','coins')
san=Th('Santé & Corps','#E11D48','#4C0519','#FFE4E6','#FECDD3','#FDA4AF','heartbeat')
geo=Th('Géographie & Monde','#0284C7','#0C4A6E','#E0F2FE','#BAE6FD','#7DD3FC','globe-hemisphere-west')
carousel('Tech',tec,'bug',[
 cover(tec,"Le premier « bug » informatique était un vrai insecte.","Une histoire de 1947, et d'un papillon de nuit."),
 number(tec,'1947',"Une mite se coince dans un relais de l'ordinateur Harvard Mark II."),
 text(tec,"Ce qui s'est passé","Les opérateurs retirent l'insecte et le collent dans le cahier de bord, avec une note amusée. Ce carnet est aujourd'hui conservé à la Smithsonian, à Washington."),
 quote(tec,"First actual case of bug being found.","Cahier de bord du Harvard Mark II, 9 septembre 1947"),
 myth(tec,"On croit que le mot « bug » est né ce jour-là.","Les ingénieurs l'employaient déjà au XIX<sup>e</sup> siècle, Edison compris."),
 recap(tec,["En 1947, une mite bloque le Harvard Mark II","Elle finit collée dans le cahier de bord","Le mot « bug » existait déjà avant"])])
carousel('Litt',lit,'ok',[
 cover(lit,"« OK » est né d'une blague de journaliste.","En 1839, à Boston."),
 pair(lit,'la blague','« oll korrect », mal écrit exprès',"l'abréviation",'O.K.',"La mode des abréviations farfelues a disparu. « OK », lui, est resté.")])
carousel('Eco',eco,'cuivre',[
 cover(eco,"Le premier billet de banque d'Europe est suédois.","Et il est né à cause de pièces trop lourdes."),
 number(eco,'1661',"La Stockholms Banco émet les premiers billets de banque européens."),
 text(eco,"Pourquoi la Suède&nbsp;?","La monnaie suédoise était en cuivre. Certaines pièces étaient de grandes plaques qui pouvaient peser près de 20 kg. Un papier promettant leur valeur était bien plus pratique."),
 myth(eco,"On croit que le billet est une invention européenne.","La Chine utilisait déjà la monnaie papier au XI<sup>e</sup> siècle."),
 recap(eco,["1661&nbsp;: premiers billets européens, en Suède","Les pièces de cuivre étaient trop lourdes","La Chine avait déjà du papier-monnaie"])])
carousel('Sante',san,'globules',[
 single(san,"Chaque seconde, votre corps fabrique environ",'2 millions',"de globules rouges, dans la moelle osseuse.")])
carousel('Geo',geo,'lune',[
 cover(geo,"L'Australie est plus large que la Lune.","Oui, vraiment."),
 pair(geo,"l'Australie, d'est en ouest",'≈ 4 000 km','la Lune, son diamètre','3 474 km',"Mais la Lune reste bien plus grande en surface&nbsp;: c'est une sphère."),
 recap(geo,["L'Australie mesure environ 4 000 km de large","La Lune fait 3 474 km de diamètre","En surface, la Lune gagne largement"])])
print('ok')
