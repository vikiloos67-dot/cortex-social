# Semaine 3 (21-27 déc. 2026) : semaine complète.
# Sur le modèle de varW1.py / vert_add.py / varBx3.py (charte Piste B, DM Sans) ; helpers repris de varW2.py.
import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900'
OUT='/home/claude/cortex-posts/project/'
PD='file:///home/claude/assets/pd/'
# Images du domaine public (GITenberg, raw.githubusercontent.com) :
#  Rude Stone Monuments (J. Fergusson, 1872, PG 54620) : Newgrange ; Astronomy for Amateurs (C. Flammarion, 1904, PG 25267) ;
#  'Twas the Night before Christmas (ill. Jessie Willcox Smith, 1912, PG 17135) ; Through Arctic Lapland (C. J. Cutcliffe Hyne, 1898, PG 45862) ;
#  Tyrol and its People (C. Holland, 1909, PG 40889) ; A Smaller Dictionary of Greek and Roman Antiquities (W. Smith, PG 65909).
IMG={k:PD+v for k,v in {'ng_tertre':'newgrange-tertre.jpg','ng_plan':'newgrange-plan.jpg','ng_triskele':'newgrange-triskele.jpg','ng_spirales':'newgrange-spirales.jpg',
 't_espace':'terre-espace-flammarion.jpg','t_orbite':'terre-orbite-saisons.jpg','t_incl':'terre-inclinaison.jpg','soleil':'soleil-photo-flammarion.jpg',
 'n_chaussettes':'noel-chaussettes-1912.jpg','n_rennes':'noel-rennes-toit-1912.jpg','n_nicolas':'noel-saint-nicolas-1912.jpg','n_cheminee':'noel-cheminee-1912.jpg',
 'l_rennes':'laponie-rennes-1898.jpg','l_carte':'laponie-carte-1898.jpg','salzbourg':'salzbourg-1909.jpg','tyrol':'tyrol-hiver-1909.jpg',
 'r_denier':'rome-denier.jpg','r_lampe':'rome-lampe-huile.jpg','r_banquet':'rome-banquet.jpg'}.items()}
ALT={'ng_tertre':'Le tertre de Newgrange, gravure de 1872','ng_plan':'Plan et coupe de Newgrange, gravure de 1872','ng_triskele':'Triple spirale gravée à Newgrange, relevé de 1872',
 'ng_spirales':'Spirales et zigzags gravés à Newgrange, relevé de 1872','t_espace':"La Terre dans l'espace, gravure de 1904",'t_orbite':'La Terre autour du Soleil au fil des mois, gravure de 1904',
 't_incl':"Schéma de l'inclinaison de la Terre face aux rayons du Soleil, 1904",'soleil':'Photographie ancienne du Soleil','n_chaussettes':'Chaussettes suspendues à une cheminée, illustration de 1912',
 'n_rennes':'Traîneau et rennes sur un toit enneigé, illustration de 1912','n_nicolas':'Saint Nicolas et sa hotte de jouets, illustration de 1912','n_cheminee':'Saint Nicolas remplit les chaussettes, illustration de 1912',
 'l_rennes':'Campement et troupeau de rennes en Laponie, gravure de 1898','l_carte':'Carte de la Laponie, 1898','salzbourg':'Salzbourg et sa forteresse, photographie de 1909',
 'tyrol':'Vallée enneigée du Tyrol, illustration de 1909','r_denier':"Denier romain, gravure d'après une pièce antique",'r_lampe':"Lampe à huile romaine, gravure d'après l'antique",'r_banquet':"Banquet romain, d'après un manuscrit antique"}
class Th:
    def __init__(s,name,A,INK,BG,LINE,BACK,icon): s.name,s.A,s.INK,s.BG,s.LINE,s.BACK,s.icon=name,A,INK,BG,LINE,BACK,icon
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
his=Th('Histoire','#DC2626','#7F1D1D','#FEE2E2','#FECACA','#FCA5A5','hourglass-high')
sci=Th('Sciences','#4F46E5','#1E1B4B','#E0E7FF','#C7D2FE','#A5B4FC','planet')
noel=Th('Quiz · Noël dans le monde','#059669','#064E3B','#D1FAE5','#A7F3D0','#6EE7B7','gift')
mus=Th('Arts &amp; littérature','#DB2777','#500724','#FCE7F3','#FBCFE8','#F9A8D4','music-notes')
geo=Th('Géographie &amp; Monde','#0284C7','#0C4A6E','#E0F2FE','#BAE6FD','#7DD3FC','globe-hemisphere-west')
wrd=Th('Le mot','#A16207','#422006','#FEF9C3','#FEF08A','#FDE047','book-open')
rev=Th('Révision du dimanche','#171717','#171717','#F5F5F5','#E5E5E5','#D4D4D4','cards')
CTA='Enregistrez · Abonnez-vous'
# ---------- carrousel : variante qui gère le post unique avec image ----------
def carousel3(key,t,img,slides):
    n=len(slides)
    if n==1: P=[(img,760,70,460,560,-6,'50% 50%')] if img else []
    else: P=[p for p in [(img[k%len(img)],(k+1)*1080-LAY[k%6][1]//2,LAY[k%6][0],LAY[k%6][1],LAY[k%6][2],LAY[k%6][3],LAY[k%6][4]) for k in range(n-1)] if p[0]]
    for i,(title,rot,inner) in enumerate(slides):
        open(OUT+f'{key}-{i+1}.dc.html','w').write(frame(t,title,f'{key}{i}',i,P,inner,rot))
# ---------- types de slides (repris de varW1, variés) ----------
def cover(t,h,p,cta='Glissez pour la suite'):
    fs=72 if len(h)<60 else (62 if len(h)<85 else 54)
    return ('Couverture',4,f'''      {chip(t,t.name)}
      <h1 style="margin: 0; font-weight: 800; font-size: {fs}px; line-height: 0.98; letter-spacing: -{fs/26:.1f}px; text-wrap: balance">{h}</h1>
      <p style="margin: 0; font-weight: 500; font-size: 30px; line-height: 1.35; max-width: 520px">{p}</p>
      {pill(t,cta,'arrow-up-right')}''')
def number(t,num,txt,lab='le repère',size=170):
    return ('Grand chiffre',-3,f'''      {chip(t,lab)}
      <span style="font-weight: 900; font-size: {size}px; line-height: 0.85; letter-spacing: -{size//20}px; color: {t.A}; white-space: nowrap">{num}</span>
      <p style="margin: 0; font-weight: 600; font-size: 38px; line-height: 1.22; letter-spacing: -0.8px; max-width: 540px">{txt}</p>''')
def versus(t,a_lab,a_big,b_lab,b_big,foot,sep='vs'):
    big=lambda x: f'<span style="font-weight: 800; font-size: 58px; line-height: 0.98; letter-spacing: -2.4px; text-wrap: balance">{x}</span>'
    lab=lambda x: f'<span style="font-weight: 700; font-size: 26px; color: {t.A}; text-transform: uppercase; letter-spacing: 1.2px">{x}</span>'
    return ('Comparaison',4,f'''      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(a_lab)}{big(a_big)}</div>
      <span style="display: flex; align-items: center; justify-content: center; width: 84px; height: 84px; border-radius: 999px; background: {t.BG}; color: {t.A}; font-weight: 900; font-size: 32px">{sep}</span>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 12px">{lab(b_lab)}{big(b_big)}</div>
      <p style="margin: 0; font-weight: 500; font-size: 28px; line-height: 1.35; max-width: 520px; color: #525252">{foot}</p>''')
def text(t,h,p,lab='en détail'):
    return ('Explication',-3,f'''      {chip(t,lab)}
      <h2 style="margin: 0; font-weight: 800; font-size: 56px; line-height: 1; letter-spacing: -2.2px; text-wrap: balance">{h}</h2>
      <p style="margin: 0; font-weight: 500; font-size: 31px; line-height: 1.4; text-align: left">{p}</p>''')
def dates(t,h,steps):
    rows=''.join(f'<div style="display: flex; gap: 24px; align-items: flex-start; text-align: left"><div style="display: flex; flex-direction: column; align-items: center; align-self: stretch"><span style="width: 30px; height: 30px; border-radius: 999px; background: {t.A if j==len(steps)-1 else t.LINE}; flex-shrink: 0"></span>{"" if j==len(steps)-1 else f"<span style=\"flex: 1; width: 4px; background: {t.LINE}; margin-top: 6px\"></span>"}</div><div style="display: flex; flex-direction: column; gap: 4px; padding-bottom: 22px"><span style="font-weight: 800; font-size: 28px; color: {t.A}">{d}</span><span style="font-weight: 600; font-size: 30px; line-height: 1.2">{x}</span></div></div>' for j,(d,x) in enumerate(steps))
    return ('Chronologie',4,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 58px; line-height: 1; letter-spacing: -2.4px">{h}</h2>
      <div style="display: flex; flex-direction: column; align-self: stretch">{rows}</div>''')
def quote(t,q,author):
    return ('Citation',-3,f'''      <span aria-hidden="true" style="font-weight: 900; font-size: 160px; line-height: 0.6; color: {t.A}; margin-top: 40px">«</span>
      <p style="margin: 0; font-weight: 700; font-size: 66px; line-height: 1.02; letter-spacing: -2.6px; font-style: italic">{q}</p>
      <span style="font-weight: 600; font-size: 28px; line-height: 1.3; color: {t.A}; max-width: 520px">{author}</span>''')
def myth(t,a,b):
    return ('Idée reçue',4,f'''      {chip(t,'idée reçue')}
      <p style="margin: 0; font-weight: 600; font-size: 40px; line-height: 1.2; letter-spacing: -1px; color: #737373">{a}</p>
      <span aria-hidden="true" style="width: 120px; height: 4px; border-radius: 4px; background: {t.LINE}"></span>
      <p style="margin: 0; font-weight: 800; font-size: 52px; line-height: 1.05; letter-spacing: -2px">{b}</p>''')
def recap(t,items,cta=CTA):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 20px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 60px; height: 60px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center">{ic("check",30)}</span><span style="font-weight: 700; font-size: 32px; line-height: 1.15; letter-spacing: -0.8px">{x}</span></div>' for x in items)
    return ('À retenir',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 72px; line-height: 1; letter-spacing: -3px">À retenir</h2>
      <div style="display: flex; flex-direction: column; gap: 24px; align-self: stretch">{rows}</div>
      {pill(t,cta,'bookmark-simple')}''')
def qq(t,k,q,opts):
    o=''.join(f'<div style="display: flex; align-items: center; gap: 18px; height: 74px; padding: 0 26px; border-radius: 24px; border: 3px solid {t.BG}; text-align: left"><span style="flex-shrink: 0; width: 44px; height: 44px; border-radius: 999px; background: {t.BG}; color: {t.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 24px">{"ABC"[j]}</span><span style="font-weight: 700; font-size: 32px">{x}</span></div>' for j,x in enumerate(opts))
    fs=58 if len(q)<55 else 50
    return ('Question',(-3,4)[k%2],f'''      {chip(t,f'question {k} sur 5')}
      <h1 style="margin: 0; font-weight: 800; font-size: {fs}px; line-height: 1.02; letter-spacing: -2px; text-wrap: balance">{q}</h1>
      <div style="display: flex; flex-direction: column; gap: 12px; align-self: stretch">{o}</div>''')
def qanswers(t,items,note,cta):
    rows=''.join(f'<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 2px solid {t.BG}; text-align: left"><span style="font-weight: 600; font-size: 26px">{a}</span><span style="font-weight: 800; font-size: 30px; color: {t.A}; white-space: nowrap">{b}</span></div>' for a,b in items)
    return ('Réponses',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 60px; line-height: 1; letter-spacing: -2.6px">Les réponses</h2>
      <div style="display: flex; flex-direction: column; align-self: stretch">{rows}</div>
      <p style="margin: 0; font-weight: 500; font-size: 23px; line-height: 1.35; color: #525252">{note}</p>
      {pill(t,cta,'chat-circle')}''')
def flash(tt,k,q):
    return ('Flashcard',(-3,4)[k%2],f'''      {chip(tt,f'carte {k} · '+tt.name.split(' · ')[0])}
      <span aria-hidden="true" style="width: 110px; height: 110px; border-radius: 999px; background: {tt.BG}; color: {tt.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 66px">?</span>
      <p style="margin: 0; font-weight: 800; font-size: {52 if len(q)<70 else 44}px; line-height: 1.08; letter-spacing: -1.8px; text-wrap: balance">{q}</p>
      <span style="font-weight: 500; font-size: 26px; color: #737373">Répondez dans votre tête, la réponse est à la fin.</span>''')
def flash_answers(t,items,cta):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 18px; text-align: left"><span aria-hidden="true" style="flex-shrink: 0; width: 54px; height: 54px; border-radius: 999px; background: {tt.BG}; color: {tt.A}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 26px">{i+1}</span><span style="font-weight: 700; font-size: 29px; line-height: 1.15; letter-spacing: -0.6px">{a}</span></div>' for i,(tt,a) in enumerate(items))
    return ('Réponses',3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 62px; line-height: 1; letter-spacing: -2.6px">Les réponses</h2>
      <div style="display: flex; flex-direction: column; gap: 20px; align-self: stretch">{rows}</div>
      {pill(t,cta,'bookmark-simple')}''')
def word_chain(t,word,meaning,steps,foot):
    r=''
    for j,(a,b) in enumerate(steps):
        last=j==len(steps)-1
        r+=f'<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding: 6px 18px; border-radius: 18px; background: {t.BG if word in a else "transparent"}"><span style="font-weight: 800; font-size: 32px; {"font-style: italic; " if j<2 else ""}color: {t.A if word in a else t.INK}">{a}</span><span style="font-weight: 500; font-size: 25px; color: #525252; text-align: right">{b}</span></div>'
        if not last: r+=f'<span aria-hidden="true" style="display: block; align-self: center; height: 26px; color: {t.A}; font-size: 24px; line-height: 26px">↓</span>'
    return ('Post unique',4,f'''      {chip(t,t.name)}
      <div style="display: flex; flex-direction: column; align-items: center; gap: 6px">
        <span style="font-weight: 900; font-size: 96px; line-height: 0.95; letter-spacing: -4.4px; color: {t.A}">{word}</span>
        <span style="font-weight: 700; font-size: 32px; letter-spacing: -0.6px">{meaning}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 2px; align-self: stretch; text-align: left; font-size: 30px; font-weight: 800">{r}</div>
      <p style="margin: 0; font-weight: 500; font-size: 25px; line-height: 1.35">{foot}</p>''')
def sticker(t,h,label): return f'<div style="align-self: stretch; height: {h}px; border-radius: 40px; border: 4px dashed {t.LINE}; display: flex; align-items: center; justify-content: center; color: {t.A}; font-weight: 700; font-size: 28px">{label}</div>'
def address(t,lines):
    l=''.join(f'<span style="font-weight: {800 if j==0 else 600}; font-size: {44 if j==0 else 40}px; line-height: 1.25">{x}</span>' for j,x in enumerate(lines))
    return f'<div style="align-self: stretch; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 40px 48px; border-radius: 32px; background: {t.BG}; border-left: 12px solid {t.A}; text-align: left">{l}</div>'

# ===================== Lundi 21 : Histoire, Newgrange =====================
carousel3('S3-Lun',his,['ng_tertre','ng_plan','ng_triskele','ng_spirales','ng_tertre'],[
 cover(his,"Ce tombeau est plus vieux que les pyramides, et le soleil n'y entre qu'au solstice d'hiver.","Newgrange, en Irlande. Et le solstice, c'est aujourd'hui."),
 number(his,'−3200',"Vers 3200 av. J.-C., des agriculteurs du Néolithique élèvent le tertre de Newgrange, près de la Boyne, en Irlande.",'av. J.-C.'),
 versus(his,'Newgrange','vers 3200 av. J.-C.','la grande pyramide de Gizeh','vers 2560 av. J.-C.',"Plus de 600 ans d'avance. Le grand cercle de pierres de Stonehenge est lui aussi plus récent."),
 text(his,'Une fenêtre pour le soleil levant',"Au-dessus de l'entrée, une petite ouverture laisse passer le soleil levant autour du 21 décembre. Un rayon remonte alors le couloir de 19 mètres et illumine la chambre, au cœur du tertre, pendant environ 17 minutes.",'le solstice'),
 dates(his,'Les dates clés',[('vers 3200 av. J.-C.','Construction du tertre'),('1699',"Redécouverte de l'entrée"),('21 décembre 1967',"L'archéologue Michael O'Kelly voit le rayon entrer"),('1993','Inscription au patrimoine mondial')]),
 recap(his,["Newgrange date d'environ 3200 av. J.-C.","Plus ancien que les pyramides de Gizeh","Le soleil n'y entre qu'autour du solstice d'hiver"])])

# ===================== Mardi 22 : Reel Sciences, la Terre au plus près du Soleil =====================
vsave('S3-Mar',sci,[
 ('Reel, plan 1',chip(sci,'Sciences · le paradoxe')+big('Dans 12 jours, la Terre sera au plus près du Soleil.',88)+para('Alors pourquoi fait-il si froid&nbsp;?',44,sci.A),'soleil'),
 ('Reel, plan 2',big('Distance Terre-Soleil',68)+bars(sci,[('début juillet',152.1,'152,1 M km'),('début janvier',147.1,'147,1 M km')])+para("Environ 5 millions de km d'écart&nbsp;: à peine 3&nbsp;%.",36,'#525252'),'t_orbite',2),
 ('Reel, plan 3',chip(sci,'la vraie raison')+huge(sci,'23,4°',230)+big("L'axe de la Terre est penché.",72),'t_incl',1),
 ('Reel, plan 4',big("En décembre, l'hémisphère Nord est incliné à l'opposé du Soleil.",68)+para('Les rayons arrivent de biais et les journées sont courtes&nbsp;: il fait froid.',40,'#525252'),None),
 ('Reel, plan 5',chip(sci,'la preuve')+big("Au même moment, c'est l'été en Australie.",80)+para('Même distance au Soleil, saisons inverses.',40,sci.A),'t_espace'),
 ('Reel, plan 6',big('À noter',68)+timeline(sci,[('21 décembre',"Solstice d'hiver, la nuit la plus longue"),('3 janvier','La Terre au plus près du Soleil'),('début juillet','La Terre au plus loin, en plein été')]),None),
 ('Reel, plan 7',big('Une découverte scientifique chaque mardi.',80)+pill(sci,CTA,'bookmark-simple'),None)])

# ===================== Mercredi 23 : Quiz Noël dans le monde (carrousel + stories) =====================
Q=[("Dans quel pays mange&#8209;t&#8209;on du poulet frit à Noël&nbsp;?",['Japon','Corée du Sud','États-Unis'],'Japon','Poulet frit à Noël'),
   ("Où une bûche «&nbsp;fait&nbsp;» des cadeaux quand on la frappe&nbsp;?",['Catalogne','Portugal','Grèce'],'Catalogne','La bûche à cadeaux'),
   ("Combien de lutins de Noël rendent visite aux enfants islandais&nbsp;?",['3','9','13'],'13','Lutins islandais'),
   ("En Italie, qui apporte des cadeaux la nuit du 5 au 6 janvier&nbsp;?",['La Befana','Sinterklaas','Le Père Fouettard'],'La Befana','Cadeaux du 6 janvier'),
   ("D'où vient Krampus, le monstre qui accompagne saint Nicolas&nbsp;?",['Des Alpes','De Scandinavie',"D'Écosse"],'Des Alpes','Krampus')]
carousel3('S3-Mer',noel,['n_chaussettes','n_rennes','l_rennes','n_nicolas','tyrol','n_cheminee'],
 [cover(noel,"5 traditions de Noël. Si vous en trouvez 4, vous êtes incollable.","Du Japon à l'Islande. Notez vos réponses, la correction est à la fin.",'Glissez pour jouer')]+
 [qq(noel,k+1,q,o) for k,(q,o,_,_) in enumerate(Q)]+
 [qanswers(noel,[(l,r) for _,_,r,l in Q],"Au Japon, la tradition est née d'une campagne publicitaire de 1974. En Islande, les 13 lutins arrivent un par un, à partir du 12 décembre.",'Votre score en commentaire')])
def sq(k,q,opts):
    o=''.join(f'<span style="font-weight: 700; font-size: 34px; color: #525252">{"ABC"[j]}. {x}</span>' for j,x in enumerate(opts))
    return (f'Story, question {k}',chip(noel,f'quiz · question {k} sur 5')+big(q,72)+f'<div style="display: flex; flex-direction: column; gap: 10px">{o}</div>'+sticker(noel,300,'Sticker quiz Instagram'),None)
vsave('S3-Story',noel,[sq(k+1,q,o) for k,(q,o,_,_) in enumerate(Q)]+[
 ('Story, réponses',big('Les réponses sont dans le carrousel de ce soir.',72)+para('Combien en avez-vous trouvé&nbsp;?')+sticker(noel,200,'Sticker lien vers le post'),'n_nicolas')])

# ===================== Jeudi 24 : Arts, « Douce nuit » =====================
carousel3('S3-Jeu',mus,['salzbourg','tyrol','salzbourg','tyrol'],[
 cover(mus,"Le chant de Noël le plus célèbre a été joué pour la première fois… à la guitare.","Il y a 208 ans, le soir du 24 décembre."),
 versus(mus,'le texte','Joseph Mohr, jeune prêtre','la musique','Franz Xaver Gruber, instituteur',"Mohr écrit le poème en 1816. Deux ans plus tard, il demande une mélodie à Gruber.",'+'),
 quote(mus,"Stille Nacht, heilige Nacht","Première fois chantée à l'église Saint-Nicolas d'Oberndorf, près de Salzbourg, le 24 décembre 1818"),
 myth(mus,"On raconte que des souris avaient rongé l'orgue.","C'est une légende. L'orgue était peut-être en panne, mais rien ne le prouve."),
 recap(mus,["24 décembre 1818, à Oberndorf, en Autriche","Texte de Mohr, musique de Gruber","Première version&nbsp;: deux voix et une guitare"])])

# ===================== Vendredi 25 : Reel Géographie, l'adresse du Père Noël =====================
vsave('S3-Ven',geo,[
 ('Reel, plan 1',chip(geo,'Géographie · 25 décembre')+big('Le Père Noël a une adresse officielle.',96)+para('Et elle est sur le cercle polaire.',44,geo.A),'n_nicolas'),
 ('Reel, plan 2',big('Écrivez-lui ici',72)+address(geo,['Père Noël','Tähtikuja 1','96930 Arctic Circle','Finlande'])+para("Son bureau de poste officiel, en Laponie finlandaise.",34,'#525252'),'l_carte',2),
 ('Reel, plan 3',chip(geo,'le cercle polaire')+huge(geo,'66°33′',200)+big('Il traverse la commune de Rovaniemi, «&nbsp;ville officielle du Père Noël&nbsp;».',60),None),
 ('Reel, plan 4',chip(geo,'depuis 1985')+big('Son bureau de poste reçoit des lettres de près de 200 pays.',74),'l_rennes',1),
 ('Reel, plan 5',chip(geo,'selon la tradition finlandaise')+big("Il habite Korvatunturi, une montagne en forme d'oreille.",70)+para("Pour mieux entendre les vœux des enfants.",40,geo.A),None),
 ('Reel, plan 6',big('Une curiosité de carte chaque vendredi.',80)+pill(geo,'Abonnez-vous','arrow-up-right'),None)])

# ===================== Samedi 26 : Le mot, étrennes =====================
carousel3('S3-Sam',wrd,'r_lampe',[word_chain(wrd,'étrennes','les cadeaux du jour de l\'An',[
 ('Strenia','déesse romaine'),('strena','présent de bon augure'),('étrennes','cadeaux du 1<sup>er</sup> janvier'),('étrenner','utiliser pour la première fois')],
 "Le 1<sup>er</sup> janvier, les Romains s'offraient des branches cueillies dans le bois sacré de Strenia, puis des figues, du miel et des pièces.")])

# ===================== Dimanche 27 : Révision =====================
carousel3('S3-Dim',rev,['ng_spirales','t_incl','n_cheminee','salzbourg','l_carte',None],[
 cover(rev,"Test&nbsp;: combien de ces 5 réponses vous reviennent&nbsp;?","Les 5 notions de la semaine. Se tester, c'est comme ça qu'on retient.",'Glissez pour réviser'),
 flash(his,1,"De quand date le tombeau de Newgrange, en Irlande&nbsp;?"),
 flash(sci,2,"Pourquoi fait-il froid en janvier, alors que la Terre est au plus près du Soleil&nbsp;?"),
 flash(noel,3,"Que mange&#8209;t&#8209;on traditionnellement à Noël au Japon&nbsp;?"),
 flash(mus,4,"Avec quel instrument «&nbsp;Douce nuit&nbsp;» a&#8209;t&#8209;il été joué pour la première fois&nbsp;?"),
 flash(geo,5,"Quelle ville finlandaise est la «&nbsp;ville officielle&nbsp;» du Père Noël&nbsp;?"),
 flash_answers(rev,[(his,'Vers 3200 av. J.-C., avant les pyramides'),(sci,"L'axe de la Terre est penché de 23,4°"),(noel,'Du poulet frit'),(mus,'Une guitare'),(geo,'Rovaniemi, en Laponie')],'Enregistrez pour réviser')])
print('ok')
