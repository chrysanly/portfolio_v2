import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiAcademicCap, HiMapPin, HiCalendarDays } from 'react-icons/hi2'

export default function Education() {
  const { education } = useSelector((s) => s.data)

  return (
    <section id="education" className="py-28 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
            Academic background
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            <span className="text-indigo-600 dark:text-indigo-400">Education</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-8 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex-shrink-0 shadow-lg shadow-indigo-500/30">
                  <HiAcademicCap className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                    {edu.degree}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-bold text-base mb-4">
                    {edu.school}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-full font-medium">
                      <HiMapPin className="w-3.5 h-3.5" />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-full font-medium">
                      <HiCalendarDays className="w-3.5 h-3.5" />
                      Class of {edu.year}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative strip */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Strong foundation in software engineering principles, systems analysis, database design,
                  web development, and IT infrastructure — applied daily in professional practice.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
