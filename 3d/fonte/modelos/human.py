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
for s in 'LR':   # antebraço que torce e dedos de verdade (3 ossos cada)
    red.append((f'tor{s}',f'fore{s}',f'lowerarm02.{s}'))
    for k in range(1,6):
        for g_ in range(1,4):red.append((f'd{k}{g_}{s}',f'hand{s}' if g_==1 else f'd{k}{g_-1}{s}',f'finger{k}-{g_}.{s}'))
names=[r[0] for r in red];src={r[2]:i for i,r in enumerate(red)}
def anc(b):
    while b is not None:
        if b in src:return src[b]
        if b.startswith('toe'):return names.index('toe'+b[-1])
        if b.startswith('shoulder01'):return names.index('clav'+b[-1])
        b=B[b]['parent']
    return 0
n=len(V);Wf=np.zeros((n,len(names)));sw=np.zeros(n)
for b,l in W.items():
    ix=np.array([a for a,_ in l]);ww=np.array([c for _,c in l])
    if len(ix):sw[ix]+=ww;Wf[ix,anc(b)]+=ww
ok=sw>1e-6;Wf[ok]/=sw[ok,None];Vp=V.copy()
G=np.array(G);body=[i for i in range(len(F)) if G[i]=='body'];eyes=[i for i in range(len(F)) if G[i] in('helper-l-eye','helper-r-eye')]
ground=Vp[sorted({v for i in body for v in F[i]})][:,1].min()
Vp[:,1]-=ground
bones=[{'name':r[0],'parent':-1 if r[1] is None else names.index(r[1]),'pos':(H(r[2])-[0,ground,0]).tolist()} for r in red]
hgt=Vp[[v for i in body for v in F[i]]][:,1].max();print('altura',hgt,'corpo',len(body),'olhos',len(eyes),{b['name']:np.round(b['pos'],3).tolist() for b in bones})
tips={f'd{k}4{s_}':(J[B[f'finger{k}-3.{s_}']['tail']]-[0,ground,0]).tolist() for s_ in 'LR' for k in range(1,6)}
np.savez('/home/claude/w3d/build/human_raw.npz',V=Vp,W=Wf)
json.dump({'F':[F[i] for i in body],'FT':[FT[i] for i in body],'EF':[F[i] for i in eyes],'EFT':[FT[i] for i in eyes],'VT':VT.tolist(),'bones':bones,'tips':tips},open('/home/claude/w3d/build/human_raw.json','w'))
