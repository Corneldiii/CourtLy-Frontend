const RIWAYAT = [
  { id: "FTB-2201", venue: "GOR Futsal Majapahit", court: "Lapangan A", date: "Sabtu, 22 Mar 2025", slot: "10.00–11.00", total: 82000, status: "confirmed" },
  { id: "FTB-1501", venue: "Hall Badminton Diponegoro", court: "Lapangan 2", date: "Sabtu, 15 Mar 2025", slot: "08.00–09.00", total: 47000, status: "confirmed" },
  { id: "FTB-0802", venue: "Futsal Arena Banyumanik", court: "Lapangan B", date: "Sabtu, 8 Mar 2025", slot: "15.00–16.00", total: 72000, status: "cancelled" },
  { id: "FTB-0102", venue: "GOR Futsal Majapahit", court: "Lapangan C", date: "Sabtu, 1 Mar 2025", slot: "14.00–15.00", total: 67000, status: "confirmed" },
]

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

export default function RiwayatPage() {
  const totalSpent = RIWAYAT.filter(b => b.status === "confirmed").reduce((sum, b) => sum + b.total, 0)

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        
        {/* Header & Stats Card */}
        <div className="mb-8 flex flex-col gap-6 border-b border-slate-800 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-black uppercase italic tracking-tight text-white md:text-3xl">
              Riwayat <span className="text-lime-400">Pertandingan</span>
            </h1>
            <p className="mt-2 text-sm font-medium text-slate-400">Jejak laga dan total investasimu di lapangan.</p>
          </div>
          
          <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 px-6 py-4 shadow-lg sm:text-right">
            {/* Subtle glow */}
            <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-lime-500/20 blur-2xl"></div>
            
            <p className="relative mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Total Investasi Keringat
            </p>
            <p className="relative text-2xl font-black tracking-tight text-lime-400">
              {formatRupiah(totalSpent)}
            </p>
          </div>
        </div>

        {/* History List */}
        <div className="space-y-4">
          {RIWAYAT.map((b) => {
            const isConfirmed = b.status === "confirmed"
            
            return (
              <div
                key={b.id}
                className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Left Info */}
                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span className="text-base font-bold text-white transition-colors group-hover:text-lime-400">
                      {b.venue}
                    </span>
                    <span className={`rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border ${
                      isConfirmed 
                        ? "border-lime-500/20 bg-lime-500/10 text-lime-400" 
                        : "border-red-500/20 bg-red-500/10 text-red-400"
                    }`}>
                      {isConfirmed ? "Laga Selesai" : "Batal Bertanding"}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <svg className="h-3.5 w-3.5 text-lime-400/80" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
                      </svg>
                      {b.date}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="flex items-center gap-1.5">
                      <svg className="h-3.5 w-3.5 text-lime-400/80" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {b.slot}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span>{b.court}</span>
                  </div>
                </div>
                
                {/* Right Info */}
                <div className="flex items-center justify-between border-t border-slate-800 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <span className={`text-lg font-black tracking-tight transition-colors ${
                    isConfirmed 
                      ? "text-white group-hover:text-lime-400" 
                      : "text-slate-600 line-through"
                  }`}>
                    {formatRupiah(b.total)}
                  </span>
                  <span className="text-[11px] font-bold tracking-widest text-slate-500">
                    {b.id}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
        
      </div>
    </div>
  )
}