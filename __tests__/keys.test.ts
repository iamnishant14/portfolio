import { stationForKey } from '@/app/room/keys'

const body = { tagName: 'BODY', isContentEditable: false }

describe('stationForKey', () => {
  it('maps 1-4 to stations 1-4', () => {
    expect(stationForKey('1', body, false)).toBe(1)
    expect(stationForKey('2', body, false)).toBe(2)
    expect(stationForKey('3', body, false)).toBe(3)
    expect(stationForKey('4', body, false)).toBe(4)
  })

  it('works with no target', () => {
    expect(stationForKey('2', null, false)).toBe(2)
  })

  it.each(['INPUT', 'TEXTAREA', 'SELECT'])('ignores keys typed into %s', (tagName) => {
    expect(stationForKey('2', { tagName, isContentEditable: false }, false)).toBeNull()
  })

  it('ignores keys typed into editable content', () => {
    expect(stationForKey('2', { tagName: 'DIV', isContentEditable: true }, false)).toBeNull()
  })

  it('ignores keys held with a modifier', () => {
    expect(stationForKey('2', body, true)).toBeNull()
  })

  it.each(['0', '5', 'a', 'Enter'])('ignores %s', (key) => {
    expect(stationForKey(key, body, false)).toBeNull()
  })
})
