import sys; sys.path.insert(0,'/home/claude/gen')
from common import *
INK='#1E1B4B'; BG='#E0E7FF'; LINE='#C7D2FE'; BACK='#A5B4FC'; ACC='#4F46E5'
def badge(uid):
    return f'''<svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Cortex, le saviez-vous" style="position: absolute; left: 456px; top: 146px">
      <defs><path id="arc{uid}" d="M84,84 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"/></defs>
      <circle cx="84" cy="84" r="80" fill="{LINE}"/>
      <text font-family="Inter Tight, system-ui, sans-serif" font-weight="800" font-size="17" letter-spacing="3.2" fill="{INK}"><textPath href="#arc{uid}">CORTEX · LE SAVIEZ-VOUS · CORTEX · </textPath></text>
      <rect x="62" y="62" width="44" height="44" rx="12" fill="{INK}"/>
      <text x="84" y="94" text-anchor="middle" font-family="Inter Tight, system-ui, sans-serif" font-weight="900" font-size="28" fill="{BG}">C</text>
    </svg>'''
def photo(style,label):
    return f'<div style="position: absolute; {style}; background: {BACK}; border-radius: 36px; box-shadow: 0 20px 50px rgba(30,27,75,0.12); display: flex; align-items: center; justify-content: center; gap: 12px; color: {INK}; font-weight: 600; font-size: 22px; text-align: center; padding: 40px; box-sizing: border-box">{ic("image",28)}{label}</div>'
def pill(text,icon):
    return f'''<div style="display: flex; align-items: center">
        <span style="height: 84px; padding: 0 40px; border-radius: 999px; background: {LINE}; display: flex; align-items: center; font-weight: 600; font-size: 28px">{text}</span>
        <span style="width: 84px; height: 84px; margin-left: 8px; border-radius: 999px; background: {INK}; color: #FFFFFF; display: flex; align-items: center; justify-content: center">{ic(icon,32)}</span>
      </div>'''
def slide(title,uid,photos,inner):
    body=f'''<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background-color: {BG}; background-image: linear-gradient({LINE} 2px, transparent 2px), linear-gradient(90deg, {LINE} 2px, transparent 2px); background-size: 120px 120px; {F}; color: {INK}">
  {photos}
  <div style="position: absolute; left: 230px; top: 262px; width: 680px; height: 880px; background: {BACK}; border-radius: 48px; transform: rotate(4deg); box-shadow: 0 20px 50px rgba(30,27,75,0.10)"></div>
  <div style="position: absolute; left: 190px; top: 226px; width: 700px; height: 900px; box-sizing: border-box; background: #FFFFFF; border-radius: 48px; box-shadow: 0 24px 60px rgba(30,27,75,0.14); padding: 120px 64px 72px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 40px; text-align: center">
{inner}
  </div>
  {badge(uid)}
</div>'''
    return page(title,body)
p1=photo('right: -90px; top: 70px; width: 470px; height: 640px; transform: rotate(-7deg)','Photo&nbsp;: Vénus, NASA<br>(domaine public)')
b1=f'''      <h1 style="margin: 0; font-weight: 600; font-size: 88px; line-height: 0.98; letter-spacing: -3.6px; text-wrap: balance">Sur Vénus, un jour dure plus qu'une année.</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.35; max-width: 480px">Et ce n'est pas sa seule bizarrerie.</p>
      {pill('Glissez pour la suite','arrow-up-right')}'''
p2=photo('left: -120px; top: 330px; width: 380px; height: 760px; transform: rotate(5deg)','Photo')+photo('right: -110px; top: 120px; width: 380px; height: 820px; transform: rotate(-5deg)','Photo')
lab=lambda t: f'<span style="font-weight: 500; font-size: 32px">{t}</span>'
big=lambda t,c: f'<span style="font-weight: 800; font-size: 136px; line-height: 0.9; letter-spacing: -6px; color: {c}">{t}</span>'
arrows=''.join(ic('arrow-right',30) for _ in range(5))
b2=f'''      <div style="display: flex; flex-direction: column; align-items: center; gap: 10px">{lab('Un tour sur elle-même')}{big('243 jours',ACC)}</div>
      <span style="font-weight: 500; font-size: 56px; line-height: 1">+</span>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 10px">{lab('Un tour du Soleil')}{big('225 jours',INK)}</div>
      <div style="display: flex; gap: 4px; margin-top: 12px">{arrows}</div>'''
p3=photo('left: -80px; top: 90px; width: 420px; height: 560px; transform: rotate(-6deg)','Photo&nbsp;: surface de Vénus<br>(NASA, domaine public)')
b3=f'''      <h1 style="margin: 0; font-weight: 600; font-size: 88px; line-height: 0.98; letter-spacing: -3.6px; text-wrap: balance">Et en plus, elle tourne à l'envers.</h1>
      <p style="margin: 0; font-weight: 500; font-size: 32px; line-height: 1.35; max-width: 500px">Sur Vénus, le Soleil se lève à l'ouest et se couche à l'est.</p>
      {pill('Enregistrez pour le retenir','bookmark-simple')}'''
save('B1-Carte.dc.html',slide('Carte empilée, couverture','b1',p1,b1))
save('B2-Carte.dc.html',slide('Carte empilée, les chiffres','b2',p2,b2))
save('B3-Carte.dc.html',slide('Carte empilée, la chute','b3',p3,b3))
print('ok')
