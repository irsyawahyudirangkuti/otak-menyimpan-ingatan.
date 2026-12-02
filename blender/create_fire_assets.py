import bpy, math, os
from mathutils import Vector

OUT = os.path.join(os.getcwd(), "public", "models")
os.makedirs(OUT, exist_ok=True)

def clear():
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    for datablocks in (bpy.data.meshes, bpy.data.curves, bpy.data.materials):
        pass

def mat(name, color, rough=0.8, emit=0.0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    bs=m.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value=(*color,1)
    bs.inputs["Roughness"].default_value=rough
    if emit:
        bs.inputs["Emission Color"].default_value=(*color,1)
        bs.inputs["Emission Strength"].default_value=emit
    return m

skin=mat("warm ochre skin",(0.48,0.24,0.13))
cloth=mat("woven earth cloth",(0.22,0.12,0.07))
hair=mat("dark hair",(0.055,0.035,0.025))
eye=mat("eyes",(0.025,0.018,0.012),0.35)
leaf=mat("deep forest leaves",(0.075,0.19,0.09))
leaf2=mat("sunlit leaves",(0.16,0.29,0.10))
bark=mat("tree bark",(0.19,0.105,0.055))
ground=mat("forest floor",(0.18,0.14,0.075))
stone=mat("river stones",(0.27,0.25,0.19))
wood=mat("dry wood",(0.30,0.16,0.07))

def uv(name, loc, scale, material, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, location=loc)
    o=bpy.context.object; o.name=name; o.scale=scale; o.data.materials.append(material)
    if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
    bpy.ops.object.shade_smooth(); return o

def cyl(name, loc, radius, depth, material, parent=None, rot=(0,0,0), vertices=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc, rotation=rot)
    o=bpy.context.object; o.name=name; o.data.materials.append(material)
    if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
    return o

def cone(name, loc, radius, depth, material, parent=None):
    bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=radius, radius2=0, depth=depth, location=loc)
    o=bpy.context.object; o.name=name; o.data.materials.append(material)
    if parent: o.parent=parent; o.matrix_parent_inverse=parent.matrix_world.inverted()
    return o

def export_group(root, path):
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root]+list(root.children_recursive): o.select_set(True)
    bpy.context.view_layer.objects.active=root
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True)
    bpy.ops.object.select_all(action='DESELECT')

clear()
# Character: deliberately stylized, original primitive-built 3D anime-inspired prehistoric guide.
root=bpy.data.objects.new("NARA_ROOT",None); bpy.context.collection.objects.link(root)
uv("body_tunic",(0,0,1.05),(0.43,0.28,0.62),cloth,root)
uv("head",(0,0,1.93),(0.39,0.34,0.43),skin,root)
uv("hair_cap",(0,0.015,2.22),(0.405,0.35,0.23),hair,root)
uv("hair_back",(0,-0.22,1.99),(0.34,0.18,0.39),hair,root)
uv("eye_L",(-0.145,0.305,2.00),(0.045,0.025,0.055),eye,root)
uv("eye_R",(0.145,0.305,2.00),(0.045,0.025,0.055),eye,root)
uv("nose",(0,0.34,1.91),(0.06,0.055,0.09),skin,root)
uv("mouth",(0,0.322,1.79),(0.09,0.025,0.018),hair,root)
# limbs are separate named objects so Remotion can animate them deterministically.
for side,x in [("L",-0.48),("R",0.48)]:
    uv("arm_"+side,(x,0,1.23),(0.16,0.18,0.42),skin,root)
    uv("hand_"+side,(x*1.16,0.02,0.82),(0.13,0.13,0.14),skin,root)
    uv("leg_"+side,(x*0.48,0,0.43),(0.19,0.22,0.43),skin,root)
# export character alone
export_group(root,os.path.join(OUT,"nara.glb"))

# Environment: broad forest floor, trees, bushes, stones and fallen timber.
env=bpy.data.objects.new("FOREST_ROOT",None); bpy.context.collection.objects.link(env)
bpy.ops.mesh.primitive_plane_add(size=28, location=(0,0,-0.08))
o=bpy.context.object; o.name="forest_ground"; o.data.materials.append(ground); o.parent=env
# distant ridges
for i,(x,y,r,h) in enumerate([(-8,7,3.5,4),(-2,9,4,5),(5,8,3.8,4.5),(10,5,3,3.5)]):
    cone("distant_hill_"+str(i),(x,y,h/2-0.2),r,h,stone,env)
# stylized trees in layered depth
for i,(x,y,s) in enumerate([(-7,-1,1.4),(-5,3,1.2),(-3,6,1.5),(0,7,1.2),(3,6,1.45),(6,3,1.2),(8,-1,1.5),(-8,8,1.3),(9,8,1.4),(-5,-5,1.0),(5,-5,1.1)]):
    cyl("tree_trunk_"+str(i),(x,y,1.35*s),0.19*s,2.7*s,bark,env)
    uv("tree_crown_a_"+str(i),(x,y,2.8*s),(1.0*s,0.85*s,1.15*s),leaf if i%2 else leaf2,env)
    uv("tree_crown_b_"+str(i),(x-0.42*s,y+0.12,3.25*s),(0.68*s,0.66*s,0.78*s),leaf,env)
# low plants, stones and logs foreground
for i in range(18):
    x=((i*37)%17)-8; y=((i*13)%13)-6
    uv("bush_"+str(i),(x,y,0.22),(0.48,0.38,0.25),leaf if i%2 else leaf2,env)
for i,(x,y) in enumerate([(-2,-1),(2,-2),(-4,1),(4,2),(0,3)]):
    uv("stone_"+str(i),(x,y,0.16),(0.42,0.28,0.18),stone,env)
cyl("fallen_log",(-1.8,-2.2,0.23),0.22,2.3,wood,env,rot=(0,math.pi/2,0))
export_group(env,os.path.join(OUT,"forest.glb"))
print("Created Blender GLB assets:",os.listdir(OUT))
