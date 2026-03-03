import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { CollectionSection, WorkflowStep } from '../types/content'

interface WorkflowSectionProps {
  content: CollectionSection<WorkflowStep>
}

export function WorkflowSection({ content }: WorkflowSectionProps) {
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

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {content.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <article className="grid gap-4 rounded-2xl border border-white/10 bg-[var(--surface)] p-5 sm:grid-cols-[auto_1fr] sm:items-start">
                <p className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] font-heading text-sm text-black">
                  {index + 1}
                </p>
                <div>
                  <h3 className="font-heading text-xl text-[var(--text)]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
