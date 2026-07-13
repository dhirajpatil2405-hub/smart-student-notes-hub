import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts'
import { format, startOfWeek, subWeeks, isAfter } from 'date-fns'
import { FileText, Sparkles, Layers, ScanLine } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import StatCard from '../components/StatCard.jsx'
import Loader from '../components/Loader.jsx'
import { useNotes } from '../hooks/useNotes.js'

const PIE_COLORS = ['#B0553A', '#5C8B72', '#DB9530', '#2C3B4E', '#C86B4A']

export default function Analytics() {
  const { notes, loading } = useNotes()

  const stats = useMemo(() => {
    const total = notes.length
    const summarized = notes.filter((n) => n.ai_summary).length
    const scanned = notes.filter((n) => n.source === 'scan').length
    const subjectsSet = new Set(notes.map((n) => n.subject || 'General'))

    // Notes per subject
    const bySubject = Array.from(subjectsSet).map((subject) => ({
      subject,
      count: notes.filter((n) => (n.subject || 'General') === subject).length,
    }))

    // Notes created per week, last 8 weeks
    const weeks = Array.from({ length: 8 }).map((_, i) => {
      const weekStart = startOfWeek(subWeeks(new Date(), 7 - i))
      return { weekStart, label: format(weekStart, 'MMM d'), count: 0 }
    })
    notes.forEach((n) => {
      const created = new Date(n.created_at)
      for (let i = weeks.length - 1; i >= 0; i--) {
        if (isAfter(created, weeks[i].weekStart) || created.getTime() === weeks[i].weekStart.getTime()) {
          weeks[i].count += 1
          break
        }
      }
    })

    // Tag distribution
    const tagCounts = {}
    notes.forEach((n) => (n.tags || []).forEach((t) => (tagCounts[t] = (tagCounts[t] || 0) + 1)))
    const tagData = Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value]) => ({ name, value }))

    return { total, summarized, scanned, subjectsCount: subjectsSet.size, bySubject, weeks, tagData }
  }, [notes])

  if (loading) {
    return (
      <div className="min-h-screen bg-paper-50 paper-texture">
        <Navbar />
        <Loader />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper-50 paper-texture">
      <Navbar />
      <main className="max-w-6xl mx-auto px-5 py-10">
        <h1 className="font-display text-3xl font-semibold text-ink-950">Analytics</h1>
        <p className="text-sm text-ink-700/60 mt-1 mb-8">
          A running record of your notebook, term to date.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard label="Total notes" value={stats.total} icon={FileText} accent="rust" />
          <StatCard label="AI summaries" value={stats.summarized} icon={Sparkles} accent="amber" />
          <StatCard label="Subjects" value={stats.subjectsCount} icon={Layers} accent="moss" />
          <StatCard label="Scanned notes" value={stats.scanned} icon={ScanLine} accent="rust" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white border border-ink-900/10 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-ink-950 mb-1">Notes by subject</h2>
            <p className="text-xs text-ink-700/60 mb-4">Where your effort is going</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stats.bySubject}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2B3A0F" vertical={false} />
                <XAxis dataKey="subject" tick={{ fontSize: 11, fill: '#2C3B4E99' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#2C3B4E99' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid #1F2B3A1A', fontSize: 12 }}
                  cursor={{ fill: '#1F2B3A08' }}
                />
                <Bar dataKey="count" fill="#B0553A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white border border-ink-900/10 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-ink-950 mb-1">Notes created, last 8 weeks</h2>
            <p className="text-xs text-ink-700/60 mb-4">Your study rhythm</p>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={stats.weeks}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2B3A0F" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#2C3B4E99' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#2C3B4E99' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #1F2B3A1A', fontSize: 12 }} />
                <Line type="monotone" dataKey="count" stroke="#5C8B72" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-ink-900/10 rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-ink-950 mb-1">Top tags</h2>
          <p className="text-xs text-ink-700/60 mb-4">What you're labeling most</p>
          {stats.tagData.length === 0 ? (
            <p className="text-sm text-ink-700/50 py-10 text-center">Add tags to your notes to see this chart fill in.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={stats.tagData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, value }) => `${name} (${value})`}
                >
                  {stats.tagData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #1F2B3A1A', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </main>
    </div>
  )
}
