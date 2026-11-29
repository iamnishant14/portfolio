import { projectById as lookup } from '@/content/site'

/** Project lookup for the motion chunk. */
export function projectById(id: string) {
  return lookup(id)
}
