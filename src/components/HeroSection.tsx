import { Reveal } from './Reveal'
import type { BrandInfo, HeroContent } from '../types/content'

interface HeroSectionProps {
  content: HeroContent
  brand: BrandInfo
}

export function HeroSection({ content, brand }: HeroSectionProps) {
  return (
    <section id={content.id} className="section-anchor relative">
      <div className="hero-glow" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pt-18 pb-14 sm:px-6 sm:pt-22 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8 lg:pt-26">
        <Reveal>
          <p className="text-xs tracking-[0.24em] text-[var(--accent-strong)] uppercase">{content.kicker}</p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl leading-tight text-balance sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm text-[var(--muted)] sm:text-base">{content.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={brand.phoneHref} className="btn-accent">
              Позвонить
            </a>
            <a href="#projects" className="btn-ghost">
              Смотреть проекты
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
            <a className="inline-flex items-center gap-2 hover:text-[var(--text)]" href={brand.website} target="_blank" rel="noreferrer">
              {brand.websiteLabel}
            </a>
            <a className="inline-flex items-center gap-2 hover:text-[var(--text)]" href={brand.instagram} target="_blank" rel="noreferrer">
              {brand.instagramHandle}
            </a>
            <span className="inline-flex items-center gap-2">{brand.phoneDisplay}</span>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {content.badges.map((badge, index) => (
            <Reveal key={badge} delay={index * 110} className="h-full">
              <article className="h-full rounded-2xl border border-white/10 bg-[color:var(--surface)]/95 p-5">
                <p className="text-xs text-[var(--accent)]">0{index + 1}</p>
                <h2 className="mt-3 font-heading text-lg text-[var(--text)]">{badge}</h2>
              </article>
            </Reveal>
          ))}
          <Reveal delay={320}>
            <article className="relative overflow-hidden rounded-2xl border border-[var(--accent)]/35 bg-black p-5">
              <p className="font-heading text-sm tracking-[0.12em] text-[var(--accent)] uppercase">{brand.descriptor}</p>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Работаем с частными и корпоративными событиями, городскими праздниками, презентациями, выставками и
                концертными форматами.
              </p>
              <span className="diagonal-stripe" aria-hidden="true" />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
