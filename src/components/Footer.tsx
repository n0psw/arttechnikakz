interface FooterProps {
  note: string
  legalName: string
}

export function Footer({ note, legalName }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-black/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>{legalName}</p>
        <p>{note}</p>
      </div>
    </footer>
  )
}
