import Link from "next/link"

const BOOKINGS = [
  { id: "FTB-2805", venue: "GOR Futsal Majapahit", court: "Lapangan A", date: "Minggu, 25 Mei 2025", slot: "11.00 – 12.00", total: 82000, status: "confirmed" },
  { id: "FTB-2704", venue: "Hall Badminton Diponegoro", court: "Lapangan 3", date: "Sabtu, 24 Mei 2025", slot: "08.00 – 09.00", total: 47000, status: "pending" },
  { id: "FTB-2603", venue: "Futsal Arena Banyumanik", court: "Lapangan B", date: "Jumat, 23 Mei 2025", slot: "16.00 – 17.00", total: 72000, status: "cancelled" },
]

// Diperbarui dengan palet warna dark mode & neon
const STATUS_MAP: Record<string, { label: string; className: string }> = {
  confirmed: { label: "Siap Tempur", className: "bg-lime-500/10 text-lime-400 border border-lime-500/20" },
  pending:   { label: "Menunggu",    className: "bg-amber-500/10 text-amber-400 border border-amber-500/20" },
  cancelled: { label: "Batal",       className: "bg-red-500/10 text-red-400 border border-red-500/20" },
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        
        {/* Header Section */}
        <div className="mb-8 border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-black uppercase italic tracking-tight text-white md:text-3xl">
            Arena <span className="text-lime-400">Pilihanmu</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-400">Daftar jadwal pertandingan dan booking lapangamu.</p>
        </div>

        {BOOKINGS.length === 0 ? (
          /* Empty State - Sporty */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 px-6 py-20 text-center shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/50 to-transparent"></div>
            
            <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-slate-800 border-4 border-slate-700 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <span className="text-5xl drop-shadow-md">🏟️</span>
            </div>
            
            <h2 className="relative text-xl font-black uppercase tracking-wide text-white">Belum Ada Jadwal Main</h2>
            <p className="relative mt-2 text-sm font-medium text-slate-400">Siapkan staminamu, cari arena, dan mulai bertanding!</p>
            
            <Link 
              href="/" 
              className="relative mt-8 flex items-center gap-2 rounded-lg bg-lime-500 px-8 py-3 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95"
            >
              Gas Cari Lapangan
            </Link>
          </div>
        ) : (
          /* Booking List */
          <div className="space-y-4">
            {BOOKINGS.map((b) => {
              const s = STATUS_MAP[b.status]
              return (
                <Link
                  key={b.id}
                  href={`/booking/${b.id}`}
                  className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all hover:-translate-y-1 hover:border-lime-500/50 hover:shadow-[0_8px_30px_rgba(132,204,22,0.15)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <span className="text-base font-bold text-white transition-colors group-hover:text-lime-400">
                        {b.venue}
                      </span>
                      <span className={`rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${s.className}`}>
                        {s.label}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                      <span className="flex items-center gap-1.5 text-lime-400/80">
                        <svg className="h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
                        </svg>
                        {b.date}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="flex items-center gap-1.5">
                        <svg className="h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {b.slot}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span>{b.court}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-slate-800 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <span className="text-lg font-black tracking-tight text-white group-hover:text-lime-400 transition-colors">
                      {formatRupiah(b.total)}
                    </span>
                    <span className="text-[11px] font-bold tracking-widest text-slate-500">
                      {b.id}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}