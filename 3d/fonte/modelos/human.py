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
# dois jeitos de mão: relaxada (pose normal) e fechada em volta de um cabo (alvo "_GRIP")
def dobra(punho):
    Xf={}
    for b in order:
        p=B[b]['parent'];P=Xf[p] if p else (np.eye(3),np.zeros(3));Rm=np.eye(3)
        if b.startswith('finger'):
            s=b[-1];d=J[B[b]['tail']]-H(b);k=int(b[6]);seg=int(b[8]) if len(b)>8 and b[7]=='-' else 1
            palm=np.cross(H(f'finger2-1.{s}')-H(f'wrist.{s}'),H(f'finger5-1.{s}')-H(f'wrist.{s}'))*(1 if s=='L' else -1) # normal da palma
            ax=np.cross(d,-palm)
            if not punho:ang={1:.12}.get(k,.36+.05*k);Rm=rot(ax,ang)
            elif k>1:Rm=rot(ax,[1.02,1.38,.92][seg-1]*(1+.03*(k-3)))
            else:   # polegar: atravessa por cima dos dedos
                lado=H(f'finger5-1.{s}')-H(f'finger2-1.{s}');lado/=np.linalg.norm(lado);pn=palm/np.linalg.norm(palm);fr=H(f'finger3-1.{s}')-H(f'wrist.{s}');fr/=np.linalg.norm(fr)
                Rm=rot(fr,(TH[0] if seg==1 else 0)*(1 if s=='L' else -1))@rot(ax,TH[seg]) if seg==1 else rot(ax,TH[seg])
        h=H(b);Rw=P[0]@Rm;tw=P[0]@h+P[1]-Rw@h;Xf[b]=(Rw,tw)
    return Xf
TH=[.55,.30,.55,.75]
n=len(V)
def pele(Xf):
    Vp=np.zeros_like(V);sw=np.zeros(n);Wf=np.zeros((n,len(names)))
    for b,l in W.items():
        ix=np.array([a for a,_ in l]);ww=np.array([c for _,c in l])
        if not len(ix):continue
        Vp[ix]+=ww[:,None]*(V[ix]@Xf[b][0].T+Xf[b][1]);sw[ix]+=ww;Wf[ix,anc(b)]+=ww
    ok=sw>1e-6;Vp[ok]/=sw[ok,None];Vp[~ok]=V[~ok];Wf[ok]/=sw[ok,None];return Vp,Wf
Vp,Wf=pele(dobra(False));Xg=dobra(True);Vg,_=pele(Xg)
G=np.array(G);body=[i for i in range(len(F)) if G[i]=='body'];eyes=[i for i in range(len(F)) if G[i] in('helper-l-eye','helper-r-eye')]
ground=Vp[sorted({v for i in body for v in F[i]})][:,1].min()
Vp[:,1]-=ground;Vg[:,1]-=ground
bones=[{'name':r[0],'parent':-1 if r[1] is None else names.index(r[1]),'pos':(H(r[2])-[0,ground,0]).tolist()} for r in red]
hgt=Vp[[v for i in body for v in F[i]]][:,1].max();print('altura',hgt,'corpo',len(body),'olhos',len(eyes),{b['name']:np.round(b['pos'],3).tolist() for b in bones})
# centro e direção do cabo dentro da mão fechada, em relação ao punho
gr={}
for s_ in 'RL':
    cs=[]
    for k in(2,3,4,5):
        q=[];
        for g_ in(1,2,3):
            b=f'finger{k}-{g_}.{s_}';q.append(Xg[b][0]@H(b)+Xg[b][1])
        b=f'finger{k}-3.{s_}';q.append(Xg[b][0]@J[B[b]['tail']]+Xg[b][1]);cs.append(np.mean(q,0))
    cs=np.array(cs);w0=H(f'wrist.{s_}');a=cs[0]-cs[-1];gr[s_]={'c':(cs.mean(0)-w0).round(4).tolist(),'a':(a/np.linalg.norm(a)).round(4).tolist()}
print('pegada',gr);open('/home/claude/w3d/src/mao.js','w').write('/* onde passa o cabo na mão fechada (gerado por build/human.py) */\nexport const PEGA = '+json.dumps(gr)+';\n')
np.savez('/home/claude/w3d/build/human_raw.npz',V=Vp,W=Wf,G=Vg)
json.dump({'F':[F[i] for i in body],'FT':[FT[i] for i in body],'EF':[F[i] for i in eyes],'EFT':[FT[i] for i in eyes],'VT':VT.tolist(),'bones':bones},open('/home/claude/w3d/build/human_raw.json','w'))
