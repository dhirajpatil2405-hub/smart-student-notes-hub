import { useMemo, useState } from 'react'
import { Plus, Search, Mail, BookOpen } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import NoteCard from '../components/NoteCard.jsx'
import NoteModal from '../components/NoteModal.jsx'
import Loader from '../components/Loader.jsx'
import { useNotes } from '../hooks/useNotes.js'
import { summarizeNote, sendDigestEmail } from '../lib/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, addNote, updateNote, deleteNote } = useNotes()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [saving, setSaving] = useState(false)
  const [summarizingId, setSummarizingId] = useState(null)
  const [query, setQuery] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [digestStatus, setDigestStatus] = useState('')

  const subjects = useMemo(
    () => ['All', ...new Set(notes.map((n) => n.subject || 'General'))],
    [notes]
  )

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      const matchesSubject = subjectFilter === 'All' || n.subject === subjectFilter
      const matchesQuery =
        !query ||
        n.title?.toLowerCase().includes(query.toLowerCase()) ||
        n.content?.toLowerCase().includes(query.toLowerCase())
      return matchesSubject && matchesQuery
    })
  }, [notes, subjectFilter, query])

  const openNew = () => {
    setEditingNote(null)
    setModalOpen(true)
  }
  const openEdit = (note) => {
    setEditingNote(note)
    setModalOpen(true)
  }

  const handleSave = async (payload) => {
    setSaving(true)
    try {
      if (editingNote) {
        await updateNote(editingNote.id, payload)
      } else {
        await addNote(payload)
      }
      setModalOpen(false)
    } catch (e) {
      alert(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (note) => {
    if (!confirm(`Delete "${note.title}"? This can't be undone.`)) return
    try {
      await deleteNote(note.id)
    } catch (e) {
      alert(e.message)
    }
  }

  const handleSummarize = async (note) => {
    setSummarizingId(note.id)
    try {
      const { summary } = await summarizeNote({ title: note.title, content: note.content })
      await updateNote(note.id, { ai_summary: summary })
    } catch (e) {
      alert('Could not summarize right now: ' + e.message)
    } finally {
      setSummarizingId(null)
    }
  }

  const handleDigest = async () => {
    setDigestStatus('sending')
    try {
      const stats = {
        total: notes.length,
        subjects: subjects.filter((s) => s !== 'All').length,
        summarized: notes.filter((n) => n.ai_summary).length,
      }
      await sendDigestEmail({ to: user.email, name: user.user_metadata?.full_name, stats })
      setDigestStatus('sent')
    } catch (e) {
      setDigestStatus('error')
    } finally {
      setTimeout(() => setDigestStatus(''), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-paper-50 paper-texture">
      <Navbar />

      <main className="max-w-6xl mx-auto px-5 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink-950">Your notes</h1>
            <p className="text-sm text-ink-700/60 mt-1">
              {notes.length} note{notes.length !== 1 ? 's' : ''} in this notebook
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDigest}
              disabled={digestStatus === 'sending' || notes.length === 0}
              className="flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-full border border-ink-900/15 hover:bg-ink-900/5 transition-colors disabled:opacity-50 focus-ring"
            >
              <Mail size={15} />
              {digestStatus === 'sending'
                ? 'Sending…'
                : digestStatus === 'sent'
                ? 'Sent!'
                : digestStatus === 'error'
                ? 'Failed'
                : 'Email digest'}
            </button>
            <button
              onClick={openNew}
              className="flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-full bg-rust-500 text-white hover:bg-rust-600 transition-colors focus-ring"
            >
              <Plus size={15} />
              New note
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-700/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notes…"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-ink-900/15 text-sm bg-white focus-ring outline-none"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {subjects.map((s) => (
              <button
                key={s}
                onClick={() => setSubjectFilter(s)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-medium transition-colors focus-ring ${
                  subjectFilter === s
                    ? 'bg-ink-950 text-paper-50'
                    : 'bg-white border border-ink-900/15 text-ink-800 hover:bg-ink-900/5'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-ink-900/15 rounded-2xl">
            <BookOpen size={28} className="mx-auto text-ink-700/30 mb-3" />
            <p className="text-ink-800 font-medium">
              {notes.length === 0 ? 'This notebook is empty' : 'No notes match your search'}
            </p>
            <p className="text-sm text-ink-700/60 mt-1">
              {notes.length === 0 ? 'Add your first note to get started.' : 'Try a different search or filter.'}
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openEdit}
                onDelete={handleDelete}
                onSummarize={handleSummarize}
                summarizing={summarizingId === note.id}
              />
            ))}
          </div>
        )}
      </main>

      <NoteModal
        open={modalOpen}
        initialNote={editingNote}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        saving={saving}
      />
    </div>
  )
}
