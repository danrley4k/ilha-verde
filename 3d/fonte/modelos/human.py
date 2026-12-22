import json,numpy as np,gzip,os
from glb import write,normals
R='/home/claude/w3d/mh/makehuman/data/'
V=[];VT=[];F=[];FT=[];G=[];g=''
for l in open(R+'3dobjs/base.obj'):
    p=l.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g':g=p[1]
    elif p[0]=='f':
        q=[x.split('/') for x in p[1:]];F.append([int(x[0])-1 for x in q]);FT.append([int(x[1])-1 for x in q]);G.append(g)
V=np.array(V);VT=np.array(VT)
def tgt(n,w):
    for l in open(R+'targets/'+n):
        if l[0]=='#' or not l.strip():continue
        p=l.split();V[int(p[0])]+=w*np.array([float(x) for x in p[1:4]])
M='macrodetails/'
tgt(M+'caucasian-male-young.target',1)
tgt(M+'universal-male-young-averagemuscle-averageweight.target',.45);tgt(M+'universal-male-young-maxmuscle-averageweight.target',.55)
V*=.1
sk=json.load(open(R+'rigs/default.mhskel'));W=json.load(open(R+'rigs/default_weights.mhw'))['weights']
J={k:V[v].mean(0) for k,v in sk['joints'].items()}
B=sk['bones']
H=lambda b:J[B[b]['head']]
# ossos reduzidos
red=[('hips',None,'root'),('spine','hips','spine04'),('chest','spine','spine02'),('neck','chest','neck01'),('head','neck','head')]
for s in 'LR':
    red+=[(f'clav{s}','chest',f'clavicle.{s}'),(f'arm{s}',f'clav{s}',f'upperarm01.{s}'),(f'fore{s}',f'arm{s}',f'lowerarm01.{s}'),(f'hand{s}',f'fore{s}',f'wrist.{s}'),(f'thigh{s}','hips',f'upperleg01.{s}'),(f'shin{s}',f'thigh{s}',f'lowerleg01.{s}'),(f'foot{s}',f'shin{s}',f'foot.{s}'),(f'toe{s}',f'foot{s}',f'toe2-1.{s}')]
names=[r[0] for r in red];src={r[2]:i for i,r in enumerate(red)}
def anc(b):
    while b is not None:
        if b in src:return src[b]
        if b.startswith('toe'):return names.index('toe'+b[-1])
        if b.startswith('shoulder01'):return names.index('clav'+b[-1])
        b=B[b]['parent']
    return 0
# dedos curvados de leve (na pose de descanso) + abre menos os braços depois no jogo
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
order=[];
def walk(b):
    order.append(b)
    for c in B:
        if B[c]['parent']==b:walk(c)
walk('root')
Xf={}
for b in order:
    p=B[b]['parent'];P=Xf[p] if p else (np.eye(3),np.zeros(3));Rm=np.eye(3)
    if b.startswith('finger') :
        s=b[-1];d=J[B[b]['tail']]-H(b)
        palm=np.cross(H(f'finger2-1.{s}')-H(f'wrist.{s}'),H(f'finger5-1.{s}')-H(f'wrist.{s}'))*(1 if s=='L' else -1) # normal da palma
        ax=np.cross(d,-palm) ; 
        ang={'1':.12}.get(b[6],.36+.05*int(b[6]))
        Rm=rot(ax,-ang if False else ang)
    h=H(b);Rw=P[0]@Rm;tw=P[0]@h+P[1]-Rw@h;Xf[b]=(Rw,tw)
n=len(V);Wf=np.zeros((n,len(names)));Vp=np.zeros_like(V);sw=np.zeros(n)
for b,l in W.items():
    ix=np.array([a for a,_ in l]);ww=np.array([c for _,c in l])
    if not len(ix):continue
    Vp[ix]+=ww[:,None]*(V[ix]@Xf[b][0].T+Xf[b][1]);sw[ix]+=ww;Wf[ix,anc(b)]+=ww
ok=sw>1e-6;Vp[ok]/=sw[ok,None];Vp[~ok]=V[~ok];Wf[ok]/=sw[ok,None]
G=np.array(G);body=[i for i in range(len(F)) if G[i]=='body'];eyes=[i for i in range(len(F)) if G[i] in('helper-l-eye','helper-r-eye')]
ground=Vp[sorted({v for i in body for v in F[i]})][:,1].min()
Vp[:,1]-=ground
bones=[{'name':r[0],'parent':-1 if r[1] is None else names.index(r[1]),'pos':(H(r[2])-[0,ground,0]).tolist()} for r in red]
hgt=Vp[[v for i in body for v in F[i]]][:,1].max();print('altura',hgt,'corpo',len(body),'olhos',len(eyes),{b['name']:np.round(b['pos'],3).tolist() for b in bones})
np.savez('/home/claude/w3d/build/human_raw.npz',V=Vp,W=Wf)
json.dump({'F':[F[i] for i in body],'FT':[FT[i] for i in body],'EF':[F[i] for i in eyes],'EFT':[FT[i] for i in eyes],'VT':VT.tolist(),'bones':bones},open('/home/claude/w3d/build/human_raw.json','w'))
