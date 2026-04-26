export type ChatMessageKind = 'chat' | 'system'

export type ChatMessage = {
  id: string
  roomId: string
  msg: string
  userId: string
  username: string
  mine: boolean
  createdAt: number
  kind: ChatMessageKind
}

export type ChatBroadcast = {
  roomId: string
  msg: string
  userId: string
  username: string
}

export type ChatPong = {
  timestamp: number
  serverTime: number
  userId: string
  username: string
}
