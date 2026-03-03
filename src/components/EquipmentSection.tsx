import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { CollectionSection, EquipmentItem } from '../types/content'

interface EquipmentSectionProps {
  content: CollectionSection<EquipmentItem>
}

export function EquipmentSection({ content }: EquipmentSectionProps) {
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {content.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 50}>
              <article className="h-full rounded-2xl border border-white/10 bg-[var(--surface)] p-5">
                <span className="inline-flex rounded-lg border border-[var(--accent)]/40 px-2 py-1 font-heading text-xs text-[var(--accent)]">
                  {item.icon}
                </span>
                <h3 className="mt-4 font-heading text-lg text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
