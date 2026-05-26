"use client"

import { useState } from "react"

export default function PengaturanPage() {
  const [notifWA, setNotifWA] = useState(true)
  const [bookingInstan, setBookingInstan] = useState(true)
  const [tutupSementara, setTutupSementara] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-xl font-semibold text-gray-900">Pengaturan venue</h1>

        <div className="space-y-4">

          {/* Info venue */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-medium text-gray-900">Informasi venue</h2>
            </div>
            <div className="divide-y divide-gray-50 px-5">
              {[
                { label: "Nama venue", value: "GOR Futsal Majapahit", type: "text" },
                { label: "Alamat", value: "Jl. Majapahit No.12, Semarang Selatan", type: "text" },
                { label: "No. WhatsApp", value: "08123456789", type: "tel" },
                { label: "Kota", value: "Semarang", type: "text" },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <label className="text-sm text-gray-500 sm:w-32 shrink-0">{f.label}</label>
                  <input
                    type={f.type}
                    defaultValue={f.value}
                    className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Jam operasional */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-medium text-gray-900">Jam operasional</h2>
            </div>
            <div className="divide-y divide-gray-50 px-5">
              {[
                { label: "Jam buka", value: "07:00" },
                { label: "Jam tutup", value: "22:00" },
              ].map((f) => (
                <div key={f.label} className="flex items-center justify-between py-4">
                  <label className="text-sm text-gray-500">{f.label}</label>
                  <input
                    type="time"
                    defaultValue={f.value}
                    className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Lapangan & harga */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-medium text-gray-900">Lapangan & harga</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {[
                { name: "Lapangan A", sport: "Futsal", priceDay: 80000, priceNight: 110000 },
                { name: "Lapangan B", sport: "Futsal", priceDay: 75000, priceNight: 100000 },
                { name: "Lapangan C", sport: "Futsal", priceDay: 65000, priceNight: 90000 },
              ].map((c) => (
                <div key={c.name} className="flex flex-wrap items-center gap-3 px-5 py-4">
                  <span className="w-24 text-sm font-medium text-gray-700">{c.name}</span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-500">{c.sport}</span>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-400">Siang</span>
                      <input
                        type="number"
                        defaultValue={c.priceDay}
                        className="w-24 rounded-lg border border-gray-200 px-2 py-1.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-400">Malam</span>
                      <input
                        type="number"
                        defaultValue={c.priceNight}
                        className="w-24 rounded-lg border border-gray-200 px-2 py-1.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fitur toggle */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-medium text-gray-900">Fitur</h2>
            </div>
            <div className="divide-y divide-gray-50 px-5">
              {[
                { label: "Booking instan", desc: "User bisa booking langsung tanpa konfirmasi manual", value: bookingInstan, set: setBookingInstan },
                { label: "Notifikasi WA otomatis", desc: "Kirim konfirmasi booking via WhatsApp ke penyewa", value: notifWA, set: setNotifWA },
                { label: "Tutup sementara", desc: "Semua lapangan tidak bisa dibooking sementara", value: tutupSementara, set: setTutupSementara, danger: true },
              ].map((f) => (
                <div key={f.label} className="flex items-center justify-between py-4 gap-4">
                  <div>
                    <p className={`text-sm font-medium ${f.danger ? "text-red-500" : "text-gray-700"}`}>{f.label}</p>
                    <p className="text-xs text-gray-400">{f.desc}</p>
                  </div>
                  <button
                    onClick={() => f.set(!f.value)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                      f.value ? (f.danger ? "bg-red-400" : "bg-blue-500") : "bg-gray-200"
                    }`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${f.value ? "translate-x-5" : "translate-x-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-transform">
              Simpan perubahan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}