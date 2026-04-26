import { Button } from '~/components/ui/button'

type ChatHeaderProps = {
  roomId: string
  connectionLabel: string
  userIdLabel: string
  status: string
  showReconnect: boolean
  onReconnect: () => void
}

export function ChatHeader({ roomId, connectionLabel, userIdLabel, status, showReconnect, onReconnect }: ChatHeaderProps) {
  return (
    <header className="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
      <div>
        <p className="text-sm font-medium text-slate-200">Room {roomId}</p>
        <p className="text-xs text-slate-400">{connectionLabel}</p>
      </div>
      <div className="flex items-center gap-3 text-right text-xs text-slate-400">
        <div>
          <p>{userIdLabel}</p>
          <p>{status}</p>
        </div>
        {showReconnect && (
          <Button className="h-8 rounded-lg bg-amber-500 px-3 text-white hover:bg-amber-400" onClick={onReconnect}>
            Reconnect
          </Button>
        )}
      </div>
    </header>
  )
}
