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
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      shapeRendering="geometricPrecision"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#111315" />
      <path fill="#FAF9F6" d="M7 48L15 16H21.5L13.5 48H7Z" />
      <path fill="#FAF9F6" d="M17.5 48L25.5 16H32L24 48H17.5Z" />
      <path
        fill="#4DA3FF"
        d="M36 16H42C51.4 16 56.8 21.8 56.8 32C56.8 42.2 51.4 48 42 48H29.5V43.2L35.2 27.6V42H41.6C47.2 42 50.4 38.4 50.4 32C50.4 25.6 47.2 22 41.6 22H34.5L36 16Z"
      />
    </svg>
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
