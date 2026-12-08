import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900'
OUT='/home/claude/cortex-posts/project/'
IMG={'alveoles':'/_blob/1c7b2071c4d6b9db6ac8db4fca1230dc','marbre':'/_blob/3fbd6b6ce9e7e562c00fdd9076ecdd73','pellicule':'/_blob/9f68f6b4ac99054878ebcda7a3ad5473'}
ALT={'alveoles':"Alvéoles de cire d'une ruche",'marbre':'Le mot philosophie gravé en grec dans le marbre','pellicule':'Pellicule de film ancien'}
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
def carousel(key,t,img,slides):
    # panels in global coordinates, centred on each cut between slides
    P=[(img,1080-280,120,560,720,-6,'30% 40%'),(img,2160-250,640,500,640,5,'70% 60%'),(img,3240-240,90,480,600,-5,'50% 20%')]
    n=len(slides)
    for i,(title,rot,inner) in enumerate(slides):
        open(OUT+f'B-{key}-{i+1}.dc.html','w').write(frame(t,title,f'{key}{i}',i,n,P,inner,rot))
nat=Th('Nature & Environnement','#16A34A','#14532D','#DCFCE7','#BBF7D0','#86EFAC','plant')
phi=Th('Philosophie','#9333EA','#3B0764','#F3E8FF','#E9D5FF','#D8B4FE','lightbulb')
cin=Th('Cinéma & Musique','#DB2777','#500724','#FCE7F3','#FBCFE8','#F9A8D4','film-strip')
carousel('Nature',nat,'alveoles',[cover(nat,"Les abeilles dansent pour s'indiquer le chemin.","Et leur danse est une vraie carte."),pair(nat,"l'angle de la danse","la direction, par rapport au soleil","sa durée","la distance des fleurs","Les ouvrières qui observent savent où voler."),number(nat,'1973',"Karl von Frisch reçoit le prix Nobel pour avoir décodé cette danse."),recap(nat,["Les abeilles communiquent en dansant","L'angle indique la direction","La durée indique la distance"])])
carousel('Philo',phi,'marbre',[cover(phi,"« Philosophie » veut dire « amour de la sagesse ».","Le mot vient du grec ancien."),pair(phi,'philo','aimer','sophia','la sagesse',"Le philosophe n'est pas un sage&nbsp;: il cherche à le devenir."),quote(phi,"Une vie sans examen ne vaut pas d'être vécue.","Socrate, d'après Platon (Apologie)"),recap(phi,["« Philo » signifie aimer","« Sophia » signifie la sagesse","Pour Socrate, il faut examiner sa vie"])])
carousel('Cinema',cin,'pellicule',[cover(cin,"Le plus vieux film connu dure à peine 2 secondes.","Et il a été tourné à Leeds."),number(cin,'1888',"Louis Le Prince filme quelques personnes qui marchent dans un jardin."),myth(cin,"On pense souvent que le cinéma naît avec les frères Lumière, en 1895.","Le Prince filmait déjà 7 ans plus tôt."),recap(cin,["Le plus vieux film connu date de 1888","Il dure environ 2 secondes","Les Lumière ont popularisé la projection en salle"])])
print('ok')
