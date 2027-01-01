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

export function BrandMark({ className = "h-7 w-7 shrink-0" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#111315" />
      <path fill="#FAF9F6" d="M7.5 46L18.7 18H25.1L13.9 46H7.5Z" />
      <path
        fill="#FAF9F6"
        d="M17.9 46L29.1 18H41.8C50.8 18 56.5 23.4 56.5 32C56.5 40.6 50.8 46 41.8 46H29.7V42.5L36.0 26.8V40.6H41.5C47.0 40.6 50.3 37.3 50.3 32C50.3 26.7 47.0 23.4 41.5 23.4H33.34L24.3 46H17.9Z"
      />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4e1d9] bg-[#faf9f6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-8 sm:py-3.5">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-[#111315] sm:gap-2.5"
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
            className="hidden text-sm font-medium text-[#475059] transition-colors hover:text-[#111315] sm:inline-block"
          >
            Work
          </Link>
          <Link
            href="/benchmarks"
            className="py-1 text-xs font-medium text-[#475059] transition-colors hover:text-[#111315] sm:text-sm"
          >
            Benchmarks
          </Link>
          <Link
            href="/tools/geo-auditor"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#111315] px-2.5 py-1.5 text-[11px] font-semibold text-[#faf9f6] transition-colors hover:bg-[#2a2f35] sm:px-3.5 sm:py-1.5 sm:text-xs"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#faf9f6]"
              aria-hidden="true"
            />
            GEO Auditor
          </Link>
          <Link
            href="/#contact"
            className="hidden text-sm font-medium text-[#475059] transition-colors hover:text-[#111315] md:inline-block"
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
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            25 SEO/GEO Benchmarks
          </Link>
          <Link
            href="/tools/geo-auditor"
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            GEO Auditor
          </Link>
          <a
            href={`mailto:${PERSON.email}`}
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            {PERSON.email}
          </a>
          <a
            href={PERSON.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            LinkedIn
          </a>
          <a
            href={PERSON.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            GitHub
          </a>
          <a
            href={PERSON.liveClientBuild}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#111315] underline decoration-[#cbd5e1] underline-offset-4 hover:decoration-[#111315]"
          >
            karavanyapi.com
          </a>
        </div>
      </div>
    </footer>
  );
}
