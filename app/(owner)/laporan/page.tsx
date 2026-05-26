const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"]
const REVENUE = [2800000, 3200000, 2600000, 3800000, 4100000, 4200000]
const MAX_REV = Math.max(...REVENUE)

const TRANSACTIONS = [
  { id: "FTB-2805", name: "Andi Rachman", court: "Lap. A", slot: "11.00–12.00", amount: 82000, date: "25 Mei", status: "paid" },
  { id: "FTB-2804", name: "Rizal Hidayat", court: "Lap. A", slot: "18.00–19.00", amount: 110000, date: "25 Mei", status: "paid" },
  { id: "FTB-2803", name: "Dwi Kurniawan", court: "Lap. B", slot: "13.00–15.00", amount: 164000, date: "24 Mei", status: "paid" },
  { id: "FTB-2802", name: "Fajar Santoso", court: "Lap. C", slot: "16.00–17.00", amount: 82000, date: "24 Mei", status: "refunded" },
  { id: "FTB-2801", name: "Budi Prasetyo", court: "Lap. D", slot: "09.00–10.00", amount: 82000, date: "23 Mei", status: "paid" },
]

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

export default function LaporanPage() {
  const totalMonth = REVENUE[REVENUE.length - 1]
  const totalTransactions = TRANSACTIONS.filter(t => t.status === "paid").length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <h1 className="text-xl font-semibold text-gray-900">Laporan pendapatan</h1>
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none">
            <option>Mei 2025</option>
            <option>Apr 2025</option>
            <option>Mar 2025</option>
          </select>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Pendapatan bulan ini", value: formatRupiah(totalMonth) },
            { label: "Transaksi berhasil", value: String(totalTransactions) },
            { label: "Rata-rata / booking", value: formatRupiah(totalMonth / totalTransactions) },
            { label: "Okupansi", value: "67%" },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-400">{m.label}</p>
              <p className="mt-1 text-xl font-semibold text-gray-900">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* Bar chart */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-5 text-sm font-medium text-gray-900">Pendapatan 6 bulan terakhir</h2>
            <div className="flex items-end gap-3 h-40">
              {REVENUE.map((val, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs text-gray-400">{formatRupiah(val / 1000000).replace("Rp\u00a0", "")}jt</span>
                  <div
                    className={`w-full rounded-t transition-all ${i === REVENUE.length - 1 ? "bg-blue-500" : "bg-blue-200"}`}
                    style={{ height: `${(val / MAX_REV) * 96}px` }}
                  />
                  <span className="text-xs text-gray-400">{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Per lapangan */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 text-sm font-medium text-gray-900">Per lapangan</h2>
            <div className="space-y-3">
              {[
                { name: "Lapangan A", pct: 42, amount: 1764000 },
                { name: "Lapangan B", pct: 28, amount: 1176000 },
                { name: "Lapangan C", pct: 18, amount: 756000 },
                { name: "Lapangan D", pct: 12, amount: 504000 },
              ].map((l) => (
                <div key={l.name}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-gray-600">{l.name}</span>
                    <span className="text-gray-400">{l.pct}% · {formatRupiah(l.amount)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100">
                    <div className="h-2 rounded-full bg-blue-400" style={{ width: `${l.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transaction table */}
        <div className="mt-4 rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-medium text-gray-900">Riwayat transaksi</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="px-5 py-3 text-left font-medium">ID</th>
                  <th className="px-5 py-3 text-left font-medium">Penyewa</th>
                  <th className="px-5 py-3 text-left font-medium">Lapangan</th>
                  <th className="px-5 py-3 text-left font-medium">Slot</th>
                  <th className="px-5 py-3 text-left font-medium">Tanggal</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                  <th className="px-5 py-3 text-center font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {TRANSACTIONS.map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 font-mono text-xs text-gray-400">{t.id}</td>
                    <td className="px-5 py-3 font-medium text-gray-900">{t.name}</td>
                    <td className="px-5 py-3 text-gray-500">{t.court}</td>
                    <td className="px-5 py-3 text-gray-500">{t.slot}</td>
                    <td className="px-5 py-3 text-gray-500">{t.date}</td>
                    <td className="px-5 py-3 text-right font-medium text-gray-900">{formatRupiah(t.amount)}</td>
                    <td className="px-5 py-3 text-center">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                        t.status === "paid" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
                      }`}>
                        {t.status === "paid" ? "Lunas" : "Refund"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}