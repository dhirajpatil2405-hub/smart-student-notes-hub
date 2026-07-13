import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await signUp(email, password, fullName)
    setLoading(false)
    if (error) {
      setError(error.message)
      return
    }
    setDone(true)
    setTimeout(() => navigate('/login'), 2500)
  }

  return (
    <div className="min-h-screen bg-paper-50 paper-texture flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-ink-950 justify-center mb-8">
          <BookOpen size={20} className="text-rust-500" strokeWidth={2.25} />
          Marginly
        </Link>

        <div className="bg-white border border-ink-900/10 rounded-2xl p-7 shadow-sm">
          {done ? (
            <div className="text-center py-4">
              <h1 className="font-display text-xl font-semibold text-ink-950 mb-2">
                Check your inbox
              </h1>
              <p className="text-sm text-ink-700/70">
                We've sent a confirmation link to <strong>{email}</strong>. Redirecting to sign in…
              </p>
            </div>
          ) : (
            <>
              <h1 className="font-display text-2xl font-semibold text-ink-950 mb-1">Start your notebook</h1>
              <p className="text-sm text-ink-700/60 mb-6">Free forever for personal use.</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
                    Full name
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
                    placeholder="Ada Lovelace"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
                    placeholder="you@school.edu"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide text-ink-700/60 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-ink-900/15 px-3.5 py-2.5 text-sm bg-white focus-ring outline-none"
                    placeholder="At least 6 characters"
                  />
                </div>

                {error && <p className="text-sm text-rust-500">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full bg-ink-950 text-paper-50 py-2.5 rounded-full text-sm font-medium hover:bg-ink-800 transition-colors disabled:opacity-50 focus-ring"
                >
                  {loading ? 'Creating account…' : 'Create account'}
                </button>
              </form>
            </>
          )}
        </div>

        {!done && (
          <p className="text-center text-sm text-ink-700/60 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-rust-500 font-medium">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}
