# escritor GLB pequeno: malhas + esqueleto opcional
import json,struct,numpy as np
CT={np.dtype('int8'):5120,np.dtype('float32'):5126,np.dtype('uint16'):5123,np.dtype('uint32'):5125,np.dtype('uint8'):5121}
def write(path,meshes,bones=None):
    """meshes: [{name, attrs:{POSITION:..,NORMAL:..}, idx}] ; bones: [{name,parent(int|-1),pos(mundo)}]"""
    bv=[];acc=[];blob=bytearray()
    def add(a,target=None,norm=False,mm=False):
        while len(blob)%4: blob.append(0)
        off=len(blob);blob.extend(a.tobytes());v={'buffer':0,'byteOffset':off,'byteLength':a.nbytes}
        if target:v['target']=target
        bv.append(v);t={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4',16:'MAT4'}[1 if a.ndim==1 else a.shape[1]]
        ac={'bufferView':len(bv)-1,'componentType':CT[a.dtype],'count':len(a),'type':t}
        if a.dtype==np.int8 and a.shape[1]==4:v['byteStride']=4;ac['type']='VEC3'
        if norm:ac['normalized']=True
        if mm:ac['min']=a.min(0).tolist();ac['max']=a.max(0).tolist()
        acc.append(ac);return len(acc)-1
    nodes=[];gm=[];roots=[];skin=None
    if bones:
        for b in bones:
            p=np.array(b['pos'])-(np.array(bones[b['parent']]['pos']) if b['parent']>=0 else 0)
            nodes.append({'name':b['name'],'translation':[float(x) for x in p]})
        for i,b in enumerate(bones):
            if b['parent']>=0:nodes[b['parent']].setdefault('children',[]).append(i)
            else:roots.append(i)
        ib=np.tile(np.eye(4,dtype='float32').T.reshape(1,16),(len(bones),1))
        for i,b in enumerate(bones): ib[i,12:15]=-np.array(b['pos'])
        skin={'joints':list(range(len(bones))),'inverseBindMatrices':add(ib.astype('float32')),'skeleton':roots[0]}
    for m in meshes:
        at={}
        for k,a in m['attrs'].items():
            a=np.asarray(a)
            if k=='JOINTS_0':at[k]=add(a.astype('uint8') ,34962)
            elif k in('COLOR_0','WEIGHTS_0'):
                at[k]=add(np.clip(np.round(a*255),0,255).astype('uint8') if k=='COLOR_0' else a.astype('float32'),34962,norm=(k=='COLOR_0'))
            elif k=='NORMAL':at[k]=add(np.c_[np.clip(np.round(a*127),-127,127),np.zeros(len(a))].astype('int8'),34962,norm=True)
            elif k=='TEXCOORD_0' and a.min()>=0 and a.max()<=1:at[k]=add(np.round(a*65535).astype('uint16'),34962,norm=True)
            else:at[k]=add(a.astype('float32'),34962,mm=(k=='POSITION'))
        idx=np.asarray(m['idx']).reshape(-1);idx=idx.astype('uint16' if idx.max()<65535 else 'uint32')
        gm.append({'name':m['name'],'primitives':[{'attributes':at,'indices':add(idx,34963)}]})
        n={'name':m['name'],'mesh':len(gm)-1}
        if bones and 'JOINTS_0' in m['attrs']:n['skin']=0
        nodes.append(n);roots.append(len(nodes)-1)
    g={'asset':{'version':'2.0','generator':'ilha-verde'},'scene':0,'scenes':[{'nodes':roots}],'nodes':nodes,'meshes':gm,'accessors':acc,'bufferViews':bv,'buffers':[{'byteLength':len(blob)}]}
    g['extensionsUsed']=g['extensionsRequired']=['KHR_mesh_quantization']
    if skin:g['skins']=[skin]
    while len(blob)%4:blob.append(0)
    g['buffers'][0]['byteLength']=len(blob)
    j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
    open(path,'wb').write(struct.pack('<III',0x46546C67,2,12+8+len(j)+8+len(blob))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(blob),0x004E4942)+bytes(blob))
def normals(v,f):
    n=np.zeros_like(v);fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
    for k in range(3):np.add.at(n,f[:,k],fn)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
