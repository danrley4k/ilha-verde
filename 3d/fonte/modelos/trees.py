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
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('http://localhost:8777/gentree.html');print(pg.evaluate('presets()'))
    for k,(pr,sd,H,a,c) in T.items():
        M=[];info=[]
        s=None
        for lod,ov in enumerate((a,c)):
            g=pg.evaluate('a=>gen(...a)',[pr,sd,ov])
            for part in('tronco','folhas'):
                q=g[part];P=D(q['p'],'f4').reshape(-1,3).copy();N=D(q['n'],'f4').reshape(-1,3).copy();U=D(q['u'],'f4').reshape(-1,2).copy();I=D(q['i'],'u4')
                if part=='tronco' and s is None:s=H/max(P[:,1].max(),D(g['folhas']['p'],'f4').reshape(-1,3)[:,1].max())
                P*=s
                if part=='folhas':   # normais "esféricas" (copa com volume) + oclusão por profundidade na copa
                    ce=np.array([0,P[:,1].min()*.45+P[:,1].max()*.55,0]);r=(P-ce)/((P.max(0)-P.min(0))/2+1e-6);rr=np.linalg.norm(r,axis=1);nn=r/np.maximum(rr,1e-6)[:,None];N=nn*.75+N*.25;N/=np.linalg.norm(N,axis=1,keepdims=True);ao=np.clip(.35+.65*rr**1.5,0,1);ao=ao*(.8+.2*np.clip(r[:,1]*.5+.5,0,1))
                else:ao=np.clip(.55+.45*(1-P[:,1]/H),0,1)
                M.append({'name':f'{part}{lod}','attrs':{'POSITION':P,'NORMAL':N,'TEXCOORD_0':U,'COLOR_0':np.c_[ao,ao,ao,np.ones(len(ao))]},'idx':I});info.append(len(I)//3)
        write(f'out/arv_{k}.glb',M);print(k,info)
    b.close()
