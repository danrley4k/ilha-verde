import base64,json,sys,numpy as np
sys.path.insert(0,'build')
from glb import write
from playwright.sync_api import sync_playwright
# tipo: preset, semente, altura (m), ajustes LOD0, ajustes LOD1
L0=lambda **k:k
T={
 'carvalho':('Oak Medium',35729,10.5,{'branch':{'sections':{'0':9,'1':6,'2':3},'segments':{'0':8,'1':5,'2':3},'children':{'0':7,'1':4,'2':3}},'leaves':{'count':10,'size':3.6}},{'branch':{'levels':2,'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}},'leaves':{'count':7,'size':7.8}}),
 'olmo':('Oak Large',4417,12.5,{'branch':{'sections':{'0':8,'1':4,'2':2},'segments':{'0':8,'1':5,'2':3}},'leaves':{'count':7,'size':4.5}},{'branch':{'levels':2,'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}},'leaves':{'count':5,'size':10.5}}),
 'freixo':('Ash Medium',36330,11,{'branch':{'sections':{'0':9,'1':5,'2':3,'3':2},'segments':{'0':8,'1':4,'2':3}},'leaves':{'count':10,'size':3.4}},{'branch':{'levels':2,'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}},'leaves':{'count':8,'size':7.4}}),
 'alamo':('Aspen Medium',46022,13,{'branch':{'segments':{'0':8,'1':4,'2':3}},'leaves':{'count':22,'size':2.1}},{'leaves':{'count':10,'size':3.6},'branch':{'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}}}),
 'betula':('Aspen Medium',991,9.5,{'branch':{'segments':{'0':8,'1':4,'2':3}},'leaves':{'count':20,'size':2.1}},{'leaves':{'count':10,'size':3.4},'branch':{'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}}}),
 'abeto':('Pine Medium',13977,14,{'branch':{'sections':{'0':10,'1':4},'segments':{'0':8,'1':3}},'leaves':{'count':18,'size':2.0}},{'leaves':{'count':6,'size':4.2},'branch':{'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}}}),
 'pinho':('Pine Large',2231,16,{'branch':{'sections':{'0':10,'1':4},'segments':{'0':8,'1':3}},'leaves':{'count':15,'size':2.9}},{'leaves':{'count':5,'size':5.6},'branch':{'sections':{'0':5,'1':3,'2':2},'segments':{'0':5,'1':3,'2':3}}}),
 'arb1':('Bush 1',5,1.5,{'branch':{'children':{'0':6,'1':3,'2':2},'sections':{'0':2,'1':2,'2':2,'3':2},'segments':{'0':3,'1':3,'2':3,'3':3}},'leaves':{'count':6,'size':3.4}},{'branch':{'levels':2,'children':{'0':6,'1':3,'2':2},'sections':{'0':2,'1':1,'2':1,'3':1},'segments':{'0':3,'1':3,'2':3,'3':3}},'leaves':{'count':5,'size':6.2}}),
 'arb2':('Bush 2',8,1.3,{'branch':{'sections':{'0':2,'1':2,'2':2,'3':1},'segments':{'0':3,'1':3,'2':3,'3':3}}},{'branch':{'levels':2,'sections':{'0':2,'1':1,'2':1,'3':1},'segments':{'0':3,'1':3,'2':3,'3':3}},'leaves':{'count':4,'size':6.0}}),
 'arb3':('Bush 3',9,1.6,{'branch':{'children':{'0':10,'1':3,'2':3},'sections':{'0':2,'1':2,'2':2,'3':2},'segments':{'0':3,'1':3,'2':3,'3':3}},'leaves':{'count':4,'size':3.6}},{'branch':{'levels':2,'children':{'0':10,'1':3,'2':3},'sections':{'0':2,'1':1,'2':1,'3':1},'segments':{'0':3,'1':3,'2':3,'3':3}},'leaves':{'count':4,'size':6.0}}),
}
D=lambda s,t:np.frombuffer(base64.b64decode(s),t)
def vdc(n):   # ordem espalhada: qualquer começo da lista cobre a árvore toda
    b=max(1,int(np.ceil(np.log2(max(2,n)))));return np.argsort([int(format(i,f'0{b}b')[::-1],2) for i in range(n)],kind='stable')
F1,F2=.36,.13   # quanto da copa fica na árvore média e na distante (igual ao main.js)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('http://localhost:8777/gentree.html')
    for k,(pr,sd,H,a,c) in T.items():
        g=pg.evaluate('a=>gen(...a)',[pr,sd,a]);R=lambda q:(D(q['p'],'f4').reshape(-1,3).copy(),D(q['n'],'f4').reshape(-1,3).copy(),D(q['u'],'f4').reshape(-1,2).copy(),D(q['i'],'u4').copy())
        P,N,U,I=R(g['tronco']);LP,LN,LU,LI=R(g['folhas']);s=H/max(P[:,1].max(),LP[:,1].max());P*=s;LP*=s
        # galhos: cada um ganha uma "vez" de sumir (0 = nunca); o raio serve para afinar até sumir
        tab=g['tab'];mx=g['max'];lv=np.array([t[0] for t in tab]);vez=np.zeros(len(tab))
        for L in range(1,int(lv.max())+1):
            ix=np.where(lv==L)[0];o=np.empty(len(ix));o[vdc(len(ix))]=(np.arange(len(ix))+.5)/len(ix)
            if mx==1:vez[ix]=o
            elif L==mx:vez[ix]=.38+.61*o
            elif L>=2:vez[ix]=.15+.20*o
        nP,nN,nU,nR,nK,nI=[],[],[],[],[],[];off=0
        for bi in np.argsort(vez,kind='stable'):
            _,v0,sc,sg,i0=tab[bi];m=(sc+1)*(sg+1);i1=i0+sc*sg*6;q=P[v0:v0+m];r=q.reshape(sc+1,sg+1,3);ce=r[:,:sg].mean(1,keepdims=True);nP.append(q);nN.append(N[v0:v0+m]);nU.append(U[v0:v0+m]);nR.append(np.linalg.norm(r-ce,axis=2).reshape(-1));nK.append(np.full(m,vez[bi]));nI.append(I[i0:i1].astype(int)-v0+off);off+=m
        P=np.concatenate(nP);N=np.concatenate(nN);U=np.concatenate(nU);I=np.concatenate(nI).astype('u4');ra=np.concatenate(nR);kk=np.concatenate(nK);ao=np.clip(.55+.45*(1-P[:,1]/H),0,1)
        assert (ra[kk>0]<.25).all(),ra[kk>0].max()
        M=[{'name':'tronco0','attrs':{'POSITION':P,'NORMAL':N,'TEXCOORD_0':U,'COLOR_0':np.c_[ao,np.clip(ra/.25,0,1),kk,np.ones(len(ao))]},'idx':I}]
        # folhas: cada tufo (2 cartões cruzados) na ordem espalhada
        u=8 if np.allclose(LP[:4].mean(0),LP[4:8].mean(0),atol=1e-3) else 4;n=len(LP)//u;od=vdc(n);sel=(od[:,None]*u+np.arange(u)).reshape(-1);LP=LP[sel];LN=LN[sel];LU=LU[sel];LI=(np.arange(len(LP)//4)[:,None]*4+np.array([0,1,2,0,2,3])).reshape(-1).astype('u4');lk=np.repeat(np.arange(n)/n,u)
        ce=np.array([0,LP[:,1].min()*.45+LP[:,1].max()*.55,0]);r=(LP-ce)/((LP.max(0)-LP.min(0))/2+1e-6);rr=np.linalg.norm(r,axis=1);nn=r/np.maximum(rr,1e-6)[:,None];LN=nn*.75+LN*.25;LN/=np.linalg.norm(LN,axis=1,keepdims=True);ao=np.clip(.35+.65*rr**1.5,0,1);ao=ao*(.8+.2*np.clip(r[:,1]*.5+.5,0,1))
        M.append({'name':'folhas0','attrs':{'POSITION':LP,'NORMAL':LN,'TEXCOORD_0':LU,'COLOR_0':np.c_[ao,np.full(len(ao),u/255),lk,np.ones(len(ao))]},'idx':LI})
        write(f'out/arv_{k}.glb',M);t=kk[I[::3]];print(k,'tronco',len(I)//3,(t<F1).sum(),(t<F2).sum(),'folhas',len(LI)//3,int(n*F1)*u//2,int(n*F2)*u//2,'u',u,'max',mx,'tam folha',round(float(np.linalg.norm(LP[0]-LP[2])),2))
    b.close()
