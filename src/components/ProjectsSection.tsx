import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import type { ProjectsContent } from '../types/content'

interface ProjectsSectionProps {
  content: ProjectsContent
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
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
            <Reveal key={item.image} delay={index * 70}>
              <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-52 w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 py-4">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="rounded-2xl border border-white/10 bg-[var(--surface)] p-5">
            <p className="text-xs tracking-[0.2em] text-[var(--accent-strong)] uppercase">Партнеры</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {content.partners.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs text-[var(--muted)]"
                >
                  {partner}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-[var(--muted)]">{content.partnerNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
