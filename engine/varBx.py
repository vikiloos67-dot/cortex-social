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
def frame(t,title,uid,photos,inner,card_rot=4):
    body=f'''<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background-color: {t.BG}; background-image: linear-gradient({t.LINE} 2px, transparent 2px), linear-gradient(90deg, {t.LINE} 2px, transparent 2px); background-size: 120px 120px; {F}; color: {t.INK}">
  {photos}
  <div style="position: absolute; left: 230px; top: 262px; width: 680px; height: 880px; background: {t.BACK}; border-radius: 48px; transform: rotate({card_rot}deg); box-shadow: 0 20px 50px rgba(0,0,0,0.08)"></div>
  <div style="position: absolute; left: 190px; top: 226px; width: 700px; height: 900px; box-sizing: border-box; background: #FFFFFF; border-radius: 48px; box-shadow: 0 24px 60px rgba(0,0,0,0.12); padding: 120px 64px 72px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 36px; text-align: center">
{inner}
  </div>
  {badge(t,uid)}
</div>'''
    return page(title,body,FONTS)
def cover(t,uid,h,p,img):
    ph=photo(t,img,'right: -90px; top: 70px; width: 470px; height: 640px; transform: rotate(-7deg)')
    return frame(t,'Couverture',uid,ph,f'''      {chip(t,t.name)}
      <h1 style="margin: 0; font-weight: 800; font-size: 72px; line-height: 0.98; letter-spacing: -3px; text-wrap: balance">{h}</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.35; max-width: 500px">{p}</p>
      {pill(t,'Glissez pour la suite','arrow-up-right')}''')
def pair(t,uid,a_lab,a_big,b_lab,b_big,img,foot):
    ph=photo(t,img,'left: -120px; top: 330px; width: 380px; height: 760px; transform: rotate(5deg)')
    big=lambda x,c: f'<span style="font-weight: 800; font-size: 66px; line-height: 0.95; letter-spacing: -2.8px; color: {c}; text-wrap: balance">{x}</span>'
    lab=lambda x: f'<span style="font-weight: 600; font-size: 28px; color: {t.A}; text-transform: uppercase; letter-spacing: 1.2px">{x}</span>'
    return frame(t,'Deux idées',uid,ph,f'''      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(a_lab)}{big(a_big,t.INK)}</div>
      <span style="font-weight: 500; font-size: 56px; line-height: 1; color: {t.A}">+</span>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(b_lab)}{big(b_big,t.INK)}</div>
      <p style="margin: 8px 0 0; font-weight: 500; font-size: 28px; line-height: 1.35; max-width: 500px; color: #525252">{foot}</p>''',-4)
def number(t,uid,num,text,img):
    ph=photo(t,img,'right: -110px; top: 760px; width: 400px; height: 520px; transform: rotate(-6deg)')
    return frame(t,'Grand chiffre',uid,ph,f'''      {chip(t,'le repère')}
      <span style="font-weight: 900; font-size: 190px; line-height: 0.85; letter-spacing: -10px; color: {t.A}">{num}</span>
      <p style="margin: 0; font-weight: 600; font-size: 40px; line-height: 1.2; letter-spacing: -1px; max-width: 540px">{text}</p>''')
def quote(t,uid,q,author,img):
    ph=photo(t,img,'left: -80px; top: 90px; width: 420px; height: 560px; transform: rotate(-6deg)')
    return frame(t,'Citation',uid,ph,f'''      <span aria-hidden="true" style="font-weight: 900; font-size: 160px; line-height: 0.6; color: {t.A}; margin-top: 40px">«</span>
      <p style="margin: 0; font-weight: 700; font-size: 58px; line-height: 1.05; letter-spacing: -2.2px">{q}</p>
      <span style="font-weight: 600; font-size: 28px; color: {t.A}">{author}</span>''',-3)
def myth(t,uid,a,b,img):
    ph=photo(t,img,'left: -100px; top: 120px; width: 380px; height: 520px; transform: rotate(-6deg)')
    return frame(t,'Idée reçue',uid,ph,f'''      {chip(t,'idée reçue')}
      <p style="margin: 0; font-weight: 600; font-size: 40px; line-height: 1.2; letter-spacing: -1px; color: #737373">{a}</p>
      <span aria-hidden="true" style="width: 120px; height: 4px; border-radius: 4px; background: {t.LINE}"></span>
      <p style="margin: 0; font-weight: 800; font-size: 56px; line-height: 1.05; letter-spacing: -2.2px">{b}</p>''')
def recap(t,uid,items):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 20px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 64px; height: 64px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center">{ic("check",32)}</span><span style="font-weight: 700; font-size: 34px; line-height: 1.15; letter-spacing: -0.8px">{x}</span></div>' for x in items)
    return frame(t,'À retenir',uid,'',f'''      <h2 style="margin: 0; font-weight: 800; font-size: 76px; line-height: 1; letter-spacing: -3.2px">À retenir</h2>
      <div style="display: flex; flex-direction: column; gap: 26px; align-self: stretch">{rows}</div>
      {pill(t,'Enregistrez pour le retenir','bookmark-simple')}''',3)
nat=Th('Nature & Environnement','#16A34A','#14532D','#DCFCE7','#BBF7D0','#86EFAC','plant')
phi=Th('Philosophie','#9333EA','#3B0764','#F3E8FF','#E9D5FF','#D8B4FE','lightbulb')
cin=Th('Cinéma & Musique','#DB2777','#500724','#FCE7F3','#FBCFE8','#F9A8D4','film-strip')
S={}
S['B-Nature-1']=cover(nat,'n1',"Les abeilles dansent pour s'indiquer le chemin.","Et leur danse est une vraie carte.",'alveoles')
S['B-Nature-2']=pair(nat,'n2',"l'angle de la danse","la direction, par rapport au soleil","sa durée","la distance des fleurs",'alveoles',"Les ouvrières qui observent savent où voler.")
S['B-Nature-3']=number(nat,'n3','1973',"Karl von Frisch reçoit le prix Nobel pour avoir décodé cette danse.",'alveoles')
S['B-Nature-4']=recap(nat,'n4',["Les abeilles communiquent en dansant","L'angle indique la direction","La durée indique la distance"])
S['B-Philo-1']=cover(phi,'p1',"« Philosophie » veut dire « amour de la sagesse ».","Le mot vient du grec ancien.",'marbre')
S['B-Philo-2']=pair(phi,'p2','philo','aimer','sophia','la sagesse','marbre',"Le philosophe n'est pas un sage&nbsp;: il cherche à le devenir.")
S['B-Philo-3']=quote(phi,'p3',"Une vie sans examen ne vaut pas d'être vécue.",'Socrate, d\'après Platon (Apologie)','marbre')
S['B-Philo-4']=recap(phi,'p4',["« Philo » signifie aimer","« Sophia » signifie la sagesse","Pour Socrate, il faut examiner sa vie"])
S['B-Cinema-1']=cover(cin,'c1',"Le plus vieux film connu dure à peine 2 secondes.","Et il a été tourné à Leeds.",'pellicule')
S['B-Cinema-2']=number(cin,'c2','1888',"Louis Le Prince filme quelques personnes qui marchent dans un jardin.",'pellicule')
S['B-Cinema-3']=myth(cin,'c3',"On pense souvent que le cinéma naît avec les frères Lumière, en 1895.","Le Prince filmait déjà 7 ans plus tôt.",'pellicule')
S['B-Cinema-4']=recap(cin,'c4',["Le plus vieux film connu date de 1888","Il dure environ 2 secondes","Les Lumière ont popularisé la projection en salle"])
for k,v in S.items(): open(OUT+k+'.dc.html','w').write(v)
print(list(S))
