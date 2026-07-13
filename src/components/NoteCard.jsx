import { Pencil, Trash2, Sparkles, ScanLine } from 'lucide-react'
import { format } from 'date-fns'

const SUBJECT_COLORS = {
  Math: 'bg-rust-500/10 text-rust-500',
  Science: 'bg-moss-500/10 text-moss-500',
  History: 'bg-amber-500/10 text-amber-600',
  Language: 'bg-ink-700/10 text-ink-700',
}

export default function NoteCard({ note, onEdit, onDelete, onSummarize, summarizing }) {
  const color = SUBJECT_COLORS[note.subject] || 'bg-ink-700/10 text-ink-700'

  return (
    <div className="card-index bg-white border border-ink-900/10 rounded-2xl p-5 flex flex-col gap-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${color}`}>
            {note.subject || 'General'}
          </span>
          {note.source === 'scan' && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-ink-950/5 text-ink-700 flex items-center gap-1">
              <ScanLine size={11} /> scanned
            </span>
          )}
        </div>
        <span className="text-[11px] font-mono text-ink-700/50 whitespace-nowrap">
          {note.created_at ? format(new Date(note.created_at), 'MMM d') : ''}
        </span>
      </div>

      <h3 className="font-display text-lg font-semibold text-ink-950 leading-snug">
        {note.title}
      </h3>

      <p className="text-sm text-ink-800/80 leading-relaxed line-clamp-4">
        {note.content}
      </p>

      {note.ai_summary && (
        <div className="border-t border-dashed border-ink-900/15 pt-3 mt-1">
          <p className="text-[11px] font-mono uppercase tracking-wide text-rust-500 mb-1 flex items-center gap-1">
            <Sparkles size={11} /> AI summary
          </p>
          <p className="text-sm text-ink-800/70 leading-relaxed line-clamp-3">{note.ai_summary}</p>
        </div>
      )}

      <div className="flex items-center gap-2 mt-auto pt-2">
        <button
          onClick={() => onSummarize(note)}
          disabled={summarizing}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-ink-950 text-paper-50 hover:bg-ink-800 transition-colors disabled:opacity-50 focus-ring"
        >
          <Sparkles size={13} />
          {summarizing ? 'Summarizing…' : note.ai_summary ? 'Re-summarize' : 'Summarize'}
        </button>
        <button
          onClick={() => onEdit(note)}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-ink-900/10 hover:bg-ink-900/5 transition-colors focus-ring"
          aria-label="Edit note"
        >
          <Pencil size={13} />
        </button>
        <button
          onClick={() => onDelete(note)}
          className="flex items-center justify-center w-8 h-8 rounded-full border border-ink-900/10 hover:bg-rust-500/10 hover:text-rust-500 transition-colors focus-ring"
          aria-label="Delete note"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
