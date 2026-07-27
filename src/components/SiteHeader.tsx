import Link from "next/link";

const links = [
  { href: "/dogs", label: "Dogs" },
  { href: "/cats", label: "Cats" },
  { href: "/pitch", label: "Pitch" },
];

export function SiteHeader() {
  return (
    <header className="relative z-20 border-b border-teal/10 bg-foam/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="font-display text-lg text-teal transition group-hover:text-teal-mid sm:text-xl">
            The Bond Between
          </span>
          <span className="text-[11px] tracking-wide text-ink-soft/80 uppercase">
            Adoption UI demo
          </span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-soft transition hover:bg-mist hover:text-teal"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
