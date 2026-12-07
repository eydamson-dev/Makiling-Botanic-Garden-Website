# Plant model export (R1, docs/redesign/R1-map-3d.md D6). Run through build-assets.sh, or:
#   blender -b <source.blend> --python-exit-code 1 -P scripts/assets/export-plant.py -- <object> <out.glb> <out-poster.png> [max_tris]
# 1. Keep only <object> and its children; apply transforms; join into one mesh.
# 2. Decimate (collapse) when it has more than max_tris triangles (default 60000).
# 3. Normalize: 1 unit tall, base at height 0, centred on the vertical axis.
# 4. Cap textures at 1024 px; export GLB (Draco geometry, WebP textures).
# 5. Render an 800x800 transparent poster (Cycles, three-quarter view).
import bpy, sys, math, mathutils

argv = sys.argv[sys.argv.index("--") + 1:]
NAME, OUT_GLB, OUT_PNG = argv[0], argv[1], argv[2]
MAX_TRIS = int(argv[3]) if len(argv) > 3 else 60000
MAX_TEX = 1024

scene = bpy.context.scene
root = bpy.data.objects.get(NAME)
if root is None:
    print("STOP: object not found:", NAME, [o.name for o in scene.objects if o.parent is None]); sys.exit(1)
keep = {root} | set(root.children_recursive)
for obj in list(bpy.data.objects):
    if obj not in keep:
        bpy.data.objects.remove(obj, do_unlink=True)
meshes = [o for o in keep if o.type == "MESH"]
if not meshes:
    print("STOP: no mesh under", NAME); sys.exit(1)

# Unparent with world transforms kept, then drop the empties.
for o in meshes:
    mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
for o in list(keep):
    if o.type != "MESH":
        bpy.data.objects.remove(o, do_unlink=True)

for o in meshes:
    uvs = o.data.uv_layers
    if len(uvs) == 0:
        uvs.new(name="UVMap")
    while len(uvs) > 1:
        uvs.remove(uvs[-1])
    uvs[0].name = "UVMap"; uvs[0].active = True; uvs[0].active_render = True
for mat in bpy.data.materials:
    if mat.use_nodes:
        for node in mat.node_tree.nodes:
            if node.type == "UVMAP":
                node.uv_map = "UVMap"

bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
if len(meshes) > 1:
    bpy.ops.object.join()
plant = bpy.context.view_layer.objects.active
plant.name = "plant"

plant.data.calc_loop_triangles()
tris = len(plant.data.loop_triangles)
print("TRIANGLES BEFORE", tris)
if tris > MAX_TRIS:
    mod = plant.modifiers.new("decimate", "DECIMATE")
    mod.ratio = MAX_TRIS / tris
    bpy.ops.object.modifier_apply(modifier=mod.name)
    plant.data.calc_loop_triangles()
    tris = len(plant.data.loop_triangles)
print("TRIANGLES AFTER", tris)

co = [plant.matrix_world @ v.co for v in plant.data.vertices]
mn = [min(c[i] for c in co) for i in range(3)]
mx = [max(c[i] for c in co) for i in range(3)]
height = mx[2] - mn[2]
if height <= 0:
    print("STOP: zero height"); sys.exit(1)
k = 1.0 / height
plant.location = (-(mn[0] + mx[0]) / 2 * k, -(mn[1] + mx[1]) / 2 * k, -mn[2] * k)
plant.scale = (k, k, k)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
co = [v.co for v in plant.data.vertices]
size = [round(max(c[i] for c in co) - min(c[i] for c in co), 3) for i in range(3)]
print("SIZE (blender x, y, z)", size, "MIN Z", round(min(c[2] for c in co), 4))

for img in bpy.data.images:
    w, h = img.size
    if max(w, h) > MAX_TEX:
        f = MAX_TEX / max(w, h)
        img.scale(max(1, round(w * f)), max(1, round(h * f)))
        img.pack()
    if img.users:
        print("TEXTURE", img.name, tuple(img.size))

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB, export_format="GLB", use_selection=False,
    export_cameras=False, export_lights=False, export_apply=True,
    export_image_format="WEBP", export_image_quality=82,
    export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
    export_draco_position_quantization=14, export_draco_normal_quantization=10,
    export_draco_texcoord_quantization=12,
)
print("EXPORTED", OUT_GLB)

for o in [o for o in scene.objects if o.type in ("CAMERA", "LIGHT")]:
    bpy.data.objects.remove(o, do_unlink=True)
cam_data = bpy.data.cameras.new("poster"); cam_data.lens = 50
cam = bpy.data.objects.new("poster", cam_data); scene.collection.objects.link(cam); scene.camera = cam
span = max(size[0], size[1], 1.0)
ctr = mathutils.Vector((0, 0, 0.5))
cam.location = ctr + mathutils.Vector((0, -1, 0.45)).normalized() * span * 1.9
cam.rotation_euler = (ctr - cam.location).to_track_quat("-Z", "Y").to_euler()
sun_data = bpy.data.lights.new("sun", "SUN"); sun_data.energy = 3.0
sun = bpy.data.objects.new("sun", sun_data); scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(40), 0, math.radians(-30))
world = bpy.data.worlds.new("world"); scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.7
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"; scene.cycles.samples = 64; scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = 800; scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.render.filepath = OUT_PNG
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT_PNG)
