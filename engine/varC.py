import sys; sys.path.insert(0,'/home/claude/gen')
from common import *
INK='#171717'; BG='#F7F6F8'; ACC='#C026D3'; SOFT='#F5D0FE'; PINK='#F0ABFC'
FONTS='Inter+Tight:wght@500;600;800;900&family=Caveat:wght@600;700'
def star(x,y,sz,c,rot=0):
    return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg)">{ic("star-four",sz,c)}</div>'
def sticker_icon(x,y,name,bg,rot):
    return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; width: 104px; height: 104px; border-radius: 26px; background: {bg}; border: 4px solid {INK}; box-shadow: 8px 8px 0 {INK}; display: flex; align-items: center; justify-content: center; transform: rotate({rot}deg); color: {INK}">{ic(name,56)}</div>'
def hand_pill(text,rot,extra=''):
    return f'<span style="display: inline-flex; align-items: center; padding: 6px 40px 12px; border-radius: 999px; background: {SOFT}; border: 4px solid {INK}; {H}; font-weight: 700; font-size: 48px; line-height: 1.1; transform: rotate({rot}deg); white-space: nowrap{extra}">{text}</span>'
def arc(uid,text,x,y,rot):
    return f'''<svg width="300" height="170" viewBox="0 0 300 170" role="img" aria-label="{text}" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg)"><defs><path id="arc{uid}" d="M20,160 A130,130 0 0,1 280,160"/></defs><text font-family="Inter Tight, system-ui, sans-serif" font-weight="800" font-size="30" letter-spacing="-0.5" fill="{INK}" text-anchor="middle"><textPath href="#arc{uid}" startOffset="50%">{text}</textPath></text></svg>'''
def wordmark(y=1220):
    return f'<div style="position: absolute; left: 0; right: 0; top: {y}px; display: flex; justify-content: center"><span style="position: relative; font-weight: 900; font-size: 56px; letter-spacing: -2.6px; line-height: 1">cortex<span style="position: absolute; right: -26px; top: -8px">{ic("star-four",22,INK)}</span></span></div>'
def photo(style,label):
    return f'<div style="position: absolute; {style}; background: {SOFT}; border: 4px solid {INK}; border-radius: 20px; box-shadow: 10px 10px 0 {INK}; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 32px; box-sizing: border-box; text-align: center; font-weight: 600; font-size: 22px; color: {INK}">{ic("image",28)}{label}</div>'
def slide(title,inner):
    return page(title,f'<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background: {BG}; {F}; color: {INK}">\n{inner}\n</div>',FONTS)
squig='<svg aria-hidden="true" width="100%" height="22" viewBox="0 0 200 22" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: -16px"><path d="M2 12 Q 14 2 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12 T 170 12 T 198 12" fill="none" stroke="'+ACC+'" stroke-width="5" stroke-linecap="round"/></svg>'
ring='<svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" style="position: absolute; left: -16px; top: -10px; width: calc(100% + 32px); height: calc(100% + 20px)"><path d="M100 6 C 168 4, 196 22, 194 42 C 192 64, 150 76, 96 74 C 40 72, 6 60, 6 40 C 6 18, 46 6, 112 8" fill="none" stroke="'+ACC+'" stroke-width="4" stroke-linecap="round"/></svg>'
c1=f'''{sticker_icon(120,990,'palette',SOFT,-10)}
{sticker_icon(856,960,'paint-brush',PINK,8)}
{star(900,330,58,ACC,10)}{star(150,860,40,INK)}{star(820,250,30,PINK)}
<div style="position: absolute; left: 72px; right: 72px; top: 400px; display: flex; flex-direction: column; align-items: center; gap: 44px; text-align: center">
  <div style="position: relative">
    {arc('c1','cortex · arts &amp; design',-40,-150,-12)}
    <h1 style="margin: 0; font-weight: 900; font-size: 112px; line-height: 0.9; letter-spacing: -6px; text-wrap: balance">pourquoi le bleu de vermeer venait d'afghanistan&nbsp;?</h1>
  </div>
  {hand_pill('+ le pigment le plus cher de son époque',-3)}
</div>
{wordmark()}'''
c2=f'''{photo('left: 640px; top: -70px; width: 420px; height: 330px; transform: rotate(-8deg)','photo&nbsp;: la jeune fille à la perle, détail')}
{photo('left: -40px; top: 1010px; width: 460px; height: 340px; transform: rotate(6deg)','photo&nbsp;: lapis-lazuli brut')}
{star(108,372,52,ACC,-8)}{star(904,372,44,PINK)}{star(520,500,30,'#16A34A')}
<div style="position: absolute; left: 72px; right: 72px; top: 400px; display: flex; flex-direction: column; align-items: center; gap: 56px; text-align: center">
  <h1 style="margin: 0; font-weight: 900; font-size: 104px; line-height: 0.9; letter-spacing: -6px">alors… c'est quoi l'outremer&nbsp;?!</h1>
  <p style="margin: 0; font-weight: 500; font-size: 44px; line-height: 1.25; letter-spacing: -1px; max-width: 900px">un bleu obtenu en broyant du <span style="position: relative; display: inline-block">lapis-lazuli{squig}</span>, une pierre extraite en afghanistan. il valait parfois <span style="position: relative; display: inline-block">plus cher que l'or{ring}</span>.</p>
</div>
{wordmark(1240)}'''
def stop(place,note,rot):
    return f'<div style="display: flex; align-items: center; justify-content: center; gap: 28px"><span style="font-weight: 900; font-size: 104px; letter-spacing: -6px; line-height: 0.95">{place}</span><span style="{H}; font-weight: 700; font-size: 40px; line-height: 1; color: {ACC}; transform: rotate({rot}deg); max-width: 300px; text-align: left">{note}</span></div>'
harrow=lambda rot: f'<svg aria-hidden="true" width="70" height="80" viewBox="0 0 70 80" style="transform: rotate({rot}deg)"><path d="M30 6 C 44 26, 20 44, 34 70" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M22 58 L 34 72 L 46 58" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
c3=f'''{star(100,170,48,ACC,12)}{star(920,600,40,PINK)}{star(140,940,34,INK)}
<div style="position: absolute; left: 72px; right: 72px; top: 150px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center">
  <h1 style="margin: 0 0 30px; font-weight: 900; font-size: 84px; line-height: 0.9; letter-spacing: -4.4px">le voyage du bleu</h1>
  {stop('afghanistan','on extrait la pierre',-4)}
  {harrow(-6)}
  {stop('venise','il arrive «&nbsp;d\'outre-mer&nbsp;»',3)}
  {harrow(8)}
  {stop('delft','vermeer peint le turban',-3)}
  <div style="margin-top: 40px">{hand_pill('+ enregistrez-le pour le retenir',2)}</div>
</div>
{wordmark(1240)}'''
save('C1-Sticker.dc.html',slide('Stickers, couverture',c1))
save('C2-Sticker.dc.html',slide("Stickers, l'explication",c2))
save('C3-Sticker.dc.html',slide('Stickers, le parcours',c3))
print('ok')
