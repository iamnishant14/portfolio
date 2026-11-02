import robots from '@/robots'
import sitemap from '@/sitemap'
import { config } from '@/data/config'

describe('search engine files', () => {
  it('points robots.txt at the sitemap on the site address', () => {
    expect(robots().sitemap).toBe(`${config.siteUrl}/sitemap.xml`)
  })

  it('lists the home page in the sitemap', () => {
    expect(sitemap()).toEqual([{ url: `${config.siteUrl}/` }])
  })
})
