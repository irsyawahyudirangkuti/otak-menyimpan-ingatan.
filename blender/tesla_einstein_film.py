# Pipeline revision: PNG sequence is encoded to MP4 by the workflow.
import bpy, math, random, os
from mathutils import Vector
from math import sin, cos, pi

# TESLA VS EINSTEIN — 3D CGI ANIME SHORT
# All characters, props, effects and environments are generated as 3D Blender geometry.
random.seed(42)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.materials, bpy.data.curves, bpy.data.meshes, bpy.data.cameras, bpy.data.lights, bpy.data.armatures):
    pass

scene = bpy.context.scene
engine_ids = bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items.keys()
scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engine_ids else "BLENDER_EEVEE"
scene.render.resolution_x = 720
scene.render.resolution_y = 1280
scene.render.resolution_percentage = 100
scene.render.fps = 30
scene.frame_start = 1
scene.frame_end = 900
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = os.path.abspath("out/frames/frame_")
scene.render.image_settings.color_mode = "RGB"
scene.render.film_transparent = False
engine_ids = bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items.keys()
scene.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engine_ids else "BLENDER_EEVEE"
scene.view_settings.view_transform = "AgX" if "AgX" in [x.name for x in bpy.types.ColorManagedViewSettings.bl_rna.properties["view_transform"].enum_items] else "Standard"
scene.render.image_settings.color_depth = "8"
if hasattr(scene, "eevee"):
    scene.eevee.taa_render_samples = 16
scene.world.color = (0.004, 0.008, 0.025)
scene.render.use_motion_blur = True
scene.render.motion_blur_shutter = 0.35
os.makedirs("out/frames", exist_ok=True)

def mat(name, color, metallic=0.0, rough=0.4, emission=0.0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*color, 1)
    p.inputs["Metallic"].default_value = metallic
    p.inputs["Roughness"].default_value = rough
    if emission:
        p.inputs["Emission Color"].default_value = (*color, 1)
        p.inputs["Emission Strength"].default_value = emission
    return m

skin = mat("warm anime skin", (0.72,0.39,0.27), rough=.48)
skin_light = mat("skin highlight", (0.94,0.62,0.43), rough=.5)
skin_shadow = mat("skin shadow", (0.34,0.14,0.12), rough=.55)
tesla_coat = mat("Tesla midnight blue coat", (.012,.035,.11), .25,.3)
tesla_trim = mat("Tesla electric blue trim", (.025,.24,.65), .35,.25, .35)
tesla_inner = mat("Tesla inner shirt", (.72,.82,.91), 0,.55)
tesla_hair = mat("Tesla silver hair", (.62,.76,.88), .15,.28)
ein_coat = mat("Einstein burgundy coat", (.22,.025,.055), .15,.38)
ein_trim = mat("Einstein antique gold", (.8,.39,.08), .55,.28,.25)
ein_inner = mat("Einstein ivory shirt", (.86,.78,.59), 0,.5)
ein_hair = mat("Einstein ivory hair", (.88,.85,.73), .05,.42)
dark = mat("deep ink", (.008,.012,.025), .05,.3)
eye_white = mat("eye whites", (.96,.93,.84), 0,.24)
iris_blue = mat("Tesla blue iris", (.025,.32,.9), .1,.2,.4)
iris_brown = mat("Einstein brown iris", (.26,.09,.025), .05,.3)
gold = mat("hot gold", (1,.31,.035), .2,.24, 5)
cyan = mat("plasma cyan", (.015,.42,1), .15,.2, 7)
violet = mat("gravity violet", (.38,.07,1), .2,.2, 5)
white_glow = mat("white energy", (.72,.9,1), 0,.15, 8)
ground = mat("wet obsidian street", (.009,.018,.034), .65,.24)
building = mat("blue black architecture", (.018,.035,.075), .65,.3)
glass = mat("lit windows", (.015,.15,.28), .35,.2, 1.5)
rubble = mat("broken concrete", (.09,.12,.17), .1,.8)

def smooth(obj):
    if obj.type == "MESH":
        for p in obj.data.polygons: p.use_smooth = True
    return obj

def uv(name, loc, scale, material, parent=None, seg=24, rings=16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=1, location=loc)
    o=bpy.context.object; o.name=name; o.scale=scale; o.data.materials.append(material); smooth(o)
    if parent: o.parent=parent
    return o

def cube(name, loc, scale, material, bevel=.06, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o=bpy.context.object; o.name=name; o.dimensions=scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(material)
    if bevel:
        b=o.modifiers.new("soft crafted edges","BEVEL"); b.width=bevel; b.segments=3
        o.modifiers.new("weighted corner normals","WEIGHTED_NORMAL")
    if parent: o.parent=parent
    return o

def cone_between(name, a, b, radius, material, radius_tip=.015, parent=None, vertices=16):
    v=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cone_add(vertices=vertices, radius1=radius, radius2=radius_tip, depth=v.length, location=(Vector(a)+Vector(b))/2)
    o=bpy.context.object; o.name=name; o.rotation_mode="QUATERNION"; o.rotation_quaternion=v.to_track_quat("Z","Y")
    o.data.materials.append(material); smooth(o)
    if parent: o.parent=parent
    return o

def curve(name, points, material, width=.025, cyclic=False):
    c=bpy.data.curves.new(name,"CURVE"); c.dimensions="3D"; c.resolution_u=2
    c.bevel_depth=width; c.bevel_resolution=3
    s=c.splines.new("POLY"); s.points.add(len(points)-1)
    for p,co in zip(s.points,points): p.co=(*co,1)
    s.use_cyclic_u=cyclic
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o); o.data.materials.append(material)
    return o

def key(obj, frame, loc=None, rot=None, scale=None):
    if loc is not None: obj.location=loc; obj.keyframe_insert(data_path="location",frame=frame)
    if rot is not None: obj.rotation_euler=rot; obj.keyframe_insert(data_path="rotation_euler",frame=frame)
    if scale is not None: obj.scale=scale; obj.keyframe_insert(data_path="scale",frame=frame)

def parent_keep_world(obj, arm, bone):
    world=obj.matrix_world.copy()
    obj.parent=arm
    obj.parent_type="BONE"
    obj.parent_bone=bone
    obj.matrix_world=world

def make_rig(name, x):
    data=bpy.data.armatures.new(name+"_skeleton")
    arm=bpy.data.objects.new(name+"_RIG",data); bpy.context.collection.objects.link(arm)
    arm.location=(x,0,0); arm.show_in_front=True
    bpy.context.view_layer.objects.active=arm; arm.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    bones={}
    def bone(n, head, tail, parent=None):
        b=data.edit_bones.new(n); b.head=head; b.tail=tail
        if parent: b.parent=bones[parent]
        bones[n]=b
    bone("root",(0,0,.15),(0,0,1.0))
    bone("spine",(0,0,1.0),(0,0,3.15),"root")
    bone("neck",(0,0,3.15),(0,0,3.55),"spine")
    bone("head",(0,0,3.55),(0,0,4.55),"neck")
    for side,sgn in [("L",-1),("R",1)]:
        bone("upper_arm."+side,(sgn*.48,0,3.0),(sgn*.9,0,2.65),"spine")
        bone("forearm."+side,(sgn*.9,0,2.65),(sgn*1.05,-.02,2.18),"upper_arm."+side)
        bone("hand."+side,(sgn*1.05,-.02,2.18),(sgn*1.08,-.03,1.95),"forearm."+side)
        bone("thigh."+side,(sgn*.24,0,1.25),(sgn*.28,0,.72),"root")
        bone("shin."+side,(sgn*.28,0,.72),(sgn*.3,-.02,.22),"thigh."+side)
    bpy.ops.object.mode_set(mode="OBJECT"); arm.select_set(False)
    return arm

def attach(obj, arm, bone):
    parent_keep_world(obj,arm,bone)
    return obj

def character(name, x, is_einstein=False):
    coat=ein_coat if is_einstein else tesla_coat
    trim=ein_trim if is_einstein else tesla_trim
    hair=ein_hair if is_einstein else tesla_hair
    shirt=ein_inner if is_einstein else tesla_inner
    iris=iris_brown if is_einstein else iris_blue
    arm=make_rig(name,x)
    # Torso and tailored long coat: sculptural overlapping 3D pieces.
    attach(uv(name+"_torso",(x,0,2.25),(.59,.34,.98),coat,seg=32,rings=24),arm,"spine")
    attach(cube(name+"_shirt",(x,-.335,2.48),(.42,.075,.76),shirt,.07),arm,"spine")
    attach(cube(name+"_coat_front_L",(x-.27,-.39,2.15),(.27,.13,1.15),coat,.07),arm,"spine")
    attach(cube(name+"_coat_front_R",(x+.27,-.39,2.15),(.27,.13,1.15),coat,.07),arm,"spine")
    for side in [-1,1]:
        lapel=cone_between(name+"_lapel", (x+side*.03,-.44,2.95),(x+side*.31,-.47,2.42),.12,trim,.035)
        attach(lapel,arm,"spine")
    for z in [2.55,2.28,2.01]:
        attach(uv(name+"_coat_button",(x+.12,-.47,z),(.035,.025,.035),trim,seg=12,rings=8),arm,"spine")
    attach(uv(name+"_neck",(x,-.005,3.25),(.19,.19,.27),skin),arm,"neck")
    # Head, jaw, ears and face planes.
    attach(uv(name+"_head",(x,-.015,3.92),(.49,.43,.61),skin,seg=40,rings=28),arm,"head")
    attach(uv(name+"_jaw",(x,-.09,3.66),(.39,.39,.31),skin),arm,"head")
    for s in [-1,1]:
        attach(uv(name+"_ear",(x+s*.47,-.005,3.91),(.105,.13,.17),skin),arm,"head")
        attach(uv(name+"_ear_inner",(x+s*.49,-.115,3.92),(.045,.025,.09),skin_shadow),arm,"head")
        # large expressive anime eyes, angled brows, iris and catchlight
        ex=x+s*.19
        attach(uv(name+"_eye_socket",(ex,-.405,4.01),(.155,.065,.145),skin_shadow),arm,"head")
        attach(uv(name+"_eye_white",(ex,-.455,4.015),(.126,.052,.105),eye_white),arm,"head")
        attach(uv(name+"_iris",(ex,-.501,4.015),(.064,.025,.077),iris),arm,"head")
        attach(uv(name+"_pupil",(ex,-.523,4.015),(.027,.014,.05),dark),arm,"head")
        attach(uv(name+"_eye_glint",(ex-.018,-.538,4.047),(.018,.01,.022),white_glow),arm,"head")
        brow=cone_between(name+"_eyebrow",(ex-s*.13,-.48,4.19),(ex+s*.12,-.48,4.22),.045,hair,.018)
        attach(brow,arm,"head")
    attach(uv(name+"_nose",(x,-.48,3.88),(.055,.075,.10),skin_light),arm,"head")
    mouth=curve(name+"_mouth",[(x-.105,-.48,3.72),(x,-.505,3.69),(x+.105,-.48,3.72)],dark,.014)
    attach(mouth,arm,"head")
    # Hair cap and individually modeled swept locks/spikes.
    attach(uv(name+"_hair_cap",(x,.025,4.43),(.54,.48,.34),hair,seg=32,rings=20),arm,"head")
    if is_einstein:
        # Einstein's distinctive unruly white cloud of hair.
        for i in range(24):
            a=2*pi*i/24
            bx=x+.43*cos(a); by=.06+.34*sin(a); bz=4.43+random.uniform(-.03,.13)
            tip=(bx+random.uniform(-.25,.25),by+random.uniform(-.18,.18),bz+random.uniform(.18,.55))
            attach(cone_between(name+"_wild_lock", (bx,by,bz),tip,.14,hair,.008),arm,"head")
        # recognizable moustache and soft side locks
        for s in [-1,1]:
            attach(uv(name+"_moustache",(x+s*.105,-.475,3.78),(.15,.065,.055),hair),arm,"head")
            attach(cone_between(name+"_side_lock",(x+s*.39,-.02,4.18),(x+s*.52,-.08,3.82),.11,hair,.015),arm,"head")
    else:
        # Tesla's swept-back silver hair silhouette.
        for i in range(15):
            a=2*pi*i/15
            bx=x+.39*cos(a); by=.02+.30*sin(a); bz=4.48+random.uniform(-.04,.1)
            tip=(bx+(.27 if i<8 else -.08),by+.10,bz+random.uniform(.16,.42))
            attach(cone_between(name+"_swept_lock",(bx,by,bz),tip,.13,hair,.006),arm,"head")
        attach(cone_between(name+"_front_fringe",(x-.22,-.36,4.52),(x+.15,-.47,4.34),.17,hair,.01),arm,"head")
        # subtle moustache as period styling
        for s in [-1,1]:
            attach(uv(name+"_moustache",(x+s*.10,-.465,3.78),(.12,.045,.035),hair),arm,"head")
    # shoulders, articulated arms, hands and individual fingers
    for side,sgn in [("L",-1),("R",1)]:
        upper="upper_arm."+side; fore="forearm."+side; hand="hand."+side
        attach(uv(name+"_shoulder",(x+sgn*.53,0,3.0),(.29,.31,.31),coat),arm,"spine")
        attach(cone_between(name+"_upper_sleeve",(x+sgn*.55,0,3.0),(x+sgn*.91,-.01,2.64),.22,coat,.16),arm,upper)
        attach(uv(name+"_elbow",(x+sgn*.91,-.01,2.64),(.17,.17,.17),trim),arm,upper)
        attach(cone_between(name+"_forearm",(x+sgn*.91,-.01,2.64),(x+sgn*1.06,-.10,2.18),.16,coat,.115),arm,fore)
        attach(uv(name+"_cuff",(x+sgn*1.055,-.10,2.22),(.15,.15,.12),trim),arm,fore)
        attach(uv(name+"_hand",(x+sgn*1.08,-.12,2.03),(.15,.12,.19),skin),arm,hand)
        for f in range(4):
            fx=x+sgn*(1.0+f*.055)
            attach(cone_between(name+"_finger",(fx,-.20,2.02),(fx+sgn*.025,-.22,1.88),.035,skin,.022),arm,hand)
        # trouser legs, knees and boots
        attach(cone_between(name+"_thigh",(x+sgn*.24,0,1.32),(x+sgn*.28,0,.73),.23,coat,.16),arm,"thigh."+side)
        attach(uv(name+"_knee",(x+sgn*.28,-.015,.72),(.17,.18,.18),trim),arm,"thigh."+side)
        attach(cone_between(name+"_shin",(x+sgn*.28,0,.72),(x+sgn*.3,-.02,.24),.15,coat,.11),arm,"shin."+side)
        attach(uv(name+"_boot",(x+sgn*.3,-.16,.17),(.22,.37,.16),dark),arm,"shin."+side)
    # costume-specific back coat tails
    for s in [-1,1]:
        tail=cube(name+"_coat_tail",(x+s*.22,.20,1.65),(.34,.18,.95),coat,.08)
        tail.rotation_euler[1]=s*.12
        attach(tail,arm,"spine")
    return arm

tesla=character("NIKOLA_TESLA",-2.15,False)
einstein=character("ALBERT_EINSTEIN",2.15,True)

def pose(arm, frame, spine=(0,0,0), head=(0,0,0), arms=None, legs=None, rootloc=None):
    scene.frame_set(frame)
    pb=arm.pose.bones
    pb["spine"].rotation_mode="XYZ"; pb["spine"].rotation_euler=spine; pb["spine"].keyframe_insert(data_path="rotation_euler",frame=frame)
    pb["head"].rotation_mode="XYZ"; pb["head"].rotation_euler=head; pb["head"].keyframe_insert(data_path="rotation_euler",frame=frame)
    arms=arms or {}
    legs=legs or {}
    for n,r in arms.items():
        pb[n].rotation_mode="XYZ"; pb[n].rotation_euler=r; pb[n].keyframe_insert(data_path="rotation_euler",frame=frame)
    for n,r in legs.items():
        pb[n].rotation_mode="XYZ"; pb[n].rotation_euler=r; pb[n].keyframe_insert(data_path="rotation_euler",frame=frame)
    if rootloc:
        arm.location=rootloc; arm.keyframe_insert(data_path="location",frame=frame)

# Cinematic character blocking: guard, charge, dodge, strike, recoil, final clash, landing.
for f in [1,90,150,210,270,330,390,450,510,570,630,690,750,810,900]:
    t=(f-1)/899
    bob=0.035*sin(t*2*pi*5)
    pose(tesla,f,spine=(.02*sin(t*12),0,-.05),head=(.02,0,.02*sin(t*8)),
         arms={"upper_arm.L":(-.22,0,-.18),"forearm.L":(-.12,0,0),"upper_arm.R":(-.15,0,.2),"forearm.R":(-.1,0,0)},
         legs={"thigh.L":(.05,0,0),"thigh.R":(-.04,0,0),"shin.L":(-.03,0,0),"shin.R":(.04,0,0)},
         rootloc=(-2.15,0,bob))
    pose(einstein,f,spine=(-.02*sin(t*10),0,.04),head=(0,0,-.02),
         arms={"upper_arm.L":(-.18,0,-.22),"forearm.L":(-.12,0,0),"upper_arm.R":(-.18,0,.22),"forearm.R":(-.12,0,0)},
         legs={"thigh.L":(.04,0,0),"thigh.R":(-.04,0,0),"shin.L":(-.03,0,0),"shin.R":(.03,0,0)},
         rootloc=(2.15,0,0))
# action poses are keyed more strongly at specific beats
for arm,side in [(tesla,-1),(einstein,1)]:
 for f,sp,head,la,ra,dx in [
 (150,(.0,0,side*.04),(0,0,0),(-1.0,0,-.7),(-.7,0,.45),0),
 (240,(-.15,0,side*.12),(.04,0,-side*.08),(-1.45,0,-.8),(-1.1,0,.7),side*.1),
 (330,(.28,0,side*.2),(-.1,0,side*.1),(-1.7,0,-.9),(-1.4,0,.9),side*.25),
 (390,(-.3,0,-side*.18),(.1,0,-side*.1),(.3,0,.2),(-.1,0,-.2),-side*.22),
 (510,(.2,0,side*.2),(-.08,0,side*.1),(-1.7,0,-.9),(-1.6,0,.9),side*.18),
 (630,(.42,0,side*.22),(-.1,0,side*.1),(-2.0,0,-1.0),(-1.9,0,1.0),side*.35),
 (690,(-.12,0,-side*.08),(.04,0,-side*.06),(-.4,0,-.2),(-.4,0,.2),0),
 (750,(0,0,0),(0,0,0),(-.25,0,-.2),(-.25,0,.2),0)]:
  pose(arm,f,spine=sp,head=head,arms={"upper_arm.L":la,"forearm.L":(-.4,0,0),"upper_arm.R":ra,"forearm.R":(-.4,0,0)},rootloc=(arm.location.x+dx,0,0))

# Monumental 3D city canyon with lit windows, elevated bridges and street detail.
cube("wet_city_street",(0,3,-.35),(34,44,.65),ground,.15)
for side in [-1,1]:
    for i in range(5):
        x=side*(7.2+i*.8)
        height=random.uniform(8,18)
        cube("tower_mass",(x,random.uniform(1,8),height/2-0.1),(random.uniform(2.1,3.2),random.uniform(2.4,4.5),height),building,.18)
        for z in range(1,int(height),2):
            for yy in [-.1,.65,1.4]:
                cube("tower_window",(x-side*1.56,yy+2,z),(0.025,.48,.78),glass,.015)
        for z in [height*.65,height*.9]:
            cube("neon_tower_band",(x,2,z),(2.6,.025,.055),cyan,.02)
# distant skyline silhouettes
for i in range(16):
    x=random.uniform(-15,15); h=random.uniform(5,13)
    cube("distant_skyline",(x,14,h/2),(random.uniform(1,2),2,h),building,.08)
# street lane, drains, broken pavement and scattered debris
for x in [-2.5,2.5]:
    cube("lane_light",(x,0,.01),(.035,30,.025),cyan,.01)
for i in range(55):
    x=random.uniform(-8,8); y=random.uniform(-5,11)
    if abs(x)<3.4 and y<5: continue
    ob=cube("street_rubble",(x,y,random.uniform(.08,.22)),(random.uniform(.12,.45),random.uniform(.12,.5),random.uniform(.12,.42)),rubble,.035)
    ob.rotation_euler=(random.random(),random.random(),random.random())

# Volumetric atmosphere and lighting.
world=bpy.data.worlds.new("night storm world") if not bpy.data.worlds else bpy.data.worlds[0]
scene.world=world; world.use_nodes=True
world.node_tree.nodes["Background"].inputs[0].default_value=(.003,.008,.025,1)
world.node_tree.nodes["Background"].inputs[1].default_value=.25
def area(name, loc, power, color, size, target):
    bpy.ops.object.light_add(type="AREA",location=loc); l=bpy.context.object; l.name=name
    l.data.energy=power; l.data.color=color; l.data.shape="DISK"; l.data.size=size
    l.rotation_euler=(Vector(target)-l.location).to_track_quat("-Z","Y").to_euler()
area("cool cinematic key",(-7,-8,11),2400,(.24,.48,1),8,(0,0,3))
area("warm rim",(7,2,9),2600,(1,.23,.08),7,(0,0,3))
area("violet backlight",(0,8,10),2200,(.32,.12,1),6,(0,0,3))
area("face fill",(0,-12,5),1100,(.68,.82,1),7,(0,0,3))
# lightning bolts as actual 3D tubular curves, animated visibility
def lightning(name, start, end, material, seed):
    rr=random.Random(seed); pts=[Vector(start)]
    a=Vector(start); b=Vector(end)
    for j in range(1,9):
        p=a.lerp(b,j/9)+Vector((rr.uniform(-.42,.42),rr.uniform(-.25,.25),rr.uniform(-.4,.4)))
        pts.append(p)
    pts.append(b)
    return curve(name,pts,material,.035)
for i in range(18):
    start=(-1.65+random.uniform(-.45,.45),-.8,random.uniform(2.4,4.4))
    end=(random.uniform(-.4,.4),-.7,random.uniform(2.6,4.7))
    ob=lightning("Tesla lightning arc",start,end,cyan,100+i)
    for f,hidden in [(1,True),(150,True),(180,False),(240,False),(270,True),(510,True),(570,False),(630,False),(690,True),(900,True)]:
        ob.hide_render=hidden; ob.keyframe_insert(data_path="hide_render",frame=f)
# Einstein gravitational lens rings; rotate and pulse around his body.
for i in range(9):
    r=1.0+i*.19
    pts=[(2.15+r*cos(j*2*pi/100),-.92,3.65+.72*r*sin(j*2*pi/100)) for j in range(101)]
    ring=curve("Einstein spacetime lens",pts,violet,.022,True)
    ring.rotation_euler[1]=i*.08; ring.keyframe_insert(data_path="rotation_euler",frame=150)
    ring.rotation_euler[1]+=pi*.9; ring.keyframe_insert(data_path="rotation_euler",frame=390)
    ring.rotation_euler[1]+=pi*.8; ring.keyframe_insert(data_path="rotation_euler",frame=690)
# Energy spheres and expanding shockwave rings.
def pulse_sphere(name, loc, material, keys):
    o=uv(name,loc,(.1,.1,.1),material,seg=32,rings=20)
    for f,s in keys: key(o,f,scale=(s,s,s))
    return o
pulse_sphere("Tesla charge orb",(-1.15,-1.0,3.0),cyan,[(1,.001),(150,.001),(180,.25),(240,.7),(270,.001),(510,.001),(570,.35),(630,.8),(690,.001),(900,.001)])
pulse_sphere("Einstein gravity core",(1.15,-1.0,3.0),violet,[(1,.001),(150,.001),(180,.001),(240,.4),(270,.001),(510,.001),(570,.5),(630,.8),(690,.001),(900,.001)])
shock_pts=[(cos(j*2*pi/128),-.95,3.4+sin(j*2*pi/128)) for j in range(129)]
shock=curve("final collision shockwave",shock_pts,white_glow,.045,True)
for f,sz in [(1,.001),(570,.001),(630,.2),(650,5.5),(680,.001),(900,.001)]:
    key(shock,f,scale=(sz,sz,sz))

# Animated debris burst and embers.
for i in range(36):
    x=random.uniform(-3,3); z=random.uniform(1,5)
    ob=uv("flying spark",(x,-1.1,z),(.035,.035,.035),gold if i%2 else cyan,seg=8,rings=6)
    start=(x,-1.1,z); end=(x+random.uniform(-3,3),-1.2,z+random.uniform(-1,2))
    key(ob,570,loc=start,scale=(.01,.01,.01))
    key(ob,630,loc=end,scale=(.06,.06,.06))
    key(ob,700,loc=(end[0]*1.2,-1.2,end[2]-2),scale=(.001,.001,.001))

# Camera: composed as vertical cinematic film with animated cuts and pushes.
bpy.ops.object.camera_add(location=(0,-20,7))
cam=bpy.context.object; cam.name="cinematic_camera"; scene.camera=cam
cam.data.lens=55; cam.data.dof.use_dof=True; cam.data.dof.aperture_fstop=3.5
def camera_key(frame, loc, target, lens):
    cam.location=loc; cam.rotation_euler=(Vector(target)-cam.location).to_track_quat("-Z","Y").to_euler()
    cam.data.lens=lens
    cam.keyframe_insert(data_path="location",frame=frame)
    cam.keyframe_insert(data_path="rotation_euler",frame=frame)
    cam.data.keyframe_insert(data_path="lens",frame=frame)
camera_key(1,(0,-21,7.1),(0,0,3.0),52)
camera_key(120,(0,-18,6.5),(0,0,3.2),57)
camera_key(150,(-4.5,-13,5.2),(-2,0,3.8),67)
camera_key(240,(-3.6,-12,5.1),(-1.2,0,3.4),72)
camera_key(270,(4.3,-13,5.5),(2,0,3.9),68)
camera_key(390,(3.2,-11,4.7),(2,0,3.8),75)
camera_key(450,(0,-17,6.4),(0,0,3.2),56)
camera_key(510,(-4,-12,5.2),(-2,0,3.8),70)
camera_key(630,(0,-11,5.5),(0,0,3.4),78)
camera_key(690,(0,-14,5.4),(0,0,3.4),68)
camera_key(750,(0,-20,7),(0,0,3.1),52)
camera_key(900,(0,-20,7),(0,0,3.1),52)

# Cinematic title cards are 3D text, kept brief.
def text3d(body, loc, size, material):
    c=bpy.data.curves.new("title_"+body,"FONT"); c.body=body; c.align_x="CENTER"; c.size=size; c.extrude=.008
    o=bpy.data.objects.new("title_"+body,c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(pi/2,0,0); o.data.materials.append(material)
    return o
title=text3d("TESLA  /  EINSTEIN",(0,-2.2,6.6),.48,white_glow)
title.keyframe_insert(data_path="location",frame=1)
title.location=(0,-2.2,6.6); title.keyframe_insert(data_path="location",frame=100)
title.location=(0,-2.2,8.5); title.keyframe_insert(data_path="location",frame=140)
title.hide_render=False; title.keyframe_insert(data_path="hide_render",frame=1)
title.hide_render=False; title.keyframe_insert(data_path="hide_render",frame=100)
title.hide_render=True; title.keyframe_insert(data_path="hide_render",frame=140)

# Smooth motion curves; keep all animated actions continuous.
for obj in bpy.data.objects:
    if obj.animation_data and obj.animation_data.action:
        for fc in obj.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation="BEZIER"

scene.frame_set(1)
# EEVEE render with filmic contrast and subtle glow compositor.
scene.use_nodes=True
nodes=scene.node_tree.nodes; nodes.clear()
rl=nodes.new("CompositorNodeRLayers")
gl=nodes.new("CompositorNodeGlare"); gl.glare_type="FOG_GLOW"; gl.quality="MEDIUM"; gl.threshold=1.8
comp=nodes.new("CompositorNodeComposite")
scene.node_tree.links.new(rl.outputs["Image"],gl.inputs["Image"])
scene.node_tree.links.new(gl.outputs["Image"],comp.inputs["Image"])
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath("out/tesla-einstein-scene.blend"))
bpy.ops.render.render(animation=True)
