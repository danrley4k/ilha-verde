# leitor de BVH (captura de movimento CMU): posições e rotações de cada junta no mundo
import numpy as np
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);o=np.zeros(a.shape);i=np.ones(a.shape);M={'X':[[i,o,o],[o,c,-s],[o,s,c]],'Y':[[c,o,s],[o,i,o],[-s,o,c]],'Z':[[c,-s,o],[s,c,o],[o,o,i]]}[ax];return np.moveaxis(np.array(M),-1,0)
def ler(p):
    L=open(p).read().split('\n');J=[];st=[];i=0;nc=0
    while 'MOTION' not in L[i]:
        t=L[i].split()
        if t and t[0] in('ROOT','JOINT'):J.append({'n':t[1],'p':st[-1] if st else -1,'c':[],'o':None});st.append(len(J)-1)
        elif t and t[0]=='End':J.append({'n':J[st[-1]]['n']+'_fim','p':st[-1],'c':[],'o':None});st.append(len(J)-1)
        elif t and t[0]=='OFFSET':J[st[-1]]['o']=np.array([float(x) for x in t[1:4]])
        elif t and t[0]=='CHANNELS':J[st[-1]]['c']=[(nc+k,x) for k,x in enumerate(t[2:])];nc+=len(t)-2
        elif t and t[0]=='}':st.pop()
        i+=1
    nf=int(L[i+1].split()[1]);dt=float(L[i+2].split()[2]);D=np.array([[float(x) for x in l.split()] for l in L[i+3:i+3+nf] if l.strip()]);n=len(D);P={};Q={}
    for k,j in enumerate(J):
        R=np.tile(np.eye(3),(n,1,1));T=np.tile(j['o'],(n,1))
        for c,x in j['c']:
            if x.endswith('position'):T[:,'XYZ'.index(x[0])]=D[:,c]+(j['o']['XYZ'.index(x[0])] if 0 else 0)
            else:R=R@rot(x[0],np.radians(D[:,c]))
        if j['p']<0:P[j['n']]=T;Q[j['n']]=R
        else:
            a=J[j['p']]['n'];P[j['n']]=P[a]+np.einsum('nij,nj->ni',Q[a],T);Q[j['n']]=Q[a]@R
    return J,P,Q,dt
