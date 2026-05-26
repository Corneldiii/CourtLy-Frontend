import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">

          {/* Brand - Took more space (col-span-2) */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 font-black italic tracking-tight text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-500 text-sm font-black text-slate-950 shadow-[0_0_15px_rgba(132,204,22,0.3)]">
                C
              </span>
              <span className="text-lg uppercase">CourtLy</span>
            </Link>
            <p className="mt-4 pr-4 text-sm font-medium leading-relaxed text-slate-400">
              Platform booking lapangan olahraga lokal. <span className="text-lime-400">Cepat, mudah, transparan.</span> Siapkan staminamu, kami siapkan arenanya.
            </p>
          </div>

          {/* Layanan */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Layanan</p>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li><Link href="/" className="transition-colors hover:text-lime-400">Cari lapangan</Link></li>
              <li><Link href="/booking" className="transition-colors hover:text-lime-400">Booking saya</Link></li>
              <li><Link href="/riwayat" className="transition-colors hover:text-lime-400">Riwayat booking</Link></li>
            </ul>
          </div>

          {/* Untuk owner */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Untuk Pemilik</p>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li><Link href="/daftar-venue" className="transition-colors hover:text-lime-400">Daftarkan venue</Link></li>
              <li><Link href="/dashboard" className="transition-colors hover:text-lime-400">Dashboard owner</Link></li>
              <li><Link href="/faq-owner" className="transition-colors hover:text-lime-400">FAQ owner</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Informasi</p>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li><Link href="/tentang" className="transition-colors hover:text-lime-400">Tentang kami</Link></li>
              <li><Link href="/syarat" className="transition-colors hover:text-lime-400">Syarat & ketentuan</Link></li>
              <li><Link href="/privasi" className="transition-colors hover:text-lime-400">Kebijakan privasi</Link></li>
              <li><Link href="/kontak" className="transition-colors hover:text-lime-400">Hubungi kami</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/60 pt-8 sm:flex-row">
          <p className="text-xs font-medium text-slate-500">
            © {new Date().getFullYear()} CourtLy. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <svg className="h-3.5 w-3.5 text-lime-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Purbalingga, Indonesia
            </span>
            <div className="flex items-center gap-4 text-slate-500">
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="transition-colors hover:text-lime-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              {/* Twitter/X */}
              <a href="#" aria-label="Twitter" className="transition-colors hover:text-lime-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}