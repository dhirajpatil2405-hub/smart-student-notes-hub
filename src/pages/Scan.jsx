import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, ScanLine, Check } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import { extractTextFromImage } from '../lib/api.js'
import { useNotes } from '../hooks/useNotes.js'

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function Scan() {
  const navigate = useNavigate()
  const { addNote } = useNotes()
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [extracting, setExtracting] = useState(false)
  const [extractedText, setExtractedText] = useState('')
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setExtractedText('')
    setError('')
    setSaved(false)
  }

  const handleExtract = async () => {
    if (!file) return
    setExtracting(true)
    setError('')
    try {
      const imageBase64 = await fileToBase64(file)
      const { text, suggestedTitle } = await extractTextFromImage({
        imageBase64,
        mimeType: file.type,
      })
      setExtractedText(text)
      setTitle(suggestedTitle || 'Scanned note')
    } catch (e) {
      setError('Could not read this image: ' + e.message)
    } finally {
      setExtracting(false)
    }
  }

  const handleSave = async () => {
    try {
      await addNote({
        title: title || 'Scanned note',
        content: extractedText,
        subject: 'General',
        tags: ['scanned'],
        source: 'scan',
      })
      setSaved(true)
      setTimeout(() => navigate('/app/notes'), 900)
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="min-h-screen bg-paper-50 paper-texture">
      <Navbar />
      <main className="max-w-2xl mx-auto px-5 py-10">
        <h1 className="font-display text-3xl font-semibold text-ink-950">Scan a page</h1>
        <p className="text-sm text-ink-700/60 mt-1 mb-8">
          Photograph a whiteboard, textbook page, or handwritten sheet — Groq
          Vision will pull the text out for you.
        </p>

        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-ink-900/20 rounded-2xl p-8 text-center cursor-pointer hover:border-rust-500/50 transition-colors bg-white"
        >
          {preview ? (
            <img src={preview} alt="Preview" className="max-h-72 mx-auto rounded-lg object-contain" />
          ) : (
            <div className="flex flex-col items-center gap-2 py-8">
              <UploadCloud size={28} className="text-ink-700/40" />
              <p className="text-sm text-ink-800 font-medium">Click to upload a photo</p>
              <p className="text-xs text-ink-700/50">PNG or JPG, up to ~5MB</p>
            </div>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>

        {file && !extractedText && (
          <button
            onClick={handleExtract}
            disabled={extracting}
            className="mt-5 w-full flex items-center justify-center gap-2 bg-ink-950 text-paper-50 py-3 rounded-full text-sm font-medium hover:bg-ink-800 transition-colors disabled:opacity-50 focus-ring"
          >
            <ScanLine size={16} />
            {extracting ? 'Reading page…' : 'Extract text with Groq Vision'}
          </button>
        )}

        {error && <p className="text-sm text-rust-500 mt-4">{error}</p>}

        {extractedText && (
          <div className="mt-6 bg-white border border-ink-900/10 rounded-2xl p-5">
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none mb-4"
            />
            <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
              Extracted text
            </label>
            <textarea
              rows={9}
              value={extractedText}
              onChange={(e) => setExtractedText(e.target.value)}
              className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none resize-none"
            />
            <button
              onClick={handleSave}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-rust-500 text-white py-3 rounded-full text-sm font-medium hover:bg-rust-600 transition-colors focus-ring"
            >
              {saved ? (
                <>
                  <Check size={16} /> Saved
                </>
              ) : (
                'Save as note'
              )}
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
