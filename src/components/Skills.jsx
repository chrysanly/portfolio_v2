import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

const COLORS = {
  indigo: {
    card: 'bg-indigo-50/80 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-800/40',
    heading: 'text-indigo-700 dark:text-indigo-300',
    dot: 'bg-indigo-500',
    badge: 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300',
  },
  emerald: {
    card: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-800/40',
    heading: 'text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300',
  },
  violet: {
    card: 'bg-violet-50/80 dark:bg-violet-950/30 border-violet-100 dark:border-violet-800/40',
    heading: 'text-violet-700 dark:text-violet-300',
    dot: 'bg-violet-500',
    badge: 'bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-300',
  },
  amber: {
    card: 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-100 dark:border-amber-800/40',
    heading: 'text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500',
    badge: 'bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300',
  },
  rose: {
    card: 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-100 dark:border-rose-800/40',
    heading: 'text-rose-700 dark:text-rose-300',
    dot: 'bg-rose-500',
    badge: 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300',
  },
  sky: {
    card: 'bg-sky-50/80 dark:bg-sky-950/30 border-sky-100 dark:border-sky-800/40',
    heading: 'text-sky-700 dark:text-sky-300',
    dot: 'bg-sky-500',
    badge: 'bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300',
  },
}

export default function Skills() {
  const { skillCategories } = useSelector((s) => s.data)

  return (
    <section id="skills" className="py-28 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
            What I work with
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            Technical <span className="text-indigo-600 dark:text-indigo-400">Skills</span>
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            A comprehensive toolkit built across 5 years of professional development
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const c = COLORS[cat.color] || COLORS.indigo
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`rounded-2xl border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${c.card}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />
                  <h3 className={`text-xs font-extrabold uppercase tracking-widest ${c.heading}`}>
                    {cat.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${c.badge}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
