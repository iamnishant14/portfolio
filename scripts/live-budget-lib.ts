export const KB = 1024
export const MB = 1024 * 1024
export const LIVE_CAP = 350 * KB
export const GLB_CAP = 8 * MB

export type Chunk = { name: string; gzip: number; three: boolean }

export const isThreeChunk = (src: string) =>
  src.includes('WebGLRenderer') || src.includes('GLTFLoader')

// chunks[].name and initial[] are both paths relative to out/, no leading slash or query.
export function checkBudget({
  chunks,
  initial,
  glbBytes,
}: {
  chunks: Chunk[]
  initial: string[]
  glbBytes: number
}): string[] {
  const errors: string[] = []
  const live = chunks.filter((c) => c.three)
  const total = live.reduce((n, c) => n + c.gzip, 0)
  if (total > LIVE_CAP) errors.push(`live chunks ${(total / KB).toFixed(1)} KB gzip, over 350 KB`)
  for (const c of live) {
    if (initial.includes(c.name)) errors.push(`initial page loads 3D chunk ${c.name}`)
  }
  if (glbBytes > GLB_CAP) errors.push(`room.glb ${(glbBytes / MB).toFixed(1)} MB, over 8 MB`)
  return errors
}
