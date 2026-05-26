import Link from "next/link"

const BOOKING = {
  id: "FTB-2805",
  venue: "GOR Futsal Majapahit",
  court: "Lapangan A",
  address: "Jl. Majapahit No.12, Semarang Selatan",
  date: "Minggu, 25 Mei 2025",
  slot: "11.00 – 12.00",
  price: 80000,
  serviceFee: 2000,
  total: 82000,
  status: "confirmed", // Coba ubah ke "pending" atau "cancelled" untuk melihat efeknya
  paymentMethod: "Transfer BCA",
  paidAt: "25 Mei 2025, 09.14",
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

// Update status map untuk dark mode & efek glow
const STATUS_MAP: Record<string, { label: string; textClass: string; bgClass: string; icon: React.ReactNode }> = {
  confirmed: { 
    label: "Siap Tempur", 
    textClass: "text-lime-400", 
    bgClass: "bg-lime-500/10 border-lime-500/30 shadow-[0_0_20px_rgba(132,204,22,0.2)]", 
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> 
  },
  pending: { 
    label: "Menunggu Pembayaran", 
    textClass: "text-amber-400", 
    bgClass: "bg-amber-500/10 border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]", 
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  },
  cancelled: { 
    label: "Batal Bertanding", 
    textClass: "text-red-400", 
    bgClass: "bg-red-500/10 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]", 
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
  },
}

export default function BookingDetailPage() {
  const s = STATUS_MAP[BOOKING.status]

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      
      {/* Breadcrumb Header */}
      <div className="border-b border-slate-800 bg-slate-950 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-2xl items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Link href="/booking" className="transition-colors hover:text-lime-400">Booking Saya</Link>
          <span>/</span>
          <span className="text-lime-400">{BOOKING.id}</span>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">

        {/* Status card - Sporty & Glowing */}
        <div className="relative mb-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-8 text-center shadow-lg">
          {/* Subtle background glow effect based on status */}
          <div className={`absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 blur-3xl opacity-20 ${
            BOOKING.status === 'confirmed' ? 'bg-lime-500' : 
            BOOKING.status === 'pending' ? 'bg-amber-500' : 'bg-red-500'
          }`}></div>

          <div className={`relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border ${s.bgClass} ${s.textClass}`}>
            {s.icon}
          </div>
          
          <p className={`relative text-xl font-black uppercase italic tracking-tight ${s.textClass}`}>
            {s.label}
          </p>
          <p className="relative mt-2 text-sm font-medium text-slate-400">
            Kode Tiket: <span className="font-bold tracking-widest text-white">{BOOKING.id}</span>
          </p>
        </div>

        {/* Details Card */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-lg">
          
          {/* Section: Detail Arena */}
          <div className="border-b border-slate-800 p-5 sm:p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Detail Arena</p>
            <div className="space-y-4">
              {[
                ["Tempat", BOOKING.venue],
                ["Lapangan", BOOKING.court],
                ["Alamat", BOOKING.address],
                ["Tanggal", BOOKING.date],
                ["Waktu Jam", BOOKING.slot],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-400">{label}</span>
                  <span className="font-bold text-white text-right sm:max-w-[250px]">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Pembayaran */}
          <div className="bg-slate-900/50 p-5 sm:p-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">Rincian Biaya</p>
            <div className="space-y-4">
              {[
                ["Sewa Arena", formatRupiah(BOOKING.price)],
                ["Biaya Layanan", formatRupiah(BOOKING.serviceFee)],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="font-medium text-slate-400">{label}</span>
                  <span className="font-bold text-white">{val}</span>
                </div>
              ))}
              
              {/* Total Divider */}
              <div className="flex justify-between border-t border-slate-700/60 pt-4 text-base">
                <span className="font-bold uppercase tracking-wide text-slate-300">Total Akhir</span>
                <span className="font-black tracking-tight text-lime-400">{formatRupiah(BOOKING.total)}</span>
              </div>

              <div className="mt-2 rounded-lg bg-slate-950 p-4 border border-slate-800">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-500">Metode</span>
                  <span className="font-bold text-slate-300">{BOOKING.paymentMethod}</span>
                </div>
                {BOOKING.paidAt && (
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">Waktu Lunas</span>
                    <span className="font-bold text-slate-300">{BOOKING.paidAt}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions Button */}
        <div className="mt-6 flex gap-3">
          <button className="flex-1 rounded-lg border border-slate-700 bg-slate-800 py-3.5 text-sm font-bold uppercase tracking-wider text-slate-300 transition-all hover:bg-slate-700 hover:text-white">
            Bagikan
          </button>
          
          {BOOKING.status === "confirmed" && (
            <button className="flex-1 rounded-lg border border-red-500/30 bg-red-500/10 py-3.5 text-sm font-bold uppercase tracking-wider text-red-400 transition-all hover:bg-red-500/20 hover:text-red-300">
              Batalkan
            </button>
          )}
          
          {BOOKING.status === "pending" && (
            <Link href="/payment" className="flex-1 rounded-lg bg-lime-500 py-3.5 text-center text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95">
              Gas Bayar
            </Link>
          )}
        </div>

      </div>
    </div>
  )
}