import Link from "next/link"

const METRICS = [
  { label: "Pendapatan bulan ini", value: "Rp 4,2jt", sub: "+12% dari bulan lalu", color: "text-green-600" },
  { label: "Booking hari ini", value: "8", sub: "dari 12 slot tersedia", color: "text-gray-400" },
  { label: "Okupansi minggu ini", value: "67%", sub: "+5% dari minggu lalu", color: "text-green-600" },
  { label: "Pending konfirmasi", value: "3", sub: "Perlu tindakan", color: "text-amber-500" },
]

const BOOKINGS = [
  { name: "Andi Rachman", court: "Lap. A", slot: "11.00–12.00", amount: 82000, status: "confirmed" },
  { name: "Dwi Kurniawan", court: "Lap. B", slot: "13.00–15.00", amount: 164000, status: "pending" },
  { name: "Fajar Santoso", court: "Lap. C", slot: "16.00–17.00", amount: 82000, status: "new" },
  { name: "Rizal Hidayat", court: "Lap. A", slot: "18.00–19.00", amount: 110000, status: "confirmed" },
  { name: "Budi Prasetyo", court: "Lap. D", slot: "09.00–10.00", amount: 82000, status: "pending" },
]

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  confirmed: { label: "Lunas",    className: "bg-green-50 text-green-600" },
  pending:   { label: "Pending",  className: "bg-amber-50 text-amber-600" },
  new:       { label: "Baru",     className: "bg-blue-50 text-blue-600" },
}

const BAR_DATA = [40, 55, 35, 65, 70, 80, 50]
const BAR_DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
const MAX_BAR = Math.max(...BAR_DATA)

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function initials(name: string) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
}

export default function OwnerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">

        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-400">GOR Futsal Majapahit · Minggu, 25 Mei 2025</p>
        </div>

        {/* Metrics */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-400">{m.label}</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">{m.value}</p>
              <p className={`mt-0.5 text-xs ${m.color}`}>{m.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* Booking table */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-medium text-gray-900">Booking masuk hari ini</h2>
              <Link href="/booking" className="text-xs text-blue-600 hover:underline">Lihat semua</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {BOOKINGS.map((b, i) => {
                const s = STATUS_MAP[b.status]
                return (
                  <div key={i} className="flex items-center gap-3 px-5 py-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
                      {initials(b.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{b.name}</p>
                      <p className="text-xs text-gray-400">{b.court} · {b.slot}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-700 shrink-0">{formatRupiah(b.amount)}</span>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium ${s.className}`}>{s.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">

            {/* Bar chart */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="mb-4 text-sm font-medium text-gray-900">Pendapatan 7 hari terakhir</h2>
              <div className="flex items-end gap-1.5 h-20">
                {BAR_DATA.map((val, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className={`w-full rounded-t ${i === 5 ? "bg-blue-500" : "bg-blue-200"}`}
                      style={{ height: `${(val / MAX_BAR) * 64}px` }}
                    />
                    <span className="text-[10px] text-gray-400">{BAR_DAYS[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Slot status */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-medium text-gray-900">Status slot — Lap. A</h2>
                <Link href="/slot/1" className="text-xs text-blue-600 hover:underline">Kelola</Link>
              </div>
              {[
                { label: "Pagi", slots: ["07","08","09","10"], statuses: ["booked","booked","open","open"] },
                { label: "Siang", slots: ["11","12","13","14"], statuses: ["booked","open","booked","open"] },
                { label: "Sore", slots: ["15","16","17","18"], statuses: ["open","open","open","booked"] },
              ].map((row) => (
                <div key={row.label} className="mb-2 flex items-center gap-2">
                  <span className="w-10 shrink-0 text-xs text-gray-400">{row.label}</span>
                  <div className="flex gap-1">
                    {row.slots.map((slot, i) => (
                      <div
                        key={slot}
                        className={`flex h-7 w-9 items-center justify-center rounded text-[10px] font-medium ${
                          row.statuses[i] === "booked"
                            ? "bg-gray-100 text-gray-300"
                            : "bg-green-50 border border-green-200 text-green-600"
                        }`}
                      >
                        {slot}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}