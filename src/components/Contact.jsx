import { useState } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { HiEnvelope, HiPhone, HiMapPin, HiCheckCircle, HiPaperAirplane } from 'react-icons/hi2'

const inputCls =
  'w-full px-4 py-3 text-sm bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition'

export default function Contact() {
  const { personal } = useSelector((s) => s.data)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 1800))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 5000)
  }

  const contactItems = [
    { Icon: HiEnvelope, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
    { Icon: HiPhone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
    { Icon: HiMapPin, label: 'Location', value: personal.location },
  ]

  return (
    <section id="contact" className="py-28 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
            Let&apos;s work together
          </p>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">
            Get in <span className="text-indigo-600 dark:text-indigo-400">Touch</span>
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Have a project in mind or want to explore opportunities? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                Let&apos;s build something great
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                I&apos;m currently open to new full-stack opportunities, freelance projects, and
                collaborations. Whether you have a question or just want to say hi — feel free to
                reach out!
              </p>
            </div>

            <div className="space-y-4">
              {contactItems.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex-shrink-0">
                    <Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Availability badge */}
            <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40 rounded-xl">
              <span className="w-3 h-3 rounded-full bg-emerald-500 flex-shrink-0 animate-pulse" />
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Currently available for new projects
              </p>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.2 }}
            onSubmit={submit}
            className="lg:col-span-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handle}
                  required
                  placeholder="John Doe"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handle}
                  required
                  placeholder="john@example.com"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handle}
                required
                placeholder="Project inquiry / Collaboration"
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handle}
                required
                rows={6}
                placeholder="Tell me about your project, timeline, and how I can help..."
                className={`${inputCls} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {status === 'sending' && (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              )}
              {status === 'sent' && <HiCheckCircle className="w-5 h-5" />}
              {status === 'idle' && <HiPaperAirplane className="w-5 h-5" />}
              {status === 'idle'
                ? 'Send Message'
                : status === 'sending'
                ? 'Sending…'
                : 'Message Sent!'}
            </button>

            {status === 'sent' && (
              <p className="text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                Thanks for reaching out! I&apos;ll get back to you shortly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
