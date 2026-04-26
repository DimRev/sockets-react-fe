import { Button } from '~/components/ui/button'

type UsernameDialogProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export function UsernameDialog({ value, onChange, onSubmit }: UsernameDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-black/40">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-300">Chat login</p>
          <h1 className="text-2xl font-semibold">Enter your username</h1>
          <p className="text-sm text-slate-400">We will generate a user id and join room 420.</p>
        </div>

        <div className="mt-6 space-y-4">
          <input
            autoFocus
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') onSubmit()
            }}
            placeholder="Your name"
            className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
          />
          <Button className="h-11 w-full rounded-xl bg-sky-500 text-white hover:bg-sky-400" onClick={onSubmit}>
            Enter chat
          </Button>
        </div>
      </div>
    </div>
  )
}
