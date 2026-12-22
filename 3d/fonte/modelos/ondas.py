# de onde vem cada onda: tempo de viagem do mar aberto até cada ponto (mais devagar no raso, então a onda vira e chega de frente na praia)
import numpy as np,gzip,json,skfmm
from scipy.ndimage import distance_transform_edt,gaussian_filter
m=json.load(open('a/terra.json'));nx,ny,px=m['nx'],m['ny'],m['px'];I=np.frombuffer(gzip.open('a/terra.bin').read(),'<i2').reshape(7,ny,nx);C=np.cumsum(I.astype('i4'),axis=2).astype('<i2');h=C[0]/1000.;d=C[1]/500.;rio=C[6]/20000.
T=6.4;agua=d<.6;s=distance_transform_edt(d<0)*px;dep=gaussian_filter(np.maximum(-h,0),3);c=np.clip(1.05+1.75*np.sqrt(dep),1.05,4.6);R=60.
phi=np.ma.MaskedArray(s-R,~agua);t=skfmm.travel_time(phi,np.ma.MaskedArray(c,~agua),dx=px);t=np.ma.filled(t.astype('f8'),np.nan)/T
t=np.where(s>R,-(s-R)/(4.6*T),t);ok=np.isfinite(t)&agua
idx=distance_transform_edt(~ok,return_distances=False,return_indices=True);dl=distance_transform_edt(~ok)*px;t=np.where(ok,t,t[idx[0],idx[1]]+dl/(1.7*T));t=gaussian_filter(t,1.6)
r=np.random.default_rng(8);n=gaussian_filter(r.normal(size=(ny+400,nx+400)),88)[200:-200,200:-200];n/=n.std();n2=gaussian_filter(r.normal(size=(ny,nx)),34);n2/=n2.std();t=t+n*.42+n2*.07   # chega torta e em horas diferentes ao longo da praia
bei=(np.abs(d)<1)&(rio<.1);t-=np.median(t[bei]);print('tempo de viagem (ondas)',t.min().round(2),t.max().round(2),'na beira',np.percentile(t[bei],[1,50,99]).round(2))
gy,gx=np.gradient(t,px);lam=1/np.maximum(np.hypot(gx,gy),1e-3);sea=(d<-1)&(rio<.1);print('comprimento da onda: raso',np.median(lam[(d<-1)&(d>-4)&sea]).round(1),'meio',np.median(lam[(d<-15)&(d>-25)&sea]).round(1),'fora',np.median(lam[(d<-45)&(d>-55)&sea]).round(1))
D=np.diff(np.round(t*2000).astype('i4'),axis=1,prepend=0);open('a/onda.bin','wb').write(gzip.compress(D.astype('<i2').tobytes(),9));import os;print(os.path.getsize('a/onda.bin')//1024,'KB')
import cv2;f=(np.cos((0-t)*2*np.pi)*.5+.5)*(d<0);cv2.imwrite('shots/onda.png',cv2.resize((np.dstack([f*255,f*200,np.where(d>0,140,f*90)])).astype('u1')[60:-60,60:-60],None,fx=1.4,fy=1.4))
