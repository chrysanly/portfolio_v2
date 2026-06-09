import { useSelector } from 'react-redux'
import { HiHeart, HiEnvelope, HiPhone } from 'react-icons/hi2'

export default function Footer() {
  const { personal } = useSelector((s) => s.data)
  const year = 2026

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="text-xl font-extrabold text-indigo-400 mb-2">
              CJ<span className="text-white">Roma</span>
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Full-Stack Web Developer crafting scalable, real-world digital solutions.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {['About', 'Skills', 'Experience', 'Education', 'Contact'].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-sm text-slate-400 hover:text-indigo-400 transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
              Contact
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  <HiEnvelope className="w-4 h-4 flex-shrink-0" />
                  {personal.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personal.phone}`}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  <HiPhone className="w-4 h-4 flex-shrink-0" />
                  {personal.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-slate-500">
            Built with{' '}
            <HiHeart className="w-4 h-4 text-rose-500" />
            {' '}using React, Redux &amp; TailwindCSS
          </p>
        </div>
      </div>
    </footer>
  )
}
