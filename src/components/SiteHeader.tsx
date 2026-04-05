const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#nodes', label: 'Nodes' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#status', label: 'Status' },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell">
        <div className="mt-4 flex items-center justify-between rounded-full border border-[rgba(240,237,232,0.08)] bg-[rgba(8,8,8,0.95)] px-4 py-3 md:px-6">
          <a
            href="#hero"
            className="flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-[var(--text)]"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full border border-[var(--gold)]" />
            <span className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)]">
              Hellum Hub
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-widest2 text-[var(--dim)] transition-colors duration-300 hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#status"
            className="rounded-full border border-[var(--gold)] px-4 py-2 font-mono text-[10px] uppercase tracking-widest2 text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[var(--bg)]"
          >
            Prototype Stage
          </a>
        </div>
      </div>
    </header>
  )
}

