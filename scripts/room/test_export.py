import unittest

import export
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


class Corners(unittest.TestCase):
    def test_rotated_plane_matches_screen_order(self):
        # World corners of a plane, shuffled; projected as a slightly rotated screen quad.
        world = [(1, 0, -1), (-1, 0, 1), (-1, 0, -1), (1, 0, 1)]
        px = [(102, 84), (12, 8), (8, 78), (98, 14)]
        # screen TL, TR, BR, BL = world[1], world[3], world[0], world[2]
        self.assertEqual(
            export.order_world_corners(world, px),
            [[-1, 0, 1], [1, 0, 1], [1, 0, -1], [-1, 0, -1]],
        )


class Axes(unittest.TestCase):
    def test_blender_to_gltf(self):
        self.assertEqual(export.to_gltf_axes((1, 2, 3)), [1, 3, -2])


class FacesAway(unittest.TestCase):
    centre = (0, 0, 1.4)

    def test_outward_wall_faces_away(self):
        # wall.n as dressed: at y=+3, normal +y, out of the room.
        self.assertTrue(export.faces_away((0, 1, 0), (0, 3, 1.4), self.centre))

    def test_inward_floor_does_not(self):
        self.assertFalse(export.faces_away((0, 0, 1), (0, 0, 0), self.centre))

    def test_city_outside_facing_room_does_not(self):
        # A building plane beyond the south window that faces the room.
        self.assertFalse(export.faces_away((0, 1, 0), (0, -6, 1.4), self.centre))


class Contract(unittest.TestCase):
    def test_ok(self):
        self.assertEqual(export.contract_errors(**OK), [])

    def test_missing_roomcam(self):
        self.assertIn('missing camera RoomCam', export.contract_errors(**{**OK, 'camera_found': False}))


class Args(unittest.TestCase):
    def test_default(self):
        self.assertEqual(export.parse_args([]).size, 1024)

    def test_size(self):
        self.assertEqual(export.parse_args(['--size', '128']).size, 128)

    def test_bad_size(self):
        with self.assertRaises(SystemExit):
            export.parse_args(['--size', '0'])
        with self.assertRaises(SystemExit):
            export.parse_args(['--size', 'big'])
