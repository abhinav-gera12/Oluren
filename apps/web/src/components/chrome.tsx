import type { ReactNode } from "react";
import Link from "next/link";

export function Mark() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white no-underline">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-sm font-semibold text-black" aria-hidden>
        O
      </span>
      <span className="text-[18px] font-semibold tracking-[-0.4px]">Oluren</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 h-16 border-b border-[rgba(178,182,189,0.1)] bg-black">
      <div className="page flex h-full items-center justify-between gap-4">
        <Mark />
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#b2b6bd] md:flex">
          <Link href="/book" className="hover:text-white">
            Book
          </Link>
          <Link href="/kyc" className="hover:text-white">
            Identity
          </Link>
          <Link href="/care" className="hover:text-white">
            For caregivers
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <details className="relative md:hidden">
            <summary className="btn btn-secondary cursor-pointer list-none">Menu</summary>
            <div className="absolute right-0 mt-2 flex w-44 flex-col gap-2 rounded-lg border border-[rgba(178,182,189,0.1)] bg-[#16181d] p-3">
              <Link href="/book">Book</Link>
              <Link href="/kyc">Identity</Link>
              <Link href="/care">For caregivers</Link>
            </div>
          </details>
          <Link href="/book" className="btn btn-primary">
            Book a visit
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[rgba(178,182,189,0.1)] bg-black">
      <div className="page grid gap-8 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-[18px] font-semibold">Oluren</p>
          <p className="caption muted mt-2">oh-loo-ren · home care across India</p>
        </div>
        <div className="caption muted flex flex-col gap-2">
          <Link href="/book">Book a visit</Link>
          <Link href="/kyc">Identity</Link>
          <Link href="/care">For caregivers</Link>
          <Link href="/visit">Visit</Link>
        </div>
        <p className="caption muted max-w-sm">
          A working demo of booking, the travel fee, and identity. Payments and the video check are simulated.
        </p>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
