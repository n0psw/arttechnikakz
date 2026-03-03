import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { CollectionSection, StatItem } from '../types/content'

interface StatsSectionProps {
  content: CollectionSection<StatItem>
}

export function StatsSection({ content }: StatsSectionProps) {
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <Reveal key={item.label} delay={index * 70}>
              <article className="h-full rounded-2xl border border-white/10 bg-[var(--surface)] px-5 py-5">
                <p className="font-heading text-4xl text-[var(--accent)]">{item.value}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.label}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
