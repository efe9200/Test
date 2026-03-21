import { useState } from 'react'
import CTAButton from './components/CTAButton'
import Card from './components/Card'
import FAQAccordion from './components/FAQAccordion'
import LogoGrid from './components/LogoGrid'
import SectionHeader from './components/SectionHeader'

const navGroups = [
  {
    label: 'Who We Are',
    links: ['About Northstar', 'Our Values', 'Youth Council'],
  },
  {
    label: 'What We Do',
    links: ['Civic Learning', 'Campaign Labs', 'Community Research'],
  },
  {
    label: 'Get Involved',
    links: ['Volunteer', 'Partner With Us', 'Attend an Event'],
  },
]

const partnerLogos = ['Public Radio', 'City Desk', 'Bright Future', 'Local Voice', 'Open Campus', 'Community Lab']

const actionCards = [
  {
    title: 'Start a campus action team',
    description:
      'Launch a local organizing hub with practical toolkits, coaching sessions, and a clear playbook for turning momentum into measurable civic action. Build a team that can recruit, host, and advocate all year long.',
    primary: 'Join a launch cohort',
    secondary: 'See organizer resources',
    imageLabel: 'Students planning strategy at a workshop table',
  },
  {
    title: 'Bring nonpartisan education to your community',
    description:
      'Use workshops, story circles, and mobile pop-up events to make complex issues understandable and relevant. Our resources are built to meet young people where they already gather and lead.',
    primary: 'Request a partnership',
    secondary: 'Explore program formats',
    imageLabel: 'Youth volunteers greeting attendees at a community event',
  },
]

const initiatives = [
  {
    title: 'Neighborhood listening tour',
    description: 'A rolling series of youth-moderated sessions that gather community priorities and turn them into local action agendas.',
    imageLabel: 'Facilitated listening circle with notes on the wall',
  },
  {
    title: 'First-time voter studio',
    description: 'Creative workshops that translate confusing systems into clear, practical next steps for students and first-time participants.',
    imageLabel: 'Young adults in a bright studio creating campaign materials',
  },
  {
    title: 'Digital advocacy fellowship',
    description: 'A seasonal fellowship for storytellers, designers, and organizers building responsible, youth-centered issue campaigns online.',
    imageLabel: 'Fellows collaborating with laptops in an editorial workspace',
  },
]

const team = [
  { name: 'Amina Brooks', role: 'Executive Director', imageLabel: 'Portrait of Amina Brooks' },
  { name: 'Leo Martinez', role: 'Policy & Research Lead', imageLabel: 'Portrait of Leo Martinez' },
  { name: 'Sage Kim', role: 'Community Partnerships Lead', imageLabel: 'Portrait of Sage Kim' },
]

const faqs = [
  {
    question: 'Who is Northstar Collective for?',
    answer:
      'Northstar Collective is designed for students, first-time organizers, community educators, and local partners who want practical ways to build inclusive civic participation.',
  },
  {
    question: 'Is your work nonpartisan?',
    answer:
      'Yes. We focus on education, access, leadership development, and community voice-building rather than supporting political parties or candidates.',
  },
  {
    question: 'How can organizations partner with you?',
    answer:
      'Schools, libraries, nonprofits, and mission-aligned brands can partner through hosted events, sponsorship, volunteer mobilization, and collaborative research projects.',
  },
  {
    question: 'Do you offer volunteer opportunities?',
    answer:
      'We regularly open volunteer roles for facilitators, designers, peer ambassadors, event support, and digital storytellers in both in-person and remote formats.',
  },
  {
    question: 'Can I donate to support local chapters?',
    answer:
      'Absolutely. Donations help fund stipends, event materials, accessibility accommodations, travel support, and free educational resources for youth-led teams.',
  },
]

function PlaceholderImage({ label, className = '' }) {
  return (
    <div
      className={`flex h-full w-full items-end bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.75),_transparent_30%),linear-gradient(135deg,_#bfdbfe,_#2563eb_55%,_#0f172a)] p-5 ${className}`}
      aria-label={label}
      role="img"
    >
      <div className="rounded-2xl bg-white/15 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
        {label}
      </div>
    </div>
  )
}

function PersonImage({ label }) {
  return (
    <div
      className="flex aspect-[4/5] w-full items-end justify-center bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_30%),linear-gradient(180deg,_#dbeafe,_#60a5fa_50%,_#1e3a8a)] p-4"
      aria-label={label}
      role="img"
    >
      <div className="h-20 w-20 rounded-full border-4 border-white/50 bg-white/20" />
    </div>
  )
}

function Header() {
  const [activeGroup, setActiveGroup] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState(0)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-stone-50/95 backdrop-blur">
      <div className="shell flex min-h-20 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-lg font-black text-white">N</div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-900">Northstar</p>
            <p className="text-xs text-slate-500">Youth civic collective</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {navGroups.map((group, index) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setActiveGroup(index)}
              onMouseLeave={() => setActiveGroup(null)}
            >
              <button
                type="button"
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-slate-950"
              >
                {group.label}
              </button>
              {activeGroup === index ? (
                <div className="absolute left-0 top-full mt-3 w-72 rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Explore</p>
                  <div className="mt-4 space-y-3">
                    {group.links.map((link) => (
                      <a key={link} href="#" className="block text-sm font-medium text-slate-700 hover:text-accent">
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <CTAButton href="#subscribe" variant="primary">
            Donate / Get Involved
          </CTAButton>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 p-3 text-slate-700 lg:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          <span className="text-lg leading-none">{mobileOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="shell py-4">
            <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-stone-50">
              {navGroups.map((group, index) => {
                const isOpen = openAccordion === index
                return (
                  <div key={group.label} className="px-4 py-3">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between text-left text-base font-semibold text-slate-900"
                      onClick={() => setOpenAccordion(isOpen ? -1 : index)}
                    >
                      {group.label}
                      <span className="text-accent">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen ? (
                      <div className="mt-3 space-y-3 pb-2 pl-1">
                        {group.links.map((link) => (
                          <a key={link} href="#" className="block text-sm text-slate-600">
                            {link}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
            <CTAButton href="#subscribe" variant="primary" className="mt-4 w-full">
              Donate / Get Involved
            </CTAButton>
          </div>
        </div>
      ) : null}
    </header>
  )
}

function Hero() {
  return (
    <section className="section-space pt-10 sm:pt-14" id="top">
      <div className="shell">
        <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow">Youth-led advocacy for lasting local impact</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold uppercase tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
              Build informed communities that act with purpose.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Northstar Collective helps young organizers turn civic curiosity into community education, creative action, and long-term leadership.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CTAButton href="#action">Take action</CTAButton>
              <CTAButton href="#initiatives" variant="secondary">
                Explore initiatives
              </CTAButton>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-card sm:col-span-2 xl:col-span-2">
              <div className="grid gap-px bg-slate-200 sm:grid-cols-3">
                {['Community briefing', 'Youth assembly', 'Creative outreach'].map((label) => (
                  <div key={label} className="bg-white p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Spotlight</p>
                    <p className="mt-4 text-xl font-semibold text-slate-950">{label}</p>
                    <p className="mt-2 text-sm leading-6">Trusted formats that make participation feel welcoming, practical, and local.</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-card sm:col-span-2 xl:col-span-1">
              <PlaceholderImage label="Collage of youth organizers sharing ideas" />
            </div>
            <div className="overflow-hidden rounded-[30px] border border-slate-200 bg-white p-6 shadow-card sm:col-span-2 xl:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">What matters most</p>
              <ul className="mt-5 space-y-4 text-sm text-slate-600">
                <li className="rounded-2xl bg-slate-50 p-4">Accessible education designed for first-time participants.</li>
                <li className="rounded-2xl bg-slate-50 p-4">Local partnership models that center trust and accountability.</li>
                <li className="rounded-2xl bg-slate-50 p-4">Creative campaigns led by young people, not created for them.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="bg-stone-50 text-slate-900">
      <Header />
      <main>
        <Hero />

        <section className="pb-8">
          <div className="shell rounded-[32px] border border-slate-200 bg-stone-100 px-6 py-8 sm:px-8">
            <SectionHeader
              eyebrow="Trusted by partners"
              title="Built for collaboration across schools, community spaces, and local media."
              description="A simple monochrome partner strip keeps the page grounded in credibility without overpowering the mission."
            />
            <div className="mt-8">
              <LogoGrid items={partnerLogos} />
            </div>
          </div>
        </section>

        <section id="action" className="section-space">
          <div className="shell">
            <SectionHeader
              eyebrow="Take action"
              title="Choose a path that matches your energy, your community, and your skills."
              description="Whether you want to organize, teach, or support local events, every action lane is designed to feel clear, welcoming, and effective."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {actionCards.map((card) => (
                <Card
                  key={card.title}
                  title={card.title}
                  description={card.description}
                  image={<PlaceholderImage label={card.imageLabel} />}
                >
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                    <CTAButton href="#subscribe">{card.primary}</CTAButton>
                    <a href="#" className="text-sm font-semibold text-slate-900 hover:text-accent">
                      {card.secondary} →
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="initiatives" className="section-space bg-white">
          <div className="shell">
            <SectionHeader
              eyebrow="Ongoing initiatives"
              title="Editorial, modular campaigns built for momentum."
              description="Each featured initiative is presented as a flexible program block that can scale from one neighborhood to a wider network of youth leaders."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {initiatives.map((initiative) => (
                <Card
                  key={initiative.title}
                  title={initiative.title}
                  description={initiative.description}
                  image={<PlaceholderImage label={initiative.imageLabel} className="min-h-60" />}
                  className="h-full"
                >
                  <a href="#" className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-accent">
                    Learn more <span className="ml-2 text-base">→</span>
                  </a>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="shell">
            <SectionHeader
              eyebrow="Youth led"
              title="Credibility rooted in lived experience and practical expertise."
              description="Our core team blends organizing, research, and creative strategy so communities can trust that the work is informed, collaborative, and responsive."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {team.map((member) => (
                <article key={member.name} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-card">
                  <PersonImage label={member.imageLabel} />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{member.role}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <CTAButton href="#" variant="secondary">
                View full team
              </CTAButton>
            </div>
          </div>
        </section>

        <section className="section-space bg-white">
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="rounded-[32px] bg-slate-950 px-8 py-10 text-white shadow-card sm:px-10 lg:px-12">
                <p className="eyebrow text-blue-300">Founder story</p>
                <blockquote className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  “Young people do not need smaller invitations to participate. They need clearer pathways, stronger support, and real ownership.”
                </blockquote>
                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-lg font-semibold text-white">Maya Ellison</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.2em] text-slate-300">Founder & Executive Chair</p>
                  <a href="#" className="mt-5 inline-flex text-sm font-semibold text-blue-300 hover:text-white">
                    Read Maya&apos;s full story →
                  </a>
                </div>
              </div>
              <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-card">
                <PlaceholderImage label="Founder portrait in a bright editorial setting" className="min-h-[420px]" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-space" id="faq">
          <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeader
                eyebrow="FAQ"
                title="Questions people often ask before they jump in."
                description="A clear, minimal accordion keeps details organized while preserving a calm, editorial reading rhythm."
              />
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        <section id="subscribe" className="section-space">
          <div className="shell">
            <div className="rounded-[32px] border border-slate-200 bg-accent px-6 py-10 shadow-card sm:px-10 sm:py-12 lg:flex lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <p className="eyebrow text-blue-100">Newsletter</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Stay close to the work and hear where new action is happening.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
                  Subscribe for campaign updates, practical resources, upcoming events, and stories from youth organizers building change in their communities.
                </p>
              </div>
              <form className="mt-8 flex max-w-xl flex-col gap-3 lg:mt-0 lg:min-w-[420px] lg:flex-row" onSubmit={(event) => event.preventDefault()}>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email address"
                  className="min-h-12 flex-1 rounded-full border border-white/40 bg-white px-5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/60"
                />
                <button
                  type="submit"
                  className="min-h-12 rounded-full bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-lg font-black text-white">N</div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-900">Northstar</p>
                <p className="text-xs text-slate-500">Youth civic collective</p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7">
              Northstar Collective is a fictional nonprofit concept created to demonstrate a responsive advocacy landing page. Placeholder copy, imagery, and partner names are for interface design only.
            </p>
            <p className="mt-3 text-sm text-slate-500">© 2026 Northstar Collective. All rights reserved. Terms · Privacy · Accessibility</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {navGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{group.label}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-slate-700 hover:text-accent">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="shell mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Educational resources · Community partnerships · Donor-supported programs</p>
          <CTAButton href="#subscribe">Make a donation</CTAButton>
        </div>
      </footer>
    </div>
  )
}

export default App
