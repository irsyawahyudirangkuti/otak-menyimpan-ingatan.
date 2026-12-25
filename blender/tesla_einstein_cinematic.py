import bpy, math, os, random
from mathutils import Vector
from math import sin, cos, pi
random.seed(23)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='BLENDER_EEVEE'
scene.render.resolution_x=1080; scene.render.resolution_y=1920; scene.render.resolution_percentage=65
scene.render.fps=30; scene.frame_start=1; scene.frame_end=900
scene.render.image_settings.file_format='FFMPEG'; scene.render.ffmpeg.format='MPEG4'; scene.render.ffmpeg.codec='H264'; scene.render.ffmpeg.constant_rate_factor='MEDIUM'
os.makedirs('out',exist_ok=True); scene.render.filepath=os.path.abspath('out/tesla-vs-einstein-cinematic.mp4')
scene.view_settings.view_transform='Standard'
scene.view_settings.look='Medium High Contrast' if 'Medium High Contrast' in [e.name for e in bpy.types.ColorManagedViewSettings.bl_rna.properties['look'].enum_items] else 'None'
scene.world.color=(.008,.012,.03)
def material(n,c,metal=0,rough=.45,em=0):
 m=bpy.data.materials.new(n); m.diffuse_color=(*c,1); m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*c,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
 if em: p.inputs['Emission'].default_value=(*c,1); p.inputs['Emission Strength'].default_value=em
 return m
skin=material('warm skin',(.78,.42,.28)); coatA=material('Tesla deep navy',(.018,.045,.15)); coatB=material('Einstein crimson',(.27,.025,.075))
hairA=material('silver swept hair',(.72,.83,.92)); hairB=material('white wild hair',(.92,.9,.82)); black=material('ink black',(.006,.009,.02)); eye=material('eye ivory',(1,.97,.88)); cyan=material('plasma cyan',(.04,.55,1),.2,.2,4); purple=material('space violet',(.48,.12,1),.2,.2,4); gold=material('impact gold',(1,.38,.04),.2,.25,3); floor=material('obsidian',(.012,.022,.05),.6,.3)
def uv(n,loc,sc,ma,parent=None):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=1,location=loc); o=bpy.context.object; o.name=n; o.scale=sc; o.data.materials.append(ma); bpy.ops.object.shade_smooth()
 if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o
def cube(n,loc,sc,ma,parent=None,bev=.06):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=n; o.dimensions=sc; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(ma)
 if bev:
  b=o.modifiers.new('rounded anime edges','BEVEL'); b.width=bev; b.segments=3
  o.modifiers.new('weighted normals','WEIGHTED_NORMAL')
 if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o
def rod(n,a,b,r,ma,parent=None,r2=None):
 v=Vector(b)-Vector(a); bpy.ops.mesh.primitive_cone_add(vertices=16,radius1=r,radius2=r if r2 is None else r2,depth=v.length,location=(Vector(a)+Vector(b))/2)
 o=bpy.context.object; o.name=n; o.rotation_mode='QUATERNION'; o.rotation_quaternion=v.to_track_quat('Z','Y'); o.data.materials.append(ma)
 if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o
def path(n,pts,ma,w):
 c=bpy.data.curves.new(n,'CURVE'); c.dimensions='3D'; c.bevel_depth=w; c.bevel_resolution=2; s=c.splines.new('POLY'); s.points.add(len(pts)-1)
 for p,v in zip(s.points,pts): p.co=(*v,1)
 o=bpy.data.objects.new(n,c); bpy.context.collection.objects.link(o); o.data.materials.append(ma); return o
def key(o,f,loc=None,rot=None,scale=None):
 if loc is not None: o.location=loc; o.keyframe_insert(data_path='location',frame=f)
 if rot is not None: o.rotation_euler=rot; o.keyframe_insert(data_path='rotation_euler',frame=f)
 if scale is not None: o.scale=scale; o.keyframe_insert(data_path='scale',frame=f)
def character(n,x,coat,hair,accent,ein=False):
 root=bpy.data.objects.new(n+'_rig',None); bpy.context.collection.objects.link(root); root.location=(x,0,0)
 uv(n+'_torso',(0,0,2.65),(.68,.4,.95),coat,root)
 cube(n+'_coat_panel',(0,-.36,2.7),(.42,.12,1.25),accent,root)
 rod(n+'_neck',(0,0,3.35),(0,0,3.7),.2,skin,root)
 uv(n+'_head',(0,-.03,4.15),(.58,.46,.68),skin,root)
 for s in [-1,1]:
  uv(n+'_ear',(s*.56,-.02,4.16),(.12,.12,.18),skin,root)
  uv(n+'_eye_white',(s*.22,-.445,4.22),(.16,.07,.13),eye,root)
  uv(n+'_iris',(s*.22,-.505,4.22),(.065,.035,.09),cyan if not ein else purple,root)
  uv(n+'_pupil',(s*.22,-.532,4.22),(.026,.018,.06),black,root)
  brow=cube(n+'_brow',(s*.22,-.46,4.42),(.28,.07,.07),hair,root,.025); brow.rotation_euler[1]=s*.18
 uv(n+'_nose',(0,-.49,4.08),(.06,.07,.1),skin,root)
 path(n+'_mouth',[(-.1,-.49,3.94),(0,-.51,3.92),(.1,-.49,3.94)],black,.014)
 uv(n+'_haircap',(0,.02,4.68),(.64,.5,.36),hair,root)
 count=15 if ein else 10
 for i in range(count):
  a=2*pi*i/count
  p=(.48*cos(a),.08+.3*sin(a),4.75+random.uniform(-.05,.12))
  q=(p[0]*(1.55 if ein else 1.35),p[1]+random.uniform(-.12,.18),p[2]+random.uniform(.18,.48))
  rod(n+'_hair_spike_'+str(i),p,q,.16,hair,root,.005)
 if ein:
  for s in [-1,1]: uv(n+'_moustache',(s*.14,-.51,3.99),(.17,.06,.07),hair,root)
 else:
  for s in [-1,1]: uv(n+'_moustache',(s*.13,-.5,4.0),(.14,.05,.045),hair,root)
 piv=[]
 for s in [-1,1]:
  p=bpy.data.objects.new(n+'_arm_pivot',None); bpy.context.collection.objects.link(p); p.parent=root; p.location=(s*.58,0,3.05)
  rod(n+'_upper',(0,0,0),(s*.12,-.03,-.52),.18,coat,p,.14)
  rod(n+'_forearm',(s*.12,-.03,-.52),(s*.22,-.18,-.9),.14,coat,p,.1)
  uv(n+'_fist',(s*.22,-.18,-.94),(.15,.14,.15),accent,p)
  piv.append(p)
 for s in [-1,1]:
  rod(n+'_leg',(s*.25,0,2.05),(s*.28,0,.5),.19,coat,root,.12)
  uv(n+'_boot',(s*.28,-.13,.3),(.23,.36,.18),accent,root)
 return root,piv
tesla,ta=character('NIKOLA_TESLA',-2.2,coatA,hairA,cyan,False)
einstein,ea=character('ALBERT_EINSTEIN',2.2,coatB,hairB,gold,True)
# arena, floor markings and monumental architecture
cube('arena_floor',(0,1,-.18),(24,24,.35),floor)
for i in range(-7,8):
 path('floor_grid_'+str(i),[(-11,i*1.4,.015),(11,i*1.4,.015)],cyan if i%3==0 else black,.008)
for s in [-1,1]:
 for j in range(5): cube('tower',(s*7.5,2+j*2,3),(1.1,.8,6),material('tower_mat'+str(s)+str(j),(.025,.045,.1),.7,.3),None,.1)
for z,r,ma in [(3.6,7.7,cyan),(6.4,8.8,purple)]:
 path('holo_ring',[(r*cos(i*2*pi/128),4+r*sin(i*2*pi/128),z) for i in range(129)],ma,.035)
# animated lightning arcs and Einstein spacetime rings
for i in range(13):
 x=random.uniform(-3.2,-.7); pts=[(x+random.uniform(-.35,.35),-.7,2+random.random()*4) for _ in range(9)]
 ob=path('tesla_arc_'+str(i),pts,cyan,.018+random.random()*.025)
 for f,hide in [(1,True),(240,False),(360,True),(600,False),(740,True),(900,True)]:
  ob.hide_render=hide; ob.keyframe_insert(data_path='hide_render',frame=f)
for i in range(7):
 r=1.1+i*.24; pts=[(2.1+r*cos(j*2*pi/100),-.72,4.2+.65*r*sin(j*2*pi/100)) for j in range(101)]
 ob=path('time_warp_ring_'+str(i),pts,purple,.025)
 ob.rotation_euler[1]=i*.09; ob.keyframe_insert(data_path='rotation_euler',frame=360); ob.rotation_euler[1]+=2*pi; ob.keyframe_insert(data_path='rotation_euler',frame=570)
# collision shockwave
core=uv('impact_core',(0,-1,4),(.12,.12,.12),gold)
for f,s in [(1,.001),(620,.001),(660,3.6),(680,.001),(900,.001)]: key(core,f,scale=(s,s,s))
# character blocking, attack poses and arm swings
for root,arms,side in [(tesla,ta,-1),(einstein,ea,1)]:
 bx=root.location.x
 for f,dx,dy,z,rz in [(1,0,0,0,0),(150,0,0,0,0),(240,side*.3,-.3,.1,side*.08),(330,side*.65,-.9,.3,side*.2),(390,side*.5,-.4,.1,-side*.1),(510,side*.15,-.8,.4,-side*.16),(620,side*.75,-1.3,.7,side*.25),(660,side*1.0,-1.6,.2,-side*.3),(720,side*.1,-.2,0,0),(900,side*.1,-.2,0,0)]:
  key(root,f,(bx+dx,dy,z),(0,0,rz))
 for i,p in enumerate(arms):
  for f,a in [(1,0),(150,0),(240,-.7),(330,-1.45 if i==0 else -.65),(390,.25),(510,-1.1),(620,-2.0),(660,-2.4),(720,-.15),(900,-.15)]: key(p,f,rot=(a,0,0))
# animated camera cuts / dramatic push-ins
bpy.ops.object.camera_add(location=(0,-19,7)); cam=bpy.context.object; scene.camera=cam; cam.data.lens=52
def aim(o,p): o.rotation_euler=(Vector(p)-o.location).to_track_quat('-Z','Y').to_euler()
for f,loc,target,lens in [(1,(0,-19,7),(0,0,3.3),52),(149,(0,-17,7),(0,0,3.7),56),(150,(-5,-13,6),(-2,0,4),65),(330,(-3,-12,6),(-1.8,0,4),68),(331,(5,-13,6),(2,0,4),65),(510,(3,-12,6),(1.8,0,4),68),(511,(0,-16,6),(0,0,4),58),(620,(0,-14,6),(0,0,4),65),(680,(0,-13,5.5),(0,0,4),72),(681,(0,-20,8),(0,0,3.5),52),(900,(0,-20,8),(0,0,3.5),52)]:
 cam.location=loc; aim(cam,target); cam.data.lens=lens; cam.keyframe_insert(data_path='location',frame=f); cam.keyframe_insert(data_path='rotation_euler',frame=f); cam.data.keyframe_insert(data_path='lens',frame=f)
def area(n,loc,power,color,size,target):
 bpy.ops.object.light_add(type='AREA',location=loc); l=bpy.context.object; l.name=n; l.data.energy=power; l.data.color=color; l.data.shape='DISK'; l.data.size=size; aim(l,target)
area('cool key',(-6,-8,11),1800,(.35,.65,1),8,(0,0,3))
area('warm rim',(6,2,10),2200,(1,.28,.12),7,(0,0,3))
area('violet rim',(0,6,8),1700,(.45,.2,1),6,(0,0,3))
area('front fill',(0,-10,4),850,(.7,.82,1),6,(0,0,3))
# compositing glow
scene.use_nodes=True; nt=scene.node_tree; nt.nodes.clear(); rl=nt.nodes.new('CompositorNodeRLayers'); glare=nt.nodes.new('CompositorNodeGlare'); glare.glare_type='FOG_GLOW'; glare.threshold=1.2; glare.quality='MEDIUM'; comp=nt.nodes.new('CompositorNodeComposite'); nt.links.new(rl.outputs['Image'],glare.inputs['Image']); nt.links.new(glare.outputs['Image'],comp.inputs['Image'])
# motion blur
scene.render.use_motion_blur=True
scene.eevee.taa_render_samples=24
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('out/tesla-einstein.blend'))
bpy.ops.render.render(animation=True)
