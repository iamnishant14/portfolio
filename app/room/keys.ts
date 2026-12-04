const TYPING = new Set(['INPUT', 'TEXTAREA', 'SELECT'])

/**
 * Keys 1-4 jump to stations 1-4, the same as the controller buttons.
 * Returns null while the person is typing or holding a modifier, so shortcuts never steal keys.
 */
export function stationForKey(
  key: string,
  target: { tagName: string; isContentEditable: boolean } | null,
  modifier: boolean,
): number | null {
  if (modifier || (target && (TYPING.has(target.tagName) || target.isContentEditable))) return null
  return key >= '1' && key <= '4' && key.length === 1 ? Number(key) : null
}
