import type { ChatMessage } from '~/chat/chat-types'

type ChatMessageBubbleProps = {
  message: ChatMessage
}

export function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const rowClassName =
    message.kind === 'system' ? 'justify-center' : message.mine ? 'justify-start' : 'justify-end'

  const bubbleClassName =
    message.kind === 'system'
      ? 'bg-emerald-500/15 text-emerald-100 ring-1 ring-emerald-400/25'
      : message.mine
        ? 'bg-sky-500/20 text-sky-50 ring-1 ring-sky-400/30'
        : 'bg-fuchsia-500/20 text-fuchsia-50 ring-1 ring-fuchsia-400/30'

  const authorLabel = message.kind === 'system' ? 'Ping' : message.mine ? 'Me' : message.username

  return (
    <div className={`flex ${rowClassName}`}>
      <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-lg ${bubbleClassName}`}>
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] opacity-80">
          {authorLabel}
        </div>
        <div className="whitespace-pre-wrap break-words">{message.msg}</div>
      </div>
    </div>
  )
}
