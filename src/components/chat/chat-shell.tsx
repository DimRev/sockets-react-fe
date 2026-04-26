import { CHAT_ROOM_ID } from '~/chat/chat-constants'
import type { ChatMessage } from '~/chat/chat-types'
import { ChatComposer } from './chat-composer'
import { ChatHeader } from './chat-header'
import { ChatMessageList } from './chat-message-list'
import { UsernameDialog } from './username-dialog'

type ChatShellProps = {
  usernameInput: string
  onUsernameInput: (value: string) => void
  onConnect: () => void
  onReconnect: () => void
  username: string
  userId: string
  isConnected: boolean
  connectionState: 'idle' | 'connecting' | 'connected' | 'lost'
  status: string
  connectionLabel: string
  messages: ChatMessage[]
  draft: string
  onDraftChange: (value: string) => void
  onSendMessage: () => void
}

export function ChatShell({
  usernameInput,
  onUsernameInput,
  onConnect,
  onReconnect,
  username,
  userId,
  isConnected,
  connectionState,
  status,
  connectionLabel,
  messages,
  draft,
  onDraftChange,
  onSendMessage,
}: ChatShellProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#0f172a_0%,_#111827_45%,_#020617_100%)] text-slate-100">
      {!username && <UsernameDialog value={usernameInput} onChange={onUsernameInput} onSubmit={onConnect} />}

      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <ChatHeader
          roomId={CHAT_ROOM_ID}
          connectionLabel={connectionLabel}
          userIdLabel={username ? `userId: ${userId}` : 'Waiting for username'}
          status={status}
          showReconnect={connectionState === 'lost'}
          onReconnect={onReconnect}
        />

        <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-2xl shadow-black/30">
          <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
            <ChatMessageList messages={messages} />
          </div>

          <ChatComposer
            value={draft}
            disabled={!isConnected || !username}
            onChange={onDraftChange}
            onSubmit={onSendMessage}
          />
        </section>
      </main>
    </div>
  )
}
