"""Export the live room (baked, unlit, with quad corners) to public/room/room.raw.glb.

Run: blender -b blender/room.blend -P scripts/room/export.py -- [--size 1024]
Never saves the .blend. Then run `npm run room:glb` to compress.
"""
import argparse
import os
import sys

try:
    import bpy
    from bpy_extras.object_utils import world_to_camera_view
except ImportError:  # pure helpers stay testable without Blender
    bpy = None

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import quads  # noqa: E402

LIGHTMAP_UV = 'Lightmap'
ISLAND_MARGIN = 0.02


def parse_args(argv):
    parser = argparse.ArgumentParser(prog='export.py')
    parser.add_argument('--size', type=int, default=1024)
    args = parser.parse_args(argv)
    if args.size < 1:
        parser.error('--size must be a positive integer')
    return args


def contract_errors(version, camera_found, sensor_fit, markers, plane_vertex_counts, frame_start, frame_end):
    return quads.scene_errors(
        version, camera_found, sensor_fit, markers, plane_vertex_counts, frame_start, frame_end,
    )


def order_world_corners(world_pts, projected_px):
    """Return the 4 world points as [TL, TR, BR, BL], as the camera sees them.

    projected_px: matching 2D pixel points (landscape, y down) of the same 4 vertices.
    """
    tagged = [(x, y, i) for i, (x, y) in enumerate(projected_px)]
    return [list(world_pts[i]) for _, _, i in quads.order_corners(tagged)]


def to_gltf_axes(p):
    """Blender (x, y, z up) to glTF (x, z, -y), Y up."""
    x, y, z = p
    return [x, z, -y]


def faces_away(normal, centre, room_centre):
    """True when a flat face at `centre` points away from `room_centre`."""
    return sum(n * (c - r) for n, c, r in zip(normal, centre, room_centre)) > 0


def is_flat(mesh):
    """True when every polygon shares one normal (a plane, not a closed solid)."""
    first = mesh.polygons[0].normal if mesh.polygons else None
    return first is not None and all((p.normal - first).length < 1e-3 for p in mesh.polygons)


def main():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    args = parse_args(argv)
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

    def fail(errors):
        for e in errors:
            print(f'export: {e}')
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
    errors = contract_errors(
        bpy.app.version, cam is not None, cam.data.sensor_fit if cam else None,
        markers, counts, scene.frame_start, scene.frame_end,
    )
    if errors:
        fail(errors)

    scene.camera = cam
    scene.frame_end = scene.frame_start + quads.FRAME_COUNT - 1
    marker_frame = dict(markers)

    # Quad corners first, at each marker frame, landscape.
    w, h = quads.SIZES['landscape']
    scene.render.resolution_x, scene.render.resolution_y = w, h
    scene.render.resolution_percentage = 100
    for s in quads.STATIONS:
        scene.frame_set(marker_frame[s])
        depsgraph = bpy.context.evaluated_depsgraph_get()
        obj = bpy.data.objects[f'quad.{s}']
        mw = obj.evaluated_get(depsgraph).matrix_world
        world = [mw @ v.co for v in obj.data.vertices]
        px = []
        for p in world:
            c = world_to_camera_view(scene, cam, p)
            px.append(quads.to_pixels((c.x, c.y), w, h))
        obj['corners'] = [
            to_gltf_axes(c) for c in order_world_corners([tuple(p) for p in world], px)
        ]
        obj.hide_render = True
    scene.frame_set(scene.frame_start)

    # Bake each visible mesh to its own unlit lightmap.
    scene.render.engine = 'CYCLES'
    targets = [
        o for o in scene.objects
        if o.type == 'MESH' and not o.name.startswith('quad.') and not o.hide_render and o.visible_get()
    ]
    # Cycles renders back faces, so dress.py's outward walls look fine in frames,
    # but a bake looks along the normal: flip planes that face out of the room.
    floor, ceiling = bpy.data.objects['floor'], bpy.data.objects['ceiling']
    room_centre = (
        floor.matrix_world @ floor.data.polygons[0].center
        + ceiling.matrix_world @ ceiling.data.polygons[0].center
    ) / 2
    for o in targets:
        flip = is_flat(o.data) and faces_away(
            o.matrix_world.to_3x3() @ o.data.polygons[0].normal,
            o.matrix_world @ o.data.polygons[0].center,
            room_centre,
        )
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        uv = o.data.uv_layers.get(LIGHTMAP_UV) or o.data.uv_layers.new(name=LIGHTMAP_UV)
        o.data.uv_layers.active = uv
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        if flip:
            bpy.ops.mesh.flip_normals()
        bpy.ops.uv.smart_project(island_margin=ISLAND_MARGIN)
        bpy.ops.object.mode_set(mode='OBJECT')

        img = bpy.data.images.new(f'lightmap.{o.name}', args.size, args.size)
        if not o.material_slots:
            o.data.materials.append(bpy.data.materials.new(f'tmp.{o.name}'))
        for slot in o.material_slots:
            mat = slot.material
            if mat is None:
                mat = slot.material = bpy.data.materials.new(f'tmp.{o.name}')
            mat.use_nodes = True
            node = mat.node_tree.nodes.new('ShaderNodeTexImage')
            node.image = img
            mat.node_tree.nodes.active = node
        bpy.ops.object.bake(type='COMBINED')
        img.pack()

        mat = bpy.data.materials.new(f'lightmap.{o.name}')
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.clear()
        uvn = nt.nodes.new('ShaderNodeUVMap')
        uvn.uv_map = LIGHTMAP_UV
        tex = nt.nodes.new('ShaderNodeTexImage')
        tex.image = img
        bg = nt.nodes.new('ShaderNodeBackground')
        out = nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(uvn.outputs['UV'], tex.inputs['Vector'])
        nt.links.new(tex.outputs['Color'], bg.inputs['Color'])
        nt.links.new(bg.outputs['Background'], out.inputs['Surface'])
        o.data.materials.clear()
        o.data.materials.append(mat)

    out_path = os.path.join(root, 'public', 'room', 'room.raw.glb')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format='GLB',
        export_cameras=True,
        export_animations=True,
        export_extras=True,
        export_draco_mesh_compression_enable=False,
    )
    print(f'export: wrote {out_path}')


if __name__ == '__main__' and bpy is not None:
    main()
