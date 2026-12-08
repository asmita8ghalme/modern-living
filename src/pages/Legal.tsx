import { Link } from 'react-router-dom'

interface Section {
  heading: string
  body: string[]
}

function Page({ title, sections }: { title: string; sections: Section[] }) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-32 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-warmgrey">Last updated: 7 December 2026</p>
      <p className="mt-5 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-charcoal/80">
        Sample text for a demo store. This is not legal advice. Have it reviewed by a qualified professional before you
        publish a real shop.
      </p>
      <div className="mt-10 space-y-9">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl sm:text-3xl">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-charcoal/75">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-12 text-charcoal/75">
        Questions? <Link to="/contact" className="text-gold-dark underline">Contact us</Link>.
      </p>
    </section>
  )
}

const privacy: Section[] = [
  {
    heading: 'About this demo store',
    body: ['MODERN LIVING is a demonstration website with sample products. No real orders are placed and no real payments are taken.'],
  },
  {
    heading: 'Information we collect',
    body: [
      'The contact form, the newsletter box and the checkout form check what you type, but they do not send it anywhere. Nothing you enter into them is stored on a server, because this site has no backend.',
      'If a real store is built from this design, this section must describe exactly what is collected, why, and for how long.',
    ],
  },
  {
    heading: 'Data stored in your browser',
    body: [
      'Your shopping bag and wishlist are saved in your own browser, using local storage, so they are still there when you come back. This data stays on your device and you can clear it at any time in your browser settings.',
    ],
  },
  {
    heading: 'Third-party services',
    body: [
      'Product and room photos are loaded from Unsplash, and fonts are loaded from Google Fonts. When your browser loads them, those services can see your IP address and browser details, as with any website that uses them.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: ['If this site becomes a real store, this policy will be updated and the date at the top of this page will change.'],
  },
]

const terms: Section[] = [
  {
    heading: 'Demo store',
    body: [
      'MODERN LIVING is a demonstration website. Products, prices, ratings, reviews, delivery promises and contact details are samples. Orders are not real, no payment is taken, and nothing is shipped.',
    ],
  },
  {
    heading: 'Products and prices',
    body: [
      'Prices are shown in Indian rupees for illustration only. The 3D models and colour previews are simplified illustrations and may differ from a finished product.',
    ],
  },
  {
    heading: 'Orders and checkout',
    body: [
      'The checkout is a demo. Placing a demo order shows a confirmation screen only. No account is created, no card details are collected and no email is sent.',
    ],
  },
  {
    heading: 'Testimonials',
    body: ['The customer testimonials on this site are fictional samples and are labelled as demo content.'],
  },
  {
    heading: 'Images and content',
    body: [
      'Photographs are provided by third parties, for example through Unsplash, and belong to their creators. The MODERN LIVING name, layout and text are part of this demonstration project.',
    ],
  },
  {
    heading: 'Changes to these terms',
    body: ['If this site becomes a real store, these terms will be replaced with proper terms of sale, returns and delivery.'],
  },
]

export function Privacy() {
  return <Page title="Privacy Policy" sections={privacy} />
}

export function Terms() {
  return <Page title="Terms and Conditions" sections={terms} />
}