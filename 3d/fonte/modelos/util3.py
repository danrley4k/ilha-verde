import numpy as np,bpy
from scipy.spatial import cKDTree
from glb import normals
def tri(F):
    o=[]
    for f in F:
        o.append([f[0],f[1],f[2]])
        if len(f)>3:o.append([f[0],f[2],f[3]])
    return np.array(o)
def compact(v,f,*at):
    u,inv=np.unique(f,return_inverse=True);return (v[u],inv.reshape(-1,3))+tuple(a[u] for a in at)
def decimate(v,f,n,keep=None,sym=False):
    """reduz para ~n triângulos; keep: 0..1 por vértice (1 = preserva)"""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    me=bpy.data.meshes.new('m');me.from_pydata(v.tolist(),[],f.tolist());me.update();ob=bpy.data.objects.new('m',me);bpy.context.collection.objects.link(ob);bpy.context.view_layer.objects.active=ob
    d=ob.modifiers.new('d','DECIMATE');d.ratio=min(1,n/len(f));d.use_symmetry=sym
    if sym:d.symmetry_axis='X'
    if keep is not None:
        g=ob.vertex_groups.new(name='k')
        for q in range(21):
            ix=np.where(np.round((1-keep)*20)==q)[0]
            if len(ix):g.add(ix.tolist(),q/20,'REPLACE')
        d.vertex_group='k';d.vertex_group_factor=1
    dg=bpy.context.evaluated_depsgraph_get();m=ob.evaluated_get(dg).to_mesh();m.calc_loop_triangles()
    vv=np.empty(len(m.vertices)*3,'f');m.vertices.foreach_get('co',vv);ff=np.empty(len(m.loop_triangles)*3,'i');m.loop_triangles.foreach_get('vertices',ff)
    return vv.reshape(-1,3).astype(float),ff.reshape(-1,3)
def transfer(v0,a0,v1,k=4):
    d,i=cKDTree(v0).query(v1,k=k);w=1/np.maximum(d,1e-6)**2;w/=w.sum(1,keepdims=True);return (a0[i]*w[...,None]).sum(1)
def top4(W):
    i=np.argsort(-W,axis=1)[:,:4];w=np.take_along_axis(W,i,1);w=w/np.maximum(w.sum(1,keepdims=True),1e-9);i=np.where(w>0,i,0);return i,w
def adj(n,f):
    import scipy.sparse as sp
    e=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);e=np.concatenate([e,e[:,::-1]])
    A=sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(n,n));A.data[:]=1;return sp.diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
def smooth(v,f,it,lam=.5,w=None):
    A=adj(len(v),f)
    for _ in range(it):
        d=(A@v-v)*lam;v=v+(d if w is None else d*w[:,None])
    return v
def subdiv(v,f,*at):
    e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1);u,inv=np.unique(e,axis=0,return_inverse=True);inv=inv.reshape(3,-1);n=len(v);a,b,c=(inv[i]+n for i in range(3))
    nf=np.concatenate([np.stack(x,1) for x in((f[:,0],a,c),(a,f[:,1],b),(c,b,f[:,2]),(a,b,c))])
    return (np.concatenate([v,v[u].mean(1)]),nf)+tuple(np.concatenate([q,q[u].mean(1)]) for q in at)
_r=np.random.default_rng(7);_g=_r.random((64,64,64))
def noise(p,s):
    q=np.asarray(p)*s;i=np.floor(q).astype(int);f=q-i;f=f*f*(3-2*f);o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):
                o=o+_g[(i[:,0]+a)%64,(i[:,1]+b)%64,(i[:,2]+c)%64]*np.where(a,f[:,0],1-f[:,0])*np.where(b,f[:,1],1-f[:,1])*np.where(c,f[:,2],1-f[:,2])
    return o*2-1
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
