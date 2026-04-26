import { useMemo, useState } from 'react'
import { useChatSession } from '~/chat/use-chat-session'
import { ChatShell } from '~/components/chat/chat-shell'

export function App() {
  const [usernameInput, setUsernameInput] = useState('')
  const [draft, setDraft] = useState('')
  const {
    username,
    userId,
    isConnected,
    connectionState,
    status,
    messages,
    connect: connectToChat,
    reconnect,
    sendMessage: sendChatMessage,
  } = useChatSession()

  const connectionLabel = useMemo(() => {
    if (!username) return 'Not connected'
    if (connectionState === 'lost') return `Connection lost for ${username}`
    if (connectionState === 'connecting') return `Connecting as ${username}...`
    return isConnected ? `Connected as ${username}` : `Connecting as ${username}...`
  }, [connectionState, isConnected, username])

  const connect = () => {
    const name = usernameInput.trim()
    if (!name) return

    connectToChat(name)
  }

  const sendMessage = () => {
    const text = draft.trim()
    if (!text) return

    sendChatMessage(text)
    setDraft('')
  }

  return (
    <ChatShell
      usernameInput={usernameInput}
      onUsernameInput={setUsernameInput}
      onConnect={connect}
      username={username}
      userId={userId}
      isConnected={isConnected}
      connectionState={connectionState}
      status={status}
      connectionLabel={connectionLabel}
      messages={messages}
      draft={draft}
      onDraftChange={setDraft}
      onSendMessage={sendMessage}
      onReconnect={reconnect}
    />
  )
}
