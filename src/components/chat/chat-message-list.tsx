import type { ChatMessage } from '~/chat/chat-types'
import { ChatMessageBubble } from './chat-message-bubble'

type ChatMessageListProps = {
  messages: ChatMessage[]
}

export function ChatMessageList({ messages }: ChatMessageListProps) {
  if (messages.length === 0) {
    return <div className="flex h-full items-center justify-center text-sm text-slate-500">No messages yet</div>
  }

  return <>{messages.map((message) => <ChatMessageBubble key={message.id} message={message} />)}</>
}
