import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper-50 flex flex-col items-center justify-center text-center px-5">
      <p className="font-mono text-xs uppercase tracking-widest text-rust-500 mb-2">Page 404</p>
      <h1 className="font-display text-4xl font-semibold text-ink-950 mb-3">Torn from the notebook</h1>
      <p className="text-ink-700/60 mb-6">This page doesn't exist.</p>
      <Link to="/" className="text-sm font-medium bg-ink-950 text-paper-50 px-5 py-2.5 rounded-full">
        Back to safety
      </Link>
    </div>
  )
}
