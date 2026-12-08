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
