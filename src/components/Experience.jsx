import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiCheckCircle, HiMapPin, HiBriefcase, HiCalendarDays } from 'react-icons/hi2'

export default function Experience() {
  const { experience } = useSelector((s) => s.data)

  return (
    <section id="experience" className="py-28 bg-white dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
            Career journey
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            Work <span className="text-indigo-600 dark:text-indigo-400">Experience</span>
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            5+ years delivering impactful software across the Philippines and UAE
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-400 opacity-30 hidden sm:block" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="relative flex gap-6"
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center pt-5 flex-shrink-0">
                  <div
                    className={`w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 shadow-md z-10 flex-shrink-0 ${
                      exp.current ? 'bg-emerald-500 ring-2 ring-emerald-400/40' : 'bg-indigo-500'
                    }`}
                  />
                </div>

                {/* Card */}
                <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold text-sm mt-1">
                        <HiBriefcase className="w-4 h-4 flex-shrink-0" />
                        {exp.company}
                      </div>
                    </div>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-full flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>

                  {/* Meta badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full font-medium">
                      <HiCalendarDays className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full font-medium">
                      <HiMapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <ul className="space-y-2">
                    {exp.achievements.map((ach, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <HiCheckCircle className="w-4 h-4 text-indigo-500 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {ach}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
