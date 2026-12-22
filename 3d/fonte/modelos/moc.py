# captura de movimento de uma pessoa real (CMU, pessoa 16) → ciclos em laço para o esqueleto do jogo → src/moc.js
import sys,json,base64,numpy as np
sys.path.insert(0,'/home/claude/w3d/build')
from bvh import ler
from scipy.spatial.transform import Rotation as Ro, Slerp
B=json.load(open('/home/claude/w3d/build/human_raw.json'))['bones'][:21];NM=[b['name'] for b in B];PO=np.array([b['pos'] for b in B]);PA=[b['parent'] for b in B];ID={n:i for i,n in enumerate(NM)}
MP={'hips':'Hips','spine':'Spine','chest':'Spine1','neck':'Neck1','head':'Head'}
for s,S in(('L','Left'),('R','Right')):MP.update({f'clav{s}':S+'Shoulder',f'arm{s}':S+'Arm',f'fore{s}':S+'ForeArm',f'hand{s}':S+'Hand',f'thigh{s}':S+'UpLeg',f'shin{s}':S+'Leg',f'foot{s}':S+'Foot',f'toe{s}':S+'ToeBase'})
def mini(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);c=np.cross(a,b);w=1+a@b;return Ro.from_quat([*c,w])
FIL={'arm':'fore','fore':'hand','thigh':'shin','shin':'foot'}
N=40
def clipe(arq,sim=.6):
    J,P,Q,dt=ler(f'/home/claude/w3d/moc/{arq}.bvh');n=len(P['Hips']);T={k:Ro.from_matrix(Q[v][0]) for k,v in MP.items()}
    leg=lambda p:np.linalg.norm(p('LeftLeg')-p('LeftUpLeg'))+np.linalg.norm(p('LeftFoot')-p('LeftLeg'));k=(np.linalg.norm(PO[ID['shinL']]-PO[ID['thighL']])+np.linalg.norm(PO[ID['footL']]-PO[ID['shinL']]))/leg(lambda j:P[j][0])
    H=P['Hips'];d=H[-1]-H[1];yaw=np.arctan2(d[0],d[2]);R0=Ro.from_euler('y',-yaw);f=np.array([np.sin(yaw),0,np.cos(yaw)])
    A={}
    for b in NM:
        A[b]=Ro.identity();s=b[-1];base=b[:-1]
        if base in FIL:
            pa={'fore':'arm','shin':'thigh'}.get(base);A0=A[pa+s] if pa else Ro.identity();dr=PO[ID[FIL[base]+s]]-PO[ID[b]];dt_=P[MP[FIL[base]+s]][0]-P[MP[b]][0];A[b]=mini(A0.apply(dr),dt_)*A0
        if base=='hand':A[b]=A['fore'+s]
    W={b:R0*Ro.from_matrix(Q[MP[b]])*T[b].inv()*A[b] for b in NM}
    # ciclo: do contato do pé direito ao próximo contato do mesmo pé
    x=((P['RightFoot']-H)@f)*k;hs=[i for i in range(6,n-6) if x[i]==x[max(1,i-25):i+26].max() and x[i]>.1];c=min(range(len(hs)-1),key=lambda i:abs((hs[i]+hs[i+1])/2-n/2));a0,b0=hs[c],hs[c+1];t=np.linspace(a0,b0,N+1);per=(b0-a0)*dt;fr=np.arange(n);C={}
    for b in NM:
        q=Slerp(fr,W[b])(t);dl=(q[0]*q[-1].inv()).as_rotvec();u=np.linspace(-.5,.5,N+1)[:,None];C[b]=(Ro.from_rotvec(dl*u)*q)[:-1]
    h=np.stack([np.interp(t,fr,((H@m)*k)) for m in(np.array([np.cos(yaw),0,-np.sin(yaw)]),np.array([0,1,0]),f)],1);v=(h[-1,2]-h[0,2])/per;h-=np.linspace(0,1,N+1)[:,None]*(h[-1]-h[0]);h=h[:-1];h[:,[0,2]]-=h[:,[0,2]].mean(0)
    # tira manqueira: mistura com o próprio espelho meio ciclo depois
    mir=lambda q:Ro.from_quat(q.as_quat()*[1,-1,-1,1]);tr=lambda b:b[:-1]+{'L':'R','R':'L'}[b[-1]] if b[-1] in 'LR' and b not in() and b[:-1] in('clav','arm','fore','hand','thigh','shin','foot','toe') else b;C2={}
    for b in NM:
        m=mir(C[tr(b)]).as_quat();m=np.roll(m,-N//2,0);m=Ro.from_quat(m);C2[b]=Ro.from_rotvec((m*C[b].inv()).as_rotvec()*sim*.5)*C[b]
    hm=np.roll(h*[-1,1,1],-N//2,0);h=h*(1-sim*.5)+hm*sim*.5
    return C2,h,v,per
def solto(arq,fr0,fr1,NK,giro,dur=None,laco=True):   # parado e nado: trecho em laço, sem passada
    J,P,Q,dt=ler(f'/home/claude/w3d/moc/{arq}.bvh');n=len(P['Hips']);T={k:Ro.from_matrix(Q[v][0]) for k,v in MP.items()};leg=lambda p:np.linalg.norm(p('LeftLeg')-p('LeftUpLeg'))+np.linalg.norm(p('LeftFoot')-p('LeftLeg'));k=(np.linalg.norm(PO[ID['shinL']]-PO[ID['thighL']])+np.linalg.norm(PO[ID['footL']]-PO[ID['shinL']]))/leg(lambda j:P[j][0]);H=P['Hips'];A={}
    if isinstance(giro,(int,float)):P2=(P['LeftUpLeg']-P['RightUpLeg'])[max(1,int(giro)-6):int(giro)+7].mean(0)
    f=P2 if isinstance(giro,(int,float)) else (P['LeftUpLeg']-P['RightUpLeg'])[1:].mean(0) if giro=='frente' else None
    yaw=np.arctan2(-f[2],f[0]) if f is not None else (lambda d:np.arctan2(d[0],d[2]))((P['Neck1']-H)[1:].mean(0));R0=Ro.from_euler('y',-yaw)
    for b in NM:
        A[b]=Ro.identity();sd=b[-1];base=b[:-1]
        if base in FIL:
            pa={'fore':'arm','shin':'thigh'}.get(base);A0=A[pa+sd] if pa else Ro.identity();dr=PO[ID[FIL[base]+sd]]-PO[ID[b]];dt_=P[MP[FIL[base]+sd]][0]-P[MP[b]][0];A[b]=mini(A0.apply(dr),dt_)*A0
        if base=='hand':A[b]=A['fore'+sd]
    W={b:R0*Ro.from_matrix(Q[MP[b]])*T[b].inv()*A[b] for b in NM}
    if isinstance(fr0,tuple):   # procura o melhor laço: pose e velocidade iguais no começo e no fim
        q=np.stack([W[b].as_quat() for b in NM if b[:4]!='hand'],1);bs=(9,0,0)
        for a in range(fr0[0],fr0[1],3):
            for L in range(fr1[0],fr1[1],2):
                if a+L+4>=n:break
                d=np.arccos(np.clip(np.abs((q[a]*q[a+L]).sum(1)),0,1)).sum()+np.arccos(np.clip(np.abs((q[a+4]*q[a+L+4]).sum(1)),0,1)).sum();bs=min(bs,(d,a,L))
        fr0,fr1=bs[1],bs[1]+bs[2];print(arq,'laço',bs)
    t=np.linspace(fr0,fr1,NK+1);per=(fr1-fr0)*dt;fr=np.arange(n);C={};u=np.linspace(-.5,.5,NK+1)[:,None]
    if not laco:
        t=np.linspace(fr0,fr1,NK)
        for b in NM:C[b]=Slerp(fr,W[b])(t)
        h=np.stack([np.interp(t,fr,c) for c in (R0.apply(H)*k).T],1);return C,h,per
    for b in NM:q=Slerp(fr,W[b])(t);dl=(q[0]*q[-1].inv()).as_rotvec();C[b]=(Ro.from_rotvec(dl*u)*q)[:-1]
    h=np.stack([np.interp(t,fr,c) for c in (R0.apply(H)*k).T],1);h-=np.linspace(0,1,NK+1)[:,None]*(h[-1]-h[0]);h=h[:-1];h-=h.mean(0);return C,h,per
def grava(C):
    q=np.stack([C[b].as_quat() for b in NM],1)
    for j in range(len(NM)):
        for i in range(1,len(q)):
            if (q[i,j]@q[i-1,j])<0:q[i,j]*=-1
        if (q[0,j]@q[-1,j])<0:print('sinal',NM[j])
    return base64.b64encode((q*32767).round().astype('<i2').tobytes()).decode()
def fk(C,h,y0):
    P=[None]*len(B);Q=[None]*len(B)
    for i,b in enumerate(B):
        Q[i]=C[b['name']]
        if PA[i]<0:P[i]=np.c_[h[:,0],h[:,1],h[:,2]]
        else:P[i]=P[PA[i]]+Q[PA[i]].apply(PO[i]-PO[PA[i]])
    return P,Q
def sola(P,Q,s):   # altura do ponto mais baixo do pé: calcanhar, bola, dedos
    f,t=ID['foot'+s],ID['toe'+s];a=PO[f];pts=[(f,[0,-a[1],-.055]),(f,[0,-a[1],.03])];q=[P[i]+Q[i].apply(o) for i,o in pts];b=PO[t];q+=[P[t]+Q[t].apply([0,-b[1],0]),P[t]+Q[t].apply([0,-b[1],.075])];return np.stack([x[:,1] for x in q],1),q
out={}
for nome,arq in(('anda','16_47'),('passo','16_22'),('trote','16_36'),('corre','16_46'),('aga','136_10')):
    C,h,v,per=clipe(arq)
    # pé: no meio do apoio a sola tem de estar deitada no chão (corrige a diferença de tornozelo entre as pessoas)
    P,Q=fk(C,h,0)
    for s,o in(('R',0),('L',N//2)):
        g=[(int(N*(.28 if nome in('anda','passo','aga') else .16))+o+j)%N for j in(-1,0,1)];z=C['foot'+s][g].apply([0,0,1]);pi=np.arcsin(np.mean(z[:,1]));lt=C['foot'+s][g].apply([1,0,0]);ro=np.arcsin(np.mean(lt[:,1]))
        fx=Ro.from_euler('x',pi)*Ro.from_euler('z',-ro);print(nome,s,'correção pé',np.degrees([pi,ro]).round(1))
        C['foot'+s]=C['foot'+s]*fx;C['toe'+s]=C['toe'+s]*fx
    from scipy.ndimage import gaussian_filter1d as gf
    for s in 'RL':l=(C['foot'+s].inv()*C['toe'+s]).as_rotvec();C['toe'+s]=C['foot'+s]*Ro.from_rotvec(gf(l,1.6,axis=0,mode='wrap'))   # dedos sem estalo
    fw=C['head'].apply([0,0,1]).mean(0);pt=np.arcsin(fw[1]/np.linalg.norm(fw))+np.radians(3);C['head']=Ro.from_euler('x',pt)*C['head']   # olhar no horizonte
    P,Q=fk(C,h,0);lo=np.minimum(sola(P,Q,'R')[0].min(1),sola(P,Q,'L')[0].min(1))
    from scipy.ndimage import gaussian_filter1d as gf
    if nome in('anda','passo','aga'):h[:,1]-=gf(lo,1.2,mode='wrap')
    else:h[:,1]-=np.percentile(lo,12)
    P,Q=fk(C,h,0);SR=sola(P,Q,'R');SL=sola(P,Q,'L');ap=(SR[0].min(1)<.02)
    bola=P[ID['toeR']][:,2]+v*np.arange(N)/N*per;print(nome,'v',round(v,2),'ciclo',round(per,3),'passada',round(v*per,2),'quadril y',h[:,1].min().round(3),h[:,1].max().round(3),'lado',np.ptp(h[:,0]).round(3),'apoio R',''.join('#' if a else '.' for a in ap),'min sola',SR[0].min().round(3))
    vb=np.abs(np.gradient(np.r_[bola[-3:]-v*per,bola,bola[:3]+v*per])[3:-3]/(per/N));cont=np.where((vb<v*.30)&(P[ID['toeR']][:,1]<.075))[0];cj=[int(c) for c in cont];cj=[c-N if c>N*.8 else c for c in cj];cw=[min(cj)/N,max(cj)/N];print('  bola parada',np.round(cw,3),'vel',vb[cont].mean().round(2))
    def g(b,ax=0):return np.degrees(C[b].as_euler('YXZ')[:,1]).round(0).astype(int)
    print('  coxaR',(-g('thighR'))[::4],'canela',(-g('shinR'))[::4],'pé',(-g('footR'))[::4],'braçoR',(-g('armR'))[::4],'tronco',g('chest')[::4])
    out[nome]={'v':round(float(v),3),'per':round(float(per),4),'h':h.round(4).tolist(),'c':[round(c,3) for c in cw],'q':grava(C)}
# parado (trocando o peso de perna), nado (crawl) e boiando (peito, com o corpo em pé)
JM=json.loads(open('/home/claude/w3d/src/mao.js').read().split('JUNTAS = ')[1].split(';\n')[0]);PALMA={k:np.array(v) for k,v in JM['palma'].items()}
def media(C,b,v):m=C[b].apply(v).mean(0);return m/np.linalg.norm(m)
def apruma(C,tronco,braco,ante,palma):   # leva a postura média para a de uma pessoa ereta e solta, sem tirar o balanço gravado
    for b,(rx,ry) in tronco.items():
        z=media(C,b,[0,0,1]);y=media(C,b,[0,1,0]);m=Ro.align_vectors(np.array([y,z]),np.array([[0,1,0],[0,0,1]]))[0];C[b]=Ro.from_euler('yx',[ry,rx],degrees=True)*m.inv()*C[b]
    for sd,i in(('L',1),('R',-1)):
        C['clav'+sd]=C['chest'];
        for b,f,al in(('arm','fore',braco),('fore','hand',ante)):
            d0=PO[ID[f+sd]]-PO[ID[b+sd]];C[b+sd]=mini(media(C,b+sd,d0),np.array([al[0]*i,al[1],al[2]]))*C[b+sd]
        ax=media(C,'fore'+sd,PO[ID['hand'+sd]]-PO[ID['fore'+sd]]);pn=media(C,'fore'+sd,PALMA[sd]);al=np.array([-palma[0]*i,palma[1],palma[2]]);u=pn-ax*(pn@ax);w=al-ax*(al@ax);an=np.arctan2(np.cross(u,w)@ax,u@w);print('  giro do antebraço',sd,np.degrees(an).round());C['fore'+sd]=Ro.from_rotvec(ax*an*.55)*C['fore'+sd];C['hand'+sd]=Ro.from_rotvec(ax*an*.45)*C['fore'+sd]
        # cotovelo: o braço de cima acompanha parte do giro
        a2=media(C,'arm'+sd,PO[ID['fore'+sd]]-PO[ID['arm'+sd]]);C['arm'+sd]=Ro.from_rotvec(a2*an*.30)*C['arm'+sd]
C,h,per=solto('139_02',8,930,64,'frente');apruma(C,{'hips':(0,0),'spine':(-1,0),'chest':(2,0),'neck':(3,0)},(.13,-1,-.01),(.02,-1,.17),(.92,0,-.32))
def fecha_pe(C,h,nome,lado=1.):
    for sd in 'RL':
        z=C['foot'+sd].apply([0,0,1]).mean(0);fx=Ro.from_euler('x',np.arcsin(z[1]/np.linalg.norm(z)));C['foot'+sd]=C['foot'+sd]*fx;C['toe'+sd]=C['foot'+sd]
    fw=C['head'].apply([0,0,1]).mean(0);C['head']=Ro.from_euler('x',np.arcsin(fw[1])+np.radians(3))*C['head'];h[:,0]*=lado;P,Q=fk(C,h,0);lo=np.minimum(sola(P,Q,'R')[0].min(1),sola(P,Q,'L')[0].min(1));h[:,1]-=lo;P,Q=fk(C,h,0);print(nome,round(per,2),'quadril',h.min(0).round(3),h.max(0).round(3),'pés x',[P[ID['foot'+s_]][:,0].mean().round(3) for s_ in 'LR'],'z',[P[ID['foot'+s_]][:,2].mean().round(3) for s_ in 'LR'],'mãos',[P[ID['hand'+s_]].mean(0).round(2).tolist() for s_ in 'LR']);out[nome]={'v':0,'per':per,'h':h.round(4).tolist(),'c':[0,1],'q':grava(C)}
fecha_pe(C,h,'parado',.55)
C,h,per=solto('136_10',(4,40),(120,230),48,'frente');fecha_pe(C,h,'agp')
for nome,arq,a,L in(('nada','126_12',(600,1700),(200,290)),('boia','126_04',(200,1100),(110,260))):
    C,h,per=solto(arq,a,L,N,'corpo');P,Q=fk(C,h,0);print(nome,round(per,2),'mão R z',(P[ID['handR']]-P[ID['armR']])[::5,2].round(2),'y',(P[ID['handR']]-P[ID['armR']])[::5,1].round(2),'cabeça y',P[ID['head']][::8,1].round(2),'pés y',P[ID['footR']][::8,1].round(2));out[nome]={'v':1.2,'per':per,'h':h.round(4).tolist(),'c':[0,1],'q':grava(C)}
# corte: de uma batida à outra (79_01, cortando lenha)
C,h,per=solto('79_01',CORTE[0],CORTE[1],56,'frente') if (CORTE:=(150,364)) else None
P,Q=fk(C,h,0);lo=np.minimum(sola(P,Q,'R')[0].min(1),sola(P,Q,'L')[0].min(1));h[:,1]-=lo;P,Q=fk(C,h,0);R=P[ID['handR']]+Q[ID['handR']].apply([-.03,-.05,.05]);L=P[ID['handL']]+Q[ID['handL']].apply([.03,-.05,.05]);d=R-L;print('corta',round(per,2),'quadril y',h[:,1].min().round(2),h[:,1].max().round(2),'pés',[P[ID['foot'+s_]].mean(0).round(2).tolist() for s_ in 'LR'],[np.ptp(P[ID['foot'+s_]],axis=0).round(2).tolist() for s_ in 'LR'])
for j in range(0,56,4):print('  ',j,'R',R[j].round(2),'L',L[j].round(2),'eixo',(d[j]/np.linalg.norm(d[j])).round(2),round(float(np.linalg.norm(d[j])),2))
out['corta']={'v':0,'per':per,'h':h.round(4).tolist(),'c':[0,1],'q':grava(C)}
# trechos sem laço: gestos parados (gestos) e arrancada/freada da corrida, com a distância percorrida
def trecho(nome,arq,t0,t1,fps,anda=False):
    J,P0,Q0,dt=ler(f'/home/claude/w3d/moc/{arq}.bvh');NK=int(round((t1-t0)*fps));C,h,per=solto(arq,t0/dt+1,t1/dt+1,NK,'frente',laco=False);P,Q=fk(C,h,0)
    for sd in 'RL':
        y=P[ID['foot'+sd]][:,1];g=np.argsort(y)[:max(3,NK//4)];z=C['foot'+sd][g].apply([0,0,1]).mean(0);fx=Ro.from_euler('x',np.arcsin(z[1]/np.linalg.norm(z)));C['foot'+sd]=C['foot'+sd]*fx;C['toe'+sd]=C['toe'+sd]*fx if anda else C['foot'+sd]
    P,Q=fk(C,h,0);SR=sola(P,Q,'R')[0].min(1);SL=sola(P,Q,'L')[0].min(1);lo=np.minimum(SR,SL)
    from scipy.ndimage import gaussian_filter1d as gf
    if anda:h[:,1]-=np.percentile(lo,20)
    else:h[:,1]-=gf(lo,1.)
    d=h[:,2]-h[0,2];o={'v':0,'per':round(per,4),'c':[0,1]}
    if anda:
        P,Q=fk(C,h,0);ap=[]
        for sd in 'RL':b=P[ID['toe'+sd]];v=np.linalg.norm(np.gradient(b[:,[0,2]],axis=0),axis=1)*fps;ap.append(((v<1.3)&(sola(P,Q,sd)[0].min(1)<.05)).astype(int).tolist())
        o['ap']=ap;sm=gf(np.gradient(d)*fps,1.2);o['vv']=np.maximum(sm,0).round(3).tolist();h[:,2]=0;tq_=np.clip(np.arange(NK)/(12 if nome=='freia' else NK-1),0,1);h[:,0]-=h[0,0]+(h[-1,0]-h[0,0])*tq_*tq_*(3-2*tq_) if nome=='freia' else h[0,0]+(h[-1,0]-h[0,0])*tq_   # o desvio de lado sai antes de os pés firmarem
    else:h[:,0]-=h[:,0].mean();h[:,2]-=h[:,2].mean()
    o['h']=h.round(4).tolist();o['q']=grava(C);out[nome]=o;print(nome,NK,'quadros',round(per,2),'s quadril y',h[:,1].min().round(2),h[:,1].max().round(2),o.get('vv',''),o.get('ap',''))
trecho('freia','143_02',0.02,1.45,24,True);trecho('sai','143_03',.98,1.72,24,True)
trecho('frio','79_68',.3,9.4,10);trecho('sopra','80_41',1.5,8.3,10);trecho('alonga','42_01',.7,4.9,10);trecho('espera','40_10',.2,7.0,8)
# deitar, levantar, agachar e comer: o corpo todo pode tocar o chão; o avanço do quadril sai separado (dz, dx) para mover a pessoa no mundo
RAIO={'hips':.105,'spine':.10,'chest':.11,'neck':.06,'head':.075,'foreL':.045,'foreR':.045,'handL':.028,'handR':.028,'shinL':.055,'shinR':.055,'armL':.06,'armR':.06}
def chao(nome,arq,t0,t1,fps,ref,pes=False):
    from scipy.ndimage import gaussian_filter1d as gf
    J,P0,Q0,dt=ler(f'/home/claude/w3d/moc/{arq}.bvh');NK=int(round((t1-t0)*fps));C,h,per=solto(arq,t0/dt+1,t1/dt+1,NK,ref/dt+1,laco=False);P,Q=fk(C,h,0)
    if pes:
        for sd in 'RL':g=np.r_[0,1,NK-2,NK-1];z=C['foot'+sd][g].apply([0,0,1]).mean(0);fx=Ro.from_euler('x',np.arcsin(z[1]/np.linalg.norm(z)));C['foot'+sd]=C['foot'+sd]*fx;C['toe'+sd]=C['foot'+sd]
        P,Q=fk(C,h,0)
    L=[P[ID[b]][:,1]-r for b,r in RAIO.items()]+[sola(P,Q,s)[0].min(1) for s in 'RL'];lo=np.min(L,0);h[:,1]-=gf(lo,.8);dz=h[:,2]-h[0,2];dx=h[:,0]-h[0,0]
    if pes:P,Q=fk(C,h,0);m=(P[ID['footL']]+P[ID['footR']])/2;e=h-m;h[:,0]=gf(e[:,0]-e[0,0],1.5);h[:,2]=gf(e[:,2]-e[0,2],1.5)
    else:h[:,0]=0;h[:,2]=0
    P,Q=fk(C,h,0);print(nome,NK,'q',round(per,2),'s quadril',h[::4,1].round(2),'dz',dz[-1].round(2),'dx',dx[-1].round(2),'cabeça-quadril z',(P[ID['head']]-P[ID['hips']])[::4,2].round(2),'mãos y',P[ID['handR']][::4,1].round(2));o={'v':0,'per':round(per,4),'c':[0,1],'h':h.round(4).tolist(),'q':grava(C)}
    if not pes:o['dz']=dz.round(3).tolist();o['dx']=dx.round(3).tolist()
    out[nome]=o
chao('cai','90_18',.42,1.75,18,.2);chao('levanta','140_08',1.0,5.6,9,5.4);chao('agacha','69_70',1.95,4.25,14,4.2,True);chao('come','79_15',.35,6.9,9,.2,True)
open('/home/claude/w3d/src/moc.js','w').write('/* Andar e correr gravados de uma pessoa real (captura de movimento). The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. Gerado por build/moc.py */\nexport const N = %d, OSSOS = %s, CL = %s;\n'%(N,json.dumps(NM),json.dumps(out)))
