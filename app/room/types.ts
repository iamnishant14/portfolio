export type RoomLook = 'idle' | 'experience' | 'projects' | 'skills' | 'contact'

export type TvChannel = Exclude<RoomLook, 'idle'>

export type StationId = 'couch' | 'monitor' | 'whiteboard' | 'door'
