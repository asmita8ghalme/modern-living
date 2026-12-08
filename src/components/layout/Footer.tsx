import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const cols = [
  { title: 'Shop', items: [['All furniture', '/shop'], ['Living Room', '/shop?category=living-room'], ['Bedroom', '/shop?category=bedroom']] },
  { title: 'Company', items: [['About Us', '/about'], ['Collections', '/#collections'], ['Contact', '/contact']] },
  { title: 'Support', items: [['Customer Support', '/contact'], ['Privacy Policy', '/privacy'], ['Terms and Conditions', '/terms']] },
]

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

const socials = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <Svg>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </Svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <Svg>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </Svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <Svg>
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </Svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-beige bg-beige/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold tracking-[0.18em]">MODERN LIVING</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal/70">
            Elevate Your Space. Inspire Your Living.
          </p>
          <div className="mt-5 flex gap-3 text-charcoal/70">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer" className="hover:text-gold-dark">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="font-serif text-lg">{c.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/70">
              {c.items.map(([label, to]) => (
                <li key={label}><Link to={to} className="hover:text-gold-dark">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-beige py-5 text-center text-xs text-warmgrey">
        &copy; {new Date().getFullYear()} MODERN LIVING. Demo store with sample products.
      </p>
    </footer>
  )
}