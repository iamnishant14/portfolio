"""Build a fixture room for the pipeline. Run: blender -b -P scripts/room/fixture.py"""
import os

import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
Z = Vector((0, 0, 1))

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "BLENDER_WORKBENCH"
scene.frame_start, scene.frame_end = 1, 97
scene.display.shading.light = "FLAT"
scene.display.shading.color_type = "MATERIAL"


def make(name, verts, colour):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(v) for v in verts], [], [tuple(range(len(verts)))])
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = colour
    mesh.materials.append(mat)
    return obj


def rect(centre, right, up, w, h):
    # CCW seen from the front (normal = right x up)
    r, u = right * w / 2, up * h / 2
    return [centre - r - u, centre + r - u, centre + r + u, centre - r + u]


# Room 8 x 6 x 3, centred on x/y, floor at z=0. Wall normals point inward.
grey = (0.55, 0.55, 0.55, 1)
RX, RY, RH = 4.0, 3.0, 3.0
floor = [Vector(p) for p in ((-RX, -RY, 0), (RX, -RY, 0), (RX, RY, 0), (-RX, RY, 0))]
make("floor", floor, (0.45, 0.45, 0.45, 1))
for name, n, half in (
    ("wall.s", Vector((0, 1, 0)), RX),
    ("wall.n", Vector((0, -1, 0)), RX),
    ("wall.w", Vector((1, 0, 0)), RY),
    ("wall.e", Vector((-1, 0, 0)), RY),
):
    centre = Vector((0, 0, RH / 2)) - n * (RY if n.y else RX)
    make(name, rect(centre, (-n).cross(Z), Z, half * 2, RH), grey)

# id, wall inward normal, lateral offset along wall, quad centre z, w, h, colour
QUADS = [
    ("couch", Vector((0, 1, 0)), -2.0, 0.4, 0.6, 0.4, (0.9, 0.1, 0.1, 1)),
    ("tv", Vector((-1, 0, 0)), 0.0, 1.2, 0.6, 0.35, (0.1, 0.8, 0.2, 1)),
    ("monitor", Vector((0, -1, 0)), 0.0, 1.1, 0.5, 0.3, (0.1, 0.3, 0.95, 1)),
    ("whiteboard", Vector((1, 0, 0)), 0.0, 1.5, 0.6, 0.5, (0.95, 0.85, 0.1, 1)),
    ("door", Vector((0, 1, 0)), 2.5, 0.5, 0.4, 0.9, (0.8, 0.2, 0.85, 1)),
]
DEPTH = 0.3
cam = bpy.data.objects.new("RoomCam", bpy.data.cameras.new("RoomCam"))
scene.collection.objects.link(cam)
scene.camera = cam
cam.data.lens = 35
cam.data.sensor_fit = "AUTO"
cam.rotation_mode = "QUATERNION"

for i, (qid, n, lat, cz, w, h, colour) in enumerate(QUADS):
    right = (-n).cross(Z)
    wall = -n * (RY if n.y else RX)
    front = wall + n * DEPTH + right * lat  # box front face (inside the room)
    centre = Vector((front.x, front.y, cz))
    # stand-in box behind the quad
    bw, bh = w + 0.2, h + 0.2
    bc = centre - n * (DEPTH / 2)
    corners = rect(Vector((bc.x, bc.y, cz)), right, Z, bw, bh)
    box = bpy.data.objects.new(f"box.{qid}", bpy.data.meshes.new(f"box.{qid}"))
    scene.collection.objects.link(box)
    import bmesh

    bm = bmesh.new()
    front_v = [bm.verts.new(v - n * 0.01) for v in corners]
    back_v = [bm.verts.new(v - n * (DEPTH - 0.01)) for v in corners]
    bmesh.ops.contextual_create(bm, geom=front_v)
    for a in range(4):
        b = (a + 1) % 4
        bm.faces.new((front_v[a], front_v[b], back_v[b], back_v[a]))
    bmesh.ops.contextual_create(bm, geom=back_v)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(box.data)
    bm.free()
    bmat = bpy.data.materials.new(f"box.{qid}")
    bmat.diffuse_color = (0.25, 0.25, 0.25, 1)
    box.data.materials.append(bmat)
    # the 4-vertex quad, 1 cm proud of the box face
    make(f"quad.{qid}", rect(centre + n * 0.005, right, Z, w, h), colour)

    frame = 1 + 24 * i
    loc = centre + n * 3.0
    cam.location = loc
    cam.rotation_quaternion = (centre - loc).to_track_quat("-Z", "Y")
    cam.keyframe_insert("location", frame=frame)
    cam.keyframe_insert("rotation_quaternion", frame=frame)
    scene.timeline_markers.new(qid, frame=frame)

out = os.path.join(ROOT, "blender")
os.makedirs(out, exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "fixture.blend"))
print("fixture: wrote blender/fixture.blend")
