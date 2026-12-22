import json,numpy as np
from util3 import *
from glb import write
d=json.load(open('human_raw.json'));z=np.load('human_raw.npz');V=z['V'];W=z['W'];Vgr=z['G'];bones=d['bones'];nm=[b['name'] for b in bones]
bones[0]['pos'][2]=-.004
F=tri(d['F']);v,f,w,vg=compact(V,F,W,Vgr);N=normals(v,f);bi={n:i for i,n in enumerate(nm)}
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
fs=f[~hid[f].all(1)];a,b,ww,ag=compact(v,fs,w,vg)
keep=np.clip(ss(1.5,1.56,a[:,1])*.75+ww[:,[bi['handL'],bi['handR']]].sum(1)*.92,0,1)
v1,f1=decimate(a,b,14500,keep);w1=transfer(a,ww,v1);w1/=w1.sum(1,keepdims=True)
# mão fechada: cada ponto segue a pele original logo abaixo (na mesma normal, para não misturar um dedo com o vizinho)
na=normals(a,b);n1_=normals(v1,f1);dd,ii=cKDTree(np.c_[a,na*.012]).query(np.c_[v1,n1_*.012],k=3);wg=1/np.maximum(dd,1e-6)**2;wg/=wg.sum(1,keepdims=True);dg=((ag-a)[ii]*wg[...,None]).sum(1);dg*=np.clip(w1[:,[bi['handL'],bi['handR']]].sum(1)*3,0,1)[:,None];dg[np.abs(dg).max(1)<2e-4]=0;gn=normals(v1+dg,f1);print('mão fechada: pontos',(np.abs(dg).max(1)>0).sum(),'maior',np.abs(dg).max().round(3))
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
# couro cabeludo escuro por baixo das mechas
hc=np.array([0,ec[1]+.03,ec[2]-.085]);
def cabeca(P):
    p=P-hc;fr=ss(.02,.09,p[:,2]);ln=np.where(p[:,2]>0,.0+.034*fr,-.085+.03*ss(-.04,.0,p[:,2]));sd_=np.abs(p[:,0]);ear=np.exp(-((sd_-.078)/.016)**2-(p[:,2]/.030)**2-((p[:,1]+.030)/.034)**2);return ss(-.004,.010,p[:,1]-ln)*(1-np.clip(ear*1.6,0,1))*(P[:,1]>1.55)
hm=cabeca(v1)*ss(.3,.6,w1[:,bi['head']]);c=c*(1-hm[:,None]*.93)+np.array([.014,.011,.010])*hm[:,None]*.93
# unhas, nós dos dedos e palma mais clara
hw=w1[:,[bi['handL'],bi['handR']]].sum(1);c*=(1+.10*hw*noise(v1,120))[:,None]
out('pele',v1,f1,w1,np.clip(np.c_[c,np.ones(len(c))],0,1),{'_GRIP':dg,'_GRIN':gn-n1_})
# ---- olhos
eu=E[:, :];Ef=tri(d['EF']);a,b=compact(V,Ef);r=a.copy();sd=np.sign(a[:,0]);cen=np.where(sd[:,None]>0,ec,ec*[-1,1,1]);q=(a-cen);q/=np.linalg.norm(q,axis=1,keepdims=True)
ang=np.arccos(np.clip(q[:,2],-1,1));a2,b2,q2=subdiv(a,b,q);a2,b2,q2=subdiv(a2,b2,q2);q2/=np.linalg.norm(q2,axis=1,keepdims=True);cen=np.where(a2[:,:1]>0,ec,ec*[-1,1,1]);a2=cen+q2*er.mean();ang=np.arccos(np.clip(q2[:,2],-1,1))
ce=np.where((ang<.2)[:,None],[.005,.005,.005],np.where((ang<.44)[:,None],[.10,.045,.02],[.62,.58,.54]));we=np.zeros((len(a2),len(nm)));we[:,bi['head']]=1
out('olhos',a2,b2,we,np.c_[ce,np.ones(len(ce))])
# ---- cabelo: mechas soltas (fitas com textura de fios), em camadas, da nuca para a testa
rg=np.random.default_rng(12);selH=(cabeca(v)>.45)&(w[:,bi['head']]>.5);fs=f[selH[f].all(1)];ar=np.linalg.norm(np.cross(v[fs[:,1]]-v[fs[:,0]],v[fs[:,2]]-v[fs[:,0]]),axis=1);NM=1150
k=rg.choice(len(fs),NM,p=ar/ar.sum());r1,r2=rg.random(NM),rg.random(NM);q1=np.sqrt(r1);bc=np.c_[1-q1,q1*(1-r2),q1*r2];root=(v[fs[k]]*bc[...,None]).sum(1);rn=(N[fs[k]]*bc[...,None]).sum(1);rn/=np.linalg.norm(rn,axis=1,keepdims=True)
P_,N_,U_,C_,I_=[],[],[],[],[];SG=5;bod=cKDTree(v);
red=np.array([-.012,.10,-.012])+hc*0+np.array([0,hc[1],hc[2]])*0
for m in range(NM):
    p=root[m];nn=rn[m];q=p-hc;top=ss(-.01,.07,q[1]);fro=ss(.02,.08,q[2]);bk=ss(.0,-.07,q[2]);sd_=np.sign(q[0]+1e-6)
    L=(.052+.030*top+.012*bk)*(.75+.5*rg.random());wd=(.0085+.006*rg.random())*(1.15 if top>.5 else 1)
    fl=np.array([sd_*(.25+.55*(1-top))+rg.normal()*.45,-.15-.95*(1-top)+rg.normal()*.2,.75*top*(1 if q[2]>-.03 else -.4)+fro*.35-.65*bk*(1-top)+rg.normal()*.40]);fl-=nn*(fl@nn);fl/=np.linalg.norm(fl)+1e-9
    lift=.55+.35*top;dr=nn*lift+fl*(1-lift*.45);dr/=np.linalg.norm(dr);cu=rg.normal(size=3)*.45;pt=p-nn*.004;pts=[pt];st=L/SG;sd3=np.cross(nn,fl);lado=sd3/np.linalg.norm(sd3);tw=rg.normal()*.5;lado=lado*np.cos(tw)+nn*np.sin(tw)
    for g in range(SG):
        t=(g+1)/SG;dr=dr+fl*.30+np.array([0,-1,0])*(.16+.30*t*(1-top*.4))+np.cross(cu,dr)*.28*np.sin(t*5+m);dr/=np.linalg.norm(dr);pt=pt+dr*st
        d_,i_=bod.query(pt);de=(pt-v[i_])@N[i_];mi=.006+.010*top*t
        if de<mi:pt=pt+N[i_]*(mi-de);
        pts.append(pt)
    pts=np.array(pts);b0=len(P_)*2*(SG+1);tone=.55+.75*rg.random();cr=rg.integers(0,4)/4
    PP=[];NN=[];UU=[];CC=[]
    for g in range(SG+1):
        t=g/SG;tg=pts[min(g+1,SG)]-pts[max(g-1,0)];tg/=np.linalg.norm(tg)+1e-9;l2=lado-tg*(lado@tg);l2/=np.linalg.norm(l2)+1e-9;w_=wd*(1-.45*t**2);out_=pts[g]-(hc+[0,.02,-.01]);out_/=np.linalg.norm(out_);fn=np.cross(l2,tg);fn*=np.sign(fn@out_)+1e-9;nm_=out_*.55+fn*.45;nm_/=np.linalg.norm(nm_)
        sh=.35+.65*ss(.0,.55,t)
        for e in(-1,1):PP.append(pts[g]+l2*w_*e*.5*(1.1 if g else .7));NN.append(nm_);UU.append([cr+(e*.5+.5)*.25,t]);CC.append([sh*tone,.5+.5*tone*.6,t,1])
    P_.append(PP);N_.append(NN);U_.append(UU);C_.append(CC);
    for g in range(SG):a=b0+g*2;I_+=[[a,a+1,a+2],[a+1,a+3,a+2]]
P_=np.array(P_).reshape(-1,3);N_=np.array(N_).reshape(-1,3);U_=np.array(U_).reshape(-1,2);C_=np.array(C_).reshape(-1,4);wh=np.zeros((len(P_),len(nm)));wh[:,bi['head']]=1;jj,wj=top4(wh);meshes.append({'name':'cabelo','attrs':{'POSITION':P_,'NORMAL':N_,'TEXCOORD_0':U_,'COLOR_0':np.clip(C_,0,1),'JOINTS_0':jj,'WEIGHTS_0':wj},'idx':np.array(I_)});print('cabelo',len(P_),len(I_))
write('/home/claude/w3d/out/humano.glb',meshes,bones)
import os;print(os.path.getsize('/home/claude/w3d/out/humano.glb')//1024,'KB')
