"""Render the room fly-through and export station quads.

Run: blender -b blender/<name>.blend -P scripts/room/render.py -- [--force]
"""
import argparse
import contextlib
import json
import os
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import quads  # noqa: E402

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
parser = argparse.ArgumentParser()
parser.add_argument('--force', action='store_true')
args = parser.parse_args(argv)

root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
stem = bpy.path.basename(bpy.data.filepath)
if stem.endswith('.blend'):
    stem = stem[:-len('.blend')]
out_dir = os.path.join(root, 'blender', 'renders', stem)


def fail(errors):
    for e in errors:
        print(f'render: {e}')
    sys.exit(1)


scene = bpy.context.scene
cam = bpy.data.objects.get('RoomCam')
if cam is not None and cam.type != 'CAMERA':
    cam = None
markers = [(m.name, m.frame) for m in scene.timeline_markers]
counts = {}
for s in quads.STATIONS:
    obj = bpy.data.objects.get(f'quad.{s}')
    counts[f'quad.{s}'] = len(obj.data.vertices) if obj is not None and obj.type == 'MESH' else None

errors = quads.scene_errors(
    bpy.app.version, cam is not None, cam.data.sensor_fit if cam else None,
    markers, counts, scene.frame_start, scene.frame_end,
)
if errors:
    fail(errors)

scene.camera = cam
marker_frame = dict(markers)
frame_start = scene.frame_start


@contextlib.contextmanager
def orientation_setup(o):
    w, h = quads.SIZES[o]
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.render.resolution_percentage = 100
    cd = cam.data
    saved = (cd.sensor_fit, cd.sensor_height)
    try:
        if o == 'portrait':
            cd.sensor_fit = 'VERTICAL'
            cd.sensor_height = cd.sensor_width * 1080 / 1920
        yield w, h
    finally:
        cd.sensor_fit, cd.sensor_height = saved


result = {o: {} for o in quads.SIZES}
errors = []
for o in quads.SIZES:
    with orientation_setup(o) as (w, h):
        for s in quads.STATIONS:
            scene.frame_set(marker_frame[s])
            depsgraph = bpy.context.evaluated_depsgraph_get()
            obj = bpy.data.objects[f'quad.{s}']
            mw = obj.evaluated_get(depsgraph).matrix_world
            pts = []
            depths = []
            for v in obj.data.vertices:
                c = world_to_camera_view(scene, cam, mw @ v.co)
                pts.append(quads.to_pixels((c.x, c.y), w, h))
                depths.append(c.z)
            quad = [list(p) for p in quads.order_corners(pts)]
            result[o][s] = quad
            errors += quads.quad_errors(s, o, quad, w, h, depths)
if errors:
    fail(errors)

os.makedirs(out_dir, exist_ok=True)
manifest = {
    o: {'width': quads.SIZES[o][0], 'height': quads.SIZES[o][1], 'count': quads.FRAME_COUNT}
    for o in quads.SIZES
}
manifest['stations'] = [
    {
        'id': s,
        'frame': {o: marker_frame[s] - frame_start for o in quads.SIZES},
        'quad': {o: result[o][s] for o in quads.SIZES},
    }
    for s in quads.STATIONS
]
stations_path = os.path.join(out_dir, 'stations.json')
# Resume skips existing PNGs, so new quads over old frames would misalign every overlay.
if not args.force and os.path.exists(stations_path):
    with open(stations_path) as f:
        if json.load(f) != manifest:
            fail(['stations changed since the last render; rerun with -- --force'])
with open(stations_path, 'w') as f:
    json.dump(manifest, f, indent=2)
    f.write('\n')

img = scene.render.image_settings
img.file_format = 'PNG'
img.color_mode = 'RGB'
img.color_depth = '8'
for o in quads.SIZES:
    os.makedirs(os.path.join(out_dir, o), exist_ok=True)
    with orientation_setup(o):
        for f in range(frame_start, scene.frame_end + 1):
            i = f - frame_start
            path = os.path.join(out_dir, o, f'{i:04d}.png')
            if os.path.exists(path) and not args.force:
                continue
            scene.frame_set(f)
            scene.render.filepath = path
            bpy.ops.render.render(write_still=True)
            print(f'render: {o} {i:04d}/0096')
