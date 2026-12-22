# relevo 3D a partir do MESMO mapa do jogo (lv.bin 81x51: 0 água, 1 areia, 2 grama). 1 bloco (64px) = 3 m
import numpy as np,gzip,json,sys
from scipy.ndimage import gaussian_filter,distance_transform_edt,zoom,map_coordinates
sys.path.insert(0,'build')
W,H,T=80,50,3.;lv=np.fromfile('/home/claude/ilha-verde/server/lv.bin','u1').reshape(H+1,W+1)
PAD=24;S=6     # margem de mar (blocos) e pontos por bloco (0,5 m)
L=np.zeros((H+1+2*PAD,W+1+2*PAD),'f');L[PAD:-PAD,PAD:-PAD]=lv
ny,nx=(L.shape[0]-1)*S+1,(L.shape[1]-1)*S+1;yy,xx=np.mgrid[0:ny,0:nx]/S
up=lambda a:map_coordinates(a.astype('f'),[yy,xx],order=1)
land=up(L>0);land=gaussian_filter(land,S*.38);grass=gaussian_filter(up(L==2),S*.45);m=land>.5
px=T/S;d=distance_transform_edt(m)*px-distance_transform_edt(~m)*px;d=gaussian_filter(d,1.2)
r=np.random.default_rng(5)
def ns(cell):
    g=r.normal(size=(int(ny/cell)+3,int(nx/cell)+3));v=zoom(g,cell,order=3)[:ny,:nx];return v/v.std()
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
hill=ns(75)*.75+ns(34)*.32;inland=ss(5,30,d)
h=np.where(d>0,1.05*(1-np.exp(-d/5.5))+.012*np.minimum(d,30),0)+inland*(1.1+hill)*1.25+ss(1.5,8,d)*(ns(11)*.07+ns(5)*.025)
dep=-d;big=gaussian_filter(np.clip(dep,0,40),10);sea=np.where(d<=0,-(.24*dep**1.05+.0022*dep**2),0);sea=np.maximum(sea,-9)+ss(3,12,dep)*ns(28)*.35;h=np.where(d>0,h,np.minimum(sea,-.0))
h=gaussian_filter(h,.8);print('alt',h.min(),h.max(),'grade',nx,ny)
# checagem: água lógica do jogo x altura
bad=0;tot=0
for ty in range(H):
    for tx in range(W):
        for u,v in((.25,.25),(.75,.75),(.5,.5)):
            a=(lv[ty,tx]==0)*(1-u)*(1-v)+(lv[ty,tx+1]==0)*u*(1-v)+(lv[ty+1,tx]==0)*(1-u)*v+(lv[ty+1,tx+1]==0)*u*v;hh=h[int((ty+v+PAD)*S),int((tx+u+PAD)*S)];tot+=1;bad+=(a>.5)!=(hh<0)
print('diferença água/terra',bad,'/',tot)
open_=gaussian_filter((d<0).astype('f'),30);op=ss(.55,.95,open_)
# rio: máscara (longe do mar) e correnteza (da nascente para o mar)
from skimage.graph import MCP_Geometric
wat=d<.4;seaw=(op>.45)&(d<0);ds_=distance_transform_edt(~seaw)*px;core=d<-7.5;rw=(d<0)&(distance_transform_edt(~core)*px>10.5);seaw=(d<0)&~rw;ds_=distance_transform_edt(~seaw)*px;river=ss(17,7,distance_transform_edt(~rw)*px)*ss(4,13,ds_)
st=np.argwhere(seaw)[::7]
D_,_=MCP_Geometric(np.where(wat,1.,60.)).find_costs(st.tolist());D_=gaussian_filter(np.minimum(D_,1e5),2.5);gy,gx=np.gradient(D_);gl=np.hypot(gx,gy)+1e-6;sp=ss(.5,-2.2,d)*river
fx=gaussian_filter(-gx/gl*sp,2);fy=gaussian_filter(-gy/gl*sp,2);print('correnteza max',np.hypot(fx,fy).max(),'rio',river[wat&(op<.2)].mean())
q=np.zeros((ny,nx,7),'<i2');q[...,4]=np.round(fx*200)*100;q[...,5]=np.round(fy*200)*100;q[...,6]=np.round(river*200)*100;q[...,0]=np.round(h*1000);q[...,1]=np.round(np.clip(d,-60,60)*500);q[...,2]=np.round(np.clip(grass,0,1)*30000);q[...,3]=np.round(op*30000)
b=gzip.compress(q.transpose(2,0,1).tobytes(),9)
# delta para comprimir melhor
D=q.astype('i4').transpose(2,0,1).copy();D=np.diff(D,axis=2,prepend=0);b2=gzip.compress(D.astype('<i2').tobytes(),9);print(len(b)//1024,len(b2)//1024,'KB')
open('a/terra.bin','wb').write(b2);json.dump({'nx':nx,'ny':ny,'px':px,'x0':-PAD*T,'z0':-PAD*T,'W':W*T,'H':H*T},open('a/terra.json','w'));print(open('a/terra.json').read())
import cv2;cv2.imwrite('shots/terra.png',np.dstack([np.clip(h*30+100,0,255)]*3))
