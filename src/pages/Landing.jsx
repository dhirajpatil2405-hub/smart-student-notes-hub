import { Link } from 'react-router-dom'
import { BookOpen, Sparkles, ScanLine, BarChart3, ArrowRight, PenLine } from 'lucide-react'

const features = [
  {
    icon: PenLine,
    title: 'Write it down, once',
    body: 'Capture lecture notes, readings, and half-formed thoughts in one ruled, distraction-free page.',
  },
  {
    icon: Sparkles,
    title: 'Groq turns pages into pointers',
    body: 'Every note can be condensed into a study-ready summary in under a second, powered by Groq AI.',
  },
  {
    icon: ScanLine,
    title: 'Photograph the whiteboard',
    body: 'Groq Vision reads handwriting and slides from a photo and drops the text straight into a note.',
  },
  {
    icon: BarChart3,
    title: 'See your term at a glance',
    body: 'A running dashboard of what you\u2019ve studied, by subject and by week, so nothing goes cold.',
  },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-paper-50 paper-texture">
      {/* Nav */}
      <header className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display text-xl font-semibold text-ink-950">
          <BookOpen size={20} className="text-rust-500" strokeWidth={2.25} />
          Marginly
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-ink-800 hover:text-ink-950 px-3 py-2 focus-ring rounded"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="text-sm font-medium bg-ink-950 text-paper-50 px-4 py-2 rounded-full hover:bg-ink-800 transition-colors focus-ring"
          >
            Get started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="margin-rule pl-12">
          <span className="font-mono text-xs uppercase tracking-widest text-rust-500">
            Notebook 01 — Smart Student Notes Hub
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-[1.05] mt-4 text-ink-950">
            Notes that
            <br />
            <span className="italic text-rust-500">summarize</span> themselves.
          </h1>
          <p className="text-ink-800/75 text-lg mt-6 leading-relaxed max-w-md">
            Marginly is where you keep every lecture, reading, and scanned
            whiteboard — then let AI condense it into what you'll actually
            need before the exam.
          </p>
          <div className="flex items-center gap-4 mt-8">
            <Link
              to="/signup"
              className="flex items-center gap-2 bg-rust-500 text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-rust-600 transition-colors focus-ring"
            >
              Start your notebook <ArrowRight size={15} />
            </Link>
            <Link
              to="/login"
              className="text-sm font-medium text-ink-800 hover:text-ink-950 focus-ring rounded px-2 py-2"
            >
              I already have an account
            </Link>
          </div>
        </div>

        {/* Hero visual: an index-card stack */}
        <div className="relative h-80 hidden md:block">
          <div className="absolute right-10 top-6 w-64 rotate-[6deg] bg-white border border-ink-900/10 rounded-xl shadow-md p-5 card-index">
            <p className="font-mono text-[10px] text-amber-600 uppercase mb-1">History</p>
            <p className="font-display font-semibold text-ink-950">The Silk Road, ch. 4</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 bg-ink-900/10 rounded w-full" />
              <div className="h-1.5 bg-ink-900/10 rounded w-4/5" />
              <div className="h-1.5 bg-ink-900/10 rounded w-3/5" />
            </div>
          </div>
          <div className="absolute right-24 top-28 w-64 rotate-[-4deg] bg-white border border-ink-900/10 rounded-xl shadow-md p-5 card-index">
            <p className="font-mono text-[10px] text-rust-500 uppercase mb-1">Math</p>
            <p className="font-display font-semibold text-ink-950">Eigenvalues, recap</p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-moss-500">
              <Sparkles size={11} /> AI summary ready
            </div>
          </div>
          <div className="absolute right-4 top-52 w-64 rotate-[2deg] bg-white border border-ink-900/10 rounded-xl shadow-md p-5 card-index">
            <p className="font-mono text-[10px] text-moss-500 uppercase mb-1">Science</p>
            <p className="font-display font-semibold text-ink-950">Cell membranes</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 bg-ink-900/10 rounded w-2/3" />
              <div className="h-1.5 bg-ink-900/10 rounded w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-6xl mx-auto px-5">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-3">
            What's on every page
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold max-w-xl mb-12">
            Four tools, one open notebook.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-paper-50/10 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-1.5">{title}</h3>
                  <p className="text-paper-50/65 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-5 py-20 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink-950 mb-4">
          Your next lecture deserves a better page.
        </h2>
        <p className="text-ink-800/70 mb-8 max-w-md mx-auto">
          Free to start. Bring your own Groq key for AI features if you're
          self-hosting.
        </p>
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 bg-ink-950 text-paper-50 px-6 py-3.5 rounded-full text-sm font-medium hover:bg-ink-800 transition-colors focus-ring"
        >
          Create your free account <ArrowRight size={15} />
        </Link>
      </section>

      <footer className="border-t border-ink-900/10 py-8 text-center text-xs font-mono text-ink-700/50">
        Marginly — a Smart Student Notes Hub project
      </footer>
    </div>
  )
}
