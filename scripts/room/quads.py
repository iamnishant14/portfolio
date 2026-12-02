"""Pure helpers for the Blender quad exporter. No bpy import, stdlib only."""

STATIONS = ('couch', 'tv', 'monitor', 'whiteboard', 'door')
SIZES = {'landscape': (1920, 1080), 'portrait': (1080, 1920)}
FRAME_COUNT = 97
MIN_BLENDER = (4, 2, 0)


def to_pixels(ndc, width, height):
    x, y = ndc
    return (round(x * width), round((1 - y) * height))


def order_corners(points):
    """Return [TL, TR, BR, BL] for 4 points."""
    by_y = sorted(points, key=lambda p: p[1])
    tl, tr = sorted(by_y[:2], key=lambda p: p[0])
    bl, br = sorted(by_y[2:], key=lambda p: p[0])
    return [tl, tr, br, bl]


def quad_errors(station, orientation, quad, width, height, depths=()):
    # world_to_camera_view mirrors points behind the camera (z <= 0) into x, y.
    if any(z <= 0 for z in depths):
        return [f'{station} {orientation} quad is behind the camera']
    if any(x < 0 or x > width or y < 0 or y > height for x, y in quad):
        return [f'{station} {orientation} quad has a corner outside {width}x{height}']
    return []


def scene_errors(version, camera_found, sensor_fit, markers, plane_vertex_counts, frame_start, frame_end):
    errors = []
    if tuple(version) < MIN_BLENDER:
        a, b, c = version
        errors.append(f'Blender {a}.{b}.{c} is older than 4.2')
    if not camera_found:
        errors.append('missing camera RoomCam')
    elif sensor_fit not in ('AUTO', 'HORIZONTAL'):
        errors.append(f'RoomCam sensor fit is {sensor_fit}, expected AUTO or HORIZONTAL')

    frames = {}
    for name, frame in markers:
        if name in STATIONS:
            frames.setdefault(name, []).append(frame)
    for s in STATIONS:
        n = len(frames.get(s, []))
        if n == 0:
            errors.append(f'missing marker {s}')
        elif n > 1:
            errors.append(f'marker {s} appears {n} times')
    if all(len(frames.get(s, [])) == 1 for s in STATIONS):
        seq = [frames[s][0] for s in STATIONS]
        if any(b <= a for a, b in zip(seq, seq[1:])):
            errors.append('markers out of order: expected ' + ', '.join(STATIONS))
    for name, frame in markers:
        if name in STATIONS and not frame_start <= frame <= frame_end:
            errors.append(f'marker {name} at frame {frame} is outside {frame_start}..{frame_end}')

    for s in STATIONS:
        n = plane_vertex_counts.get(f'quad.{s}')
        if n is None:
            errors.append(f'missing plane quad.{s}')
        elif n != 4:
            errors.append(f'quad.{s} has {n} vertices, expected 4')

    count = frame_end - frame_start + 1
    if count != FRAME_COUNT:
        errors.append(f'frame range has {count} frames, expected {FRAME_COUNT}')
    return errors
