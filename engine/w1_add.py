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
carousel('S1-Lun',his,'pole',[
 cover(his,"Il y a 115 ans, un Norvégien battait les Britanniques au pôle Sud… de 34 jours.","L'histoire d'une course dans le froid extrême."),
 number(his,'1911',"Le 14 décembre, Roald Amundsen et 4 compagnons plantent le drapeau norvégien au pôle Sud."),
 pair(his,'Amundsen','chiens de traîneau et skis','Scott','poneys, moteurs et traction à la main',"Le choix des chiens a fait la différence."),
 text(his,'Une tente pour Scott',"Amundsen laisse au pôle une tente, baptisée Polheim, avec une lettre pour Scott. Les Britanniques la découvrent le 17 janvier 1912, 34 jours plus tard. Aucun d'eux ne survivra au voyage du retour."),
 recap(his,["14 décembre 1911&nbsp;: Amundsen atteint le pôle Sud","Scott arrive 34 jours plus tard","Les chiens ont fait la différence"],CTA)])
carousel('S1-Mer',geo,'carte',[
 cover(geo,"5 capitales. Si vous en trouvez 4, vous êtes au-dessus de la moyenne.","Notez vos réponses, la correction est à la fin."),
 quizq(geo,1,'Australie',['Sydney','Canberra','Melbourne']),
 quizq(geo,2,'Canada',['Toronto','Montréal','Ottawa']),
 quizq(geo,3,'Turquie',['Ankara','Istanbul','Izmir']),
 quizq(geo,4,'Brésil',['Rio de Janeiro','São Paulo','Brasília']),
 quizq(geo,5,'Suisse',['Zurich','Berne','Genève']),
 answers(geo,[('Australie','Canberra'),('Canada','Ottawa'),('Turquie','Ankara'),('Brésil','Brasília'),('Suisse','Berne')],"Berne est la «&nbsp;ville fédérale&nbsp;»&nbsp;: la Suisse n'a pas de capitale officielle.",'Votre score en commentaire')])
carousel('S1-Jeu',mus,'partition',[
 cover(mus,"Personne ne connaît la date de naissance exacte de Beethoven.","On ne connaît que celle de son baptême."),
 number(mus,'1770',"Ludwig van Beethoven est baptisé à Bonn le 17 décembre."),
 text(mus,'Pourquoi on fête le 16&nbsp;?',"À l'époque, on baptisait souvent les enfants le lendemain de leur naissance. Le 16 décembre est donc la date la plus probable, sans preuve écrite. Beethoven lui-même s'est longtemps cru plus jeune de deux ans."),
 recap(mus,["Seul le baptême est daté&nbsp;: 17 décembre 1770","Sa naissance, probablement la veille","Beethoven se croyait plus jeune"],CTA)])
carousel('S1-Dim',rev,None,[
 cover(rev,"Vous vous souvenez de ces 5 choses apprises cette semaine&nbsp;?","Testez-vous&nbsp;: c'est comme ça qu'on retient."),
 flash(his,1,"En quelle année Amundsen atteint-il le pôle Sud&nbsp;?"),
 flash(sci,2,"Comment s'appelle la courbe qui montre à quelle vitesse on oublie&nbsp;?"),
 flash(geo,3,"Quelle est la capitale de l'Australie&nbsp;?"),
 flash(mus,4,"Que sait-on vraiment de la naissance de Beethoven&nbsp;?"),
 flash(geo,5,"Combien de fuseaux horaires compte la Russie&nbsp;?"),
 flash_answers(rev,[(his,'1911, le 14 décembre'),(sci,"La courbe de l'oubli d'Ebbinghaus"),(geo,'Canberra'),(mus,'Seulement son baptême&nbsp;: 17 décembre 1770'),(geo,'11 fuseaux horaires')],'Enregistrez pour réviser')])
print('ok')
