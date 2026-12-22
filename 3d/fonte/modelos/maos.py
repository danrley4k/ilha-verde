# poses das mãos: resolve cada junta dos dedos até a pele encostar no cabo (sem atravessar) → src/mao.js
import json,sys,numpy as np
sys.path.insert(0,'/home/claude/w3d/build')
from scipy.optimize import minimize,differential_evolution
from scipy.spatial.transform import Rotation as Ro
from scipy.spatial import cKDTree
from glb import normals
d=json.load(open('/home/claude/w3d/build/human_raw.json'));z=np.load('/home/claude/w3d/build/human_raw.npz');V=z['V'];W=z['W'];NM=[b['name'] for b in d['bones']];ID={n:i for i,n in enumerate(NM)}
P={b['name']:np.array(b['pos']) for b in d['bones']};P.update({k:np.array(v) for k,v in d['tips'].items()});w0=P['handR'];P={k:v-w0 for k,v in P.items()}
F=[]
for f in d['F']:F.append(f[:3]);F.append([f[0],f[2],f[3]])if len(f)>3 else 0
F=np.array(F);col=[ID['handR']]+[ID[f'd{k}{g}R'] for k in range(1,6) for g in(1,2,3)]+[ID['torR'],ID['foreR']]
hw=W[:,col[:-1]].sum(1);fs=F[(hw[F]>.02).all(1)];u,inv=np.unique(fs,return_inverse=True);v=V[u]-w0;f=inv.reshape(-1,3);w=W[u][:,col];w/=w.sum(1,keepdims=True);N0=normals(v,f)
unit=lambda a:a/np.linalg.norm(a)
kn={k:P[f'd{k}1R'] for k in range(2,6)};U=unit(kn[2]-kn[5]);dedo=unit(np.mean([P[f'd{k}2R']-kn[k] for k in range(2,6)],0));n=np.cross(U,dedo);n=unit(n);
# a palma olha para o lado em que as pontas (de descanso) já se curvam
cv=np.mean([P[f'd{k}4R']-P[f'd{k}1R']-(P[f'd{k}2R']-P[f'd{k}1R'])*3 for k in range(2,6)],0);n*=np.sign(n@cv);print('lado da palma',n.round(2),'dedos',dedo.round(2),'nós',U.round(2),'curva',cv.round(3))
AX={}
for k in range(2,6):
    dr=unit(P[f'd{k}2R']-P[f'd{k}1R']);AX[k]=[unit(np.cross(dr,n))]*3   # girar +ângulo leva dr na direção de n
# polegar: a polpa olha para o meio da mão
dt=unit(P['d13R']-P['d12R']);alvo=(P['d31R']+P['d41R'])/2+n*.02-P['d13R'];pol=unit(alvo-dt*(alvo@dt));AXT=unit(np.cross(dt,pol));print('polegar polpa',pol.round(2))
def ossos(p):
    X={0:(np.eye(3),np.zeros(3))};out=[X[0]]
    for k in range(1,6):
        R=np.eye(3);t=np.zeros(3)
        for g in(1,2,3):
            if k==1:L=Ro.from_rotvec(p['t'][:3]) if g==1 else Ro.from_rotvec(AXT*p['t'][g+1])
            else:
                a=p['f'][k-2];L=Ro.from_rotvec(AX[k][g-1]*a[g-1])
                if g==1:L=Ro.from_rotvec(n*a[3])*L
            h=P[f'd{k}{g}R'];R2=R@L.as_matrix();t=R@h+t-R2@h;R=R2;out.append((R,t))
    out+=[X[0],X[0]];return out
def pele(p,ix=slice(None)):
    B=ossos(p);return sum(w[ix][:,[j]]*(v[ix]@R.T+t) for j,(R,t) in enumerate(B))
dom=w.argmax(1);seg=lambda k,g:np.where((dom==1+(k-1)*3+g-1)&(w.max(1)>.6))[0]
def junta(p,k,g):
    R,t=ossos(p)[1+(k-1)*3+min(g,3)-1];return R@P[f'd{k}{g}R']+t
def dist(q,c,a):r=q-c;return np.linalg.norm(r-np.outer(r@a,a),axis=1)
def solta(a=1.):return {'f':[[.16*a,.26*a,.14*a,.03],[.24*a,.34*a,.18*a,0],[.32*a,.40*a,.20*a,-.02],[.40*a,.42*a,.20*a,-.06]],'t':[0,0,0,.08*a,.10*a]}
MW=json.load(open('/home/claude/w3d/mh/makehuman/data/rigs/default_weights.mhw'))['weights'];mt=np.zeros(len(V))
for k in range(1,5):
    for i_,q_ in MW[f'metacarpal{k}.R']:mt[i_]+=q_
mt=mt[u];PALMA=np.where((mt>.55)&(N0@n>.3))[0];print('palma',len(PALMA))
def pega(r,incl,ds=.006,folga=0.,mole=.0012,fala=True):
    a=unit(U*np.cos(incl)+dedo*np.sin(incl));c=(kn[2]+kn[5])/2+dedo*ds;palma=PALMA
    lo,hi=-.02,.12
    for _ in range(40):
        m=(lo+hi)/2
        if dist(v[palma],c+n*m,a).min()<r-mole:lo=m
        else:hi=m
    c=c+n*(hi+folga);p=solta(0.)
    tot=0
    for k in range(2,6):
        sp=[.02,0,-.02,-.05][k-2]
        if r>.022:
            x=[0,0,0,sp];p['f'][k-2]=x
            for g,mx in((1,1.45),(2,1.80),(3,1.10)):   # fecha junta por junta até a pele encostar
                ix=seg(k,g)
                for q in np.arange(0,mx,.02):
                    x[g-1]=q;B=ossos(p);y=sum(w[ix][:,[j]]*(v[ix]@R.T+t) for j,(R,t) in enumerate(B) if w[ix][:,j].max()>1e-4)
                    if dist(y,c,a).min()<r-mole:break
            continue
        pr=np.array([.95,1.10,.85]);th=[np.percentile((v[seg(k,g)]-(P[f'd{k}{g}R']+P[f'd{k}{g+1}R'])/2)@unit(np.cross(AX[k][0],P[f'd{k}{g+1}R']-P[f'd{k}{g}R'])),93) for g in(1,2,3)]
        def custo(x):
            p['f'][k-2]=[*x,sp];B=ossos(p);o=0
            for g in(1,2,3):   # a polpa de cada osso olha para o cabo e encosta nele
                R,t=B[1+(k-1)*3+g-1];A,Z_=R@P[f'd{k}{g}R']+t,R@P[f'd{k}{g+1}R']+t;e=Z_-A;L=np.linalg.norm(e);e/=L;pn=np.cross(R@(Ro.from_rotvec(n*sp).apply(AX[k][0]) if 0 else AX[k][0]),e);mid=(A+Z_)/2;q=c-mid;q-=a*(q@a);sg=q@pn-(r-mole+th[g-1]);al_=(q@e)/L;o+=(sg*1000)**2*(3 if sg<0 else 1)+30*max(0,abs(al_)-.40)**2*4
            return o+6*((x-pr)**2).sum()+4e3*(max(0,-x.min())**2+max(0,x[2]-1.2)**2+max(0,x[1]-1.85)**2+max(0,x[0]-1.6)**2)
        b=min((minimize(custo,x0,method='Nelder-Mead',options={'maxiter':260,'xatol':1e-3,'fatol':1e-2}) for x0 in(pr,[.5,1.2,1.])),key=lambda s:s.fun);custo(b.x);tot+=b.fun
        if fala:print('  dedo',k,np.degrees(b.x).round(),'custo',round(b.fun,2))
    if not fala and r<.022:return tot
    q=pele(p);ou=np.where((dom>=4)&(dom<=12))[0];tv=np.where((dom>=1)&(dom<=3))[0];tq=cKDTree(q[ou]);nq=normals(q,f)[ou];gros=r<.022
    cen=lambda k,g:(junta(p,k,g)+junta(p,k,g+1))/2
    if gros:al=cen(2,3)*.45+cen(3,3)*.55;fo=al-c;fo-=a*(fo@a);fo=unit(fo);al=al+fo*.0175+a*.004
    else:   # objeto grosso: polegar do lado oposto aos dedos
        fo=unit(-dedo*.5+n*.9);fo-=a*(fo@a);fo=unit(fo);al=c+a*.022+fo*(r+.010)
    eix=[dt,AXT,unit(np.cross(dt,AXT))]
    def ct(x):
        p['t']=[*(AXT*x[0]+eix[2]*x[1]+dt*x[2]),x[3],x[4]];m=junta(p,1,3)*.4+junta(p,1,4)*.6;B=ossos(p);qv=sum(w[tv][:,[j]]*(v[tv]@R.T+t) for j,(R,t) in enumerate(B) if w[tv][:,j].max()>1e-4);dd,ii=tq.query(qv);sg=((qv-q[ou][ii])*nq[ii]).sum(1);pen=np.clip(-sg,0,.012)*(dd<.014);pc=np.clip(r-mole-dist(qv,c,a),0,1);lim=lambda y,l,h:max(0,l-y)**2+max(0,y-h)**2
        return ((m-al)**2).sum()*1e6+(pen**2).sum()*4e5+(pc**2).sum()*4e5+4000*(lim(x[0],-.6,1.1)+lim(x[1],-1.1,1.1)+lim(x[2],-.9,.9)+lim(x[3],-.05,.95)+lim(x[4],-.05,1.2))+4*(x**2).sum()
    de=differential_evolution(ct,[(-.6,1.1),(-1.1,1.1),(-.9,.9),(0,.95),(0,1.2)],seed=3,popsize=14,maxiter=90,polish=False,tol=1e-4);b=min((minimize(ct,np.array(x0),method='Powell',options={'maxiter':6000}) for x0 in(de.x,[.2,0,0,.4,.5])),key=lambda s:s.fun);ct(b.x);print('  polegar',b.x.round(2),'custo',round(b.fun,2),'até o alvo mm',(np.linalg.norm(junta(p,1,3)*.4+junta(p,1,4)*.6-al)*1000).round(1))
    return p,c,a
def pinca():
    p={'f':[[.80,.78,.30,.04],[.92,.86,.36,0],[.98,1.02,.5,-.02],[1.02,1.05,.5,-.05]],'t':[0,0,0,.3,.3]}
    def ct(x):
        p['t']=list(x);a=(junta(p,1,3)*.35+junta(p,1,4)*.65);b=(junta(p,2,3)*.35+junta(p,2,4)*.65);return ((np.linalg.norm(a-b)-.019)**2)*4e6+6*(x[:3]**2).sum()+max(0,x[3]-.8)**2*90+max(0,x[4]-.8)**2*90+max(0,-x[3])**2*200+max(0,-x[4])**2*200
    b=min((minimize(ct,x0,method='Powell') for x0 in([0,0,0,.3,.3],list(AXT*.4)+[.3,.3],list(-dedo*.5)+[.3,.3])),key=lambda s:s.fun);ct(b.x);print('pinça',b.x.round(2),round(b.fun,2));m=(junta(p,1,4)+junta(p,2,4))/2;return p,m
def desenha(L,arq,S=360):
    import cv2;rows=[]
    for nome,p,cil in L:
        q=pele(p);nn=normals(q,f);T=[(q,f,nn,(150,175,215))]
        if cil:
            c,a,r=cil;e=unit(np.cross(a,[.3,1,.2]));g=np.cross(a,e);th=np.linspace(0,2*np.pi,25)[:-1];ring=lambda s:c+a*s+r*(np.outer(np.cos(th),e)+np.outer(np.sin(th),g));cq=np.r_[ring(-.16),ring(.16)];cf=np.array([[i,(i+1)%24,24+i] for i in range(24)]+[[(i+1)%24,24+(i+1)%24,24+i] for i in range(24)]);cn=np.r_[ring(0)-c,ring(0)-c]/r;T.append((cq,cf,cn,(60,110,160)))
        im=[]
        for vd in(n,-n,U,unit(n+U+dedo*.3),unit(-U+n*.6),unit(dedo+n*.4)):
            vd=unit(vd);up=dedo if abs(vd@dedo)<.8 else U;rt=unit(np.cross(up,vd));up=np.cross(vd,rt);I=np.full((S,S,3),245,'f');Z=np.full((S,S),-9.,'f');ct=dedo*.075+n*.02;k=S/.24
            for q_,f_,n_,co in T:
                x=(q_-ct)@rt*k+S/2;y=S/2-(q_-ct)@up*k;zz=(q_-ct)@vd;lg=unit(vd+up*.7+rt*.4)
                for t in f_:
                    X,Y=x[t],y[t];ar=(X[1]-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(Y[1]-Y[0])
                    if abs(ar)<1e-6:continue
                    x0,x1=int(max(0,X.min())),int(min(S-1,X.max()+1));y0,y1=int(max(0,Y.min())),int(min(S-1,Y.max()+1))
                    if x1<x0 or y1<y0:continue
                    gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w1=((X[1]-gx)*(Y[2]-gy)-(X[2]-gx)*(Y[1]-gy))/ar;w2=((X[2]-gx)*(Y[0]-gy)-(X[0]-gx)*(Y[2]-gy))/ar;w3=1-w1-w2;m=(w1>=0)&(w2>=0)&(w3>=0);zp=w1*zz[t[0]]+w2*zz[t[1]]+w3*zz[t[2]];s=Z[y0:y1+1,x0:x1+1];m&=zp>s
                    if not m.any():continue
                    nr=w1[...,None]*n_[t[0]]+w2[...,None]*n_[t[1]]+w3[...,None]*n_[t[2]];sh=np.clip(nr@lg,0,1)*.75+.25;s[m]=zp[m];I[y0:y1+1,x0:x1+1][m]=(np.array(co)*sh[...,None])[m]
            I=I.astype('u1').copy();cv2.putText(I,nome,(6,16),0,.5,(0,0,200),1);im.append(I)
        rows.append(np.hstack(im))
    cv2.imwrite(arq,np.vstack(rows))
if __name__=='__main__':
    r=.0165;bs=min((pega(r,i_,d_,0.,.0022,False),i_,d_) for i_ in(.10,.18,.26) for d_ in(-.016,-.011,-.006,-.001));print('melhor encaixe',bs);pc,c,a=pega(r,bs[1],bs[2],0.,.0022);pp,pm=pinca();O={'solta':solta(1.),'cabo':pc,'pinca':pp,'aberta':{'f':[[-.10,.06,.04,.10],[-.10,.06,.04,.02],[-.08,.07,.04,-.06],[-.05,.08,.04,-.14]],'t':[*(-AXT*.15),0,0]},'concha':{'f':[[.42,.30,.18,-.03],[.46,.32,.18,0],[.50,.34,.18,.03],[.56,.36,.18,.07]],'t':[*(AXT*.10),.05,.10]},'punho':{'f':[[1.35,1.60,1.0,0]]*4,'t':pc['t']}}
    pb,cb,ab=pega(.034,.12,.012);O['bola']=pb;rd=lambda x:[round(float(q),4) for q in x]
    desenha([('cabo',pc,(c,a,r)),('sem cabo',pc,None),('aberta',O['aberta'],None)],'/tmp/maos.png',300)
    mir=lambda x:[x[0],-x[1],-x[2]]   # rotação espelhada para a mão esquerda
    G={'eixo':{'R':[rd(AX[k][0]) for k in range(2,6)],'L':[rd(mir(AX[k][0])) for k in range(2,6)]},'pol':{'R':rd(AXT),'L':rd(mir(AXT))},'palma':{'R':rd(n),'L':rd([-n[0],n[1],n[2]])},'dedo':{'R':rd(dedo),'L':rd([-dedo[0],dedo[1],dedo[2]])}}
    # abrir os dedos gira em volta da normal da palma: o eixo espelhado troca de sinal
    G['abre']={'R':rd(n),'L':rd(mir(n))};PO={k:{'f':[rd(q) for q in p['f']],'t':{'R':rd(p['t'][:3]),'L':rd(mir(p['t'][:3]))},'t2':rd(p['t'][3:])} for k,p in O.items()}
    PE={'R':{'c':rd(c),'a':rd(a)},'L':{'c':rd([-c[0],c[1],c[2]]),'a':rd([-a[0],a[1],a[2]])}};PB={'R':{'c':rd(cb),'a':rd(ab)},'L':{'c':rd([-cb[0],cb[1],cb[2]]),'a':rd([-ab[0],ab[1],ab[2]])}};PN={'R':rd(pm),'L':rd([-pm[0],pm[1],pm[2]])}
    open('/home/claude/w3d/src/mao.js','w').write('/* mãos: eixos das juntas, poses dos dedos e por onde passa o cabo (gerado por build/maos.py) */\nexport const PEGA = %s;\nexport const BOLA = %s;\nexport const PONTA = %s;\nexport const JUNTAS = %s;\nexport const MAOS = %s;\n'%tuple(json.dumps(x) for x in(PE,PB,PN,G,PO)));print('cabo',PE['R'])
