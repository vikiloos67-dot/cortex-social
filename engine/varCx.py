import sys; sys.path.insert(0,'/home/claude/gen')
from common import *
INK='#171717'; BG='#F7F6F8'
FONTS='Inter+Tight:wght@500;600;800;900&family=Caveat:wght@600;700'
def build(key,theme,ACC,SOFT,LIGHT,t):
    def star(x,y,sz,c,rot=0):
        return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg)">{ic("star-four",sz,c)}</div>'
    def sticker_icon(x,y,name,bg,rot):
        return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; width: 104px; height: 104px; border-radius: 26px; background: {bg}; border: 4px solid {INK}; box-shadow: 8px 8px 0 {INK}; display: flex; align-items: center; justify-content: center; transform: rotate({rot}deg); color: {INK}">{ic(name,56)}</div>'
    def hand_pill(text,rot):
        return f'<span style="display: inline-flex; align-items: center; padding: 6px 40px 12px; border-radius: 999px; background: {SOFT}; border: 4px solid {INK}; {H}; font-weight: 700; font-size: 48px; line-height: 1.1; transform: rotate({rot}deg); white-space: nowrap">{text}</span>'
    def arc(uid,text):
        return f'<svg width="340" height="170" viewBox="0 0 340 170" role="img" aria-label="{text}" style="position: absolute; left: -40px; top: -150px; transform: rotate(-12deg)"><defs><path id="arc{uid}" d="M20,160 A150,150 0 0,1 320,160"/></defs><text font-family="Inter Tight, system-ui, sans-serif" font-weight="800" font-size="28" letter-spacing="-0.5" fill="{INK}" text-anchor="middle"><textPath href="#arc{uid}" startOffset="50%">{text}</textPath></text></svg>'
    def wordmark(y):
        return f'<div style="position: absolute; left: 0; right: 0; top: {y}px; display: flex; justify-content: center"><span style="position: relative; font-weight: 900; font-size: 56px; letter-spacing: -2.6px; line-height: 1">cortex<span style="position: absolute; right: -26px; top: -8px">{ic("star-four",22,INK)}</span></span></div>'
    def photo(style,label):
        return f'<div style="position: absolute; {style}; background: {SOFT}; border: 4px solid {INK}; border-radius: 20px; box-shadow: 10px 10px 0 {INK}; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 32px; box-sizing: border-box; text-align: center; font-weight: 600; font-size: 22px; color: {INK}">{ic("image",28)}{label}</div>'
    def slide(title,inner):
        return page(title,f'<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background: {BG}; {F}; color: {INK}">\n{inner}\n</div>',FONTS)
    squig=lambda w: f'<span style="position: relative; display: inline-block">{w}<svg aria-hidden="true" width="100%" height="22" viewBox="0 0 200 22" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: -16px"><path d="M2 12 Q 14 2 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12 T 170 12 T 198 12" fill="none" stroke="{ACC}" stroke-width="5" stroke-linecap="round"/></svg></span>'
    ring=lambda w: f'<span style="position: relative; display: inline-block">{w}<svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" style="position: absolute; left: -16px; top: -10px; width: calc(100% + 32px); height: calc(100% + 20px)"><path d="M100 6 C 168 4, 196 22, 194 42 C 192 64, 150 76, 96 74 C 40 72, 6 60, 6 40 C 6 18, 46 6, 112 8" fill="none" stroke="{ACC}" stroke-width="4" stroke-linecap="round"/></svg></span>'
    harrow=lambda rot: f'<svg aria-hidden="true" width="70" height="80" viewBox="0 0 70 80" style="transform: rotate({rot}deg)"><path d="M30 6 C 44 26, 20 44, 34 70" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M22 58 L 34 72 L 46 58" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    def stop(place,note,rot):
        return f'<div style="display: flex; align-items: center; justify-content: center; gap: 28px"><span style="font-weight: 900; font-size: 104px; letter-spacing: -6px; line-height: 0.95; white-space: nowrap">{place}</span><span style="{H}; font-weight: 700; font-size: 40px; line-height: 1; color: {ACC}; transform: rotate({rot}deg); max-width: 330px; text-align: left">{note}</span></div>'
    c1=f'''{sticker_icon(120,990,t['icons'][0],SOFT,-10)}
{sticker_icon(856,960,t['icons'][1],LIGHT,8)}
{star(900,330,58,ACC,10)}{star(150,860,40,INK)}{star(820,250,30,LIGHT)}
<div style="position: absolute; left: 72px; right: 72px; top: 400px; display: flex; flex-direction: column; align-items: center; gap: 44px; text-align: center">
  <div style="position: relative">
    {arc(key+'1','cortex · '+theme)}
    <h1 style="margin: 0; font-weight: 900; font-size: {t.get('h1size',112)}px; line-height: 0.9; letter-spacing: -6px; text-wrap: balance">{t['q']}</h1>
  </div>
  {hand_pill(t['pill'],-3)}
</div>
{wordmark(1220)}'''
    c2=f'''{t['deco2']}
{star(108,372,52,ACC,-8)}{star(904,372,44,LIGHT)}{star(960,860,30,INK)}
<div style="position: absolute; left: 72px; right: 72px; top: 400px; display: flex; flex-direction: column; align-items: center; gap: 56px; text-align: center">
  <h1 style="margin: 0; font-weight: 900; font-size: 104px; line-height: 0.9; letter-spacing: -6px">{t['h2']}</h1>
  <p style="margin: 0; font-weight: 500; font-size: 44px; line-height: 1.25; letter-spacing: -1px; max-width: 900px">{t['p2'](squig,ring)}</p>
</div>
{wordmark(1240)}'''
    stops=t['stops']
    c3=f'''{star(100,170,48,ACC,12)}{star(920,600,40,LIGHT)}{star(140,940,34,INK)}
<div style="position: absolute; left: 72px; right: 72px; top: 150px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center">
  <h1 style="margin: 0 0 30px; font-weight: 900; font-size: 84px; line-height: 0.9; letter-spacing: -4.4px">{t['h3']}</h1>
  {stop(*stops[0],-4)}
  {harrow(-6)}
  {stop(*stops[1],3)}
  {harrow(8)}
  {stop(*stops[2],-3)}
  <div style="margin-top: 40px">{hand_pill(t['pill3'],2)}</div>
</div>
{wordmark(1240)}'''
    for i,(c,n) in enumerate([(c1,'couverture'),(c2,"l'explication"),(c3,'la suite')]):
        save(f'C-{key}-{i+1}.dc.html',slide(f'Stickers {theme}, {n}',c))
    return photo, ACC, SOFT, LIGHT

# helper for photo deco needs closures; build deco strings with a local photo function
def photo_html(SOFT,style,label):
    return f'<div style="position: absolute; {style}; background: {SOFT}; border: 4px solid {INK}; border-radius: 20px; box-shadow: 10px 10px 0 {INK}; display: flex; align-items: center; justify-content: center; gap: 12px; padding: 32px; box-sizing: border-box; text-align: center; font-weight: 600; font-size: 22px; color: {INK}">{ic("image",28)}{label}</div>'

# Psychologie & Esprit — bleu
A,S,L='#2563EB','#DBEAFE','#93C5FD'
curve=f'''<div aria-hidden="true" style="position: absolute; left: -30px; top: 990px; width: 470px; height: 330px; transform: rotate(5deg); background: #FFFFFF; border: 4px solid {INK}; border-radius: 20px; box-shadow: 10px 10px 0 {INK}; padding: 28px 32px; box-sizing: border-box; display: flex; flex-direction: column; gap: 8px">
  <span style="{H}; font-weight: 700; font-size: 36px; line-height: 1">ce qu'il vous reste</span>
  <svg width="400" height="220" viewBox="0 0 400 220"><path d="M14 10 V 200 H 390" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/><path d="M20 20 C 60 130, 120 170, 380 186" fill="none" stroke="{A}" stroke-width="6" stroke-linecap="round"/></svg>
</div>'''
build('Psycho','psychologie &amp; esprit',A,S,L,{
 'icons':['brain','lightbulb'],
 'q':"pourquoi on oublie ce qu'on vient d'apprendre&nbsp;?",'h1size':108,
 'pill':"+ et comment l'éviter",
 'deco2':photo_html(S,'left: 640px; top: -70px; width: 420px; height: 330px; transform: rotate(-8deg)','photo&nbsp;: hermann ebbinghaus (domaine public)')+curve,
 'h2':"alors… c'est quoi la courbe de l'oubli&nbsp;?!",
 'p2':lambda sq,rg: f"en 1885, {sq('hermann ebbinghaus')} teste sa propre mémoire. sans révision, ce qu'on apprend s'efface vite, surtout {rg('les premiers jours')}.",
 'h3':'le remède&nbsp;: réviser au bon moment',
 'stops':[('jour 1','vous apprenez'),('jour 2','première révision'),('jour 7','ça tient bien plus longtemps')],
 'pill3':"+ c'est ce que fait cortex"})

# Histoire — rouge
A,S,L='#DC2626','#FEE2E2','#FCA5A5'
build('Histoire','histoire',A,S,L,{
 'icons':['hourglass-high','scroll'],
 'q':"pourquoi les romains n'avaient pas de zéro&nbsp;?",
 'pill':'+ et qui nous l\'a apporté',
 'deco2':photo_html(S,'left: 640px; top: -70px; width: 420px; height: 330px; transform: rotate(-8deg)','photo&nbsp;: page du liber abaci (domaine public)')+photo_html(S,'left: -40px; top: 1010px; width: 460px; height: 340px; transform: rotate(6deg)','photo&nbsp;: chiffres romains gravés'),
 'h2':"alors… d'où vient le zéro&nbsp;?!",
 'p2':lambda sq,rg: f"le zéro comme chiffre naît {sq('en inde')}. il passe par les savants arabes, puis arrive en europe au xiii<sup>e</sup> siècle grâce à {rg('fibonacci')}.",
 'h3':'le voyage du zéro',
 'stops':[('inde','brahmagupta en fixe les règles en 628'),('bagdad','al-khwarizmi le fait connaître'),('pise','fibonacci le popularise en 1202')],
 'pill3':'+ enregistrez-le pour le retenir'})

# Géographie & Monde — ciel
A,S,L='#0284C7','#E0F2FE','#7DD3FC'
build('Geo','géographie &amp; monde',A,S,L,{
 'icons':['globe-hemisphere-west','drop'],
 'q':"pourquoi la mer morte est-elle «&nbsp;morte&nbsp;»&nbsp;?",
 'pill':'+ et pourquoi on y flotte',
 'deco2':photo_html(S,'left: 640px; top: -70px; width: 420px; height: 330px; transform: rotate(-8deg)','photo&nbsp;: rives de sel de la mer morte')+photo_html(S,'left: -40px; top: 1010px; width: 460px; height: 340px; transform: rotate(6deg)','photo&nbsp;: baigneur qui flotte'),
 'h2':"alors… qu'est-ce qui la tue&nbsp;?!",
 'p2':lambda sq,rg: f"son eau est environ {sq('dix fois plus salée')} que l'océan. trop de sel pour les poissons et les plantes&nbsp;: {rg('seuls quelques microbes')} y survivent.",
 'h3':'la mer morte en 3 chiffres',
 'stops':[('−430 m','le point le plus bas des terres'),('34&nbsp;%','de sel, contre 3,5&nbsp;% pour l\'océan'),('0','poisson')],
 'pill3':'+ enregistrez-le pour le retenir'})
print('ok')
