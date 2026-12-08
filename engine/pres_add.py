IMG['vermeer']='/_blob/6ec4ce8d84df446718e2f2401adf09bf'; ALT['vermeer']='La Jeune Fille à la perle, Vermeer'
def cover_brand(t):
    cols=['#DC2626','#EA580C','#CA8A04','#16A34A','#0284C7','#4F46E5']
    word=''.join(f'<span style="color: {c}">{l}</span>' for l,c in zip('cortex',cols))
    return ('Couverture',4,f'''      <span style="position: relative; font-weight: 900; font-size: 132px; letter-spacing: -6px; line-height: 1">{word}<span style="position: absolute; right: -52px; top: -14px">{ic("star-four",46,"#C026D3")}</span></span>
      <h1 style="margin: 0; font-weight: 800; font-size: 64px; line-height: 1; letter-spacing: -2.6px; text-wrap: balance">Une connaissance par jour. Et la garder.</h1>
      <p style="margin: 0; font-weight: 500; font-size: 30px; line-height: 1.35; max-width: 480px">Bienvenue&nbsp;! Voici comment fonctionne ce compte.</p>
      {pill(t,'Glissez pour la suite','arrow-up-right')}''')
def agenda(t,h,rows):
    r=''.join(f'<div style="display: flex; align-items: center; gap: 18px; text-align: left"><span style="width: 150px; flex-shrink: 0; font-weight: 600; font-size: 26px; color: #525252">{d}</span><span style="display: inline-flex; align-items: center; gap: 10px; padding: 8px 18px; border-radius: 999px; background: {th.BG}; color: {th.A}; font-weight: 800; font-size: 25px">{ic(th.icon,24)}{lab}</span></div>' for d,lab,th in rows)
    return ('Programme',-3,f'''      <h2 style="margin: 0; font-weight: 800; font-size: 58px; line-height: 1; letter-spacing: -2.4px">{h}</h2>
      <div style="display: flex; flex-direction: column; gap: 16px; align-self: stretch">{r}</div>''')
soc=Th('Société','#EA580C','#7C2D12','#FFEDD5','#FED7AA','#FDBA74','question')
wrd=Th('Le mot','#A16207','#422006','#FEF9C3','#FEF08A','#FDE047','book-open')
carousel('S0-Presentation',rev,['c_monde','b_portrait','a_iceberg','vermeer','c_australie'],[
 cover_brand(rev),
 text(rev,'Le principe',"Chaque jour, une idée de culture générale&nbsp;: un fait, une date, une œuvre, un mot. Expliquée simplement, en quelques slides, avec ce qu'il faut retenir à la fin."),
 agenda(rev,'Une semaine ici',[('Lundi','Histoire',his),('Mardi','Sciences',sci),('Mercredi','Quiz',soc),('Jeudi','Arts &amp; littérature',mus),('Vendredi','Géographie',geo),('Samedi','Le mot',wrd),('Dimanche','Révision',rev)]),
 text(rev,'Apprendre, puis retenir',"Sans révision, on oublie vite ce qu'on vient d'apprendre. Alors chaque dimanche, on reprend les notions de la semaine en flashcards. Vous vous testez, et elles restent."),
 myth(rev,"On croit qu'il faut des heures pour se cultiver.","Quelques minutes par jour suffisent pour commencer."),
 recap(rev,["Abonnez-vous pour la connaissance du jour","Enregistrez les posts pour les revoir","Répondez aux quiz en commentaire"],'Abonnez-vous')])
print('ok')
