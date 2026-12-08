'use client'

import { seasons } from '@/lib/room/content'
import { useMemo, useState } from 'react'

const allSeasons = seasons()

export function ExperienceChannel({ active }: { active: boolean }) {
  const [seasonIndex, setSeasonIndex] = useState(0)
  const [episodeIndex, setEpisodeIndex] = useState(0)

  const season = allSeasons[seasonIndex]
  const episode = season?.episodes[episodeIndex]

  const meta = useMemo(() => {
    if (!season || !episode) return null
    return { title: season.title, period: season.period, code: episode.code, text: episode.text }
  }, [season, episode])

  if (!meta || !season) return null

  return (
    <div className="tv-channel" hidden={!active} data-channel="experience">
      <h2>{meta.title}</h2>
      <div className="tv-meta">
        <span>{meta.period}</span> · <span className="tv-meta-ep">{meta.code}</span>
      </div>
      <p>{meta.text}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {allSeasons.map((s, i) => (
          <button
            key={s.number}
            type="button"
            className={`wb-pill${i === seasonIndex ? 'is-selected' : ''}`}
            onClick={() => {
              setSeasonIndex(i)
              setEpisodeIndex(0)
            }}
          >
            S{s.number.toString().padStart(2, '0')}
          </button>
        ))}
      </div>
      {season.episodes.length > 1 ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {season.episodes.map((ep, i) => (
            <button
              key={ep.code}
              type="button"
              className={`wb-pill${i === episodeIndex ? 'is-selected' : ''}`}
              onClick={() => setEpisodeIndex(i)}
            >
              {ep.code}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
