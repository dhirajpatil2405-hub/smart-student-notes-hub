import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const SUBJECTS = ['Math', 'Science', 'History', 'Language', 'General']

export default function NoteModal({ open, initialNote, onClose, onSave, saving }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [subject, setSubject] = useState('General')
  const [tags, setTags] = useState('')

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title || '')
      setContent(initialNote.content || '')
      setSubject(initialNote.subject || 'General')
      setTags((initialNote.tags || []).join(', '))
    } else {
      setTitle('')
      setContent('')
      setSubject('General')
      setTags('')
    }
  }, [initialNote, open])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      title: title.trim(),
      content: content.trim(),
      subject,
      tags: tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/50 backdrop-blur-sm">
      <div className="bg-paper-50 w-full max-w-lg rounded-2xl border border-ink-900/10 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-ink-900/10">
          <h2 className="font-display text-xl font-semibold">
            {initialNote ? 'Edit note' : 'New note'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-ink-900/5 focus-ring">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
              Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Photosynthesis — light reactions"
              className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
                Tags (comma separated)
              </label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="exam, chapter-4"
                className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
              Content
            </label>
            <textarea
              required
              rows={7}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write or paste your notes here…"
              className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-sm font-medium text-ink-800 hover:bg-ink-900/5 focus-ring"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-full text-sm font-medium bg-rust-500 text-white hover:bg-rust-600 disabled:opacity-50 focus-ring"
            >
              {saving ? 'Saving…' : initialNote ? 'Save changes' : 'Add note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
