import { Button } from '~/components/ui/button'

type ChatComposerProps = {
  value: string
  disabled: boolean
  onChange: (value: string) => void
  onSubmit: () => void
}

export function ChatComposer({ value, disabled, onChange, onSubmit }: ChatComposerProps) {
  return (
    <div className="border-t border-white/10 bg-white/5 p-3 sm:p-4">
      <div className="flex gap-3">
        <input
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') onSubmit()
          }}
          placeholder={disabled ? 'Connect to chat first' : 'Write a message...'}
          className="h-12 flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 text-sm outline-none transition placeholder:text-slate-500 focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <Button className="h-12 rounded-xl bg-sky-500 px-5 text-white hover:bg-sky-400" onClick={onSubmit} disabled={disabled || !value.trim()}>
          Send
        </Button>
      </div>
    </div>
  )
}
