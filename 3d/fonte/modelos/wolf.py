# lobo esculpido por campo de distância (uniões suaves) -> malha + ossos + pele pintada + direção do pelo
import numpy as np
from skimage.measure import marching_cubes
from scipy.interpolate import PchipInterpolator as P
from scipy.ndimage import gaussian_filter
from util3 import *
from glb import write
h=.0050
gx=np.arange(-.24,.24+h,h);gy=np.arange(-.03,1.17,h);gz=np.arange(-.98,1.0,h)
X,Y,Z=np.meshgrid(gx,gy,gz,indexing='ij');X=X.astype('f');Y=Y.astype('f');Z=Z.astype('f');AX=np.abs(X)
D=np.full(X.shape,9.,'f')
def smin(a,b,k):
    q=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*q-k*q*(1-q)
def cap(a,b,r1,r2,x=AX):
    a=np.array(a);b=np.array(b);d=b-a;t=np.clip(((x-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1)
    return np.sqrt((x-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(r1+(r2-r1)*t)
def ell(c,r,x=AX,rx=0):
    y=Y-c[1];z=Z-c[2]
    if rx:cs,sn=np.cos(rx),np.sin(rx);y,z=cs*y+sn*z,-sn*y+cs*z   # rx>0: ponta da frente desce
    q=np.sqrt(((x-c[0])/r[0])**2+(y/r[1])**2+(z/r[2])**2);g=np.sqrt(((x-c[0])/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)+1e-6
    return q*(q-1)/g
# tronco: perfil lateral (z: topo, fundo, meia largura)
pz=[-.56,-.50,-.42,-.32,-.18,0,.14,.26,.36,.46]
top=[.70,.745,.775,.785,.768,.765,.785,.812,.800,.76];bot=[.60,.57,.545,.535,.515,.478,.450,.440,.470,.56];wd=[.035,.075,.098,.105,.102,.122,.132,.128,.112,.070]
zz=np.clip(Z,-.56,.46);T,Bt,Wd=(P(pz,q)(zz).astype('f') for q in(top,bot,wd));cy=(T+Bt)/2;hh=(T-Bt)/2
yy=(Y-cy)/hh;wv=Wd*(1-.16*yy-.10*np.clip(yy,0,1)**2)   # mais estreito em cima (cernelha)
q=np.sqrt((AX/wv)**2+yy**2+((Z-zz)/.05)**2);D=((q-1)*np.minimum(Wd,hh)).astype('f')
U=lambda d,k:globals().__setitem__('D',smin(D,d,k))
# pescoço + juba
U(cap((0,.66,.30),(0,.885,.545),.135,.098),.07);U(cap((0,.60,.40),(0,.80,.55),.085,.080),.06)
# cabeça
U(ell((0,.945,.625),(.076,.072,.108),rx=.18),.045);U(ell((.036,.905,.60),(.050,.058,.072)),.035)   # crânio, bochecha
U(cap((0,.925,.69),(0,.893,.845),.049,.030),.030);U(cap((0,.885,.66),(0,.866,.815),.040,.021),.018)     # focinho, mandíbula
U(ell((0,.897,.838),(.0265,.0205,.034)),.012);U(ell((0,.9045,.868),(.0185,.0140,.0135),rx=.12),.005);U(ell((.0095,.9015,.876),(.0085,.0095,.0085)),.004)   # focinho e nariz
U(ell((.021,.889,.815),(.0135,.0150,.040),rx=.10),.008);U(ell((0,.8665,.812),(.0205,.0110,.026)),.006)   # beiço e queixo
U(ell((.046,.918,.665),(.020,.026,.048),rx=.25),.016)   # osso da face
U(ell((.030,.968,.700),(.022,.013,.030)),.020)   # sobrancelha
D=np.maximum(D,-(ell((.043,.945,.717),(.016,.012,.018))));D=np.maximum(D,-ell((.0085,.9035,.8845),(.0042,.0050,.0090)));D=np.maximum(D,-ell((.0145,.9020,.878),(.0035,.0030,.0070)))
# boca (sulco)
m=np.sqrt(((Y-(.878-.10*(Z-.80)*0+(.80-Z)*.10))/.004)**2)-1;D=np.where((Z>.70)&(Z<.88)&(np.abs(m)<1),D+.0035,D)
# orelhas
eb=np.array([.046,.985,.585]);et=np.array([.070,1.105,.592])
ear=ell((.056,1.030,.588),(.034,.078,.016));ty=np.clip((Y-.985)/.118,0,1);ear=np.maximum(ear,AX-(.050+.026*ty)-(.034*(1-ty)));ear=np.maximum(ear,(.050+.026*ty)-(.034*(1-ty))-AX)
ear=np.maximum(ear,-ell((.055,1.030,.612),(.023,.062,.018)));U(ear,.014)
# pernas da frente
def leg(p,r,k):
    for i in range(len(p)-1):U(cap(p[i],p[i+1],r[i],r[i+1]),k[i])
fl=[(.075,.66,.27),(.098,.565,.355),(.098,.455,.235),(.092,.215,.262),(.092,.060,.285)]
leg(fl,[.075,.062,.044,.030,.025],[.05,.045,.022,.012]);U(ell((.092,.63,.29),(.050,.120,.080),rx=-.5),.05);U(ell((.099,.42,.245),(.033,.075,.040)),.03);U(ell((.092,.218,.265),(.027,.033,.029)),.012)
# pernas de trás
hl=[(.080,.665,-.375),(.105,.475,-.235),(.098,.262,-.465),(.096,.070,-.415)]
leg(hl,[.090,.060,.030,.025],[.06,.040,.014]);U(ell((.088,.585,-.335),(.062,.135,.105),rx=.45),.05);U(ell((.103,.41,-.315),(.036,.085,.050),rx=.85),.035);U(ell((.098,.268,-.474),(.022,.030,.024)),.012)
# patas
for zc in(.310,-.390):
    U(ell((.094,.034,zc),(.034,.028,.045)),.014)
    for dx,dz,ry in((-.024,.026,0),(-.009,.040,0),(.009,.040,0),(.024,.026,0)):U(ell((.094+dx,.020,zc+dz),(.0122,.0195,.0245)),.0035)
# cauda
tl=[(0,.735,-.50),(0,.655,-.625),(0,.525,-.700),(0,.395,-.735),(0,.30,-.745)];leg(tl,[.042,.050,.058,.048,.016],[.03,.03,.03,.02])
D=gaussian_filter(D,.6)
v,f,_,_=marching_cubes(np.pad(D,1,constant_values=1),0,spacing=(h,h,h));v+=[gx[0]-h,gy[0]-h,gz[0]-h];f=f[:,::-1] if False else f
v=v.astype(float);
n=normals(v,f)
if ((v-[0,.6,0])*n).sum()<0:f=f[:,::-1];n=-n
import scipy.sparse.csgraph as cg,scipy.sparse as sp
c,l=cg.connected_components(sp.csr_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),len(v))),directed=False);big=np.bincount(l).argmax();f=f[(l[f]==big).all(1)];v,f=compact(v,f)
v=smooth(v,f,2,.5);v[:,1]-=v[:,1].min();print('bruto',len(v),len(f),v.min(0),v.max(0))
keep=np.clip(ss(.55,.66,v[:,2])*ss(.80,.88,v[:,1])*.70+ss(.10,.03,v[:,1])*.45+ss(1.0,1.02,v[:,1])*.22,0,1)
v1,f1=decimate(v,f,8600,keep,sym=True);n1=normals(v1,f1);x,y,z=v1.T;ax=np.abs(x);s_=1+.10*ss(.50,.62,v1[:,2])*ss(.76,.84,v1[:,1]);v1=np.array([0,.915,.575])+(v1-np.array([0,.915,.575]))*s_[:,None];print('final',len(v1),len(f1))
# ossos
B=[('hips',-1,(0,.70,-.36)),('spine',0,(0,.70,-.16)),('chest',1,(0,.70,.08)),('neck',2,(0,.70,.33)),('head',3,(0,.915,.575)),('jaw',4,(0,.893,.655))]
nmB=[b[0] for b in B]
def add(n,p,pos):B.append((n,nmB.index(p),pos));nmB.append(n)
for i,s in((1,'L'),(-1,'R')):
    g=lambda p:(p[0]*i,p[1],p[2])
    add('scap'+s,'chest',g((.07,.72,.24)));add('uarm'+s,'scap'+s,g(fl[1]));add('farm'+s,'uarm'+s,g(fl[2]));add('fcan'+s,'farm'+s,g(fl[3]));add('fpaw'+s,'fcan'+s,g(fl[4]))
    add('thigh'+s,'hips',g((.080,.655,-.355)));add('shin'+s,'thigh'+s,g(hl[1]));add('hcan'+s,'shin'+s,g(hl[2]));add('hpaw'+s,'hcan'+s,g(hl[3]));add('ear'+s,'head',g((.046,.985,.585)))
for i in range(4):add('tail%d'%(i+1),'hips' if i==0 else 'tail%d'%i,tl[i])
ends={'jaw':(0,.866,.83),'head':(0,.90,.86),'neck':(0,.915,.575),'chest':(0,.69,.34),'spine':(0,.70,.08),'hips':(0,.70,-.16),'tail4':tl[4]}
for s,i in(('L',1),('R',-1)):
    for a,b in(('scap','uarm'),('uarm','farm'),('farm','fcan'),('fcan','fpaw'),('thigh','shin'),('shin','hcan'),('hcan','hpaw')):ends[a+s]=B[nmB.index(b+s)][2]
    ends['fpaw'+s]=(.094*i,.02,.35);ends['hpaw'+s]=(.094*i,.02,-.345);ends['ear'+s]=(.072*i,1.10,.59)
for i in(1,2,3):ends['tail%d'%i]=tl[i]
rad=dict(hips=.13,spine=.14,chest=.15,neck=.13,head=.085,jaw=.028,ear=.03,scap=.075,uarm=.055,farm=.036,fcan=.026,fpaw=.032,thigh=.085,shin=.045,hcan=.026,hpaw=.032,tail=.05)
W=np.zeros((len(v1),len(B)))
for i,(n0,p,a) in enumerate(B):
    a=np.array(a,float);b=np.array(ends[n0],float);d=b-a;t=np.clip(((v1-a)@d)/(d@d),0,1);ds=np.linalg.norm(v1-a-t[:,None]*d,axis=1)
    k=n0.rstrip('LR1234') if n0 not in('hips',) else n0;r=rad.get(k,.05);w=np.exp(-(np.maximum(ds/r-.55,0)*1.9)**2)+1e-9*np.exp(-ds)
    if n0[-1]=='L' and n0[:-1] in rad:w=w*ss(-.012,.025,x)
    if n0[-1]=='R' and n0[:-1] in rad:w=w*ss(-.012,.025,-x)
    if n0=='jaw':w=w*ss(.884,.874,y-(.80-z)*.10+.0)*ss(.66,.72,z)*4
    if n0=='head':w=w*(1+2*ss(.60,.70,z))
    if k in('farm','fcan','fpaw','uarm','shin','hcan','hpaw'):w=w*1.6
    if k=='tail':w=w*ss(-.47,-.56,z)
    if k in('thigh','shin') :w=w*ss(-.02,-.12,z)
    if k in('uarm','farm'):w=w*ss(.05,.14,z)
    W[:,i]=w
A=adj(len(v1),f1)
W/=W.sum(1,keepdims=True)
for _ in range(3):W=.5*W+.5*(A@W)
j,ww=top4(W)
# ---- pintura (tons do lobo do jogo: cinza escuro em cima, claro embaixo/focinho/peito)
nz=noise(v1,9)*.5+noise(v1,23)*.5
dark=np.array([.055,.052,.050]);mid=np.array([.175,.158,.137]);light=np.array([.44,.40,.33]);tan=np.array([.25,.19,.125])
up=n1[:,1];rel=(y-np.interp(z,pz,bot))/(np.interp(z,pz,top)-np.interp(z,pz,bot))
s=np.clip(rel+nz*.16,0,1.3);c=light*(1-ss(.10,.42,s))[:,None]+mid*ss(.10,.42,s)[:,None];k=ss(.55,.88,s)[:,None];c=c*(1-k)+dark*k
leg_=ss(.50,.40,y)[:,None];cl=tan*.6+light*.42;c=c*(1-leg_)+(cl*(1+nz*.15)[:,None])*leg_
fr=(ss(.40,.05,y)*ss(.02,.04,z-np.where(z>0,.26,-.44))*.35)[:,None];c=c*(1-fr)+dark*fr
tm=ss(-.52,-.60,z)[:,None];ct=mid*.85+0*c;tt=ss(.46,.36,y)[:,None];ct=ct*(1-tt)+dark*tt;ct=ct*(1-.5*ss(.3,.9,up)[:,None]);c=c*(1-tm)+ct*tm
# pescoço/cabeça
hm=ss(.44,.54,z)[:,None];lat=ss(.0,.09,y-(.86+(z-.62)*-.10));ch=light*(1-lat[:,None])+mid*1.05*lat[:,None];crown=(ss(.35,.8,up)*ss(.74,.66,z))[:,None];ch=ch*(1-crown*.65)+dark*crown*.65
br=(ss(.62,.70,z)*ss(.35,.75,up)*ss(.03,.012,ax))[:,None];ch=ch*(1-br*.5)+tan*.7*br*.5
mz=(ss(.70,.76,z)*ss(.905,.885,y-(.80-z)*.12))[:,None];ch=ch*(1-mz)+light*1.15*mz
neckd=(ss(.42,.60,z)*ss(.62,.50,z)*ss(.25,.7,up))[:,None];ch=ch*(1-neckd*.7)+dark*1.3*neckd*.7
ey=np.exp(-(((ax-.041)/.017)**2+((y-.949)/.0095)**2+((z-.716)/.026)**2))[:,None];ch=ch*(1-ey)+np.array([.01,.01,.01])*ey
eb=np.exp(-(((ax-.036)/.016)**2+((y-.974)/.009)**2+((z-.70)/.026)**2))[:,None]*.8;ch=ch*(1-eb)+light*eb
ea=ss(1.0,1.03,y)[:,None];inn=(ss(.1,.6,n1[:,2]))[:,None];ch=ch*(1-ea)+(dark*1.6*(1-inn)+tan*.9*inn)*ea
lip=((np.abs(y-(.878+(.80-z)*.10))<.007)&(z>.70)&(z<.862))[:,None]*.8;ch=ch*(1-lip)+.012*lip
ns=(ss(.886,.891,z)*ss(.888,.894,y))[:,None];ch=ch*(1-ns)+np.array([.012,.011,.011])*ns
c=c*(1-hm)+ch*hm;c*=(1+nz*.22)[:,None]
# ---- pelo: comprimento e direção
L=np.full(len(v1),.030);L+=.020*ss(.3,.9,up)*ss(-.5,-.3,z)*ss(.5,.3,z)+.030*ss(.18,.42,z)*ss(.62,.50,z)*ss(.45,.6,y)+.016*ss(.10,.0,rel)*ss(-.3,0,z)*ss(.45,.3,z)
L=np.where(z<-.50,.030+.030*ss(-.52,-.66,z),L);L*=ss(.16,.50,y)*.80+.20;L=np.where(y<.30,np.minimum(L,.010),L)
hd=ss(.56,.66,z)*ss(.78,.86,y);L=L*(1-hd)+(.016*ss(.76,.62,z)+.0035+.012*ss(.03,.06,ax)*ss(.70,.60,z))*hd;L=np.where(y>1.0,.0055,L);L=np.where(z>.850,.0026,L);L=np.where((z>.884)&(y>.888),.0010,L);L=L*(1-ey[:,0]);L=np.where(y<.045,.003,L)
t=np.tile([0,-.35,-1.],(len(v1),1));lg=ss(.55,.40,y);t=t*(1-lg[:,None])+np.array([0,-1,-.15])*lg[:,None];tm=tm[:,0];t=t*(1-tm[:,None])+np.array([0,-1,-.45])*tm[:,None];t+=np.c_[noise(v1,12),noise(v1+5,12),noise(v1+9,12)]*.35
t-=n1*(t*n1).sum(1,keepdims=True)*.95;t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9
from sculpt import pinta,corpo2,eyes2,rigid,tube,bez,save,mix,gau
from detalhe import palpebra,bigodes,seg
import math
K=lambda q:(q[0]*1.1,.915+(q[1]-.915)*1.1,.575+(q[2]-.575)*1.1)
def rosto(p,n,c,f1,f2,cur):
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];h=np.zeros(len(p));cab=ss(.60,.66,z)*ss(.80,.86,y);rel=(y-np.interp(z,pz,bot))/(np.interp(z,pz,top)-np.interp(z,pz,bot))
    # sela: fios de ponta preta em cima, cinza-creme nos lados, castanho nas orelhas/patas
    sela=ss(.52,.86,rel)*ss(.52,.40,z)*ss(-.62,-.48,z);fa=f1*.55+f2*.65;c=mix(c,[.040,.037,.035],np.clip(ss(.10,.55,fa)*sela*.75,0,1));c=mix(c,[.42,.37,.29],np.clip(ss(.12,.60,-fa)*sela*.45,0,1));me=ss(.18,.45,rel)*ss(.80,.55,rel)*(1-cab)*ss(.45,.55,y);c=c*(1+fa*.32*me)[:,None];c=mix(c,[.30,.205,.115],(ss(.46,.36,y)*ss(.12,.20,y)*ss(.2,.8,np.abs(n[:,0]))*.35))
    ba=np.exp(-((z-.185+(y-.62)*.35)/.045)**2)*ss(.62,.74,y)*ss(.80,.76,y);c=mix(c,[.05,.046,.043],ba*.45)   # mancha escura da espádua
    # cara
    ey=(.0385,.9470,.712);c=mix(c,[.115,.100,.085],np.exp(-((x-.0)/.017)**2)*ss(.72,.80,z)*ss(.90,.915,y)*ss(.885,.87,z)*.45);li=seg(y,z,(.950,.700),(.925,.640),.0065)*ss(.030,.040,x);c=mix(c,[.07,.062,.055],li*.6)
    c=mix(c,[.56,.51,.43],ss(.905,.890,y-(.80-z)*.10)*ss(.70,.77,z)*cab*.8);c=mix(c,[.56,.50,.41],gau(p,(.024,.9720,.735),(.012,.0075,.020))*.7)
    pore=noise(p,520);nar=np.clip(np.maximum(gau(p,(.0098,.9025,.915),(.0050,.0055,.0140)),gau(p,(.0160,.9008,.907),(.0042,.0034,.0090)))*1.6,0,1);cou=ss(.8855,.8915,z)*ss(.8885,.8925,y);c=mix(c,np.array([.040,.036,.036])*(1+pore*.35)[:,None],cou);c=mix(c,[.003,.003,.003],nar*cou);h+=cou*pore*.0008-nar*.004*cou;fz=np.exp(-(x/.0014)**2)*cou*ss(.905,.900,y);c=mix(c,[.006,.005,.005],fz);h-=.0012*fz
    yb=.8765+(.80-z)*.10;bo=np.exp(-((y-yb)/.0032)**2)*ss(.695,.715,z)*ss(.900,.890,z);c=mix(c,[.018,.015,.014],bo*.95);h-=.0030*bo;be=np.exp(-((y-yb+.0045)/.0035)**2)*ss(.70,.73,z)*ss(.885,.87,z);c=mix(c,[.045,.038,.036],be*.55)
    for zz,yy in((.838,.902),(.826,.896),(.828,.909),(.814,.903),(.846,.893)):q=gau(p,(.0285,yy,zz),(.02,.0018,.0018));c=mix(c,[.05,.045,.04],q*.7);h+=.0006*q
    h+=.0022*seg(y,z,(.936,.722),(.914,.800),.010)*ss(.015,.03,x);h-=.0022*seg(y,z,(.918,.735),(.900,.800),.008)*ss(.015,.03,x)
    of=ss(1.005,1.02,y);ve=np.abs(noise(p,70));den=of*ss(.1,.5,n[:,2]);c=mix(c,[.36,.27,.20],den*.45);c=c*(1-.30*den*ss(.16,.02,ve))[:,None];bd=of*(1-ss(.1,.5,n[:,2]));c=mix(c,[.20,.150,.095],bd*.5)
    pa=ss(.050,.034,y);zc=np.where(z>0,.310,-.390)
    for dx in(-.0165,0,.0165):q=np.exp(-((x-(.094+dx))/.0022)**2)*ss(.012,.024,z-zc)*pa;c=c*(1-.55*q)[:,None];h-=.0035*q
    so=ss(-.6,-.9,n[:,1])*ss(.022,.012,y);c=mix(c,[.030,.026,.025],so);h+=noise(p,300)*.0006*so;return c,h
S=dict(pz=pz,top=top,bot=bot,fl=fl+[(.094,.02,.35)],hl=hl+[(.094,.02,-.345)],H=.78,g=.0085,w=.038,cab=(.60,.68,.82,1.),pata=.04,pesc=((.72,.33),(.86,.55)),fr=640,comp=.020,fa=.00055,lm=.030,rosto=rosto,mus=1.0,som=.75,cost=.30)
cor=pinta('wolf.py','nz=noise(v1,9)','# ---- pelo',globals());ey=((.0385,.9470,.7120),.0118,(.66,.10,.74));rg=rigid('olhos',eyes2(*ey,[.44,.24,.040],[.62,.40,.10],.30,.86)+palpebra(*ey,[.10,.088,.076],(.50,.92),incl=.22)+bigodes(lambda r:(.026+.004*r.random(),.893+.016*r.random(),.812+.035*r.random()),(.9,-.15,.05),7,.075,.0004,[.03,.03,.03]),4)
nm=[b[0] for b in B];GA=[]
for nme,k,zc in(('garraFL',1,.310),('garraFR',-1,.310),('garraHL',1,-.390),('garraHR',-1,-.390)):
    ps=[]
    for dx,dz in((-.024,.026),(-.009,.040),(.009,.040),(.024,.026)):b_=np.array([(.094+dx)*k,.0225,zc+dz+.0195]);ps.append((*tube(bez([b_,b_+[0,.003,.007],b_+[0,-.002,.014],b_+[0,-.012,.0185]],5),[.0040,.0038,.0031,.0021,.0006],6),np.array([.030,.025,.022])))
    GA.append(rigid(nme,ps,nm.index(('fpaw' if zc>0 else 'hpaw')+('L' if k>0 else 'R'))))
def join(L_,name):
    o=0;at={k:[] for k in L_[0]['attrs']};ix=[]
    for m in L_:
        for k in at:at[k].append(m['attrs'][k])
        ix.append(m['idx']+o);o+=len(m['attrs']['POSITION'])
    return {'name':name,'attrs':{k:np.concatenate(q) for k,q in at.items()},'idx':np.concatenate(ix)}
save('lobo',[corpo2('lobo',v1,f1,W,t,L,cor,S),rg,join(GA,'garra')],B)
