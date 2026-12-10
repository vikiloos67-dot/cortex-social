# Semaine 2 (15-19 déc. 2026) : jours libres uniquement (mar, mer, ven, sam).
# Lun 14, jeu 17 et dim 20 sont couverts par les publications S01 déjà programmées.
# Sur le modèle de varW1.py / vert_add.py / varBx3.py (charte Piste B, DM Sans).
import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900'
OUT='/home/claude/cortex-posts/project/'
PD='file:///home/claude/assets/pd/'
# Images du domaine public (GITenberg, raw.githubusercontent.com) :
#  The Story of the Heavens (R. Ball, 1886-1897, PG 27378), Astronomy for Amateurs (C. Flammarion, 1904, PG 25267),
#  Memoir of Jane Austen (J. E. Austen-Leigh, 1870, PG 17797), Pride and Prejudice (PG 42671), atlas de 1886 (déjà en dépôt).
IMG={'v_croissant':PD+'venus-croissant-1889.jpg','v_gravure':PD+'venus-gravure.jpg','v_phases':PD+'venus-phases.jpg',
     'l_photo':PD+'lune-photo-flammarion.jpg','l_carte':PD+'lune-carte-flammarion.jpg','c_australie':PD+'carte-australie-1886.jpg',
     'austen':PD+'austen-portrait.jpg','lectrice':PD+'lectrice-orgueil.jpg','c_monde':PD+'carte-monde-1886.jpg'}
ALT={'v_croissant':'Vénus en croissant, dessin de E. E. Barnard, 1889','v_gravure':'Gravure ancienne de Vénus en croissant',
     'v_phases':'Gravure ancienne des phases de Vénus autour du Soleil','l_photo':'Photographie ancienne de la pleine Lune',
     'l_carte':'Carte ancienne de la Lune','c_australie':"Carte de l'Australie, atlas de 1886",
     'austen':'Portrait gravé de Jane Austen','lectrice':"Gravure ancienne : une lectrice en robe d'époque",'c_monde':'Carte du monde, atlas de 1886'}
class Th:
    def __init__(s,name,A,INK,BG,LINE,BACK,icon): s.name,s.A,s.INK,s.BG,s.LINE,s.BACK,s.icon=name,A,INK,BG,LINE,BACK,icon
sci=Th('Sciences','#4F46E5','#1E1B4B','#E0E7FF','#C7D2FE','#A5B4FC','planet')
quiz=Th('Quiz · littérature','#DB2777','#500724','#FCE7F3','#FBCFE8','#F9A8D4','book-open')
geo=Th('Géographie &amp; Monde','#0284C7','#0C4A6E','#E0F2FE','#BAE6FD','#7DD3FC','globe-hemisphere-west')
wrd=Th('Le mot','#A16207','#422006','#FEF9C3','#FEF08A','#FDE047','book-open')
W=1080
def badge(t,uid,top=146):
    return f'''<svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Cortex, le saviez-vous" style="position: absolute; left: 456px; top: {top}px">
      <defs><path id="arc{uid}" d="M84,84 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs>
      <circle cx="84" cy="84" r="80" fill="{t.LINE}"/>
      <text font-family="DM Sans, system-ui, sans-serif" font-weight="800" font-size="17" letter-spacing="3.2" fill="{t.INK}"><textPath href="#arc{uid}">CORTEX · LE SAVIEZ-VOUS · CORTEX · </textPath></text>
      <rect x="62" y="62" width="44" height="44" rx="12" fill="{t.INK}"/>
      <text x="84" y="94" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-weight="900" font-size="28" fill="{t.BG}">C</text>
    </svg>'''
def pill(t,text,icon):
    return f'''<div style="display: flex; align-items: center">
        <span style="height: 84px; padding: 0 40px; border-radius: 999px; background: {t.LINE}; display: flex; align-items: center; font-weight: 600; font-size: 28px; white-space: nowrap">{text}</span>
        <span style="width: 84px; height: 84px; margin-left: 8px; border-radius: 999px; background: {t.INK}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic(icon,32)}</span>
      </div>'''
def chip(t,text): return f'<span style="display: inline-flex; align-items: center; gap: 10px; padding: 10px 22px; border-radius: 999px; background: {t.BG}; color: {t.A}; font-weight: 800; font-size: 24px; letter-spacing: 0.4px">{ic(t.icon,26)}{text}</span>'
def wordmark(c,top=1246,size=52):
    return f'<div style="position: absolute; left: 0; right: 0; top: {top}px; display: flex; justify-content: center; color: {c}"><span style="position: relative; font-weight: 900; font-size: {size}px; letter-spacing: -2.4px; line-height: 1">cortex<span style="position: absolute; right: -24px; top: -8px">{ic("star-four",20,c)}</span></span></div>'
def grid(t): return f'background-color: {t.BG}; background-image: linear-gradient({t.LINE} 2px, transparent 2px), linear-gradient(90deg, {t.LINE} 2px, transparent 2px); background-size: 120px 120px'
def thread(t,i):
    d="M -200 1250 C 300 1330, 700 1150, 1080 1220 S 1800 1310, 2160 1200 S 2800 1120, 3240 1240 S 4000 1320, 4400 1200 S 5200 1120, 5400 1240 S 6200 1320, 6500 1200 S 7300 1120, 7600 1240"
    return f'<svg aria-hidden="true" width="1080" height="1350" viewBox="{i*W} 0 1080 1350" style="position: absolute; left: 0; top: 0"><path d="{d}" fill="none" stroke="{t.A}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" opacity="0.7"/></svg>'
def panels_html(t,i,panels):
    out=''
    for (k,gx,y,w,h,rot,pos) in panels:
        lx=gx-i*W
        if lx+w< -200 or lx> W+200: continue
        out+=f'<div style="position: absolute; left: {lx}px; top: {y}px; width: {w}px; height: {h}px; transform: rotate({rot}deg); border-radius: 36px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.14); background: {t.BACK}"><img src="{IMG[k]}" alt="{ALT[k]}" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: {pos}"></div>'
    return out
# ---------- carrousel 1080x1350 ----------
def frame(t,title,uid,i,panels,inner,card_rot=4):
    body=f'''<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; {grid(t)}; {F}; color: {t.INK}">
  {thread(t,i)}
  {panels_html(t,i,panels)}
  <div style="position: absolute; left: 230px; top: 262px; width: 680px; height: 880px; background: {t.BACK}; border-radius: 48px; transform: rotate({card_rot}deg); box-shadow: 0 20px 50px rgba(0,0,0,0.08)"></div>
  <div style="position: absolute; left: 190px; top: 226px; width: 700px; height: 900px; box-sizing: border-box; background: #FFFFFF; border-radius: 48px; box-shadow: 0 24px 60px rgba(0,0,0,0.12); padding: 120px 64px 72px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px; text-align: center">
{inner}
  </div>
  {badge(t,uid)}
  {wordmark(t.INK)}
</div>'''
    return page(title,body,FONTS)
LAY=[(110,540,700,-6,'50% 40%'),(660,480,600,5,'50% 50%'),(90,470,580,-5,'50% 30%'),(620,500,640,6,'50% 60%'),(130,500,620,-4,'50% 40%'),(600,480,600,5,'50% 50%')]
def carousel(key,t,img,slides):
    n=len(slides)
    P=[(img[k%len(img)],(k+1)*1080-LAY[k%6][1]//2,LAY[k%6][0],LAY[k%6][1],LAY[k%6][2],LAY[k%6][3],LAY[k%6][4]) for k in range(n-1)] if img else []
    P=[p for p in P if p[0]]
    for i,(title,rot,inner) in enumerate(slides):
        open(OUT+f'{key}-{i+1}.dc.html','w').write(frame(t,title,f'{key}{i}',i,P,inner,rot))
def quiz_cover(t,h,p):
    return ('Couverture',4,f'''      {chip(t,t.name)}
      <h1 style="margin: 0; font-weight: 800; font-size: 64px; line-height: 0.98; letter-spacing: -2.6px; text-wrap: balance">{h}</h1>
      <p style="margin: 0; font-weight: 500; font-size: 30px; line-height: 1.35; max-width: 520px">{p}</p>
      {pill(t,'Glissez pour jouer','arrow-up-right')}''')
def quizbook(t,k,title,year,opts):
    o=''.join(f'<div style="display: flex; align-items: center; gap: 18px; height: 76px; padding: 0 26px; border-radius: 24px; border: 3px solid {t.BG}; text-align: left"><span style="flex-shrink: 0; width: 44px; height: 44px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 24px">{"ABC"[j]}</span><span style="font-weight: 700; font-size: 32px">{x}</span></div>' for j,x in enumerate(opts))
    return ('Question',(-3,4)[k%2],f'''      {chip(t,f'question {k} sur 5')}
      <div style="display: flex; flex-direction: column; align-items: center; gap: 10px">
        <h1 style="margin: 0; font-weight: 900; font-size: {76 if len(title)<20 else 62}px; line-height: 0.98; letter-spacing: -3px; text-wrap: balance">{title}</h1>
        <span style="font-weight: 600; font-size: 28px; color: {t.A}">publié en {year}</span>
      </div>
      <p style="margin: 0; font-weight: 600; font-size: 32px">Qui l'a écrit&nbsp;?</p>
      <div style="display: flex; flex-direction: column; gap: 12px; align-self: stretch">{o}</div>''')
def quiz_answers(t,items,note,cta):
    rows=''.join(f'<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 2px solid {t.BG}; text-align: left"><span style="font-weight: 600; font-size: 27px; font-style: italic">{a}</span><span style="font-weight: 800; font-size: 30px; color: {t.A}; white-space: nowrap">{b}</span></div>' for a,b in items)
    return ('Réponses',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 60px; line-height: 1; letter-spacing: -2.6px">Les réponses</h2>
      <div style="display: flex; flex-direction: column; align-self: stretch">{rows}</div>
      <p style="margin: 0; font-weight: 500; font-size: 24px; line-height: 1.35; color: #525252">{note}</p>
      {pill(t,cta,'chat-circle')}''')
def word_card(t,word,meaning,rows,foot):
    r=''.join(f'<div style="display: grid; grid-template-columns: 1fr 1fr 64px; align-items: center; padding: 8px 0; border-bottom: 2px solid {t.BG}; {"background: "+t.BG+"; border-radius: 16px; border-bottom: none; padding: 8px 14px; margin: 4px -14px 0" if hl else ""}"><span style="font-weight: {800 if hl else 600}; font-size: 28px; text-align: left">{a}</span><span style="font-weight: 500; font-size: 26px; font-style: italic; color: #525252; text-align: left">{b}</span><span style="font-weight: 900; font-size: 32px; color: {t.A}; text-align: right">{c}</span></div>' for a,b,c,hl in rows)
    return ('Post unique',4,f'''      {chip(t,t.name)}
      <div style="display: flex; flex-direction: column; align-items: center; gap: 6px">
        <span style="font-weight: 900; font-size: 92px; line-height: 0.95; letter-spacing: -4.4px; color: {t.A}">{word}</span>
        <span style="font-weight: 700; font-size: 34px; letter-spacing: -0.6px">{meaning}</span>
      </div>
      <div style="display: flex; flex-direction: column; align-self: stretch">{r}</div>
      <p style="margin: 0; font-weight: 500; font-size: 26px; line-height: 1.35">{foot}</p>''')
# ---------- vertical 1080x1920 (Reels, stories) ----------
def vframe(t,title,uid,inner,img=None,rot=3,imgpos='left: 640px; top: 90px; width: 480px; height: 560px; transform: rotate(-6deg)'):
    ph=''
    if img: ph=f'<div style="position: absolute; {imgpos}; border-radius: 36px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.14); background: {t.BACK}"><img src="{IMG[img]}" alt="{ALT[img]}" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>'
    body=f'''<div style="position: relative; width: 1080px; height: 1920px; overflow: hidden; {grid(t)}; {F}; color: {t.INK}">
  <svg aria-hidden="true" width="1080" height="1920" viewBox="0 0 1080 1920" style="position: absolute; left: 0; top: 0"><path d="M -100 1760 C 300 1840, 700 1660, 1180 1740" fill="none" stroke="{t.A}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round" opacity="0.7"/></svg>
  {ph}
  <div style="position: absolute; left: 170px; top: 340px; width: 780px; height: 1300px; background: {t.BACK}; border-radius: 56px; transform: rotate({rot}deg); box-shadow: 0 20px 50px rgba(0,0,0,0.08)"></div>
  <div style="position: absolute; left: 140px; top: 300px; width: 800px; height: 1300px; box-sizing: border-box; background: #FFFFFF; border-radius: 56px; box-shadow: 0 24px 60px rgba(0,0,0,0.12); padding: 150px 72px 90px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 44px; text-align: center">
{inner}
  </div>
  {badge(t,uid,216)}
  {wordmark(t.INK,1800,56)}
</div>'''
    return page(title,body,FONTS).replace('"$preview":{"width":1080,"height":1350}','"$preview":{"width":1080,"height":1920}')
IMGPOS=['left: 640px; top: 90px; width: 480px; height: 560px; transform: rotate(-6deg)','left: -60px; top: 70px; width: 460px; height: 520px; transform: rotate(5deg)','left: 620px; top: 1250px; width: 480px; height: 520px; transform: rotate(6deg)']
def vsave(name,t,frames):
    for i,f in enumerate(frames):
        title,inner,img=f[:3]; pos=IMGPOS[f[3]] if len(f)>3 else IMGPOS[0]
        open(OUT+f'{name}-{i+1}.dc.html','w').write(vframe(t,title,f'{name}{i}',inner,img,(3,-3)[i%2],pos))
def big(h,size=84): return f'<h1 style="margin: 0; font-weight: 800; font-size: {size}px; line-height: 1; letter-spacing: -3.4px; text-wrap: balance">{h}</h1>'
def para(x,size=38,c='inherit'): return f'<p style="margin: 0; font-weight: 500; font-size: {size}px; line-height: 1.35; color: {c}">{x}</p>'
def huge(t,x,size=220): return f'<span style="font-weight: 900; font-size: {size}px; letter-spacing: -{size//18}px; line-height: 0.85; color: {t.A}; white-space: nowrap">{x}</span>'
def timeline(t,steps):
    rows=''.join(f'<div style="display: flex; gap: 28px; align-items: flex-start; text-align: left"><div style="display: flex; flex-direction: column; align-items: center; align-self: stretch"><span style="width: 36px; height: 36px; border-radius: 999px; background: {t.A if j==len(steps)-1 else t.LINE}; flex-shrink: 0"></span>{"" if j==len(steps)-1 else f"<span style=\"flex: 1; width: 4px; background: {t.LINE}; margin-top: 6px\"></span>"}</div><div style="display: flex; flex-direction: column; gap: 6px; padding-bottom: 34px"><span style="font-weight: 800; font-size: 34px; color: {t.A}">{d}</span><span style="font-weight: 600; font-size: 34px; line-height: 1.25">{x}</span></div></div>' for j,(d,x) in enumerate(steps))
    return f'<div style="display: flex; flex-direction: column; align-self: stretch">{rows}</div>'
def bars(t,items):
    m=max(v for _,v,_ in items)
    rows=''.join(f'<div style="display: flex; flex-direction: column; gap: 12px; text-align: left"><div style="display: flex; justify-content: space-between; align-items: baseline"><span style="font-weight: 700; font-size: 34px">{a}</span><span style="font-weight: 900; font-size: 44px; color: {c}">{lab}</span></div><div style="height: 44px; border-radius: 999px; background: {t.BG}"><div style="width: {v/m*100:.1f}%; height: 100%; border-radius: 999px; background: {c}"></div></div></div>' for (a,v,lab),c in zip(items,[t.A,t.INK]))
    return f'<div style="display: flex; flex-direction: column; gap: 44px; align-self: stretch">{rows}</div>'
def disc(t,items):
    m=max(v for _,v,_ in items)
    cs=''.join(f'<div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 18px"><span style="display: block; width: {int(380*(v/m)**0.5)}px; height: {int(380*(v/m)**0.5)}px; border-radius: 999px; background: {c}"></span><span style="font-weight: 700; font-size: 30px">{a}</span><span style="font-weight: 900; font-size: 36px; color: {c}">{lab}</span></div>' for (a,v,lab),c in zip(items,[t.INK,t.A]))
    return f'<div style="display: flex; gap: 48px; align-items: flex-end; justify-content: center">{cs}</div>'
# ===================== Mardi 15 : Reel Sciences, Venera 7 =====================
vsave('S2-Mar',sci,[
 ('Reel, plan 1',chip(sci,'Sciences · 15 décembre 1970')+big('Une sonde a survécu 23 minutes sur Vénus.',90)+para('Et c\'était un exploit.',44,sci.A),'v_croissant'),
 ('Reel, plan 2',chip(sci,'au sol')+huge(sci,'475&nbsp;°C')+big('Assez pour faire fondre le plomb.',64),None),
 ('Reel, plan 3',chip(sci,'la pression')+huge(sci,'×&nbsp;90',240)+big("Comme si vous étiez à environ 900&nbsp;m sous la mer.",62),'v_gravure',2),
 ('Reel, plan 4',big('Venera 7, la sonde soviétique',68)+timeline(sci,[('17 août 1970','Lancement depuis Baïkonour'),('15 décembre 1970','Atterrissage sur Vénus'),('23 minutes','Un signal très faible, mais des mesures depuis le sol')]),None),
 ('Reel, plan 5',chip(sci,'une première')+big("Jamais un engin n'avait envoyé de données depuis le sol d'une autre planète.",66),'v_phases',1),
 ('Reel, plan 6',chip(sci,'idée reçue')+para('La planète la plus chaude est la plus proche du Soleil&nbsp;?',40,'#737373')+big("Non&nbsp;: c'est Vénus, sous son épaisse atmosphère de CO<sub>2</sub>.",66),None),
 ('Reel, plan 7',big('Une découverte scientifique chaque mardi.',80)+pill(sci,'Enregistrez · Abonnez-vous','bookmark-simple'),None)])
# ===================== Mercredi 16 : Quiz littérature (carrousel + stories) =====================
Q=[("Orgueil et Préjugés",1813,['Charlotte Brontë','Jane Austen','Mary Shelley'],'Jane Austen'),
   ("Les Hauts de Hurlevent",1847,['Charlotte Brontë','Anne Brontë','Emily Brontë'],'Emily Brontë'),
   ("Frankenstein",1818,['Mary Shelley','Percy Shelley','Lord Byron'],'Mary Shelley'),
   ("Le Rouge et le Noir",1830,['Balzac','Stendhal','Flaubert'],'Stendhal'),
   ("Moby Dick",1851,['Jack London','Mark Twain','Herman Melville'],'Herman Melville')]
carousel('S2-Mer',quiz,['austen','lectrice','austen','lectrice','austen','lectrice'],
 [quiz_cover(quiz,"5 romans célèbres. Le piège&nbsp;: on se trompe souvent d'auteur.","Notez vos réponses, la correction est à la fin.")]+
 [quizbook(quiz,k+1,a,y,o) for k,(a,y,o,_) in enumerate(Q)]+
 [quiz_answers(quiz,[(a,r) for a,_,_,r in Q],"Jane Austen est née le 16 décembre 1775, il y a 251 ans. Les trois sœurs Brontë ont toutes publié leur premier roman en 1847.",'Votre score en commentaire')])
def sq(k,title,year,opts):
    o=''.join(f'<span style="font-weight: 700; font-size: 34px; color: #525252">{"ABC"[j]}. {x}</span>' for j,x in enumerate(opts))
    return (f'Story, question {k}',chip(quiz,f'quiz · question {k} sur 5')+big(title,100 if len(title)<20 else 84)+para(f'publié en {year}',34,quiz.A)+para("Qui l'a écrit&nbsp;?",44)+f'<div style="align-self: stretch; height: 300px; border-radius: 40px; border: 4px dashed {quiz.LINE}; display: flex; align-items: center; justify-content: center; color: {quiz.A}; font-weight: 700; font-size: 28px">Sticker quiz Instagram</div>',None)
vsave('S2-Story',quiz,[sq(k+1,a,y,o) for k,(a,y,o,_) in enumerate(Q)]+[
 ('Story, réponses',big('Les réponses sont dans le carrousel du jour.',72)+para('Combien en avez-vous trouvé&nbsp;?')+f'<div style="align-self: stretch; height: 200px; border-radius: 40px; border: 4px dashed {quiz.LINE}; display: flex; align-items: center; justify-content: center; color: {quiz.A}; font-weight: 700; font-size: 28px">Sticker lien vers le post</div>','austen')])
# ===================== Vendredi 18 : Reel Géographie, Australie et Lune =====================
vsave('S2-Ven',geo,[
 ('Reel, plan 1',chip(geo,'Géographie')+big("L'Australie est plus large que la Lune.",100)+para('Oui, vraiment.',44,geo.A),'l_photo'),
 ('Reel, plan 2',big("D'ouest en est",72)+bars(geo,[("l'Australie",4000,'≈&nbsp;4&nbsp;000&nbsp;km'),('le diamètre de la Lune',3474,'3&nbsp;474&nbsp;km')])+para("De la côte ouest à la côte est, l'Australie dépasse la Lune d'environ 500&nbsp;km.",34,'#525252'),'c_australie',2),
 ('Reel, plan 3',chip(geo,'mais attention')+big('En surface, la Lune gagne largement.',76)+disc(geo,[('Australie',7.7,'7,7 M km²'),('Lune',37.9,'38 M km²')]),None),
 ('Reel, plan 4',huge(geo,'×&nbsp;5',240)+big("La Lune est une sphère&nbsp;: sa surface vaut près de 5 fois celle de l'Australie.",60),'l_carte',1),
 ('Reel, plan 5',big('Une curiosité de carte chaque vendredi.',80)+pill(geo,'Abonnez-vous','arrow-up-right'),None)])
# ===================== Samedi 19 : Le mot, Décembre =====================
carousel('S2-Sam',wrd,None,[word_card(wrd,'décembre','veut dire «&nbsp;dixième&nbsp;»',[
 ('septembre','septem',7,False),('octobre','octo',8,False),('novembre','novem',9,False),('décembre','decem',10,True)],
 "Le plus ancien calendrier romain commençait en mars. Janvier et février ont été ajoutés plus tard.")])
print('ok')
