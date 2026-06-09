import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiArrowDownTray, HiEnvelope, HiMapPin, HiChevronDown } from 'react-icons/hi2'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Delivered' },
  { value: '4+', label: 'Companies Worked' },
  { value: '15+', label: 'Technologies Used' },
]

export default function Hero() {
  const { personal } = useSelector((s) => s.data)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/60 to-purple-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-300/25 dark:bg-indigo-700/15 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-purple-300/25 dark:bg-purple-800/15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-200/10 dark:bg-indigo-900/10 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-36">
        <motion.div {...fadeUp(0)}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/50 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-slate-900 dark:text-white mb-4"
        >
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
            Chrysanly
          </span>
        </motion.h1>

        <motion.h2
          {...fadeUp(0.2)}
          className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6"
        >
          {personal.title}
        </motion.h2>

        <motion.p
          {...fadeUp(0.3)}
          className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-8"
        >
          {personal.summary}
        </motion.p>

        <motion.div {...fadeUp(0.35)} className="flex flex-wrap items-center gap-4 mb-10">
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <HiMapPin className="w-4 h-4 text-indigo-500" />
            {personal.location}
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-300 dark:bg-slate-700" />
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <HiEnvelope className="w-4 h-4 text-indigo-500" />
            {personal.email}
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            Get in Touch
          </a>
          <a
            href="/resume.pdf"
            download="CJ_Roma_Resume.pdf"
            className="flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl border border-slate-200 dark:border-slate-700 shadow hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            <HiArrowDownTray className="w-5 h-5" />
            Download Resume
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.5)}
          className="mt-16 flex flex-wrap gap-8 sm:gap-12"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-start">
              <span className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {s.value}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-slate-400 dark:text-slate-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <HiChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </section>
  )
}
