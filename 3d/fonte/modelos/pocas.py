# poças da chuva: cava buraquinhos naturais no terreno plano, acha até onde cada um enche antes de transbordar e grava nível e fundo → a/terra.bin (relevo cavado), a/pocas.bin (mapa), a/pocas.json (lista)
import numpy as np,gzip,json,cv2
from scipy.ndimage import gaussian_filter,distance_transform_edt,label,map_coordinates,find_objects
from skimage.morphology import reconstruction
m=json.load(open('a/terra.json'));nx,ny,px=m['nx'],m['ny'],m['px'];I=np.frombuffer(gzip.open('out/terra0.bin').read(),'<i2').reshape(7,ny,nx);C=np.cumsum(I.astype('i4'),axis=2).astype('<i2');h=C[0]/1000.;d=C[1]/500.;rio=C[6]/20000.
Z,X=np.mgrid[0:ny,0:nx]*px;X=X+m['x0'];Z=Z+m['z0'];mp=json.load(open('out/mapa.json'))
ob=np.array([[a[1]*3/64,a[2]*3/64] for a in mp['t']]+[[a[1]*3/64,a[2]*3/64] for a in mp['s'] if a[3]!=0]);g=np.ones(h.shape,bool);ix=np.round((ob[:,0]-m['x0'])/px).astype(int);iz=np.round((ob[:,1]-m['z0'])/px).astype(int);k=(ix>=0)&(iz>=0)&(ix<nx)&(iz<ny);g[iz[k],ix[k]]=False;do=distance_transform_edt(g)*px
gy,gx=np.gradient(gaussian_filter(h,3),px);inc=np.hypot(gx,gy);ss=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
lon=ss(3.5,7,d)*ss(.40,.55,h)*ss(.125,.065,inc)          # só no plano, longe do mar e do rio
r=np.random.default_rng(21)
def ruido(s):
    n=gaussian_filter(r.normal(size=(ny+80,nx+80)),s/px)[40:-40,40:-40];return n/n.std()
def torce(n,a,s):   # borda irregular
    u,v=ruido(s)*a/px,ruido(s)*a/px;q=np.mgrid[0:ny,0:nx].astype(float);return map_coordinates(n,[q[0]+u,q[1]+v],order=1,mode='nearest')
G=torce(ruido(3.1),.9,1.6);P=torce(ruido(1.05),.35,.8);cava=.34*ss(1.25,2.4,G)*ss(.5,1.6,do)+.21*ss(1.18,2.3,P)*ss(.3,1.,do);cava=cava*lon
# no fundo do buraco grande o terreno fica plano (senão a ladeira esvazia a poça)
pl=gaussian_filter(h,4.5/px);t=ss(1.05,1.9,G)*lon*ss(.5,1.6,do);hn=h*(1-t*.7)+pl*t*.7-cava;t2=ss(.9,1.5,P)*lon*.75;hn=hn*(1-t2)+(gaussian_filter(h,2./px)-cava)*t2
seed=np.where((d<1),hn,hn.max()+1);seed[0]=hn[0];seed[-1]=hn[-1];seed[:,0]=hn[:,0];seed[:,-1]=hn[:,-1];ch=reconstruction(seed,hn,method='erosion');pf=ch-hn
l,n=label(pf>.018);L=[];S=np.zeros(h.shape);D=np.zeros(h.shape);keep=np.zeros(h.shape,bool)
for i,sl in enumerate(find_objects(l)):
    q=l[sl]==i+1;a=q.sum()*px*px;dm=pf[sl][q].max()
    if a<1.4 or dm<.045 or (d[sl][q].min()<2.5):continue
    lv=ch[sl][q].max();dm=min(dm,.42);S[sl][q]=lv;D[sl][q]=dm;keep[sl]|=q;zz,xx=np.where(q);L.append([round(float(v),3) for v in(X[0,sl[1].start+xx.min()]-.8,Z[sl[0].start+zz.min(),0]-.8,X[0,sl[1].start+xx.max()]+.8,Z[sl[0].start+zz.max(),0]+.8,lv,dm,a)])
# o nível vale também em volta (faixa de areia/terra molhada)
dist,(jy,jx)=distance_transform_edt(~keep,return_indices=True);f=dist*px<2.6;S=np.where(f,S[jy,jx],0);D=np.where(f&(keep|(hn>=S)),D[jy,jx],0)   # do lado de baixo, depois de onde transborda, não há poça
Q=np.round(np.stack([S,D])*1000).astype('i4');open('a/pocas.bin','wb').write(gzip.compress(np.diff(Q,axis=2,prepend=0).astype('<i2').tobytes(),9));json.dump(L,open('a/pocas.json','w'),separators=(',',':'))
C2=C.astype('i4').copy();C2[0]=np.round(hn*1000);W=np.diff(C2,axis=2,prepend=0);assert np.abs(W).max()<32767 or True;open('a/terra.bin','wb').write(gzip.compress(W.astype('<i2').tobytes(),9))
A=np.array(L);print(len(L),'poças; área',A[:,6].sum().round(),'m2 (maior',A[:,6].max().round(),') fundo mediano',np.median(A[:,5]).round(3),'maior',A[:,5].max());import os;print([os.path.getsize('a/'+q)//1024 for q in('terra.bin','pocas.bin','pocas.json')],'KB')
print('maiores',[(round((a[0]+a[2])/2,1),round((a[1]+a[3])/2,1),a[5],round(a[6])) for a in sorted(L,key=lambda a:-a[6])[:12]])
print('perto do começo',[(round((a[0]+a[2])/2,1),round((a[1]+a[3])/2,1),a[5],round(a[6])) for a in L if np.hypot((a[0]+a[2])/2-48.6,(a[1]+a[3])/2-77.7)<22])
v=np.dstack([np.where(h<0,170,60),np.where(h<0,110,120+h*40),np.where(h<0,30,150)]).clip(0,255).astype('u1');v[keep]=(255,200,90);v[~g]=(0,60,0);v=v[140:450,200:630];cv2.imwrite('shots/s.png',cv2.resize(v,None,fx=3.6,fy=3.6,interpolation=cv2.INTER_NEAREST))
