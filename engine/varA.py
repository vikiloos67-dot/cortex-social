import sys; sys.path.insert(0,'/home/claude/gen')
from common import *
# Variation A: dossier à onglets, Histoire (rouge)
BG='#450A0A'; CARD='#FFF7F7'; INK='#7F1D1D'; SOFT='#FECACA'; ACC='#DC2626'
TABS=['Le fait','Les dates','Le calcul']
def tabs(active):
    out=''
    for i,t in enumerate(TABS):
        on=i==active
        bg=CARD if on else SOFT
        sh='' if on else 'box-shadow: inset 14px 0 18px -12px rgba(69,10,10,0.35); '
        out+=f'<div style="height: 260px; width: 92px; margin-left: {-2 if on else 0}px; background: {bg}; {sh}border-radius: 0 40px 40px 0; display: flex; align-items: center; justify-content: center"><span style="writing-mode: vertical-rl; {F}; font-weight: 800; font-size: 24px; letter-spacing: 1.5px; text-transform: uppercase; color: {INK}">{t}</span></div>'
    return out
def slide(active,inner,title):
    body=f'''<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background-color: {BG}; background-image: linear-gradient(rgba(254,226,226,0.09) 2px, transparent 2px), linear-gradient(90deg, rgba(254,226,226,0.09) 2px, transparent 2px); background-size: 90px 90px; {F}; color: {INK}">
  <div style="position: absolute; left: 112px; top: 170px; display: flex">
    <div style="width: 764px; height: 1010px; box-sizing: border-box; background: {CARD}; border-radius: 48px 0 48px 48px; padding: 72px 64px 56px; display: flex; flex-direction: column; gap: 36px">
{inner}
    </div>
    <div style="display: flex; flex-direction: column; gap: 0; padding-top: 0">{tabs(active)}</div>
  </div>
</div>'''
    return page(title,body)
def foot(right):
    return f'''      <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center">
        <span style="font-weight: 600; font-size: 36px; letter-spacing: -1px">Cortex</span>
        <span style="display: flex; align-items: center; gap: 12px; font-weight: 600; font-size: 26px">{right}</span>
      </div>'''
eyebrow=lambda t: f'<span style="font-weight: 800; font-size: 24px; letter-spacing: 1.5px; text-transform: uppercase; color: {ACC}">{t}</span>'
hl=lambda t: f'<span style="background: {SOFT}; padding: 0 12px; margin: 0 -6px; border-radius: 10px; box-decoration-break: clone; -webkit-box-decoration-break: clone">{t}</span>'
s1=f'''      {eyebrow('Histoire')}
      <h1 style="margin: 0; font-weight: 900; font-size: 92px; line-height: 0.98; letter-spacing: -4px">Cléopâtre est plus proche de {hl("l'iPhone")} que des pyramides.</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.35; max-width: 560px">Ça paraît faux. Faites le calcul avec nous.</p>
{foot('Glissez'+ic('arrow-right',30))}'''
def row(n,era,lab):
    return f'<div style="display: flex; align-items: baseline; gap: 24px; border-top: 3px solid {INK}; padding-top: 18px"><span style="font-weight: 900; font-size: 108px; letter-spacing: -5px; line-height: 0.9; min-width: 290px">{n}</span><span style="display: flex; flex-direction: column; gap: 4px; font-size: 28px; font-weight: 500; line-height: 1.25"><span style="font-weight: 800">{lab}</span>{era}</span></div>'
s2=f'''      {eyebrow('Les dates')}
      <h1 style="margin: 0; font-weight: 900; font-size: 64px; line-height: 1; letter-spacing: -2.6px">Trois repères sur une même ligne.</h1>
      <div style="display: flex; flex-direction: column; gap: 26px">
        {row('2560','av. J.-C.','Pyramide de Khéops')}
        {row('30','av. J.-C.','Mort de Cléopâtre')}
        {row('2007','apr. J.-C.','Premier iPhone')}
      </div>
{foot('Glissez'+ic('arrow-right',30))}'''
s3=f'''      {eyebrow('Le calcul')}
      <h1 style="margin: 0; font-weight: 900; font-size: 76px; line-height: 1.02; letter-spacing: -3.2px">{hl("2 530 ans")} d'un côté. {hl("2 037 ans")} de l'autre.</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.4">À la naissance de Cléopâtre, la Grande Pyramide avait déjà plus de deux millénaires. Pour elle aussi, c'était un monument antique.</p>
{foot(ic('bookmark-simple',28)+'Enregistrez pour le retenir')}'''
save('A1-Dossier.dc.html',slide(0,s1,'Dossier à onglets, couverture'))
save('A2-Dossier.dc.html',slide(1,s2,'Dossier à onglets, les dates'))
save('A3-Dossier.dc.html',slide(2,s3,'Dossier à onglets, le calcul'))
print('ok')
