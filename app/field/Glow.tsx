import { Bloom, EffectComposer } from '@react-three/postprocessing'

/**
 * Bloom for the high tier in the dark theme. Lives in its own file so
 * postprocessing loads as a separate chunk that phones never download.
 */
export default function Glow() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={0.85} luminanceThreshold={0.2} luminanceSmoothing={0.35} mipmapBlur />
    </EffectComposer>
  )
}
