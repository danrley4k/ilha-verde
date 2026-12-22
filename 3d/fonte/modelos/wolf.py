# lobo esculpido por campo de distância (uniões suaves) -> malha + ossos + pele pintada + direção do pelo
import numpy as np
from skimage.measure import marching_cubes
from scipy.interpolate import PchipInterpolator as P
from scipy.ndimage import gaussian_filter
from util3 import *
from glb import write
h=.0065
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
U(ell((0,.902,.866),(.021,.017,.018)),.008)
U(ell((.030,.968,.700),(.022,.013,.030)),.020)   # sobrancelha
D=np.maximum(D,-(ell((.043,.945,.717),(.016,.012,.018))));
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
    for dx,dz,ry in((-.024,.026,0),(-.009,.040,0),(.009,.040,0),(.024,.026,0)):U(ell((.094+dx,.020,zc+dz),(.0125,.019,.024)),.006)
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
keep=np.clip(ss(.55,.66,v[:,2])*ss(.80,.88,v[:,1])*.72+ss(.10,.03,v[:,1])*.35,0,1)
v1,f1=decimate(v,f,6600,keep,sym=True);n1=normals(v1,f1);x,y,z=v1.T;ax=np.abs(x);s_=1+.10*ss(.50,.62,v1[:,2])*ss(.76,.84,v1[:,1]);v1=np.array([0,.915,.575])+(v1-np.array([0,.915,.575]))*s_[:,None];print('final',len(v1),len(f1))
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
ns=(ss(.853,.858,z)*ss(.888,.894,y))[:,None];ch=ch*(1-ns)+np.array([.012,.011,.011])*ns
c=c*(1-hm)+ch*hm;c*=(1+nz*.22)[:,None]
# ---- pelo: comprimento e direção
L=np.full(len(v1),.030);L+=.020*ss(.3,.9,up)*ss(-.5,-.3,z)*ss(.5,.3,z)+.030*ss(.18,.42,z)*ss(.62,.50,z)*ss(.45,.6,y)+.016*ss(.10,.0,rel)*ss(-.3,0,z)*ss(.45,.3,z)
L=np.where(z<-.50,.030+.030*ss(-.52,-.66,z),L);L*=ss(.16,.50,y)*.80+.20;L=np.where(y<.30,np.minimum(L,.010),L)
hd=ss(.56,.66,z)*ss(.78,.86,y);L=L*(1-hd)+(.016*ss(.76,.62,z)+.0035+.012*ss(.03,.06,ax)*ss(.70,.60,z))*hd;L=np.where(y>1.0,.0055,L);L=np.where(z>.835,.0012,L);L=L*(1-ey[:,0]);L=np.where(y<.045,.003,L)
t=np.tile([0,-.35,-1.],(len(v1),1));lg=ss(.55,.40,y);t=t*(1-lg[:,None])+np.array([0,-1,-.15])*lg[:,None];tm=tm[:,0];t=t*(1-tm[:,None])+np.array([0,-1,-.45])*tm[:,None];t+=np.c_[noise(v1,12),noise(v1+5,12),noise(v1+9,12)]*.35
t-=n1*(t*n1).sum(1,keepdims=True)*.95;t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9
M=[{'name':'corpo','attrs':{'POSITION':v1,'NORMAL':n1,'COLOR_0':np.clip(np.c_[c,np.ones(len(c))],0,1),'JOINTS_0':j,'WEIGHTS_0':ww,'_FUR':np.c_[t*1.0,L]},'idx':f1}]
# olhos
import math
def sph(cn,r,k=14):
    vs=[];fs=[]
    for a in range(k+1):
        for b in range(2*k):th=math.pi*a/k;ph=math.pi*b/k;vs.append([math.sin(th)*math.cos(ph),math.sin(th)*math.sin(ph),math.cos(th)])
    for a in range(k):
        for b in range(2*k):p=a*2*k+b;q=a*2*k+(b+1)%(2*k);fs+=[[p,p+2*k,q],[q,p+2*k,q+2*k]]
    return np.array(vs),np.array(fs)
ev=[];ef=[];ec=[];off=0
for s in(1,-1):
    u,q=sph(0,1);dr=np.array([s*.62,.10,.78]);dr/=np.linalg.norm(dr);an=np.arccos(np.clip(u@dr,-1,1));col=np.where((an<.30)[:,None],[.004,.004,.004],np.where((an<.72)[:,None],[.36,.19,.035],[.015,.012,.01]))
    ev.append(u*.0115+np.array([s*.0385,.9470,.7120]));ef.append(q+off);ec.append(col);off+=len(u)
ev=np.concatenate(ev);we=np.zeros((len(ev),4));we[:,0]=1;je=np.zeros((len(ev),4),int);je[:,0]=4
M.append({'name':'olhos','attrs':{'POSITION':ev,'NORMAL':normals(ev,np.concatenate(ef)),'COLOR_0':np.c_[np.concatenate(ec),np.ones(len(ev))],'JOINTS_0':je,'WEIGHTS_0':we},'idx':np.concatenate(ef)})
write('/home/claude/w3d/out/lobo.glb',M,[{'name':a,'parent':b,'pos':p} for a,b,p in B])
import os;print(os.path.getsize('/home/claude/w3d/out/lobo.glb')//1024,'KB')
