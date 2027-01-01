import Link from "next/link";
import { PERSON } from "@/lib/site-config";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BrandMark({ className = "h-8 w-8 shrink-0" }: { className?: string }) {
  return (
    <img
      src="/logo-32.png?v=7"
      srcSet="/logo-32.png?v=7 1x, /logo-64.png?v=7 2x, /logo-96.png?v=7 3x"
      alt=""
      width={32}
      height={32}
      decoding="async"
      className={className}
      aria-hidden="true"
    />
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e1d9]/90 bg-[#faf9f6]/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-8 sm:py-3.5">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[#111315] transition-opacity duration-150 hover:opacity-85 sm:gap-2.5"
        >
          <BrandMark />
          <span className="font-[family-name:var(--font-jakarta)] text-sm font-bold sm:text-[15px]">
            Mustafa Durgun
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex shrink-0 items-center gap-2.5 sm:gap-5"
        >
          <Link
            href="/#work"
            className="hidden text-sm font-medium text-[#475059] transition-colors duration-150 hover:text-[#0066cc] sm:inline-block"
          >
            Work
          </Link>
          <Link
            href="/benchmarks"
            className="py-1 text-xs font-medium text-[#475059] transition-colors duration-150 hover:text-[#0066cc] sm:text-sm"
          >
            Benchmarks
          </Link>
          <Link
            href="/tools/geo-auditor"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0066cc] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#0052a3] active:scale-[0.97] sm:px-3.5 sm:py-1.5 sm:text-xs"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-white"
              aria-hidden="true"
            />
            GEO Auditor
          </Link>
          <Link
            href="/#contact"
            className="hidden text-sm font-medium text-[#475059] transition-colors duration-150 hover:text-[#0066cc] md:inline-block"
          >
            CV &amp; Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#e4e1d9] bg-[#f3f1ec]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 text-sm text-[#475059] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-semibold text-[#111315]">
            {PERSON.name} — {PERSON.shortRole}
          </p>
          <p className="mt-1 text-xs text-[#59626c]">
            {PERSON.location} · {PERSON.overlap} · {PERSON.contracting}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <Link
            href="/benchmarks"
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            25 SEO/GEO Benchmarks
          </Link>
          <Link
            href="/tools/geo-auditor"
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            GEO Auditor
          </Link>
          <a
            href={`mailto:${PERSON.email}`}
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            {PERSON.email}
          </a>
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            GitHub
          </a>
          <a
            href={PERSON.liveClientBuild}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0066cc] transition-colors duration-150 hover:text-[#004c99] hover:underline hover:underline-offset-4"
          >
            karavanyapi.com
          </a>
        </div>
      </div>
    </footer>
  );
}
