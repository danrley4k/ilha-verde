import json,numpy as np
from util3 import *
from glb import write
d=json.load(open('human_raw.json'));z=np.load('human_raw.npz');V=z['V'];W=z['W'];bones=d['bones'];nm=[b['name'] for b in bones]
bones[0]['pos'][2]=-.004
F=tri(d['F']);v,f,w=compact(V,F,W);N=normals(v,f);bi={n:i for i,n in enumerate(nm)}
arm=sum(w[:,bi[n+s]] for n in('arm','fore','hand') for s in'LR');head=w[:,bi['head']]+w[:,bi['neck']]
thL=w[:,bi['thighL']]+w[:,bi['shinL']];legs=sum(w[:,bi[n+s]] for n in('thigh','shin','foot','toe') for s in 'LR')
x,y,Z=v.T
meshes=[]
def out(name,v,f,w,col,extra=None):
    j,ww=top4(w);at={'POSITION':v,'NORMAL':normals(v,f),'COLOR_0':col,'JOINTS_0':j,'WEIGHTS_0':ww}
    if extra:at.update(extra)
    meshes.append({'name':name,'attrs':at,'idx':f});print(name,len(v),len(f))
# ---- camisa regata rasgada
def cloth(sel,off,it,n,yr,name,base,wr):
    fs=f[sel[f].all(1)];a,b,ww,nn=compact(v,fs,w,N);a,b,ww,nn=subdiv(a,b,ww,nn);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
    ed=np.zeros(len(a));e=np.sort(np.concatenate([b[:,[0,1]],b[:,[1,2]],b[:,[2,0]]]),1);u,c=np.unique(e,axis=0,return_counts=True);ed[u[c==1].ravel()]=1
    a0=a.copy();a=a+nn*off(a)[:,None]
    a=smooth(a,b,it,.5,1-ed*.6)
    # não deixa entrar no corpo
    t=cKDTree(v);dd,i=t.query(a);s=((a-v[i])*N[i]).sum(1);m=s<.006;a[m]+=N[i[m]]*(.006-s[m])[:,None]
    fold=noise(a*[1,.35,1],wr[0])*wr[1]+noise(a*[1,.6,1],wr[0]*2.1)*wr[1]*.45;a=a+nn*fold[:,None]
    keep=(a[:,1]>yr(a));b=b[keep[b].all(1)];a,b,ww=compact(a,b,ww)
    v1,f1=decimate(a,b,n);w1=transfer(a,ww,v1);w1/=w1.sum(1,keepdims=True)
    n1=noise(v1,9)*.5+noise(v1,31)*.35;hem=ss(.10,0,v1[:,1]-yr(v1));c=np.array(base)*(1+n1*.13)[:,None]*(1-.35*hem)[:,None]
    out(name,v1,f1,w1,np.clip(np.c_[c,np.ones(len(c))],0,1));return v1,f1
rag=lambda a,h:h+.022*noise(a*[1,.02,1],26)+.012*noise(a*[1,.02,1],70)
neckc=np.sqrt((x/.088)**2+((Z-.02)/.088)**2);selS=(y>.80)&(arm<.40)&~((y>1.405)&(neckc<1)&(Z>-.01))&~((y>1.44)&(neckc<1.02))&(w[:,bi['head']]<.02)
cloth(selS,lambda a:.012+.030*ss(1.22,.95,a[:,1]),70,2600,lambda a:rag(a,.90),'camisa',(.44,.395,.30),(15,.008))
selT=(y<.985)&(y>.42)&(arm<.1)
off=lambda a:.010+.020*ss(.85,.56,a[:,1])
sv,sf=cloth(selT,off,10,2400,lambda a:rag(a,.565),'calcao',(.055,.055,.065),(14,.006))
# ---- pele (tira o que fica escondido)
hid=((y>.66)&(y<1.33)&(arm<.25)&(legs<.97)&(head<.05))|((y>.66)&(y<1.0)&(arm<.05))
fs=f[~hid[f].all(1)];a,b,ww=compact(v,fs,w)
keep=np.clip(ss(1.5,1.56,a[:,1])*.75+ww[:,[bi['handL'],bi['handR']]].sum(1)*.35,0,1)
v1,f1=decimate(a,b,11500,keep);w1=transfer(a,ww,v1);w1/=w1.sum(1,keepdims=True)
X,Y,ZZ=v1.T;c=np.tile([.36,.185,.115],(len(v1),1));n1=noise(v1,14)*.05+noise(v1,60)*.05;c*=(1+n1)[:,None]
def spot(p,r,col,k,sx=True):
    global c
    q=v1.copy();
    if sx:q[:,0]=np.abs(q[:,0])
    m=np.exp(-(((q-np.array(p))/np.array(r))**2).sum(1))*k;c=c*(1-m[:,None])+np.array(col)*m[:,None]
hd=v1[Y>1.55];print('cabeca z max',hd[:,2].max(),'topo',Y.max(), 'nariz',hd[np.argmax(hd[:,2])])
nose=hd[np.argmax(hd[:,2])];ny=nose[1];nz=nose[2]
E=np.array(d['EF']);ev=V[np.unique(E)];ec=ev[ev[:,0]>0].mean(0);er=(ev[ev[:,0]>0].max(0)-ev[ev[:,0]>0].min(0))/2;print('olho',ec,er)
spot([0,ny-.036,nz-.02],[.024,.007,.03],[.27,.10,.08],.75);spot([.035,ny,nz-.05],[.022,.02,.03],[.40,.17,.115],.5)
spot([ec[0]+.003,ec[1]+.024,ec[2]+.018],[.021,.0055,.03],[.03,.02,.018],.95);spot([ec[0],ec[1],ec[2]+.012],[.02,.011,.03],[.20,.10,.07],.45)
jaw=ss(ny+.002,ny-.03,Y)*ss(ny-.115,ny-.085,Y)*ss(nz-.13,nz-.09,ZZ)*w1[:,bi['head']];c=c*(1-.38*jaw)[:,None]+np.array([.05,.045,.045])*(.38*jaw)[:,None]
ft=w1[:,[bi[k] for k in('toeL','toeR','footL','footR')]].sum(1);c*=(1-.25*ft)[:,None]
out('pele',v1,f1,w1,np.clip(np.c_[c,np.ones(len(c))],0,1))
# ---- olhos
eu=E[:, :];Ef=tri(d['EF']);a,b=compact(V,Ef);r=a.copy();sd=np.sign(a[:,0]);cen=np.where(sd[:,None]>0,ec,ec*[-1,1,1]);q=(a-cen);q/=np.linalg.norm(q,axis=1,keepdims=True)
ang=np.arccos(np.clip(q[:,2],-1,1));a2,b2,q2=subdiv(a,b,q);a2,b2,q2=subdiv(a2,b2,q2);q2/=np.linalg.norm(q2,axis=1,keepdims=True);cen=np.where(a2[:,:1]>0,ec,ec*[-1,1,1]);a2=cen+q2*er.mean();ang=np.arccos(np.clip(q2[:,2],-1,1))
ce=np.where((ang<.2)[:,None],[.005,.005,.005],np.where((ang<.44)[:,None],[.10,.045,.02],[.62,.58,.54]));we=np.zeros((len(a2),len(nm)));we[:,bi['head']]=1
out('olhos',a2,b2,we,np.c_[ce,np.ones(len(ce))])
# ---- cabelo (casca de pelo): couro cabeludo + direção
hc=np.array([0,ec[1]+.03,ec[2]-.085]);p=v-hc
front=ss(.02,.09,p[:,2]);line=np.where(p[:,2]>0,.0+.034*front,-.085+.03*ss(-.04,.0,p[:,2]))
side=np.abs(p[:,0]);ear=(side>.066)&(np.abs(p[:,2]+.0)<.030)&(p[:,1]<-.004)
selH=(w[:,bi['head']]>.5)&(p[:,1]>line)&~ear&(v[:,1]>1.56)
fs=f[selH[f].all(1)];a,b,nn=compact(v,fs,N);v1,f1=decimate(a,b,2200);nn=normals(v1,f1);q=v1-hc
t=np.c_[q[:,0]*2.2,-np.ones(len(q))*.9,np.where(q[:,2]>.045,.45,-.45)]+np.c_[noise(v1,18),noise(v1+3,18)*.4,noise(v1+7,18)]*.9
t-=nn*(t*nn).sum(1,keepdims=True);t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9
L=.046+.016*noise(v1,13)+.014*ss(0,-.08,q[:,2]);e=np.sort(np.concatenate([f1[:,[0,1]],f1[:,[1,2]],f1[:,[2,0]]]),1);u,cc=np.unique(e,axis=0,return_counts=True);L[u[cc==1].ravel()]*=.8
wh=np.zeros((len(v1),len(nm)));wh[:,bi['head']]=1;cH=np.array([.020,.017,.016])*(1+.35*noise(v1,40))[:,None]
out('cabelo',v1+nn*.002,f1,wh,np.clip(np.c_[cH,np.ones(len(cH))],0,1),{'_FUR':np.c_[t*1.3,L]})
write('/home/claude/w3d/out/humano.glb',meshes,bones)
import os;print(os.path.getsize('/home/claude/w3d/out/humano.glb')//1024,'KB')
