"""Build the dressed night room and save blender/room.blend.

Run: blender -b -P scripts/room/dress.py

A lived-in room at night: simple modern props from primitives, a teal-grey,
oak and rust palette with the site's cyan and violet as accents, a window on a
city at night, and warm lamps, rendered with Cycles. Cycles uses the GPU only
when Blender's preferences enable it (README, Install). It also sets up the scene
contract render.py checks (RoomCam, five ordered markers, five 4-vertex quad.*
planes, 97 frames).

An existing room.blend is copied to room.before-dress-<timestamp>.blend first,
because a re-run replaces any hand edits.
"""
import math
import os
import random
import shutil
import time

import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "blender", "room.blend")
rng = random.Random(7)  # fixed seed: the same room on every run

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.frame_start, scene.frame_end = 1, 97
scene.render.engine = "CYCLES"
scene.cycles.device = "GPU"  # falls back to CPU when no GPU is enabled in preferences
scene.cycles.samples = 48  # with the denoiser; about 10 s a frame on an M-series GPU
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.03
scene.cycles.use_denoising = True
scene.view_settings.look = "AgX - Medium High Contrast"

world = bpy.data.worlds.new("night")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.004, 0.006, 0.014, 1)
scene.world = world


def mat(name, colour, rough=0.5, metal=0.0, emit=None, strength=0.0):
    """Principled material; colours are linear RGB."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*colour, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Metallic"].default_value = metal
    if emit:
        p.inputs["Emission Color"].default_value = (*emit, 1)
        p.inputs["Emission Strength"].default_value = strength
    m.diffuse_color = (*colour, 1)
    return m


CYAN = (0.05, 0.75, 1.0)  # site --color-cyan #3fe0ff
VIOLET = (0.26, 0.15, 1.0)  # site --color-violet #8b6cff
WARM = (1.0, 0.62, 0.32)
M = {
    "floor": mat("oak", (0.32, 0.17, 0.07), 0.4),
    "wall": mat("wall", (0.12, 0.17, 0.18), 0.9),
    "ceiling": mat("ceiling", (0.6, 0.58, 0.55), 0.9),
    "rug": mat("rug", (0.55, 0.47, 0.36), 1.0),
    "fabric": mat("rust", (0.38, 0.10, 0.04), 0.95),
    "mustard": mat("mustard", (0.6, 0.38, 0.06), 0.95),
    "violet_fabric": mat("violet_fabric", (0.2, 0.1, 0.5), 0.95),
    "wood": mat("walnut", (0.16, 0.08, 0.04), 0.45),
    "black": mat("black", (0.02, 0.02, 0.02), 0.35),
    "plastic": mat("plastic", (0.05, 0.05, 0.06), 0.4),
    "metal": mat("metal", (0.7, 0.7, 0.72), 0.3, 1.0),
    "white": mat("white", (0.8, 0.8, 0.78), 0.2),
    "cream": mat("cream", (0.75, 0.68, 0.55), 0.8),
    "door": mat("door", (0.5, 0.46, 0.4), 0.6),
    "tv": mat("tv_screen", (0.0, 0.0, 0.0), 0.1, emit=(0.16, 0.24, 0.42), strength=0.9),
    "monitor": mat("monitor_screen", (0.0, 0.0, 0.0), 0.1, emit=(0.30, 0.40, 0.60), strength=1.4),
    "shade": mat("shade", (0.9, 0.75, 0.55), 0.9, emit=WARM, strength=5.0),
    "cyan": mat("cyan_paint", (0.02, 0.45, 0.7), 0.6),
    "violet": mat("violet_paint", (0.2, 0.1, 0.6), 0.6),
    "city": mat("city_sky", (0.0, 0.0, 0.0), 1.0, emit=(0.02, 0.03, 0.08), strength=1.0),
    "building": mat("building", (0.005, 0.006, 0.01), 0.9),
    "lit": mat("lit_window", (0, 0, 0), 1.0, emit=(1.0, 0.7, 0.35), strength=3.0),
    "pot": mat("pot", (0.55, 0.32, 0.22), 0.8),
    "leaf": mat("leaf", (0.06, 0.2, 0.07), 0.7),
    "string": mat("string", (0.9, 0.9, 0.85), 0.6),
    "quad": mat("quad", (1.0, 0.0, 1.0)),
}
BOOK_COLOURS = [(0.38, 0.10, 0.04), (0.6, 0.38, 0.06), (0.12, 0.2, 0.3), (0.2, 0.1, 0.5),
                (0.7, 0.66, 0.56), (0.05, 0.25, 0.2), (0.03, 0.03, 0.03)]
BOOKS = [mat(f"book.{i}", c, 0.7) for i, c in enumerate(BOOK_COLOURS)]


def link(obj, material):
    scene.collection.objects.link(obj)
    if material is not None:
        obj.data.materials.append(material)
    return obj


def box(name, centre, size, material, bevel=0.01):
    """Axis-aligned box; size is the full x, y, z extent."""
    c, s = Vector(centre), Vector(size) / 2
    verts = [c + Vector((sx * s.x, sy * s.y, sz * s.z)) for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)]
    faces = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(v) for v in verts], [], faces)
    obj = link(bpy.data.objects.new(name, mesh), material)
    if bevel:
        mod = obj.modifiers.new("bevel", "BEVEL")
        mod.width, mod.segments = bevel, 3
    return obj


def rects(name, items, right, up, material):
    """Many flat rectangles in one mesh: items are (centre, w, h)."""
    verts, faces = [], []
    for c, w, h in items:
        c, r, u = Vector(c), Vector(right) * w / 2, Vector(up) * h / 2
        k = len(verts)
        verts += [c - r - u, c + r - u, c + r + u, c - r + u]
        faces.append((k, k + 1, k + 2, k + 3))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(v) for v in verts], [], faces)
    return link(bpy.data.objects.new(name, mesh), material)


def plane(name, centre, right, up, w, h, material):
    """One 4-vertex face, facing right x up."""
    return rects(name, [(centre, w, h)], right, up, material)


def prim(op, name, material, **kw):
    op(**kw)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(material)
    return obj


def light(name, kind, loc, energy, colour, size=0.1, aim=None):
    data = bpy.data.lights.new(name, kind)
    data.energy, data.color = energy, colour
    if kind == "AREA":
        data.size = size
    else:
        data.shadow_soft_size = size
    obj = bpy.data.objects.new(name, data)
    obj.location = loc
    if aim is not None:
        obj.rotation_mode = "QUATERNION"
        obj.rotation_quaternion = Vector(aim).to_track_quat("-Z", "Y")
    scene.collection.objects.link(obj)
    return obj


def plant(name, x, y, scale=1.0):
    prim(bpy.ops.mesh.primitive_cylinder_add, f"{name}.pot", M["pot"],
         radius=0.18 * scale, depth=0.36 * scale, location=(x, y, 0.18 * scale))
    for i in range(4):
        dx, dy = rng.uniform(-0.12, 0.12) * scale, rng.uniform(-0.12, 0.12) * scale
        prim(bpy.ops.mesh.primitive_ico_sphere_add, f"{name}.leaves.{i}", M["leaf"],
             radius=rng.uniform(0.14, 0.22) * scale, subdivisions=2,
             location=(x + dx, y + dy, (0.55 + 0.1 * i) * scale))


def books_row(name, x0, x1, y, z, depth):
    """Upright books along x from x0 to x1, standing on z."""
    x = x0
    i = 0
    while x < x1 - 0.03:
        t, h = rng.uniform(0.02, 0.045), rng.uniform(0.18, 0.28)
        box(f"{name}.{i}", (x + t / 2, y, z + h / 2), (t, depth * rng.uniform(0.75, 1.0), h),
            rng.choice(BOOKS), 0.002)
        x += t + 0.003
        i += 1


X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
RX, RY, RH = 3.5, 3.0, 2.8

# Shell: floor, ceiling, four walls (faces point into the room).
plane("floor", (0, 0, 0), X, Y, 2 * RX, 2 * RY, M["floor"])
plane("ceiling", (0, 0, RH), X, -Y, 2 * RX, 2 * RY, M["ceiling"])
plane("wall.s", (0, -RY, RH / 2), X, Z, 2 * RX, RH, M["wall"])
plane("wall.n", (0, RY, RH / 2), -X, Z, 2 * RX, RH, M["wall"])
plane("wall.w", (-RX, 0, RH / 2), -Y, Z, 2 * RY, RH, M["wall"])
plane("wall.e", (RX, 0, RH / 2), Y, Z, 2 * RY, RH, M["wall"])
for name, c, s in (
    ("s", (0, -RY + 0.01, 0.05), (2 * RX, 0.02, 0.1)),
    ("n", (0, RY - 0.01, 0.05), (2 * RX, 0.02, 0.1)),
    ("w", (-RX + 0.01, 0, 0.05), (0.02, 2 * RY, 0.1)),
    ("e", (RX - 0.01, 0, 0.05), (0.02, 2 * RY, 0.1)),
):
    box(f"skirting.{name}", c, s, M["white"], 0.003)
box("rug", (-0.2, 0, 0.005), (2.6, 1.8, 0.01), M["rug"], 0)

# Couch facing the TV (west), with a generic controller on the seat.
box("couch.base", (1.35, 0, 0.22), (0.9, 2.1, 0.24), M["fabric"], 0.03)
for side in (-1, 1):
    box(f"couch.seat.{side}", (1.25, 0.52 * side, 0.42), (0.72, 1.02, 0.16), M["fabric"], 0.05)
    box(f"couch.arm.{side}", (1.35, 1.14 * side, 0.38), (0.9, 0.18, 0.56), M["fabric"], 0.05)
box("couch.pillow.1", (1.5, 0.86, 0.64), (0.14, 0.4, 0.36), M["mustard"], 0.06)
box("couch.pillow.2", (1.5, -0.86, 0.64), (0.14, 0.4, 0.36), M["violet_fabric"], 0.06)
box("couch.throw", (1.32, -1.14, 0.67), (0.62, 0.2, 0.03), M["cream"], 0.012)
box("couch.back", (1.69, 0, 0.6), (0.22, 2.1, 0.5), M["fabric"], 0.05)
pad = prim(bpy.ops.mesh.primitive_uv_sphere_add, "controller.body", M["plastic"],
           radius=1, location=(1.15, 0.42, 0.53))
pad.scale = (0.06, 0.08, 0.018)
for side in (-1, 1):
    grip = prim(bpy.ops.mesh.primitive_uv_sphere_add, f"controller.grip.{side}", M["plastic"],
                radius=1, location=(1.12, 0.42 + 0.065 * side, 0.525))
    grip.scale = (0.045, 0.03, 0.02)
for i, (dx, dy) in enumerate(((0.02, 0.02), (-0.02, 0.02), (0.0, 0.04), (0.0, 0.0))):
    prim(bpy.ops.mesh.primitive_uv_sphere_add, f"controller.button.{i}", M["metal"],
         radius=0.006, location=(1.16 + dx, 0.45 + dy, 0.548))

# Coffee table with a book stack and a remote.
box("table.top", (-0.3, 0, 0.42), (0.55, 1.0, 0.04), M["wood"])
for sx in (-1, 1):
    for sy in (-1, 1):
        box(f"table.leg.{sx}{sy}", (-0.3 + 0.23 * sx, 0.45 * sy, 0.2), (0.04, 0.04, 0.4), M["wood"], 0.005)
box("table.book.1", (-0.32, -0.25, 0.455), (0.22, 0.3, 0.03), BOOKS[2], 0.003)
box("table.book.2", (-0.3, -0.24, 0.48), (0.18, 0.25, 0.025), BOOKS[1], 0.003)
box("table.remote", (-0.25, 0.22, 0.448), (0.05, 0.16, 0.016), M["plastic"], 0.006)
prim(bpy.ops.mesh.primitive_cylinder_add, "table.mug", M["cream"], radius=0.04, depth=0.09, location=(-0.4, 0.05, 0.485))

# Wall-mounted flat TV on the west wall, a violet LED glow behind it, a console below.
box("console", (-3.28, 0, 0.25), (0.42, 1.7, 0.5), M["wood"])
box("console.speaker", (-3.3, 0.62, 0.62), (0.16, 0.16, 0.24), M["black"], 0.01)
box("tv.body", (-3.465, 0, 1.3), (0.05, 1.25, 0.72), M["black"], 0.008)
plane("tv.screen", (-3.439, 0, 1.3), -Y, Z, 1.19, 0.66, M["tv"])
plant("plant.tv", -3.15, -1.15, 0.8)

# Desk with a monitor on the north wall, west side, and a poster above it.
box("desk.top", (-1.8, 2.6, 0.74), (1.4, 0.7, 0.04), M["wood"])
for sx in (-1, 1):
    box(f"desk.leg.{sx}", (-1.8 + 0.66 * sx, 2.6, 0.36), (0.05, 0.62, 0.72), M["black"], 0.005)
box("monitor.base", (-1.8, 2.78, 0.768), (0.26, 0.18, 0.016), M["black"], 0.004)
box("monitor.neck", (-1.8, 2.8, 0.92), (0.05, 0.03, 0.3), M["black"], 0.004)
box("monitor.body", (-1.8, 2.76, 1.08), (0.62, 0.03, 0.37), M["black"], 0.006)
plane("monitor.screen", (-1.8, 2.744, 1.08), -X, Z, 0.58, 0.33, M["monitor"])
box("keyboard", (-1.8, 2.42, 0.77), (0.42, 0.14, 0.02), M["plastic"], 0.004)
box("mouse", (-1.45, 2.42, 0.772), (0.06, 0.1, 0.025), M["plastic"], 0.012)
prim(bpy.ops.mesh.primitive_cylinder_add, "mug", M["white"], radius=0.04, depth=0.1, location=(-1.25, 2.5, 0.81))
books_row("desk.books", -1.28, -1.14, 2.8, 0.76, 0.18)
box("chair.seat", (-0.95, 2.0, 0.46), (0.46, 0.46, 0.06), M["plastic"], 0.02)
box("chair.back", (-0.95, 2.21, 0.78), (0.44, 0.04, 0.5), M["plastic"], 0.02)
box("chair.post", (-0.95, 2.0, 0.22), (0.05, 0.05, 0.42), M["metal"], 0.005)
box("poster.frame", (-1.8, 2.985, 1.85), (0.62, 0.02, 0.82), M["black"], 0.004)
plane("poster.paper", (-1.8, 2.974, 1.85), -X, Z, 0.56, 0.76, M["cream"])
prim(bpy.ops.mesh.primitive_cylinder_add, "poster.circle", M["cyan"],
     radius=0.16, depth=0.002, location=(-1.86, 2.972, 1.95), rotation=(math.pi / 2, 0, 0))
plane("poster.bar", (-1.74, 2.971, 1.68), -X, Z, 0.36, 0.12, M["violet"])

# Desk lamp.
box("desklamp.base", (-2.35, 2.75, 0.77), (0.14, 0.14, 0.02), M["black"], 0.004)
box("desklamp.arm", (-2.35, 2.72, 0.98), (0.02, 0.02, 0.42), M["black"], 0.003)
prim(bpy.ops.mesh.primitive_cone_add, "desklamp.shade", M["shade"],
     radius1=0.08, radius2=0.03, depth=0.1, location=(-2.32, 2.66, 1.17))
light("desklamp.light", "POINT", (-2.32, 2.64, 1.1), 60, WARM, 0.05)

# Bookshelf on the north wall, east of the desk.
SX, SW, SD, SH = 0.4, 1.0, 0.3, 1.8
for sx in (-1, 1):
    box(f"shelf.side.{sx}", (SX + sx * (SW / 2 - 0.01), RY - SD / 2, SH / 2), (0.02, SD, SH), M["wood"], 0.003)
for k, z in enumerate((0.02, 0.45, 0.9, 1.35, 1.79)):
    box(f"shelf.board.{k}", (SX, RY - SD / 2, z), (SW, SD, 0.02), M["wood"], 0.003)
    if z < 1.7:
        books_row(f"shelf.books.{k}", SX - SW / 2 + 0.03, SX + SW / 2 - 0.25 * (k % 2), RY - SD / 2, z + 0.01, 0.22)
plant("plant.shelf", SX + 0.32, RY - 0.15, 0.45)

# Whiteboard on the east wall, under a warm picture light.
box("whiteboard", (3.49, -0.5, 1.45), (0.02, 1.2, 0.8), M["white"], 0.002)
for name, c, s in (
    ("top", (3.48, -0.5, 1.86), (0.03, 1.24, 0.02)),
    ("bottom", (3.48, -0.5, 1.04), (0.03, 1.24, 0.02)),
    ("left", (3.48, 0.11, 1.45), (0.03, 0.02, 0.84)),
    ("right", (3.48, -1.11, 1.45), (0.03, 0.02, 0.84)),
):
    box(f"whiteboard.frame.{name}", c, s, M["metal"], 0.003)
box("whiteboard.tray", (3.45, -0.5, 1.02), (0.06, 0.6, 0.015), M["metal"], 0.003)
for i, col in enumerate(("cyan", "violet", "black")):
    prim(bpy.ops.mesh.primitive_cylinder_add, f"marker.{i}", M[col], radius=0.008, depth=0.12,
         location=(3.44, -0.7 + 0.08 * i, 1.036), rotation=(math.pi / 2, 0, 0))
wb = light("whiteboard.light", "SPOT", (2.3, -0.5, 2.65), 150, WARM, 0.3, aim=(1.18, 0, -1.2))
wb.data.spot_size, wb.data.spot_blend = math.radians(110), 0.9

# Door on the south wall, a badminton racket beside it, a shuttle on the floor.
box("door.panel", (-1.8, -2.97, 1.0), (0.9, 0.04, 2.0), M["door"], 0.006)
for sx in (-1, 1):
    box(f"door.jamb.{sx}", (-1.8 + 0.48 * sx, -2.97, 1.04), (0.06, 0.08, 2.08), M["white"], 0.004)
box("door.head", (-1.8, -2.97, 2.06), (1.02, 0.08, 0.06), M["white"], 0.004)
prim(bpy.ops.mesh.primitive_uv_sphere_add, "door.handle", M["metal"], radius=0.03, location=(-1.43, -2.935, 1.0))
racket = prim(bpy.ops.mesh.primitive_torus_add, "racket.head", M["black"],
              major_radius=0.11, minor_radius=0.007, location=(-0.95, -2.975, 1.5))
racket.rotation_euler = (math.pi / 2, 0, 0)
racket.scale = (1, 1.3, 1)
strings = prim(bpy.ops.mesh.primitive_grid_add, "racket.strings", M["string"],
               x_subdivisions=14, y_subdivisions=18, size=1, location=(-0.95, -2.975, 1.5))
strings.rotation_euler = (math.pi / 2, 0, 0)
strings.scale = (0.2, 0.26, 1)
strings.modifiers.new("wire", "WIREFRAME").thickness = 0.0015
prim(bpy.ops.mesh.primitive_cylinder_add, "racket.shaft", M["metal"],
     radius=0.004, depth=0.22, location=(-0.95, -2.975, 1.25))
prim(bpy.ops.mesh.primitive_cylinder_add, "racket.grip", M["black"],
     radius=0.013, depth=0.2, location=(-0.95, -2.975, 1.04))
prim(bpy.ops.mesh.primitive_cone_add, "shuttle.feathers", M["white"],
     radius1=0.033, radius2=0.012, depth=0.065, location=(-1.05, -2.65, 0.033),
     rotation=(0, math.pi / 2, 0))
prim(bpy.ops.mesh.primitive_uv_sphere_add, "shuttle.cork", M["white"], radius=0.013, location=(-1.09, -2.65, 0.033))
box("hooks.rail", (-2.75, -2.985, 1.7), (0.5, 0.02, 0.04), M["wood"], 0.004)
box("hooks.bag", (-2.75, -2.93, 1.45), (0.3, 0.1, 0.4), M["violet_fabric"], 0.04)

# Window on the south wall onto a city at night: sky, buildings, lit windows.
WX, WZ, WW, WH = 1.6, 1.55, 1.4, 1.3
plane("window.sky", (WX, -RY + 0.004, WZ), X, Z, WW, WH, M["city"])
towers, lit = [], []
x = WX - WW / 2
while x < WX + WW / 2 - 0.02:
    w = rng.uniform(0.08, 0.2)
    w = min(w, WX + WW / 2 - x)
    h = rng.uniform(0.25, 0.95)
    towers.append(((x + w / 2, -RY + 0.006, WZ - WH / 2 + h / 2), w, h))
    for row in range(int(h / 0.05)):
        for col in range(int(w / 0.035)):
            if rng.random() < 0.3:
                lit.append(((x + 0.02 + col * 0.035, -RY + 0.008, WZ - WH / 2 + 0.03 + row * 0.05), 0.012, 0.018))
    x += w + rng.uniform(0.0, 0.03)
rects("window.towers", towers, X, Z, M["building"])
rects("window.lit", lit, X, Z, M["lit"])
for name, c, s in (
    ("top", (WX, -RY + 0.03, WZ + WH / 2), (WW + 0.08, 0.06, 0.05)),
    ("bottom", (WX, -RY + 0.05, WZ - WH / 2), (WW + 0.12, 0.1, 0.04)),
    ("left", (WX - WW / 2, -RY + 0.03, WZ), (0.05, 0.06, WH)),
    ("right", (WX + WW / 2, -RY + 0.03, WZ), (0.05, 0.06, WH)),
    ("mullion", (WX, -RY + 0.03, WZ), (0.03, 0.04, WH)),
):
    box(f"window.frame.{name}", c, s, M["white"], 0.004)
for sx in (-1, 1):
    box(f"curtain.{sx}", (WX + sx * (WW / 2 + 0.2), -RY + 0.09, WZ + 0.05), (0.32, 0.06, 1.9), M["cream"], 0.03)
light("window.light", "AREA", (WX, -RY + 0.15, WZ), 35, (0.5, 0.6, 1.0), 1.2, aim=(0, 1, -0.2))

# Floor lamp by the couch: the warm key light.
prim(bpy.ops.mesh.primitive_cylinder_add, "floorlamp.base", M["black"], radius=0.15, depth=0.03, location=(2.45, 1.6, 0.015))
prim(bpy.ops.mesh.primitive_cylinder_add, "floorlamp.pole", M["black"], radius=0.012, depth=1.4, location=(2.45, 1.6, 0.72))
prim(bpy.ops.mesh.primitive_cone_add, "floorlamp.shade", M["shade"],
     radius1=0.22, radius2=0.15, depth=0.3, location=(2.45, 1.6, 1.5))
light("floorlamp.light", "POINT", (2.45, 1.6, 1.45), 300, WARM, 0.15)
plant("plant.corner", 3.05, 2.55)

# Screen spill, a warm wash by the door, and a soft night fill.
light("tv.glow", "AREA", (-3.25, 0, 1.3), 30, (0.55, 0.7, 1.0), 1.2, aim=(1, 0, 0))
light("monitor.glow", "AREA", (-1.8, 2.6, 1.08), 10, (0.6, 0.72, 1.0), 0.5, aim=(0, -1, 0))
light("door.light", "AREA", (-1.4, -2.2, 2.7), 55, WARM, 0.8, aim=(-0.3, -0.6, -1))
light("fill", "AREA", (0, 0, RH - 0.05), 18, (0.75, 0.82, 1.0), 3.0, aim=(0, 0, -1))

# Overlay surfaces: id, centre, facing normal, width, height. Hidden in renders.
QUADS = [
    ("couch", (1.578, 0, 0.68), -X, 1.3, 0.3),
    ("tv", (-3.437, 0, 1.3), X, 1.19, 0.66),
    ("monitor", (-1.8, 2.742, 1.08), -Y, 0.58, 0.33),
    ("whiteboard", (3.478, -0.5, 1.45), -X, 1.16, 0.76),
    ("door", (-1.8, -2.948, 1.0), Y, 0.86, 1.96),
]
cam = bpy.data.objects.new("RoomCam", bpy.data.cameras.new("RoomCam"))
scene.collection.objects.link(cam)
scene.camera = cam
cam.data.lens = 24  # wide enough that each overlay fits the portrait crop at 3 m
cam.data.sensor_fit = "AUTO"
cam.rotation_mode = "QUATERNION"
EYE = 1.35
for i, (qid, centre, n, w, h) in enumerate(QUADS):
    centre = Vector(centre)
    q = plane(f"quad.{qid}", centre, Z.cross(n), Z, w, h, M["quad"])
    q.hide_render = True
    q.display_type = "WIRE"
    frame = 1 + 24 * i
    loc = centre + n * 3.0
    loc.z = EYE
    cam.location = loc
    cam.rotation_quaternion = (centre - loc).to_track_quat("-Z", "Y")
    cam.keyframe_insert("location", frame=frame)
    cam.keyframe_insert("rotation_quaternion", frame=frame)
    scene.timeline_markers.new(qid, frame=frame)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
if os.path.exists(OUT):
    stamp = time.strftime("%Y%m%d-%H%M%S")
    shutil.copy2(OUT, os.path.join(os.path.dirname(OUT), f"room.before-dress-{stamp}.blend"))
bpy.ops.wm.save_as_mainfile(filepath=OUT)
print("dress: wrote blender/room.blend")
