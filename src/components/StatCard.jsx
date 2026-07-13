export default function StatCard({ label, value, sublabel, icon: Icon, accent = 'rust' }) {
  const accents = {
    rust: 'text-rust-500 bg-rust-500/10',
    moss: 'text-moss-500 bg-moss-500/10',
    amber: 'text-amber-600 bg-amber-500/10',
  }

  return (
    <div className="bg-white border border-ink-900/10 rounded-2xl p-5 flex items-start justify-between">
      <div>
        <p className="text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-2">{label}</p>
        <p className="font-display text-3xl font-semibold text-ink-950">{value}</p>
        {sublabel && <p className="text-xs text-ink-700/60 mt-1">{sublabel}</p>}
      </div>
      {Icon && (
        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${accents[accent]}`}>
          <Icon size={17} />
        </div>
      )}
    </div>
  )
}
