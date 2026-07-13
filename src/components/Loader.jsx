export default function Loader({ full = false, label = 'Loading…' }) {
  return (
    <div
      className={
        full
          ? 'min-h-screen flex items-center justify-center bg-paper-50'
          : 'flex items-center justify-center py-16'
      }
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-ink-800/20 border-t-rust-500 rounded-full animate-spin" />
        <span className="font-mono text-xs tracking-wide text-ink-700/70">{label}</span>
      </div>
    </div>
  )
}
