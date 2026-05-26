"use client"

import { useState } from "react"

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
const HOURS = Array.from({ length: 16 }, (_, i) => `${String(i + 7).padStart(2, "0")}.00`)

type SlotStatus = "open" | "booked" | "closed"

const INITIAL: Record<string, Record<string, SlotStatus>> = {
  Sen: { "07.00": "booked", "08.00": "open", "09.00": "open", "10.00": "closed", "11.00": "open", "12.00": "open", "13.00": "booked", "14.00": "open", "15.00": "open", "16.00": "open", "17.00": "booked", "18.00": "open", "19.00": "open", "20.00": "closed", "21.00": "open", "22.00": "open" },
  Sel: { "07.00": "open", "08.00": "booked", "09.00": "booked", "10.00": "open", "11.00": "open", "12.00": "booked", "13.00": "open", "14.00": "open", "15.00": "booked", "16.00": "open", "17.00": "open", "18.00": "booked", "19.00": "open", "20.00": "open", "21.00": "open", "22.00": "closed" },
  Rab: { "07.00": "closed", "08.00": "closed", "09.00": "open", "10.00": "open", "11.00": "booked", "12.00": "booked", "13.00": "open", "14.00": "open", "15.00": "open", "16.00": "booked", "17.00": "open", "18.00": "open", "19.00": "booked", "20.00": "open", "21.00": "open", "22.00": "open" },
  Kam: { "07.00": "open", "08.00": "open", "09.00": "open", "10.00": "booked", "11.00": "booked", "12.00": "open", "13.00": "open", "14.00": "open", "15.00": "booked", "16.00": "booked", "17.00": "open", "18.00": "booked", "19.00": "open", "20.00": "open", "21.00": "closed", "22.00": "closed" },
  Jum: { "07.00": "open", "08.00": "open", "09.00": "booked", "10.00": "booked", "11.00": "booked", "12.00": "open", "13.00": "closed", "14.00": "open", "15.00": "booked", "16.00": "open", "17.00": "open", "18.00": "booked", "19.00": "booked", "20.00": "open", "21.00": "open", "22.00": "open" },
  Sab: { "07.00": "booked", "08.00": "booked", "09.00": "booked", "10.00": "booked", "11.00": "open", "12.00": "open", "13.00": "booked", "14.00": "booked", "15.00": "booked", "16.00": "open", "17.00": "open", "18.00": "booked", "19.00": "booked", "20.00": "booked", "21.00": "open", "22.00": "open" },
  Min: { "07.00": "open", "08.00": "booked", "09.00": "open", "10.00": "open", "11.00": "booked", "12.00": "open", "13.00": "open", "14.00": "booked", "15.00": "open", "16.00": "open", "17.00": "booked", "18.00": "booked", "19.00": "open", "20.00": "open", "21.00": "open", "22.00": "closed" },
}

const CYCLE: SlotStatus[] = ["open", "closed"]

const STATUS_STYLE: Record<SlotStatus, string> = {
  open:   "bg-green-50 border border-green-200 text-green-700 hover:bg-green-100",
  booked: "bg-gray-100 text-gray-300 cursor-not-allowed",
  closed: "bg-red-50 border border-red-200 text-red-400 hover:bg-red-100",
}

export default function KelolaSLotPage() {
  const [slots, setSlots] = useState(INITIAL)

  function toggle(day: string, hour: string) {
    const cur = slots[day][hour]
    if (cur === "booked") return
    const next = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length]
    setSlots((prev) => ({ ...prev, [day]: { ...prev[day], [hour]: next } }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">Kelola slot — Lapangan A</h1>
            <p className="text-sm text-gray-400">Klik slot untuk ubah status (open ↔ tutup)</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-green-200 bg-green-50 inline-block"></span>Tersedia</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-gray-100 inline-block"></span>Terisi</span>
            <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded border border-red-200 bg-red-50 inline-block"></span>Ditutup</span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="w-16 px-4 py-3 text-left text-xs font-medium text-gray-400">Jam</th>
                {DAYS.map((d) => (
                  <th key={d} className="px-2 py-3 text-center text-xs font-medium text-gray-500">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HOURS.map((hour) => (
                <tr key={hour} className="border-b border-gray-50 last:border-0">
                  <td className="px-4 py-2 text-xs text-gray-400 font-mono">{hour}</td>
                  {DAYS.map((day) => {
                    const status = slots[day]?.[hour] ?? "open"
                    return (
                      <td key={day} className="px-2 py-1.5 text-center">
                        <button
                          onClick={() => toggle(day, hour)}
                          disabled={status === "booked"}
                          className={`w-full rounded-md py-1.5 text-xs font-medium transition-colors ${STATUS_STYLE[status]}`}
                        >
                          {status === "booked" ? "Terisi" : status === "closed" ? "Tutup" : "Buka"}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex justify-end">
          <button className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-transform">
            Simpan perubahan
          </button>
        </div>
      </div>
    </div>
  )
}