import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | Gamiflow',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#ddebfb] text-[#0F172A] font-['Inter_Tight',_sans-serif] flex items-center justify-center px-5 py-16">
      <div className="max-w-lg w-full bg-white rounded-[24px] border border-[#BFDBFE] p-10 text-center shadow-[0_12px_36px_rgba(37,99,235,0.06)]">
        <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] mb-3">
          404 · Not Found
        </div>
        <h1
          className="text-3xl font-bold text-[#0F172A] m-0"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          Page not found
        </h1>
        <p className="mt-3 text-[15px] text-[#475569] leading-relaxed mb-7">
          The page you requested does not exist or may have moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold px-6 py-3 no-underline transition-colors"
          >
            Back to homepage
          </Link>
          <Link
            href="/#game-preview"
            className="inline-flex items-center justify-center rounded-full border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] text-[#1D4ED8] text-sm font-semibold px-6 py-3 no-underline transition-colors"
          >
            Play a campaign
          </Link>
        </div>
      </div>
    </main>
  );
}
