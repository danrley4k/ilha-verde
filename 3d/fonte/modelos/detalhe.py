# textura de detalhe dos bichos: abre a pele (UV), pinta cor e relevo ponto a ponto (músculos, costelas, tendões, fios na direção do pelo, focinho) → a/pel_<bicho>.webp e _n.webp
import numpy as np,math,xatlas,cv2
from scipy.ndimage import distance_transform_edt,gaussian_filter
from util3 import noise,ss
from glb import normals
TX=1024;AS='/home/claude/w3d/a/'
def abre(v,f,cab,k=1.9):
    """cab: (z0,z1,y0) região da cabeça que ganha mais pontos de textura"""
    q=ss(cab[0],cab[1],v[:,2])*ss(cab[2]-.02*cab[3],cab[2]+.02*cab[3],v[:,1]);c=v[q>.9].mean(0);w=v+(v-c)*(q*(k-1))[:,None]
    at=xatlas.Atlas();at.add_mesh(w.astype('f'),f.astype('u4'),normals(v,f).astype('f'));co=xatlas.ChartOptions();co.max_iterations=3;co.normal_deviation_weight=1.6;po=xatlas.PackOptions();po.resolution=TX;po.padding=5;po.bilinear=True;po.rotate_charts=True;at.generate(co,po);mp,ix,uv=at[0];print('uv',at.chart_count,'pedaços',len(mp),'vértices, ocupa',round(at.utilization*100),'%',at.width,at.height);return mp.astype(int),ix.astype(int),uv
def pontos(v,n,f,uv,extra):
    """posição, normal e extras em cada ponto da textura"""
    P=np.zeros((TX,TX,3));N=np.zeros((TX,TX,3));X=[np.zeros((TX,TX,e.shape[1])) for e in extra];M=np.zeros((TX,TX),bool);SU=np.ones((TX,TX));SV=np.ones((TX,TX));U=uv*TX-.5
    for t in f:
        a,b,c=U[t];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)-1.2).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)+1.2).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,TX-1),min(y1,TX-1);d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-9:continue
        gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w1=((gx-a[0])*(c[1]-a[1])-(c[0]-a[0])*(gy-a[1]))/d;w2=((b[0]-a[0])*(gy-a[1])-(gx-a[0])*(b[1]-a[1]))/d;w0=1-w1-w2;e=1.1/max(np.sqrt(abs(d)),1.);k=(w0>-e)&(w1>-e)&(w2>-e);k&=~M[gy,gx]|((w0>=0)&(w1>=0)&(w2>=0))
        if not k.any():continue
        r,q=gy[k],gx[k];W=np.stack([w0[k],w1[k],w2[k]],1);P[r,q]=W@v[t];N[r,q]=W@n[t]
        for A,E in zip(X,extra):A[r,q]=W@E[t]
        M[r,q]=True;e1,e2=v[t[1]]-v[t[0]],v[t[2]]-v[t[0]];du1,dv1=b-a;du2,dv2=c-a;SU[r,q]=np.linalg.norm((e1*dv2-e2*dv1)/d);SV[r,q]=np.linalg.norm((e2*du1-e1*du2)/d)
    N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-9;return P,N,X,M,SU,SV
def fio(p,t,fr,n=7,comp=.010):   # ruído esticado na direção do pelo
    o=0
    for k in range(-n,n+1):o=o+noise(p+t*(k/n*comp*.5),fr)*(1-abs(k)/(n+1))
    return o/(n+1)*1.9
def seg(y,z,a,b,w):   # distância no plano lateral até a linha a-b → 0..1
    a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip(((y-a[0])*d[0]+(z-a[1])*d[1])/(d@d),0,1);return np.exp(-(((y-a[0]-t*d[0])**2+(z-a[1]-t*d[1])**2)/w**2))
def musculos(p,n,S):
    """relevo do corpo (m): espáduas, costelas, flanco, coxa, tendões e pescoço, a partir dos ossos do bicho"""
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];fl,hl=S['fl'],S['hl'];top=np.interp(z,S['pz'],S['top']);bot=np.interp(z,S['pz'],S['bot']);H=S['H'];w=S['w']*H;g=S['g']*H;lado=ss(.15,.6,np.abs(n[:,0]));Y=lambda q:q[1];Zz=lambda q:q[2];h=np.zeros(len(p));tq=lambda zz:float(np.interp(zz,S['pz'],S['top']));bq=lambda zz:float(np.interp(zz,S['pz'],S['bot']))
    sh,el,ca=fl[1],fl[2],fl[3];hp,st,ho=hl[0],hl[1],hl[2];cor=ss(bot-.02*H,bot+.05*H,y)
    zw=sh[2]-.20*H;h-=g*1.0*lado*seg(y,z,(tq(zw)-.07*H,zw),(el[1]+.10*H,el[2]-.035*H),w)          # atrás da espádua
    h-=g*.7*lado*seg(y,z,(tq(sh[2]-.02*H)-.10*H,sh[2]-.02*H),(sh[1]+.02*H,sh[2]+.055*H),w)          # frente da espádua
    h+=g*.55*lado*seg(y,z,(tq(sh[2]-.10*H)-.08*H,sh[2]-.10*H),(sh[1]+.02*H,sh[2]+.01*H),w*.8)       # crista da escápula
    h-=g*.6*lado*seg(y,z,(sh[1]+.10*H,sh[2]-.03*H),(el[1]+.03*H,el[2]+.03*H),w*.7);h+=g*.6*lado*seg(y,z,(sh[1]+.02*H,el[2]+.035*H),(el[1]+.05*H,el[2]-.005*H),w*1.1)   # tríceps
    r0,r1=el[2]-.10*H,hp[2]+.26*H;pt=.056*H;ph=(z+.30*(y-(bot+top)/2))/pt;h+=g*.34*np.cos(2*np.pi*ph)*lado*ss(r1-.04*H,r1+.05*H,z)*ss(r0+.03*H,r0-.05*H,z)*ss(bot+.06*H,bot+.14*H,y)*ss(top-.05*H,top-.14*H,y)*S.get('cost',1)   # costelas
    h-=g*.8*lado*seg(y,z,(bq(r1)+.11*H,r1+.10*H),(tq(r1)-.13*H,r1-.05*H),w*1.3)                      # vazio do flanco
    h-=g*.9*lado*seg(y,z,(st[1]+.05*H,st[2]+.035*H),(tq(hp[2]+.13*H)-.10*H,hp[2]+.13*H),w)           # dobra da virilha
    h+=g*1.0*seg(y,z,(tq(hp[2]+.13*H)-.055*H,hp[2]+.13*H),(tq(hp[2]+.11*H)-.065*H,hp[2]+.11*H),w*1.0)*ss(.2,.6,np.abs(n[:,0])+n[:,1]*.5)   # osso do quadril
    h-=g*.8*lado*seg(y,z,(hp[1]-.01*H,hp[2]-.045*H),(st[1]-.02*H,st[2]-.075*H),w*.85);h-=g*.6*lado*seg(y,z,(hp[1]+.05*H,hp[2]+.05*H),(st[1]+.10*H,st[2]-.01*H),w*.9)   # divisão da coxa
    m=((st[1]+ho[1])/2,(st[2]+ho[2])/2);h-=g*.95*lado*seg(y,z,(st[1]-.07*H,m[1]+.045*H*0+st[2]*.35+ho[2]*.65-.01*H),(ho[1]+.05*H,ho[2]+.028*H),w*.42)   # vão do tendão de Aquiles
    for dz,a in((.016,.55),(-.014,.5)):h-=g*a*seg(y,z,(el[1]-.05*H,el[2]*.6+ca[2]*.4+dz*H),(ca[1]+.05*H,ca[2]+dz*H),w*.30)*ss(el[1]+.02*H,el[1]-.05*H,y)*(z>0)   # antebraço
    h+=g*.55*seg(y,z,(ca[1]+.012*H,ca[2]+.012*H),(ca[1]-.018*H,ca[2]+.012*H),w*.45)*(z>0);h+=g*.6*seg(y,z,(ho[1]+.02*H,ho[2]-.012*H),(ho[1]-.02*H,ho[2]-.006*H),w*.40)*(z<0)   # joelho e jarrete
    for q,s in((ca,1),(ho,-1)):h-=g*.45*seg(y,z,(q[1]-.05*H,q[2]-.006*H),(S['pata'],(fl[4] if s>0 else hl[3])[2]-.004*H),w*.20)*((z>0) if s>0 else (z<0))   # tendão da canela
    nk0,nk1=S['pesc'];h-=g*.8*lado*seg(y,z,nk1,(sh[1]+.06*H,sh[2]+.06*H),w*.75);h+=g*.6*lado*seg(y,z,(nk1[0]+.055*H,nk1[1]-.02*H),(sh[1]+.17*H,sh[2]+.02*H),w*1.0);h-=g*.5*lado*seg(y,z,(nk1[0]+.12*H,nk1[1]-.05*H),(tq(sh[2]-.02*H)-.06*H,sh[2]+.02*H),w*.8)   # pescoço
    h+=noise(p,S.get('nz',9)/H)*g*.28*cor
    return h,g
def assa(nome,v,f,cor,t,L,S):
    """cor(v,n) → rgb; devolve nova malha com UV e grava as texturas"""
    mp,ix,uv=abre(v,f,S['cab']);n=normals(v,f);P,N,(T_,L_),M,SU,SV=pontos(v[mp],n[mp],ix,uv,[t[mp],L[mp][:,None]]);p=P[M];nn=N[M];tt=T_[M];tt/=np.linalg.norm(tt,axis=1,keepdims=True)+1e-9;l=L_[M][:,0];H=S['H']
    c=cor(p,nn);h,g=musculos(p,nn,S);fr=S['fr'];cur=np.clip(l/S['lm'],.12,1);f1=fio(p,tt,fr,7,S['comp']);f2=fio(p+3.1,tt,fr*.42,6,S['comp']*1.8);f3=noise(p,fr*.09)*.6+noise(p,fr*.035)*.6
    hs=S['fa']*(f1*.55+f2*.75)*cur;ca=1+S.get('som',1)*(-.34*np.clip(-h/g,0,1.2)+.10*np.clip(h/g,0,1));c=c*ca[:,None]*(1+(f1*.30+f2*.20)*cur+f3*.10)[:,None]
    c,h2=S['rosto'](p,nn,c,f1,f2,cur);ht=h*S.get('mus',1)+hs+h2
    G=np.zeros((TX,TX));G[M]=ht;d,(iy,ixx)=distance_transform_edt(~M,return_indices=True);G=G[iy,ixx];gx=(np.roll(G,-1,1)-np.roll(G,1,1))/2/SU[iy,ixx];gy=(np.roll(G,-1,0)-np.roll(G,1,0))/2/SV[iy,ixx];inn=distance_transform_edt(M)[iy,ixx]>1.5;gx=np.where(inn,gx,0);gy=np.where(inn,gy,0);gm=np.hypot(gx,gy);li=np.minimum(1,1.1/np.maximum(gm,1e-6));nx,ny=-gx*li,-gy*li;q=np.sqrt(1+nx*nx+ny*ny)
    NM=np.dstack([nx/q,ny/q,1/q])*.5+.5;C=np.zeros((TX,TX,3));C[M]=np.clip(c,0,1);C=C[iy,ixx];sr=np.where(C<.0031308,C*12.92,1.055*np.maximum(C,1e-6)**(1/2.4)-.055)
    from PIL import Image;import os
    for a,k,q_ in((sr,'',84),(NM,'_n',86)):Image.fromarray((np.clip(a,0,1)*255).round().astype('u1')).save(AS+f'pel_{nome}{k}.webp',quality=q_,method=6)
    print(nome,'texturas',[os.path.getsize(AS+f'pel_{nome}{k}.webp')//1024 for k in('','_n')],'KB, mm por ponto',round(float(np.median(SU[M])/TX*TX*1000),2));return mp,ix,uv
# ---- rosto: pálpebras e bigodes
def palpebra(c,r,d,cor_f,abre_=(.62,.95),esc=(.012,.010,.009),incl=0.,k=1.13):
    """casca em volta do olho com abertura amendoada: (meia altura, meia largura) em radianos"""
    out=[]
    for s in(1,-1):
        D=np.array([s*d[0],d[1],d[2]],float);D/=np.linalg.norm(D);R=np.cross([0,1,0],D);R/=np.linalg.norm(R);U=np.cross(D,R);c0=np.array([s*c[0],c[1],c[2]]);A=np.linspace(-1.75,1.75,27);V=[];C=[];F=[];Ny=9
        for up in(1,-1):
            o=len(V)
            for i,a in enumerate(A):
                q=max(0.,1-(a/abre_[1])**2);e0=abre_[0]*(.62 if up<0 else 1.)*math.sqrt(q)+.02;fi=a*s*incl
                for j in range(Ny):
                    t=j/(Ny-1);e=(e0+(1.62-e0)*t)*up+fi*(1-t);rr=r*(k-.10*max(0,1-t*5)+.05*math.sin(min(1,t*2.2)*math.pi)-.42*max(0,t-.55));dr=D*math.cos(e)*math.cos(a)+R*math.sin(a)*math.cos(e)+U*math.sin(e);p=c0+dr*rr;V.append(p);w=min(1,t*3.4);C.append(np.array(esc)*(1-w)+np.array(cor_f)*w)
            for i in range(len(A)-1):
                for j in range(Ny-1):
                    a_=o+i*Ny+j;b_=a_+Ny;q=[[a_,b_,a_+1],[b_,b_+1,a_+1]];F+=q if (up>0) else [[x[0],x[2],x[1]] for x in q]
        V=np.array(V);F=np.array(F);nn=normals(V,F)
        if ((V-c0)*nn).sum()<0:F=F[:,::-1]
        out.append((V,F,np.array(C)))
    return out
def bigodes(base,dirs,n,L,rad,cor,semente=3):
    """base: função (i,rng) → (x,y,z) de um lado"""
    from sculpt import tube,bez
    r=np.random.default_rng(semente);out=[]
    for s in(1,-1):
        for i in range(n):
            b=np.array(base(r));d=np.array(dirs)+r.normal(size=3)*[.10,.16,.22];d/=np.linalg.norm(d);l=L*(.55+.6*r.random());dn=np.array([0,-.35-.3*r.random(),-.25]);p=[b,b+d*l*.35,b+d*l*.7+dn*l*.10,b+d*l+dn*l*.34];p=[(q[0]*s,q[1],q[2]) for q in p];V,F=tube(bez(p,6),np.linspace(rad,rad*.12,6),3);out.append((V,F,np.array(cor)))
    return out
def iris(u,D,an,base,claro,pup,ir,fenda=1.):
    """cor do olho com raios na íris e pupila (fenda>1 = pupila deitada)"""
    R=np.cross([0,1,0],D);R/=np.linalg.norm(R);U=np.cross(D,R);a=u@R;b=u@U;q=np.sqrt((a/fenda)**2+(b*fenda)**2);th=np.arctan2(b,a);ray=.72+.28*np.sin(th*23+np.sin(th*7)*2)*.6+.25*np.sin(th*41);m=ss(math.sin(pup)*1.05,math.sin(ir)*.98,np.sin(np.minimum(an,1.57)));c=(np.array(claro)*(1-m)[:,None]+np.array(base)*m[:,None])*ray[:,None];c=np.where((q<math.sin(pup))[:,None],[.003,.003,.003],c);c=np.where((an>ir)[:,None],[.010,.008,.007],c);lb=ss(ir*.86,ir,an)*(an<=ir);return c*(1-.85*lb)[:,None]
