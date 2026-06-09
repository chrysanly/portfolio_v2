import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiEnvelope, HiPhone, HiMapPin } from 'react-icons/hi2'
import { FaLanguage } from 'react-icons/fa'

export default function About() {
  const { personal } = useSelector((s) => s.data)

  const info = [
    { Icon: HiEnvelope, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { Icon: HiPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
    { Icon: HiMapPin, label: 'Location', value: personal.location },
    { Icon: FaLanguage, label: 'Languages', value: personal.languages.join(' & ') },
  ]

  return (
    <section id="about" className="py-28 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
            Get to know me
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            About <span className="text-indigo-600 dark:text-indigo-400">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl shadow-indigo-500/40">
                <span className="text-white text-7xl font-black select-none">CJ</span>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-white dark:bg-slate-800 rounded-2xl px-5 py-3 shadow-xl border border-slate-100 dark:border-slate-700">
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Experience</p>
                <p className="text-lg font-extrabold text-slate-800 dark:text-white">5+ Years</p>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-indigo-200 dark:bg-indigo-800/50 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-indigo-500" />
              </div>
              <div className="absolute top-12 -left-6 w-3 h-3 rounded-full bg-purple-400 opacity-70" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Full-Stack Developer &amp; IT Professional
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-base">
              {personal.summary}
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {info.map(({ Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 group hover:border-indigo-200 dark:hover:border-indigo-700 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex-shrink-0">
                    <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate block"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
