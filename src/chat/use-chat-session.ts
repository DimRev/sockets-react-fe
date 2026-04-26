import { useEffect, useRef, useState } from 'react'
import { io, type Socket } from 'socket.io-client'
import { CHAT_ROOM_ID, CHAT_SOCKET_URL, PING_INTERVAL_MS } from './chat-constants'
import type { ChatBroadcast, ChatMessage, ChatPong } from './chat-types'

type ChatSession = {
  username: string
  userId: string
  isConnected: boolean
  connectionState: 'idle' | 'connecting' | 'connected' | 'lost'
  status: string
  messages: ChatMessage[]
  connect: (username: string) => void
  reconnect: () => void
  sendMessage: (message: string) => void
}

export function useChatSession(): ChatSession {
  const [username, setUsername] = useState('')
  const [userId, setUserId] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [connectionState, setConnectionState] = useState<'idle' | 'connecting' | 'connected' | 'lost'>('idle')
  const [status, setStatus] = useState('Waiting for username')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const socketRef = useRef<Socket | null>(null)
  const heartbeatIntervalRef = useRef<number | null>(null)
  const heartbeatTimeoutRef = useRef<number | null>(null)
  const usernameRef = useRef('')
  const userIdRef = useRef('')
  const connectionStateRef = useRef<'idle' | 'connecting' | 'connected' | 'lost'>('idle')

  const setConnectionStateSafe = (nextState: 'idle' | 'connecting' | 'connected' | 'lost') => {
    connectionStateRef.current = nextState
    setConnectionState(nextState)
    setIsConnected(nextState === 'connected')
  }

  const clearHeartbeatTimers = () => {
    if (heartbeatIntervalRef.current !== null) {
      window.clearInterval(heartbeatIntervalRef.current)
      heartbeatIntervalRef.current = null
    }

    if (heartbeatTimeoutRef.current !== null) {
      window.clearTimeout(heartbeatTimeoutRef.current)
      heartbeatTimeoutRef.current = null
    }
  }

  const destroySocket = () => {
    clearHeartbeatTimers()
    socketRef.current?.off()
    socketRef.current?.disconnect()
    socketRef.current = null
  }

  const markLost = (reason: string) => {
    clearHeartbeatTimers()
    setConnectionStateSafe('lost')
    setStatus(reason)
  }

  const startHeartbeat = () => {
    const socket = socketRef.current
    if (!socket) return

    const sendPing = () => {
      if (heartbeatTimeoutRef.current !== null) {
        window.clearTimeout(heartbeatTimeoutRef.current)
      }

      socket.emit('ping', { timestamp: Date.now() })
      setStatus('Connected - ping sent')

      heartbeatTimeoutRef.current = window.setTimeout(() => {
        markLost('Connection lost - reconnect required')
        destroySocket()
      }, 4500)
    }

    sendPing()
    heartbeatIntervalRef.current = window.setInterval(sendPing, PING_INTERVAL_MS)
  }

  const attachSocketListeners = (socket: Socket) => {
    const onConnect = () => {
      setConnectionStateSafe('connected')
      setStatus(`Joined room ${CHAT_ROOM_ID}`)
      socket.emit('join', { roomId: CHAT_ROOM_ID })
      startHeartbeat()
    }

    const onDisconnect = () => {
      if (connectionStateRef.current === 'lost') return
      markLost('Connection dropped - reconnect required')
    }

    const onBroadcast = (payload: ChatBroadcast) => {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          roomId: payload.roomId,
          msg: payload.msg,
          userId: payload.userId,
          username: payload.username,
          mine: payload.userId === userIdRef.current,
          createdAt: Date.now(),
          kind: 'chat',
        },
      ])
    }

    const onPong = (payload: ChatPong) => {
      if (heartbeatTimeoutRef.current !== null) {
        window.clearTimeout(heartbeatTimeoutRef.current)
        heartbeatTimeoutRef.current = null
      }

      setConnectionStateSafe('connected')
      setStatus(`Connected - last pong: ${new Date(payload.serverTime).toLocaleTimeString()}`)
    }

    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    socket.on('broadcast', onBroadcast)
    socket.on('pong', onPong)

    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
      socket.off('broadcast', onBroadcast)
      socket.off('pong', onPong)
    }
  }

  useEffect(() => {
    return () => {
      destroySocket()
    }
  }, [])

  const connect = (nextUsername: string) => {
    const name = nextUsername.trim()
    if (!name) return

    const nextUserId = `${name}-${Date.now()}`
    setUsername(name)
    setUserId(nextUserId)
    usernameRef.current = name
    userIdRef.current = nextUserId
    setStatus('Connecting...')
    setConnectionStateSafe('connecting')

    destroySocket()

    const nextSocket = io(CHAT_SOCKET_URL, {
      transports: ['websocket'],
      auth: { userId: nextUserId, username: name },
    })

    socketRef.current = nextSocket
    attachSocketListeners(nextSocket)
  }

  const reconnect = () => {
    if (!usernameRef.current) return
    connect(usernameRef.current)
  }

  const sendMessage = (message: string) => {
    const text = message.trim()
    const socket = socketRef.current
    if (!socket || !isConnected || !text) return

    setMessages((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        roomId: CHAT_ROOM_ID,
        msg: text,
        userId: userIdRef.current,
        username: usernameRef.current,
        mine: true,
        createdAt: Date.now(),
        kind: 'chat',
      },
    ])

    socket.emit('broadcast', { roomId: CHAT_ROOM_ID, msg: text })
  }

  return {
    username,
    userId,
    isConnected,
    connectionState,
    status,
    messages,
    connect,
    reconnect,
    sendMessage,
  }
}
