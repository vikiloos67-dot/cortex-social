import sys; sys.path.insert(0,'/home/claude/gen')
from models import *
OUT='/home/claude/cortex-posts/project/'
def w(n,s): open(OUT+n,'w').write(s)
geo=T('géographie &amp; monde','#0284C7','#E0F2FE','#7DD3FC')
psy=T('psychologie &amp; esprit','#2563EB','#DBEAFE','#93C5FD')
his=T('histoire','#DC2626','#FEE2E2','#FCA5A5')
G={}; P={}; Hh={}
G[1]=M1(geo,'geo1',"pourquoi la mer morte est-elle «&nbsp;morte&nbsp;»&nbsp;?",'+ et pourquoi on y flotte','mer','globe-hemisphere-west','fish','10× plus salée que l\'océan')
G[2]=M7(geo,"dix fois plus salée que l'océan",("l'océan","3,5&nbsp;%","de sel","drop"),("la mer morte","34&nbsp;%","de sel","waves"),'trop salé pour les poissons et les plantes')
G[3]=M3(geo,'la mer morte se trouve à','−430&nbsp;m',"sous le niveau de la mer&nbsp;: c'est le point le plus bas des terres émergées.","et elle baisse d'environ 1 m par an",250)
G[4]=M5(geo,"on y nage comme dans n'importe quelle mer.","on y flotte sans effort&nbsp;: l'eau très salée est plus dense que notre corps.",'sel')
G[5]=M9(geo,["environ 34&nbsp;% de sel, 10× plus que l'océan","−430&nbsp;m, le point le plus bas des terres","on y flotte grâce à la densité de l'eau"],'+ enregistrez-le pour le retenir')
P[1]=M2(psy,'psy1',"pourquoi on oublie ce qu'on vient d'apprendre&nbsp;?","+ et comment l'éviter",'notes','brain')
P[2]=M4(psy,'syl','la courbe de l\'oubli',f"en 1885, hermann ebbinghaus apprend des listes de syllabes {squig('sans aucun sens',psy.A)}, puis mesure ce qu'il en retient. sans révision, l'oubli est rapide, surtout {ring('les premiers jours',psy.A)}.",'expérience de 1885')
P[3]=M6(psy,'le remède&nbsp;: réviser au bon moment',[('jour 1','apprendre','vous découvrez'),('jour 2','réviser','première révision'),('jour 7','retenir','ça tient bien plus longtemps')],'calendar-check')
P[4]=M5(psy,'relire ses notes suffit pour les retenir.','se tester fait mieux retenir que relire.')
P[5]=M9(psy,['on oublie surtout les premiers jours','réviser à intervalles espacés ralentit l\'oubli','se tester vaut mieux que relire'],"+ c'est ce que fait cortex")
Hh[1]=M2(his,'his1',"pourquoi les romains n'avaient pas de zéro&nbsp;?","+ et qui nous l'a apporté",'romains','hourglass-high')
Hh[2]=M6(his,'le voyage du zéro',[('628','inde','brahmagupta en fixe les règles'),('≈ 820','bagdad','al-khwarizmi le diffuse'),('1202','pise','fibonacci le popularise')],'scroll')
Hh[3]=M8(his,'cum hoc signo 0, quod arabice zephirum appellatur.','«&nbsp;avec ce signe 0, que les arabes appellent zephirum.&nbsp;» Le zéro entre dans les livres européens.','fibonacci, liber abaci, 1202','liber')
Hh[4]=M3(his,"et d'où vient le mot&nbsp;?",'0',"ṣifr, «&nbsp;vide&nbsp;» en arabe, devient zephirum en latin, puis zefiro en italien, et enfin zéro.","le mot «&nbsp;chiffre&nbsp;» vient aussi de ṣifr&nbsp;!",340)
Hh[5]=M9(his,['les romains comptaient sans zéro','le zéro naît en inde et passe par bagdad','fibonacci le popularise en europe en 1202'],'+ enregistrez-le pour le retenir')
for k,d in (('Geo',G),('Psycho',P),('Histoire',Hh)):
    for i,s in d.items(): w(f'C-{k}-{i}.dc.html',s)
models=[('M1-Couverture-image',G[1]),('M2-Couverture-typo',P[1]),('M3-Grand-chiffre',G[3]),('M4-Bandeau-image',P[2]),('M5-Idee-recue',G[4]),('M6-Frise',Hh[2]),('M7-Comparaison',G[2]),('M8-Citation',Hh[3]),('M9-Recap',P[5])]
for n,s in models:
    s=s.replace('id="arc','id="arcM'+n[:2]).replace('href="#arc','href="#arcM'+n[:2])
    w(f'Modele-{n}.dc.html',s)
print('ok')
