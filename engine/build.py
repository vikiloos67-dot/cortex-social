import re
B='/home/claude/ph/node_modules/@phosphor-icons/core/assets/fill/'
def ic(n,sz,color='currentColor'):
    d=re.search(r'<path d="([^"]+)"',open(B+n+'-fill.svg').read()).group(1)
    return f'<svg width="{sz}" height="{sz}" viewBox="0 0 256 256" fill="{color}" aria-hidden="true" style="flex-shrink: 0"><path d="{d}"/></svg>'
HEAD='''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;800;900&display=swap">
<style>
body{{margin:0}}
a{{color:inherit}}a:hover{{opacity:.8}}
</style>
</helmet>
'''
TAIL='''</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1080,"height":1350}}'>
class Component extends DCLogic {
  renderVals() {
    return {};
  }
}
</script>
</body>
</html>
'''
F="font-family: 'Inter Tight', system-ui, sans-serif"
def grain(gid,op=0.14):
    return f'<svg width="1080" height="1350" aria-hidden="true" style="position: absolute; inset: 0; opacity: {op}; pointer-events: none; mix-blend-mode: overlay"><filter id="{gid}"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#{gid})"/></svg>'
def top(theme,fg):
    return f'''<div style="position: relative; display: flex; justify-content: space-between; align-items: center; color: {fg}">
    <span style="{F}; font-weight: 600; font-size: 40px; letter-spacing: -1.2px; line-height: 1">Cortex</span>
    <span style="{F}; font-weight: 600; font-size: 26px; letter-spacing: -0.3px">{theme}</span>
  </div>'''
def bottom(rubric,fg):
    return f'''<div style="position: relative; margin-top: auto; display: flex; justify-content: space-between; align-items: center; color: {fg}; {F}; font-weight: 500; font-size: 24px">
    <span>{rubric}</span>
    <span style="display: flex; align-items: center; gap: 10px">{ic('bookmark-simple',24)}Enregistrez pour le retenir</span>
  </div>'''
def root(bg,fg,extra=''):
    return f'<div style="position: relative; overflow: hidden; width: 1080px; height: 1350px; box-sizing: border-box; padding: 64px 72px; background: {bg}; color: {fg}; {F}; display: flex; flex-direction: column; gap: 48px{extra}">'
def sticker(text,bg,fg,rot,extra=''):
    return f'<span style="display: inline-flex; align-items: center; padding: 14px 28px; border-radius: 999px; background: {bg}; color: {fg}; {F}; font-weight: 800; font-size: 26px; letter-spacing: 0.4px; text-transform: uppercase; transform: rotate({rot}deg); white-space: nowrap{extra}">{text}</span>'
def slot(label,h,border,fg,radius='999px'):
    return f'<div style="height: {h}px; border-radius: {radius}; border: 3px dashed {border}; display: flex; align-items: center; justify-content: center; gap: 14px; color: {fg}; font-size: 24px; font-weight: 600; text-align: center; padding: 0 32px">{ic("image",30)}{label}</div>'
out={}

# 1 Histoire — rouge
bg,fg,dark,soft='#DC2626','#FEF2F2','#7F1D1D','#FECACA'
out['Main.dc.html']=HEAD.format(title='Histoire, Cléopâtre')+root(bg,fg)+grain('g1')+top('Histoire',fg)+f'''
  <div style="position: relative; display: flex; flex-direction: column; gap: 28px">
    <h1 style="margin: 0; font-weight: 900; font-size: 118px; line-height: 0.92; letter-spacing: -5px; text-wrap: balance">Cléopâtre est plus proche de l'iPhone que des pyramides.</h1>
    <div style="display: flex">{sticker("Et de loin",soft,dark,-5)}</div>
  </div>
  <div style="position: relative; margin-top: auto; border-top: 3px solid {fg}; padding-top: 28px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px">
    <div style="display: flex; flex-direction: column; gap: 6px"><span style="font-weight: 900; font-size: 84px; letter-spacing: -3.5px; line-height: 1">2560</span><span style="font-size: 24px; font-weight: 500; line-height: 1.3">av. J.-C.<br>Pyramide de Khéops</span></div>
    <div style="display: flex; flex-direction: column; gap: 6px"><span style="font-weight: 900; font-size: 84px; letter-spacing: -3.5px; line-height: 1">30</span><span style="font-size: 24px; font-weight: 500; line-height: 1.3">av. J.-C.<br>Mort de Cléopâtre</span></div>
    <div style="display: flex; flex-direction: column; gap: 6px"><span style="font-weight: 900; font-size: 84px; letter-spacing: -3.5px; line-height: 1">2007</span><span style="font-size: 24px; font-weight: 500; line-height: 1.3">apr. J.-C.<br>Premier iPhone</span></div>
  </div>
'''+bottom('Le fait du jour',fg).replace('margin-top: auto; ','')+'\n</div>\n'+TAIL

# 2 Sciences — indigo nuit
bg,fg,acc='#1E1B4B','#E0E7FF','#A5B4FC'
out['Note-du-jour.dc.html']=HEAD.format(title='Sciences, Vénus')+root(bg,fg)+f'''
  <div aria-hidden="true" style="position: absolute; right: -260px; top: -200px; width: 720px; height: 720px; border-radius: 999px; background: #312E81"></div>
  <div aria-hidden="true" style="position: absolute; right: -140px; top: -80px; width: 480px; height: 480px; border-radius: 999px; background: #4338CA"></div>
'''+grain('g2',0.12)+top('Sciences',fg)+f'''
  <h1 style="position: relative; margin: 48px 0 0; font-weight: 900; font-size: 104px; line-height: 0.94; letter-spacing: -4.4px; max-width: 820px; text-wrap: balance">Sur Vénus, un jour dure plus qu'une année.</h1>
  <div style="position: relative; margin-top: auto; display: flex; flex-direction: column">
    <div style="display: flex; align-items: baseline; gap: 32px; border-top: 3px solid {fg}; padding: 20px 0 12px">
      <span style="font-weight: 900; font-size: 200px; letter-spacing: -10px; line-height: 0.9; color: {acc}">243</span>
      <span style="font-size: 30px; font-weight: 500; line-height: 1.3">jours pour tourner<br>une fois sur elle-même</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 32px; border-top: 3px solid {fg}; padding: 20px 0 0">
      <span style="font-weight: 900; font-size: 200px; letter-spacing: -10px; line-height: 0.9">225</span>
      <span style="font-size: 30px; font-weight: 500; line-height: 1.3">jours pour faire<br>le tour du Soleil</span>
    </div>
  </div>
'''+bottom('Le fait du jour',fg).replace('margin-top: auto; ','')+'\n</div>\n'+TAIL

# 3 Société — orange, quiz
bg,fg,dark='#FFEDD5','#C2410C','#7C2D12'
ans=[('A','Bologne'),('B','Oxford'),('C','Al-Quaraouiyine'),('D','La Sorbonne')]
cells=''.join(f'<div style="display: flex; align-items: center; gap: 18px"><span style="width: 64px; height: 64px; border-radius: 999px; border: 3px solid {dark}; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 30px; flex-shrink: 0">{l}</span><span style="font-weight: 800; font-size: 38px; letter-spacing: -1.2px; line-height: 1.05">{n}</span></div>' for l,n in ans)
out['Quiz-du-jour.dc.html']=HEAD.format(title='Société, le quiz')+root(bg,dark)+grain('g3',0.18)+top('Société',dark)+f'''
  <div style="position: relative; margin-top: auto; display: flex; flex-direction: column; align-items: center; gap: 36px; text-align: center">
    {sticker("Le quiz du jour",'#EA580C','#FFF7ED',-4)}
    <h1 style="margin: 0; font-weight: 900; font-size: 112px; line-height: 0.92; letter-spacing: -5px; color: {fg}; text-wrap: balance">Quelle est la plus vieille université encore ouverte&nbsp;?</h1>
  </div>
  <div style="position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 32px; padding-top: 12px">
    {cells}
  </div>
'''+bottom('Réponse demain, en story',dark)+'\n</div>\n'+TAIL

# 4 Arts — fuchsia profond
bg,fg,acc='#701A75','#FAE8FF','#F0ABFC'
arrow=ic('arrow-right',44,acc)
out['Connexions.dc.html']=HEAD.format(title='Arts, le bleu de Vermeer')+root(bg,fg)+grain('g4',0.14)+top('Arts &amp; Design',fg)+f'''
  <h1 style="position: relative; margin: 0; font-weight: 900; font-size: 116px; line-height: 0.92; letter-spacing: -5px; text-wrap: balance">Le bleu de Vermeer venait d'Afghanistan.</h1>
  <div style="position: relative">{slot("Photo : La Jeune Fille à la perle, détail du turban (domaine public)",200,acc,acc)}</div>
  <div style="position: relative; display: flex; flex-direction: column; gap: 20px">
    <div style="display: flex; align-items: center; gap: 18px; flex-wrap: wrap; color: {acc}; font-weight: 800; font-size: 50px; letter-spacing: -1.8px">Afghanistan{arrow}Venise{arrow}Delft</div>
    <p style="margin: 0; font-size: 30px; font-weight: 500; line-height: 1.35; max-width: 860px">Son outremer était broyé à partir de lapis-lazuli, une pierre extraite en Afghanistan. Il valait parfois plus cher que l'or.</p>
  </div>
'''+bottom('Connexions',fg)+'\n</div>\n'+TAIL

# 5 Littérature & Langues — jaune
bg,fg,acc='#FEF9C3','#422006','#A16207'
out['Mot-du-jour.dc.html']=HEAD.format(title='Langues, le mot école')+root(bg,fg)+grain('g5',0.2)+top('Littérature &amp; Langues',fg)+f'''
  <div style="position: relative; margin-top: auto; display: flex; flex-direction: column; gap: 8px">
    <p style="margin: 0; font-weight: 800; font-size: 64px; line-height: 1.02; letter-spacing: -2.4px; max-width: 900px; text-wrap: balance">Le mot « école » vient du grec <span style="color: {acc}">skholè</span>, qui voulait dire&hellip;</p>
    <div style="position: relative; display: flex; align-items: flex-end">
      <span style="font-weight: 900; font-size: 300px; line-height: 0.86; letter-spacing: -16px; color: {acc}; margin-left: -12px">loisir.</span>
    </div>
    <div style="display: flex; justify-content: flex-end; margin-top: -10px">{sticker("Oui, vraiment",'#CA8A04','#FEFCE8',6)}</div>
  </div>
  <p style="position: relative; margin: 0; font-size: 28px; font-weight: 500; line-height: 1.4; max-width: 820px">Chez les Grecs, le temps libre était celui qu'on consacrait à apprendre et à débattre.</p>
'''+bottom('Le mot du jour',fg)+'\n</div>\n'+TAIL

# 6 Géographie — bloc de couleur
dark,light,acc='#0C4A6E','#E0F2FE','#0284C7'
out['Chiffre-du-jour.dc.html']=HEAD.format(title='Géographie, la Russie')+f'''<div style="position: relative; overflow: hidden; width: 1080px; height: 1350px; background: {light}; color: #082F49; {F}; display: grid; grid-template-columns: 440px minmax(0, 1fr)">
'''+grain('g6',0.16)+f'''
  <div style="position: relative; background: {dark}; color: {light}; padding: 64px 0 64px 56px; display: flex; flex-direction: column; overflow: hidden">
    <span style="{F}; font-weight: 600; font-size: 40px; letter-spacing: -1.2px; line-height: 1">Cortex</span>
    <span style="margin-top: auto; font-weight: 900; font-size: 560px; line-height: 0.8; letter-spacing: -40px; margin-left: -20px">11</span>
  </div>
  <div style="position: relative; padding: 64px 72px 64px 56px; display: flex; flex-direction: column; gap: 40px">
    <span style="align-self: flex-end; font-weight: 600; font-size: 26px; letter-spacing: -0.3px">Géographie &amp; Monde</span>
    <h1 style="margin: 48px 0 0; font-weight: 900; font-size: 84px; line-height: 0.95; letter-spacing: -3.4px; text-wrap: balance">fuseaux horaires pour un seul pays : la Russie.</h1>
    <div style="display: flex; flex-direction: column; gap: 22px; border-top: 3px solid #082F49; padding-top: 28px">
      <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px"><span style="font-weight: 800; font-size: 36px; letter-spacing: -1px">Kaliningrad</span><span style="font-weight: 600; font-size: 28px; color: #075985">UTC+2</span></div>
      <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px"><span style="font-weight: 800; font-size: 36px; letter-spacing: -1px">Kamtchatka</span><span style="font-weight: 600; font-size: 28px; color: #075985">UTC+12</span></div>
    </div>
    {sticker("10 heures d'écart",acc,'#F0F9FF',-4,'; align-self: flex-start')}
    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px; font-weight: 500; font-size: 24px"><span>Le chiffre du jour</span><span style="display: flex; align-items: center; gap: 10px">{ic('bookmark-simple',24)}Enregistrez pour le retenir</span></div>
  </div>
</div>
'''+TAIL
import os
for k,v in out.items():
    open('/home/claude/cortex-posts/project/'+k,'w').write(v)
print({k:len(v) for k,v in out.items()})
