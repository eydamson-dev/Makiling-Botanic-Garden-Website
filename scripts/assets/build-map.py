# Map asset pipeline (R1, docs/redesign/R1-map-3d.md D9, D10). Run through build-assets.sh, or:
#   blender -b --python-exit-code 1 -P scripts/assets/build-map.py -- <map.glb> <out.glb> <out-topdown.png> [samples]
# 1. Import the source GLB; keep only the stylised garden.
# 2. Rotate -55.6 deg about the vertical axis (Figma's orientation), recentre the ground footprint
#    on the origin and put the flat base at height 0.
# 3. Join every mesh into one object, cap textures at 2048 px.
# 4. Export GLB (Draco geometry, WebP textures).
# 5. Render an orthographic top-down image of the frame X -7.2..7.2, Z -8.0..8.0 (glTF axes)
#    at 1800x2000 px (125 px per unit), transparent background.
import bpy, sys, math, mathutils

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT_GLB, OUT_PNG = argv[0], argv[1], argv[2]
SAMPLES = int(argv[3]) if len(argv) > 3 else 64

DROP = {"makiling_garden", "makiling_garden.001", "geometry_0", "world"}
YAW_DEG = -55.6
SHIFT = (-13.584, -1.299, -0.132)  # Blender X, Y, Z after the rotation
FRAME_W, FRAME_H = 14.4, 16.0      # glTF X extent, glTF Z extent
RES_X, RES_Y = 1800, 2000
MAX_TEX = 2048

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
scene = bpy.context.scene

for name in DROP:
    obj = bpy.data.objects.get(name)
    if obj is None:
        print("STOP: expected object missing:", name); sys.exit(1)
for obj in list(scene.objects):
    if obj.name in DROP:
        bpy.data.objects.remove(obj, do_unlink=True)

meshes = [o for o in scene.objects if o.type == "MESH"]
if any(o.type != "MESH" for o in scene.objects):
    print("STOP: non-mesh objects left:", [o.name for o in scene.objects if o.type != "MESH"]); sys.exit(1)

M = mathutils.Matrix.Translation(SHIFT) @ mathutils.Matrix.Rotation(math.radians(YAW_DEG), 4, "Z")
for o in meshes:
    if o.parent is None:
        o.matrix_world = M @ o.matrix_world

# One UV layer name everywhere, so the joined mesh keeps every object's UVs and every
# material samples them (the source has UV Map nodes pointing at missing layer names).
for o in meshes:
    uvs = o.data.uv_layers
    if len(uvs) == 0:
        uvs.new(name="UVMap")
    while len(uvs) > 1:
        uvs.remove(uvs[-1])
    uvs[0].name = "UVMap"
    uvs[0].active = True
    uvs[0].active_render = True
for mat in bpy.data.materials:
    if mat.use_nodes:
        for node in mat.node_tree.nodes:
            if node.type == "UVMAP":
                node.uv_map = "UVMap"

per = []
for o in meshes:
    o.data.calc_loop_triangles(); per.append((len(o.data.loop_triangles), o.name))
print("TOP MESHES", sorted(per, reverse=True)[:8])

bpy.ops.object.select_all(action="DESELECT")
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.join()
garden = bpy.context.view_layer.objects.active
garden.name = "garden"

tris = 0
garden.data.calc_loop_triangles()
tris = len(garden.data.loop_triangles)
mn = [min((garden.matrix_world @ v.co)[i] for v in garden.data.vertices) for i in range(3)]
mx = [max((garden.matrix_world @ v.co)[i] for v in garden.data.vertices) for i in range(3)]
# glTF X = Blender X, glTF Z = -Blender Y, glTF Y = Blender Z
gx = (round(mn[0], 3), round(mx[0], 3)); gz = (round(-mx[1], 3), round(-mn[1], 3)); gy = (round(mn[2], 3), round(mx[2], 3))
print("TRIANGLES", tris, "MATERIALS", len(garden.data.materials))
print("GLTF BOUNDS X", gx, "Y", gy, "Z", gz)
if gx[0] < -FRAME_W / 2 + 0.1 or gx[1] > FRAME_W / 2 - 0.1 or gz[0] < -FRAME_H / 2 + 0.1 or gz[1] > FRAME_H / 2 - 0.1:
    print("STOP: the garden does not fit the frame with 0.1 margin"); sys.exit(1)

for img in bpy.data.images:
    w, h = img.size
    if max(w, h) > MAX_TEX:
        k = MAX_TEX / max(w, h)
        img.scale(max(1, round(w * k)), max(1, round(h * k)))
        img.pack()  # keep the scaled pixels for the exporter and the renderer
    print("TEXTURE", img.name, tuple(img.size), "users", img.users)

bpy.ops.export_scene.gltf(
    filepath=OUT_GLB, export_format="GLB", use_selection=False,
    export_cameras=False, export_lights=False, export_apply=True,
    export_image_format="WEBP", export_image_quality=82,
    export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
    export_draco_position_quantization=14, export_draco_normal_quantization=10,
    export_draco_texcoord_quantization=12,
)
print("EXPORTED", OUT_GLB)

cam_data = bpy.data.cameras.new("topdown"); cam_data.type = "ORTHO"
cam_data.ortho_scale = max(FRAME_W, FRAME_H); cam_data.sensor_fit = "AUTO"; cam_data.clip_end = 100
cam = bpy.data.objects.new("topdown", cam_data); scene.collection.objects.link(cam)
cam.location = (0, 0, 30); cam.rotation_euler = (0, 0, 0); scene.camera = cam

sun_data = bpy.data.lights.new("sun", "SUN"); sun_data.energy = 3.0; sun_data.angle = math.radians(8)
sun = bpy.data.objects.new("sun", sun_data); scene.collection.objects.link(sun)
sun.rotation_euler = (math.radians(35), 0, math.radians(-30))
world = bpy.data.worlds.new("world"); scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"; scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y, scene.render.resolution_percentage = RES_X, RES_Y, 100
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"
scene.render.filepath = OUT_PNG
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT_PNG, RES_X, RES_Y)
