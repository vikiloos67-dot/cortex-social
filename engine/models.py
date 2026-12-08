import sys; sys.path.insert(0,'/home/claude/gen')
from common import ic, H, page
F="font-family: 'DM Sans', system-ui, sans-serif"
FONTS='DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,800;9..40,900&family=Caveat:wght@600;700'
INK='#171717'; BG='#F7F6F8'
IMG={'mer':'/_blob/4345b57cb34ea0e263366c8a7069845f','sel':'/_blob/3caafd82f5eb9cd03a359f32e6482105','notes':'/_blob/f92b8d7915441641af39b3f03a9b7b24','syl':'/_blob/e42ddd33ce4c41cbb9c427f31d876444','liber':'/_blob/510b2e9109cd8685c1d5f0332082065e','romains':'/_blob/88cfa704e1a93c2ff9c69a2569d99a7f'}
ALT={'mer':'La mer Morte et ses rives de sel','sel':'Cristaux de sel','notes':"Notes de cours qui s'effacent ligne après ligne",'syl':"Syllabes sans sens, comme celles qu'apprenait Ebbinghaus",'liber':'Page à la manière du Liber Abaci, avec le zéro','romains':'Chiffres romains gravés dans la pierre'}
class T:
    def __init__(s,theme,A,S,L): s.theme,s.A,s.S,s.L=theme,A,S,L
def wrap(title,inner):
    return page(title,f'<div style="position: relative; width: 1080px; height: 1350px; overflow: hidden; background: {BG}; {F}; color: {INK}">\n{inner}\n</div>',FONTS)
def star(x,y,sz,c,rot=0): return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg)">{ic("star-four",sz,c)}</div>'
def wordmark(y=1246): return f'<div style="position: absolute; left: 0; right: 0; top: {y}px; display: flex; justify-content: center"><span style="position: relative; font-weight: 900; font-size: 52px; letter-spacing: -2.4px; line-height: 1">cortex<span style="position: absolute; right: -24px; top: -8px">{ic("star-four",20,INK)}</span></span></div>'
def hand(text,bg,rot,size=46,extra=''): return f'<span style="display: inline-flex; align-items: center; padding: 6px 36px 12px; border-radius: 999px; background: {bg}; border: 4px solid {INK}; {H}; font-weight: 700; font-size: {size}px; line-height: 1.1; transform: rotate({rot}deg); white-space: nowrap{extra}">{text}</span>'
def note(text,color,rot,size=42,extra=''): return f'<span style="{H}; font-weight: 700; font-size: {size}px; line-height: 1; color: {color}; transform: rotate({rot}deg); display: inline-block{extra}">{text}</span>'
def stick_img(k,style,radius=20): return f'<div style="position: absolute; {style}; border: 4px solid {INK}; border-radius: {radius}px; box-shadow: 10px 10px 0 {INK}; overflow: hidden; background: #FFFFFF"><img src="{IMG[k]}" alt="{ALT[k]}" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>'
def icon_sticker(x,y,name,bg,rot,sz=104): return f'<div aria-hidden="true" style="position: absolute; left: {x}px; top: {y}px; width: {sz}px; height: {sz}px; border-radius: {sz//4}px; background: {bg}; border: 4px solid {INK}; box-shadow: 8px 8px 0 {INK}; display: flex; align-items: center; justify-content: center; transform: rotate({rot}deg); color: {INK}">{ic(name,int(sz*0.54))}</div>'
def arc(uid,text,x,y,rot=-12): return f'<svg width="340" height="170" viewBox="0 0 340 170" role="img" aria-label="{text}" style="position: absolute; left: {x}px; top: {y}px; transform: rotate({rot}deg)"><defs><path id="arc{uid}" d="M20,160 A150,150 0 0,1 320,160"/></defs><text font-family="DM Sans, system-ui, sans-serif" font-weight="800" font-size="28" letter-spacing="-0.5" fill="{INK}" text-anchor="middle"><textPath href="#arc{uid}" startOffset="50%">{text}</textPath></text></svg>'
def squig(w,A): return f'<span style="position: relative; display: inline-block">{w}<svg aria-hidden="true" width="100%" height="22" viewBox="0 0 200 22" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: -16px"><path d="M2 12 Q 14 2 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12 T 170 12 T 198 12" fill="none" stroke="{A}" stroke-width="5" stroke-linecap="round"/></svg></span>'
def ring(w,A): return f'<span style="position: relative; display: inline-block">{w}<svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" style="position: absolute; left: -16px; top: -10px; width: calc(100% + 32px); height: calc(100% + 20px)"><path d="M100 6 C 168 4, 196 22, 194 42 C 192 64, 150 76, 96 74 C 40 72, 6 60, 6 40 C 6 18, 46 6, 112 8" fill="none" stroke="{A}" stroke-width="4" stroke-linecap="round"/></svg></span>'
def kicker(text,bg,rot=-3): return f'<div style="display: flex">{hand(text,bg,rot,40)}</div>'

# M1 couverture image centrée
def M1(t,uid,q,pill,img,icon,badge_icon,label):
    return wrap('Couverture image centrée',f'''{icon_sticker(96,96,icon,t.S,-10)}
{arc(uid,'cortex · '+t.theme,250,40)}
{star(950,180,52,t.A,10)}{star(880,110,28,t.L)}{star(56,1110,36,INK)}
<h1 style="position: absolute; left: 72px; right: 72px; top: 250px; margin: 0; font-weight: 900; font-size: 100px; line-height: 0.9; letter-spacing: -5.6px; text-align: center; text-wrap: balance">{q}</h1>
<div style="position: absolute; left: 0; right: 0; top: 548px; display: flex; justify-content: center; z-index: 2">{hand(pill,t.S,-3)}</div>
{stick_img(img,'left: 150px; top: 640px; width: 780px; height: 520px; transform: rotate(-2deg)',28)}
<div aria-hidden="true" style="position: absolute; left: 836px; top: 588px; width: 150px; height: 150px; border-radius: 999px; background: #FFFFFF; border: 4px solid {INK}; box-shadow: 8px 8px 0 {INK}; display: flex; align-items: center; justify-content: center; transform: rotate(8deg); color: {INK}">{ic(badge_icon,78)}<svg width="150" height="150" viewBox="0 0 150 150" style="position: absolute; inset: 0"><line x1="34" y1="34" x2="116" y2="116" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/></svg></div>
<div style="position: absolute; left: 110px; top: 1080px; transform: rotate(-4deg)">{hand(label,'#FFFFFF',0,44)}</div>
{wordmark()}''')

# M2 couverture typographique, alignée à gauche
def M2(t,uid,q,pill,img,icon):
    return wrap('Couverture typographique',f'''{arc(uid,'cortex · '+t.theme,30,30,-10)}
{star(960,120,56,t.A,10)}{star(880,260,30,t.L)}
<h1 style="position: absolute; left: 72px; right: 90px; top: 210px; margin: 0; font-weight: 900; font-size: 124px; line-height: 0.88; letter-spacing: -7px">{q}</h1>
<div style="position: absolute; left: 72px; top: 770px">{hand(pill,t.S,-3)}</div>
{stick_img(img,'left: 560px; top: 860px; width: 430px; height: 330px; transform: rotate(6deg)')}
{icon_sticker(120,940,icon,t.L,-8)}
{wordmark()}''')

# M3 grand chiffre
def M3(t,kick,number,caption,ann,numsize=300):
    return wrap('Grand chiffre',f'''{star(90,140,46,t.A,-8)}{star(950,980,40,t.L)}{star(940,180,28,INK)}
<div style="position: absolute; left: 72px; right: 72px; top: 150px; display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center">
  {kicker(kick,t.S)}
  <span style="font-weight: 900; font-size: {numsize}px; line-height: 0.85; letter-spacing: -{numsize//16}px; color: {t.A}; white-space: nowrap">{number}</span>
  {note(ann,INK,-4,48,'; max-width: 760px')}
  <p style="margin: 36px 0 0; font-weight: 500; font-size: 44px; line-height: 1.25; letter-spacing: -1px; max-width: 880px">{caption}</p>
</div>
{wordmark()}''')

# M4 image en bandeau + texte
def M4(t,img,h,p,tag):
    return wrap('Image en bandeau et texte',f'''<div style="position: absolute; left: 0; top: 0; width: 1080px; height: 600px; border-bottom: 4px solid {INK}; overflow: hidden"><img src="{IMG[img]}" alt="{ALT[img]}" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>
<div style="position: absolute; left: 72px; top: 560px">{hand(tag,t.S,-3,40)}</div>
{star(960,640,44,t.A,10)}
<div style="position: absolute; left: 72px; right: 72px; top: 690px; display: flex; flex-direction: column; gap: 32px">
  <h2 style="margin: 0; font-weight: 900; font-size: 84px; line-height: 0.92; letter-spacing: -4.4px">{h}</h2>
  <p style="margin: 0; font-weight: 500; font-size: 40px; line-height: 1.3; letter-spacing: -0.8px">{p}</p>
</div>
{wordmark()}''')

# M5 idée reçue (vrai / faux)
def M5(t,false_txt,true_txt,img=None):
    imgh=stick_img(img,'left: 760px; top: 70px; width: 260px; height: 220px; transform: rotate(7deg)') if img else ''
    return wrap('Idée reçue',f'''{imgh}{star(80,120,44,t.A)}
<div style="position: absolute; left: 72px; top: 150px">{hand('idée reçue',t.S,-4,48)}</div>
<div style="position: absolute; left: 72px; right: 72px; top: 320px; display: flex; flex-direction: column; gap: 48px">
  <div style="position: relative; background: #FFFFFF; border: 4px solid {INK}; border-radius: 32px; box-shadow: 10px 10px 0 {INK}; padding: 40px 48px 48px; display: flex; flex-direction: column; gap: 14px; transform: rotate(-1.5deg)">
    {note('on croit que…','#737373',0,44)}
    <span style="font-weight: 800; font-size: 56px; line-height: 1.05; letter-spacing: -2.4px; color: #737373; text-decoration: line-through; text-decoration-color: #DC2626; text-decoration-thickness: 6px">{false_txt}</span>
    <span aria-hidden="true" style="position: absolute; right: -22px; top: -26px; width: 76px; height: 76px; border-radius: 999px; background: #DC2626; border: 4px solid {INK}; display: flex; align-items: center; justify-content: center; color: #FFFFFF">{ic('x',38)}</span>
  </div>
  <div style="position: relative; background: {t.S}; border: 4px solid {INK}; border-radius: 32px; box-shadow: 10px 10px 0 {INK}; padding: 40px 48px 48px; display: flex; flex-direction: column; gap: 14px; transform: rotate(1deg)">
    {note('en réalité…',t.A,0,44)}
    <span style="font-weight: 800; font-size: 56px; line-height: 1.05; letter-spacing: -2.4px">{true_txt}</span>
    <span aria-hidden="true" style="position: absolute; right: -22px; top: -26px; width: 76px; height: 76px; border-radius: 999px; background: #16A34A; border: 4px solid {INK}; display: flex; align-items: center; justify-content: center; color: #FFFFFF">{ic('check',38)}</span>
  </div>
</div>
{wordmark()}''')

# M6 frise horizontale
def M6(t,h,nodes,icon):
    cols=''.join(f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 20px; text-align: center">
      <span style="font-weight: 900; font-size: 64px; letter-spacing: -3px; line-height: 1; white-space: nowrap">{y}</span>
      <span style="width: 92px; height: 92px; border-radius: 999px; background: {t.S if i<2 else t.A}; border: 4px solid {INK}; box-shadow: 6px 6px 0 {INK}; display: flex; align-items: center; justify-content: center; color: {INK if i<2 else '#FFFFFF'}; font-weight: 900; font-size: 34px">{i+1}</span>
      <span style="font-weight: 800; font-size: 44px; letter-spacing: -1.6px; line-height: 1">{place}</span>
      {note(n,t.A,(-3,2,-2)[i],38,'; max-width: 280px')}
    </div>''' for i,(y,place,n) in enumerate(nodes))
    return wrap('Frise horizontale',f'''{icon_sticker(900,96,icon,t.S,8,96)}{star(90,1060,40,t.A)}{star(960,1000,30,INK)}
<h2 style="position: absolute; left: 72px; right: 220px; top: 160px; margin: 0; font-weight: 900; font-size: 92px; line-height: 0.9; letter-spacing: -5px">{h}</h2>
<div aria-hidden="true" style="position: absolute; left: 150px; right: 150px; top: 594px; height: 4px; background: {INK}"></div>
<div style="position: absolute; left: 40px; right: 40px; top: 470px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
{cols}
</div>
{wordmark()}''')

# M7 comparaison deux colonnes
def M7(t,h,left,right,ann):
    def card(lbl,num,sub,icon,dark):
        bg=t.A if dark else '#FFFFFF'; fg='#FFFFFF' if dark else INK
        return f'''<div style="background: {bg}; color: {fg}; border: 4px solid {INK}; border-radius: 32px; box-shadow: 10px 10px 0 {INK}; padding: 40px 36px; display: flex; flex-direction: column; gap: 18px; min-height: 520px; box-sizing: border-box">
      <span style="display: flex">{ic(icon,64)}</span>
      <span style="font-weight: 800; font-size: 40px; letter-spacing: -1.4px">{lbl}</span>
      <span style="margin-top: auto; font-weight: 900; font-size: 128px; line-height: 0.9; letter-spacing: -7px">{num}</span>
      <span style="font-weight: 500; font-size: 32px">{sub}</span>
    </div>'''
    return wrap('Comparaison',f'''{star(940,130,46,t.A,10)}
<h2 style="position: absolute; left: 72px; right: 160px; top: 150px; margin: 0; font-weight: 900; font-size: 92px; line-height: 0.9; letter-spacing: -5px">{h}</h2>
<div style="position: absolute; left: 72px; right: 72px; top: 480px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px">
  {card(*left,False)}
  {card(*right,True)}
</div>
<div style="position: absolute; left: 0; right: 0; top: 1080px; display: flex; justify-content: center">{note(ann,t.A,-3,50)}</div>
{wordmark()}''')

# M8 citation
def M8(t,quote,trad,author,img):
    return wrap('Citation',f'''{stick_img(img,'left: 700px; top: 80px; width: 320px; height: 260px; transform: rotate(6deg)')}
<span aria-hidden="true" style="position: absolute; left: 60px; top: 160px; font-weight: 900; font-size: 300px; line-height: 1; color: {t.A}">«</span>
<div style="position: absolute; left: 72px; right: 72px; top: 420px; display: flex; flex-direction: column; gap: 36px">
  <p style="margin: 0; font-weight: 800; font-size: 70px; line-height: 1.02; letter-spacing: -3px">{quote}</p>
  {note(author,t.A,-3,48)}
  <p style="margin: 0; font-weight: 500; font-size: 36px; line-height: 1.3; color: #525252; max-width: 860px">{trad}</p>
</div>
{star(950,1100,40,t.L)}{star(90,1120,30,INK)}
{wordmark()}''')

# M9 récap
def M9(t,items,pill):
    rows=''.join(f'<div style="display: flex; align-items: center; gap: 28px"><span aria-hidden="true" style="flex-shrink: 0; width: 84px; height: 84px; border-radius: 24px; background: {t.S}; border: 4px solid {INK}; box-shadow: 6px 6px 0 {INK}; display: flex; align-items: center; justify-content: center; color: {INK}">{ic("check",40)}</span><span style="font-weight: 800; font-size: 46px; line-height: 1.08; letter-spacing: -1.8px">{x}</span></div>' for x in items)
    return wrap('Récap',f'''{star(940,150,52,t.A,10)}{star(870,280,28,t.L)}
<h2 style="position: absolute; left: 72px; right: 200px; top: 170px; margin: 0; font-weight: 900; font-size: 120px; line-height: 0.88; letter-spacing: -7px">à retenir</h2>
<div style="position: absolute; left: 72px; right: 72px; top: 420px; display: flex; flex-direction: column; gap: 48px">
{rows}
</div>
<div style="position: absolute; left: 0; right: 0; top: 1060px; display: flex; justify-content: center">{hand(pill,t.S,2,48)}</div>
{wordmark()}''')
