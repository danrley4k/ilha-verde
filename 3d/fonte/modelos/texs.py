import numpy as np,cv2,json,subprocess,os
from PIL import Image
P='ph/';A='a/';ez='node_modules/@dgreenheck/ez-tree/src/lib/assets/'
def sv(im,n,q=82):im.save(A+n+'.webp',quality=q,method=6);print(n,im.size,os.path.getsize(A+n+'.webp')//1024)
for b in('birch','oak','pine','willow'):
    sv(Image.open(ez+f'bark/{b}_color_1k.jpg').convert('RGB').resize((512,512),Image.LANCZOS),'casca_'+b);sv(Image.open(ez+f'bark/{b}_normal_1k.jpg').convert('RGB').resize((512,512),Image.LANCZOS),'cascan_'+b,80)
def bleed(im):  # estende a cor para fora do recorte (evita borda clara/escura)
    a=np.array(im.convert('RGBA')).astype('f');al=a[...,3:]/255;c=a[...,:3]*al;w=al.copy();o=a[...,:3].copy()
    done=al[...,0]>.5;acc=np.where(done[...,None],a[...,:3],0);ww=done.astype('f')
    for s in(2,4,8,16,32,64,128):
        cb=cv2.blur(acc,(s*2+1,)*2);wb=cv2.blur(ww,(s*2+1,)*2);m=(~done)&(wb>1e-4);o[m]=cb[m]/wb[m][:,None];done|=m;acc=np.where(done[...,None],o,0);ww=done.astype('f')
    return Image.fromarray(np.dstack([o,a[...,3]]).clip(0,255).astype('uint8'),'RGBA')
for l in('ash','aspen','oak','pine'):sv(bleed(Image.open(ez+f'leaves/{l}_color.png').convert('RGBA').resize((512,512),Image.LANCZOS)),'folha_'+l,86)
for a in('fern_02','shrub_03','nettle_plant'):
    f=P+f'{a}/alpha.png'
    if not os.path.exists(f):subprocess.run(['curl','-sS','-o',f,f'https://dl.polyhaven.org/file/ph-assets/Models/png/1k/{a}/{a}_alpha_1k.png'])
    c=Image.open(P+f'{a}/textures/{a}_diff_1k.jpg').convert('RGB');al=Image.open(f).convert('L').resize(c.size);c.putalpha(al);sv(bleed(c),a,84)
for a in('rock_moss_set_01','tree_stump_01','dead_tree_trunk','coast_rocks_05'):
    for m,k in(('diff',''),('nor_gl','_n')):sv(Image.open(P+f'{a}/textures/{a}_{m}_1k.jpg').convert('RGB').resize((768,768),Image.LANCZOS),a+k,80)
for t,n in(('leafy_grass','grama'),('forrest_ground_01','mata'),('dense_sand','areia')):
    for m,k in(('Diffuse',''),('nor_gl','_n')):sv(Image.open(P+f'tex/{t}_{m}.jpg').convert('RGB'),n+k,80)
import glob
im=Image.open(ez+'leaves/aspen_color.png').convert('RGBA').resize((512,512),Image.LANCZOS);a=np.array(im).astype('f')/255;L=a[...,:3]@np.array([.35,.55,.1]);L=L/L[a[...,3]>.5].mean()*.36;c=np.dstack([L*.62,L*1.02,L*.20]);a[...,:3]=np.clip(c*.85+a[...,:3]*.15*np.array([.6,1,.5]),0,1);sv(bleed(Image.fromarray((a*255).astype('uint8'),'RGBA')),'folha_aspen',86)
sv(Image.open(P+'tex/aerial_beach_01_nor_gl.jpg').convert('RGB'),'areia_n',84)
# céu
h=cv2.imread(P+'hdr/rustig_koppie_puresky_4k.hdr',cv2.IMREAD_UNCHANGED)*2.7;l=h.sum(2);y,x=np.unravel_index(cv2.GaussianBlur(l,(0,0),6).argmax(),l.shape);u=(x+.5)/l.shape[1];v=(y+.5)/l.shape[0]
phi=(u-.5)*2*np.pi;el=(.5-v)*np.pi;d=[np.cos(el)*np.cos(phi),np.sin(el),np.cos(el)*np.sin(phi)];print('sol uv',u,v,'dir(three equirect: u=atan(z,x)/2pi+.5)',np.round(d,4).tolist(),'max',l.max())
sk=cv2.resize(h,(3072,1536),interpolation=cv2.INTER_AREA);b=sk*.44;b=np.where(b>.7,.7+.3*(1-np.exp(-(b-.7)/.3)),b);s=np.where(b<.0031308,b*12.92,1.055*b**(1/2.4)-.055);Image.fromarray((s[...,::-1]*255).round().astype('uint8')).save(A+'ceu.jpg',quality=88);print('ceu',os.path.getsize(A+'ceu.jpg')//1024,'media ceu',np.round(sk[:760].reshape(-1,3).mean(0)[::-1],3),'horizonte',np.round(sk[700:765].reshape(-1,3).mean(0)[::-1],3))
e=cv2.resize(h,(512,256),interpolation=cv2.INTER_AREA);e=np.minimum(e,26);cv2.imwrite(A+'ceu.hdr',e.astype('f'));print(os.path.getsize(A+'ceu.hdr')//1024)
# água: normal de ondas por FFT (repete sem emenda)
rng=np.random.default_rng(3);N=512;k=np.fft.fftfreq(N,1/N);kx,ky=np.meshgrid(k,k);K=np.hypot(kx,ky);K[0,0]=1;wd=np.array([.8,.6]);c=(kx*wd[0]+ky*wd[1])/K
S=np.exp(-(3.2/K)**2)/K**3.7*(.25+.75*c**2);S[K>150]=0;S[0,0]=0;H=np.fft.ifft2(np.sqrt(S)*np.fft.fft2(rng.normal(size=(N,N)))).real;H/=H.std()
gx=np.fft.ifft2(1j*kx*np.fft.fft2(H)).real;gy=np.fft.ifft2(1j*ky*np.fft.fft2(H)).real;g=np.hypot(gx,gy).std();n=np.dstack([-gx/g*.42,-gy/g*.42,np.ones_like(gx)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
Hn=(H-H.min())/(H.max()-H.min());Image.fromarray(np.dstack([(n*.5+.5)*255,Hn*255]).round().astype('uint8')[...,:3]).save(A+'agua_n.webp',quality=92,method=6);print('agua_n',os.path.getsize(A+'agua_n.webp')//1024)
# espuma e cáustica (R espuma, G cáustica, B altura de onda)
from scipy.spatial import cKDTree
def wor(npt,seed,warp=0):
    r=np.random.default_rng(seed);p=r.random((npt,2));p=np.concatenate([p+[i,j] for i in(-1,0,1) for j in(-1,0,1)]);yy,xx=np.mgrid[0:N,0:N]/N;q=np.dstack([xx+warp*np.roll(Hn,40,0),yy+warp*np.roll(Hn,90,1)]).reshape(-1,2);d,_=cKDTree(p).query(q,k=2);return (d[:,1]-d[:,0]).reshape(N,N)*np.sqrt(npt),d[:,0].reshape(N,N)*np.sqrt(npt)
f=0;
for np_,s,w in((90,1,.12),(380,2,.08),(1500,4,.05)):f=f+np.exp(-wor(np_,s,w)[0]*7)*w*8
f=f/f.max();f=np.clip(f*1.5*(.35+.9*Hn),0,1)
ca=np.minimum(np.exp(-wor(70,11,.18)[0]*5),1)*.6+np.exp(-wor(110,12,.18)[0]*6)*.6;ca=np.clip(ca*ca,0,1)
Image.fromarray((np.dstack([f,ca,Hn])*255).round().astype('uint8')).save(A+'agua_f.webp',quality=88,method=6);print('agua_f',os.path.getsize(A+'agua_f.webp')//1024)

# nuvens (repete sem emenda): R grosso, G fino
def spec(seed,p,lo=1):
    r=np.random.default_rng(seed);S=1/np.maximum(K,lo)**p;S[0,0]=0;x=np.fft.ifft2(np.sqrt(S)*np.fft.fft2(r.normal(size=(N,N)))).real;return (x-x.mean())/x.std()
def wi(npt,s):
    d=wor(npt,s,.02)[1];return 1-np.clip(d/1.15,0,1)
w=wi(26,31)*.55+wi(110,32)*.29+wi(450,33)*.16;w=(w-w.min())/(w.max()-w.min());p=spec(41,3.1,3);p=(p-p.min())/(p.max()-p.min());A_=np.clip(p*.62+w*.38,0,1);A_=(A_-A_.min())/(A_.max()-A_.min());f_=wi(300,51)*.6+wi(1400,52)*.4;f_=(f_-f_.min())/(f_.max()-f_.min())
Image.fromarray((np.dstack([A_,f_,p])*255).round().astype('uint8')).save(A+'nuvem.webp',quality=90,method=6);print('nuvem',os.path.getsize(A+'nuvem.webp')//1024,np.percentile(A_,[10,30,50,70,90]).round(2))
