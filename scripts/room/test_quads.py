import unittest

import quads

OK = dict(
    version=(4, 2, 0),
    camera_found=True,
    sensor_fit='AUTO',
    markers=[(s, 1 + i * 10) for i, s in enumerate(quads.STATIONS)],
    plane_vertex_counts={f'quad.{s}': 4 for s in quads.STATIONS},
    frame_start=1,
    frame_end=97,
)


def errs(**kw):
    return quads.scene_errors(**{**OK, **kw})


class ToPixels(unittest.TestCase):
    def test_corners_and_flip(self):
        self.assertEqual(quads.to_pixels((0, 1), 1920, 1080), (0, 0))
        self.assertEqual(quads.to_pixels((1, 0), 1920, 1080), (1920, 1080))
        self.assertEqual(quads.to_pixels((0.5, 0.25), 1080, 1920), (540, 1440))

    def test_rounds(self):
        self.assertEqual(quads.to_pixels((0.3333, 0.6667), 1920, 1080), (640, 360))


class OrderCorners(unittest.TestCase):
    want = [(10, 10), (100, 10), (100, 80), (10, 80)]

    def test_shuffled_axis_aligned(self):
        self.assertEqual(quads.order_corners([(100, 80), (10, 10), (10, 80), (100, 10)]), self.want)

    def test_slightly_rotated(self):
        pts = [(12, 8), (102, 14), (98, 84), (8, 78)]
        self.assertEqual(quads.order_corners(pts), [(12, 8), (102, 14), (98, 84), (8, 78)])
        self.assertEqual(quads.order_corners(pts[::-1]), [(12, 8), (102, 14), (98, 84), (8, 78)])

    def test_reverse_vertex_order(self):
        self.assertEqual(quads.order_corners(list(reversed(self.want))), self.want)


class QuadErrors(unittest.TestCase):
    def test_inside(self):
        self.assertEqual(quads.quad_errors('tv', 'landscape', [(0, 0), (1920, 0), (1920, 1080), (0, 1080)], 1920, 1080), [])

    def test_outside(self):
        self.assertEqual(
            quads.quad_errors('tv', 'portrait', [(0, 0), (1081, 0), (1080, 1920), (0, 1920)], 1080, 1920),
            ['tv portrait quad has a corner outside 1080x1920'],
        )
        for bad in [(-1, 5), (5, -1), (5, 1081)]:
            self.assertEqual(len(quads.quad_errors('door', 'landscape', [bad], 1920, 1080)), 1)

    def test_behind_camera(self):
        # Points behind the camera project mirrored, often inside the frame.
        inside = [(10, 10), (20, 10), (20, 20), (10, 20)]
        self.assertEqual(
            quads.quad_errors('tv', 'landscape', inside, 1920, 1080, depths=[1.0, 2.0, -0.5, 1.0]),
            ['tv landscape quad is behind the camera'],
        )
        self.assertEqual(quads.quad_errors('tv', 'landscape', inside, 1920, 1080, depths=[0.0] * 4),
                         ['tv landscape quad is behind the camera'])
        self.assertEqual(quads.quad_errors('tv', 'landscape', inside, 1920, 1080, depths=[1.0] * 4), [])


class SceneErrors(unittest.TestCase):
    def test_ok(self):
        self.assertEqual(errs(), [])
        self.assertEqual(errs(sensor_fit='HORIZONTAL', version=(4, 3, 1)), [])

    def test_version(self):
        self.assertEqual(errs(version=(4, 1, 9)), ['Blender 4.1.9 is older than 4.2'])

    def test_camera(self):
        self.assertEqual(errs(camera_found=False, sensor_fit=None), ['missing camera RoomCam'])

    def test_sensor_fit(self):
        self.assertEqual(errs(sensor_fit='VERTICAL'), ['RoomCam sensor fit is VERTICAL, expected AUTO or HORIZONTAL'])

    def test_missing_marker(self):
        m = [x for x in OK['markers'] if x[0] != 'tv']
        self.assertEqual(errs(markers=m), ['missing marker tv'])

    def test_duplicate_marker(self):
        self.assertEqual(errs(markers=OK['markers'] + [('door', 50)]), ['marker door appears 2 times'])

    def test_unknown_marker_ignored(self):
        self.assertEqual(errs(markers=OK['markers'] + [('F_01', 5)]), [])

    def test_order(self):
        m = [('tv', 1), ('couch', 11), ('monitor', 21), ('whiteboard', 31), ('door', 41)]
        self.assertEqual(errs(markers=m), ['markers out of order: expected couch, tv, monitor, whiteboard, door'])
        m = [(s, 5) for s in quads.STATIONS]
        self.assertEqual(len(errs(markers=m)), 1)

    def test_marker_range(self):
        m = [('couch', 0), ('tv', 11), ('monitor', 21), ('whiteboard', 31), ('door', 98)]
        self.assertEqual(
            errs(markers=m),
            ['marker couch at frame 0 is outside 1..97', 'marker door at frame 98 is outside 1..97'],
        )

    def test_missing_plane(self):
        p = {**OK['plane_vertex_counts'], 'quad.tv': None}
        self.assertEqual(errs(plane_vertex_counts=p), ['missing plane quad.tv'])

    def test_plane_vertices(self):
        p = {**OK['plane_vertex_counts'], 'quad.door': 6}
        self.assertEqual(errs(plane_vertex_counts=p), ['quad.door has 6 vertices, expected 4'])

    def test_frame_count(self):
        self.assertEqual(errs(frame_end=96, markers=[(s, 1 + i) for i, s in enumerate(quads.STATIONS)]), ['frame range has 96 frames, expected 97'])


class Constants(unittest.TestCase):
    def test_values(self):
        self.assertEqual(quads.STATIONS, ('couch', 'tv', 'monitor', 'whiteboard', 'door'))
        self.assertEqual(quads.SIZES, {'landscape': (1920, 1080), 'portrait': (1080, 1920)})
        self.assertEqual((quads.FRAME_COUNT, quads.MIN_BLENDER), (97, (4, 2, 0)))


if __name__ == '__main__':
    unittest.main()
