interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs tracking-[0.24em] text-[var(--accent-strong)] uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl leading-tight text-[var(--text)] sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm text-[var(--muted)] sm:text-base">{description}</p>
    </header>
  )
}
