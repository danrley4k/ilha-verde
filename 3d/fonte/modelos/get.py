import json,sys,os,subprocess
from concurrent.futures import ThreadPoolExecutor
def j(u): return json.loads(subprocess.run(['curl','-sS','-m','60',u],capture_output=True).stdout)
def dl(u,o):
    os.makedirs(os.path.dirname(o),exist_ok=True)
    if os.path.exists(o): return
    r=subprocess.run(['curl','-sS','-m','280','-f','-o',o,u],capture_output=True,text=True)
    if r.returncode: print('ERR',u,r.stderr[:100])
jobs=[]
for a in ['boulder_01','rock_moss_set_01','tree_stump_01','dead_tree_trunk','fern_02','shrub_03','shrub_04','nettle_plant','weed_plant_02','coast_rocks_05','dry_branches_medium_01']:
    d=j('https://api.polyhaven.com/files/'+a)['gltf']['1k']['gltf']
    jobs.append((d['url'],f'{a}/{a}.gltf'))
    for k,v in d['include'].items(): jobs.append((v['url'],f'{a}/{k}'))
for t in ['forrest_ground_01','aerial_grass_rock','leafy_grass','coast_sand_01','coast_sand_02','brown_mud_leaves_01','sparse_grass','aerial_beach_01','rocky_terrain_02']:
    try:
        f=j('https://api.polyhaven.com/files/'+t)
        for m in ('Diffuse','nor_gl','arm'):
            if m in f: jobs.append((f[m]['1k']['jpg']['url'],f'tex/{t}_{m}.jpg'))
    except Exception as e: print('no',t,e)
for h in ['kloofendal_48d_partly_cloudy_puresky']:
    f=j('https://api.polyhaven.com/files/'+h)
    for r in ('1k','4k'): jobs.append((f['hdri'][r]['hdr']['url'],f'hdr/{h}_{r}.hdr'))
with ThreadPoolExecutor(6) as ex: list(ex.map(lambda x:dl(*x),jobs))
print(len(jobs))
