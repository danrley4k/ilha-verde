# base comum para esculpir bichos de 4 patas por campo de distância
import numpy as np,math,os
from skimage.measure import marching_cubes
from scipy.interpolate import PchipInterpolator as P
from scipy.ndimage import gaussian_filter
import scipy.sparse.csgraph as cg,scipy.sparse as sp
from util3 import *
from glb import write,normals
class Sc:
    def __init__(s,h,X,Y,Z):
        s.h=h;s.o=(0-X,Y[0],Z[0]);gx,gy,gz=np.arange(-X,X+h,h),np.arange(*Y,h),np.arange(*Z,h);s.X,s.Y,s.Z=(q.astype('f') for q in np.meshgrid(gx,gy,gz,indexing='ij'));s.A=np.abs(s.X);s.D=np.full(s.X.shape,9.,'f')
    def smin(s,a,b,k):
        q=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*q-k*q*(1-q)
    def cap(s,a,b,r1,r2):
        a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip(((s.A-a[0])*d[0]+(s.Y-a[1])*d[1]+(s.Z-a[2])*d[2])/(d@d),0,1);return np.sqrt((s.A-a[0]-t*d[0])**2+(s.Y-a[1]-t*d[1])**2+(s.Z-a[2]-t*d[2])**2)-(r1+(r2-r1)*t)
    def ell(s,c,r,rx=0):
        y=s.Y-c[1];z=s.Z-c[2]
        if rx:cs,sn=np.cos(rx),np.sin(rx);y,z=cs*y+sn*z,-sn*y+cs*z
        x=s.A-c[0];q=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);g=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)+1e-6;return q*(q-1)/g
    def U(s,d,k):s.D=s.smin(s.D,d,k)
    def torso(s,pz,top,bot,wd,end=.05,nar=.16):
        zz=np.clip(s.Z,pz[0],pz[-1]);T,B,W=(P(pz,q)(zz).astype('f') for q in(top,bot,wd));cy=(T+B)/2;hh=(T-B)/2;yy=(s.Y-cy)/hh;wv=W*(1-nar*yy-.10*np.clip(yy,0,1)**2);q=np.sqrt((s.A/wv)**2+yy**2+((s.Z-zz)/end)**2);s.D=np.minimum(s.D,((q-1)*np.minimum(W,hh)).astype('f'))
    def leg(s,p,r,k):
        for i in range(len(p)-1):s.U(s.cap(p[i],p[i+1],r[i],r[i+1]),k[i])
    def ear(s,b,t,w,th,n,k,cup=.5,pw=.75):   # folha: base, ponta, meia largura, espessura, normal (lado de dentro)
        b=np.array(b,float);t=np.array(t,float);a=t-b;L=np.linalg.norm(a);a/=L;n=np.array(n,float);n-=a*(n@a);n/=np.linalg.norm(n);c=np.cross(a,n);x,y,z=s.A-b[0],s.Y-b[1],s.Z-b[2];u=(x*a[0]+y*a[1]+z*a[2])/L;v=x*c[0]+y*c[1]+z*c[2];q=x*n[0]+y*n[1]+z*n[2];uc=np.clip(u,0,1);W=w*np.maximum(np.sin(np.pi*uc**pw),.02)+w*.35*(1-uc)*(uc<.5)*.6
        e=np.maximum(np.abs(v)-W,np.abs(q-cup*v*v/w)-th*(1-.5*uc));e=np.maximum(e,np.maximum(-u,u-1)*L);s.U(e.astype('f'),k)
    def mesh(s,n,keep,sm=2,blur=.6):
        D=gaussian_filter(s.D,blur);h=s.h;v,f,_,_=marching_cubes(np.pad(D,1,constant_values=1),0,spacing=(h,h,h));v=v.astype(float)+[s.o[0]-h,s.o[1]-h,s.o[2]-h];n0=normals(v,f)
        if ((v-v.mean(0))*n0).sum()<0:f=f[:,::-1]
        c,l=cg.connected_components(sp.csr_matrix((np.ones(len(f)*2),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(v),len(v))),directed=False);big=np.bincount(l).argmax();f=f[(l[f]==big).all(1)];v,f=compact(v,f);v=smooth(v,f,sm,.5);s.g=v[:,1].min();v[:,1]-=s.g;v1,f1=decimate(v,f,n,np.clip(keep(v),0,1),sym=True);print('malha',len(v1),len(f1),v1.min(0).round(3),v1.max(0).round(3));return v1,f1
def skeleton(c):
    """c: spine=[hips,spine,chest,neck,head,jaw,jawtip,headtip], fl, hl (6/5 pontos), scap, ear(base,ponta), tail(5)"""
    S=c['spine'];B=[('hips',-1,S[0]),('spine',0,S[1]),('chest',1,S[2]),('neck',2,S[3]),('head',3,S[4]),('jaw',4,S[5])];nm=[b[0] for b in B]
    def add(n,p,q):B.append((n,nm.index(p),tuple(q)));nm.append(n)
    fl,hl,tl=c['fl'],c['hl'],c['tail'];E={}
    for i,s in((1,'L'),(-1,'R')):
        g=lambda p:(p[0]*i,p[1],p[2])
        add('scap'+s,'chest',g(c['scap']));add('uarm'+s,'scap'+s,g(fl[1]));add('farm'+s,'uarm'+s,g(fl[2]));add('fcan'+s,'farm'+s,g(fl[3]));add('fpaw'+s,'fcan'+s,g(fl[4]));add('thigh'+s,'hips',g(c['hip']));add('shin'+s,'thigh'+s,g(hl[1]));add('hcan'+s,'shin'+s,g(hl[2]));add('hpaw'+s,'hcan'+s,g(hl[3]));add('ear'+s,'head',g(c['ear'][0]))
        for a,b in(('scap',fl[1]),('uarm',fl[2]),('farm',fl[3]),('fcan',fl[4]),('fpaw',fl[5]),('thigh',hl[1]),('shin',hl[2]),('hcan',hl[3]),('hpaw',hl[4]),('ear',c['ear'][1])):E[a+s]=g(b)
    for i in range(4):add('tail%d'%(i+1),'hips' if i==0 else 'tail%d'%i,tl[i]);E['tail%d'%(i+1)]=tl[i+1]
    E.update(jaw=S[6],head=S[7],neck=S[4],chest=S[3],spine=S[2],hips=S[1]);return B,E
def weights(v,f,B,E,rad,u,mods,it=3):
    x=v[:,0];W=np.zeros((len(v),len(B)))
    for i,(n,p,a) in enumerate(B):
        a=np.array(a,float);b=np.array(E[n],float);d=b-a;t=np.clip(((v-a)@d)/max(d@d,1e-9),0,1);ds=np.linalg.norm(v-a-t[:,None]*d,axis=1);k=n if n=='hips' else n.rstrip('LR1234');r=rad.get(k,.05);w=np.exp(-(np.maximum(ds/r-.55,0)*1.9)**2)+1e-9*np.exp(-ds/u)
        if n[-1]=='L' and n[:-1] in rad:w=w*ss(-.012*u,.025*u,x)
        if n[-1]=='R' and n[:-1] in rad:w=w*ss(-.012*u,.025*u,-x)
        if k in('farm','fcan','fpaw','uarm','shin','hcan','hpaw'):w=w*1.6
        if k in mods:w=w*mods[k](v)
        W[:,i]=w
    A=adj(len(v),f);W/=W.sum(1,keepdims=True)
    for _ in range(it):W=.5*W+.5*(A@W)
    return W
def sph(k=12):
    vs=[];fs=[]
    for a in range(k+1):
        for b in range(2*k):th=math.pi*a/k;ph=math.pi*b/k;vs.append([math.sin(th)*math.cos(ph),math.sin(th)*math.sin(ph),math.cos(th)])
    for a in range(k):
        for b in range(2*k):p=a*2*k+b;q=a*2*k+(b+1)%(2*k);fs+=[[p,p+2*k,q],[q,p+2*k,q+2*k]]
    return np.array(vs),np.array(fs)
def rigid(name,parts,bone):
    """parts: [(v,f,cor)]"""
    V=[];F=[];C=[];o=0
    for v,f,c in parts:V.append(v);F.append(f+o);C.append(np.broadcast_to(c,(len(v),3)));o+=len(v)
    V=np.concatenate(V);F=np.concatenate(F);j=np.zeros((len(V),4),int);j[:,0]=bone;w=np.zeros((len(V),4));w[:,0]=1;return {'name':name,'attrs':{'POSITION':V,'NORMAL':normals(V,F),'COLOR_0':np.c_[np.concatenate(C),np.ones(len(V))],'JOINTS_0':j,'WEIGHTS_0':w},'idx':F}
def eyes(c,r,d,iris,pup=.34,ir=.8,wide=1.):
    ps=[];u,q=sph();
    for s in(1,-1):
        D=np.array([s*d[0],d[1],d[2]],float);D/=np.linalg.norm(D);an=np.arccos(np.clip(u@D,-1,1));col=np.where((an<pup)[:,None],[.004,.004,.004],np.where((an<ir)[:,None],iris,[.012,.010,.009]));ps.append((u*r+np.array([s*c[0],c[1],c[2]]),q,col))
    return ps
def eyes2(c,r,d,base,claro,pup,ir,fenda=1.):
    from detalhe import iris
    ps=[];u,q=sph(18)
    for s in(1,-1):
        D=np.array([s*d[0],d[1],d[2]],float);D/=np.linalg.norm(D);an=np.arccos(np.clip(u@D,-1,1));bo=1+.045*np.exp(-(an/.55)**2);ps.append((u*(r*bo)[:,None]+np.array([s*c[0],c[1],c[2]]),q,iris(u,D,an,base,claro,pup,ir,fenda)))
    return ps
def tube(pts,rs,k=7):
    pts=np.array(pts,float);n=len(pts);V=[];F=[];up=np.array([0.,0,1])
    for i in range(n):
        d=pts[min(i+1,n-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d);a=np.cross(d,up);a/=np.linalg.norm(a)+1e-9;b=np.cross(d,a)
        for j in range(k):t=2*math.pi*j/k;V.append(pts[i]+rs[i]*(math.cos(t)*a+math.sin(t)*b))
    for i in range(n-1):
        for j in range(k):p=i*k+j;q=i*k+(j+1)%k;F+=[[p,p+k,q],[q,p+k,q+k]]
    V=np.array(V);F=np.array(F);nn=normals(V,F);c=np.repeat(pts,k,0)
    if ((V-c)*nn).sum()<0:F=F[:,::-1]
    return V,F
def bez(p,n=9):
    p=np.array(p,float);t=np.linspace(0,1,n)[:,None];return (1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
def flow(v,n,t,k=.3,s=12):
    t=t+np.c_[noise(v,s),noise(v+5,s),noise(v+9,s)]*k;t=t-n*(t*n).sum(1,keepdims=True)*.95;return t/(np.linalg.norm(t,axis=1,keepdims=True)+1e-9)
def body(v,f,n,c,W,t,L):
    j,w=top4(W);return {'name':'corpo','attrs':{'POSITION':v,'NORMAL':n,'COLOR_0':np.clip(np.c_[c,np.ones(len(c))],0,1),'JOINTS_0':j,'WEIGHTS_0':w,'_FUR':np.c_[t,L]},'idx':f}
def pinta(arq,ini,fim,env):   # reaproveita as linhas de cor do próprio script para pintar cada ponto da textura
    L=open(arq).read().split('\n');a=next(i for i,l in enumerate(L) if l.startswith(ini));b=next(i for i,l in enumerate(L) if i>a and l.startswith(fim));src='\n'.join(L[a:b])
    def cor(p,n):
        e=dict(env);x,y,z=p.T;e.update(v=p,n=n,x=x,y=y,z=z,ax=np.abs(x),v1=p,n1=n);exec(src,e);return e['c']
    return cor
def corpo2(nome,v,f,W,t,L,cor,S):
    from detalhe import assa
    mp,ix,uv=assa(nome,v,f,cor,t,L,S);n=normals(v,f);j,w=top4(W);return {'name':'corpo','attrs':{'POSITION':v[mp],'NORMAL':n[mp],'TEXCOORD_0':np.clip(uv,0,1),'JOINTS_0':j[mp],'WEIGHTS_0':w[mp],'_FUR':np.c_[t,L][mp]},'idx':ix}
def save(name,M,B):
    p='/home/claude/w3d/out/'+name+'.glb';write(p,M,[{'name':a,'parent':b,'pos':q} for a,b,q in B]);print(name,os.path.getsize(p)//1024,'KB')
mix=lambda a,b,t:a*(1-t[:,None])+np.asarray(b)*t[:,None]
gau=lambda v,c,r:np.exp(-(((np.c_[np.abs(v[:,0]),v[:,1:]]-np.array(c))/np.array(r))**2).sum(1))
