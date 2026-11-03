const WIDTH = 1200
const HEIGHT = 600

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

const nodes = Array.from({ length: 20 }, (_, i) => ({
  x: Math.round(((i % 5) + 0.5 + (hash(i) - 0.5) * 0.8) * (WIDTH / 5)),
  y: Math.round((Math.floor(i / 5) + 0.5 + (hash(i + 99) - 0.5) * 0.8) * (HEIGHT / 4)),
}))

const links = nodes.flatMap((node, i) =>
  nodes
    .map((other, j) => ({ j, distance: Math.hypot(other.x - node.x, other.y - node.y) }))
    .filter(({ j }) => j > i)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 2)
    .map(({ j }) => [node, nodes[j]])
)

// A still picture of the network, so the hero is complete without script or motion.
export default function NetworkFallback() {
  return (
    <svg
      className="network network-fallback no-print"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {links.map(([a, b]) => (
        <line key={`${a.x}-${a.y}-${b.x}-${b.y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="stroke-line" />
      ))}
      {nodes.map((node) => (
        <circle key={`${node.x}-${node.y}`} cx={node.x} cy={node.y} r="2.5" className="fill-dim" />
      ))}
    </svg>
  )
}
