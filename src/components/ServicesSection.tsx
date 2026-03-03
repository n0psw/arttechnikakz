import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { CollectionSection, ServiceItem } from '../types/content'

interface ServicesSectionProps {
  content: CollectionSection<ServiceItem>
}

export function ServicesSection({ content }: ServicesSectionProps) {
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

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="group h-full rounded-2xl border border-white/10 bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]/50">
                <div className="mb-4 h-1 w-12 bg-[var(--accent)] transition-all duration-300 group-hover:w-20" />
                <h3 className="font-heading text-xl text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
