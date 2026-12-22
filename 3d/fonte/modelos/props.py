# modelos escaneados do Poly Haven (CC0): junta, reduz triângulos, exporta com UV; texturas em webp 1k
import bpy,sys,os,numpy as np,json,glob
from PIL import Image
sys.path.insert(0,'.')
from glb import write
P='/home/claude/w3d/ph/';O='/home/claude/w3d/out/'
JOB={'boulder_01':2600,'rock_moss_set_01':3000,'tree_stump_01':1300,'dead_tree_trunk':2600,'fern_02':3200,'shrub_03':3600,'shrub_04':4200,'nettle_plant':3600,'weed_plant_02':2600,'coast_rocks_05':1700}
only=sys.argv[1:]
for a,n in JOB.items():
    if only and a not in only:continue
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f'{P}{a}/{a}.gltf')
    obs=[o for o in bpy.context.scene.objects if o.type=='MESH'];tot=sum(len(o.data.polygons) for o in obs);M=[]
    mats=sorted({m.name for o in obs for m in o.data.materials if m})
    print(a,len(obs),'tris',tot,mats,[tuple(round(x,2) for x in o.dimensions) for o in obs][:8])
    for o in obs:
        d=o.modifiers.new('d','DECIMATE');d.ratio=min(1,n/tot)
        dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);m=e.to_mesh();m.calc_loop_triangles();mw=np.array(o.matrix_world)
        nl=len(m.loops);uv=np.empty(nl*2,'f');m.uv_layers.active.data.foreach_get('uv',uv);uv=uv.reshape(-1,2);vi=np.empty(nl,'i');m.loops.foreach_get('vertex_index',vi);co=np.empty(len(m.vertices)*3,'f');m.vertices.foreach_get('co',co);co=co.reshape(-1,3);no=np.empty(nl*3,'f');m.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3)
        t=np.empty(len(m.loop_triangles)*3,'i');m.loop_triangles.foreach_get('loops',t)
        p=co[vi]@mw[:3,:3].T+mw[:3,3];nn=no@np.linalg.inv(mw[:3,:3]);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
        p=np.c_[p[:,0],p[:,2],-p[:,1]];nn=np.c_[nn[:,0],nn[:,2],-nn[:,1]];uv=np.c_[uv[:,0],1-uv[:,1]]
        key=np.round(np.c_[p,nn*.2,uv]*4096).astype('i8');_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
        p=p[ix];nn=nn[ix];uv=uv[ix]
        c=(p.min(0)+p.max(0))/2;p=p-[c[0],p[:,1].min(),c[2]]   # cada peça centrada na origem
        M.append({'name':o.name.replace('.','_'),'attrs':{'POSITION':p,'NORMAL':nn,'TEXCOORD_0':uv},'idx':inv[t]})
    write(f'{O}ph_{a}.glb',M);print('  ->',[(m['name'],len(m['idx'])//3,np.round(m['attrs']['POSITION'].max(0)-m['attrs']['POSITION'].min(0),2).tolist()) for m in M],os.path.getsize(f'{O}ph_{a}.glb')//1024,'KB',os.listdir(f'{P}{a}/textures'))
