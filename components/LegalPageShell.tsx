import Link from 'next/link';
import React from 'react';

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  summary: string;
  activePath: '/privacy' | '/terms' | '/security' | '/support';
  children: React.ReactNode;
}

const NAV_LINKS: Array<{ href: '/support' | '/privacy' | '/terms' | '/security'; label: string }> = [
  { href: '/support', label: 'Support' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/security', label: 'Security' },
];

export function LegalPageShell({
  eyebrow,
  title,
  summary,
  activePath,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#ddebfb] text-[#0F172A] flex flex-col">
      <header className="w-full border-b border-[#BFDBFE] bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 no-underline text-[#2563EB] font-bold text-lg"
          >
            <svg width="22" height="20" viewBox="0 0 24 22" fill="none" aria-hidden="true">
              <path d="M12 0L23.5 11L12 22L0.5 11L12 0Z" fill="#2563EB" />
              <path d="M12 5L18 11L12 17L6 11L12 5Z" fill="#ddebfb" />
              <circle cx="12" cy="11" r="2.5" fill="#2563EB" />
            </svg>
            <span>Gamiflow</span>
          </Link>

          <nav aria-label="Policy navigation" className="flex items-center gap-2">
            {NAV_LINKS.map((item) => {
              const active = item.href === activePath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold no-underline transition-colors ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#334155] hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#2563EB] border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] no-underline transition-colors"
            >
              Back to site
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 py-12 md:py-16">
        <div className="bg-white rounded-[24px] border border-[#BFDBFE] shadow-[0_12px_36px_rgba(37,99,235,0.06)] p-6 sm:p-10 md:p-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-[2px] bg-[#2563EB]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight m-0">
            {title}
          </h1>
          <p className="mt-4 text-base text-[#475569] leading-relaxed m-0 max-w-2xl">
            {summary}
          </p>

          <div className="mt-8 pt-8 border-t border-[#E2E8F0] space-y-8 text-[15px] leading-relaxed text-[#334155]">
            {children}
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[#BFDBFE] bg-white/70 py-6 px-5">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>© Gamiflow. Product documentation preview.</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/support" className="text-[#334155] hover:text-[#2563EB] no-underline font-medium">
              Support
            </Link>
            <Link href="/privacy" className="text-[#334155] hover:text-[#2563EB] no-underline font-medium">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#334155] hover:text-[#2563EB] no-underline font-medium">
              Terms &amp; Conditions
            </Link>
            <Link href="/security" className="text-[#334155] hover:text-[#2563EB] no-underline font-medium">
              Security
            </Link>
            <a href="mailto:support@gamiflow.com" className="text-[#334155] hover:text-[#2563EB] no-underline font-medium">
              support@gamiflow.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
