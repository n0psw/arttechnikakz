import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { ContactsContent } from '../types/content'

interface ContactSectionProps {
  content: ContactsContent
}

const kindLabel = {
  phone: 'Телефон',
  site: 'Сайт',
  instagram: 'Instagram',
} as const

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section id={content.id} className="section-anchor section-frame">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
          <Reveal>
            <div className="rounded-2xl border border-[var(--accent)]/35 bg-black p-6">
              <p className="text-sm text-[var(--muted)]">{content.caption}</p>
              <a href={content.links[0].href} className="mt-5 inline-flex items-center rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-black">
                Позвонить сейчас
              </a>
            </div>
          </Reveal>

          <div className="grid gap-3">
            {content.links.map((link, index) => (
              <Reveal key={link.label} delay={index * 90}>
                <a
                  href={link.href}
                  target={link.kind === 'phone' ? undefined : '_blank'}
                  rel={link.kind === 'phone' ? undefined : 'noreferrer'}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[var(--surface)] px-4 py-4 transition-colors hover:border-[var(--accent)]/55"
                >
                  <span className="text-xs tracking-[0.14em] text-[var(--accent)] uppercase">{kindLabel[link.kind]}</span>
                  <span className="font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent-strong)]">
                    {link.label}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
