"use client"

import Link from "next/link"
import { useState } from "react"

const VENUE = {
  id: 1,
  name: "GOR Futsal Majapahit",
  address: "Jl. Majapahit No.12, Semarang Selatan",
  openTime: "07.00",
  closeTime: "22.00",
  courts: [
    { id: 1, name: "Lapangan A", sport: "Futsal", surface: "Rumput sintetis", indoor: true, priceDay: 80000, priceNight: 110000 },
    { id: 2, name: "Lapangan B", sport: "Futsal", surface: "Vinyl", indoor: true, priceDay: 75000, priceNight: 100000 },
    { id: 3, name: "Lapangan C", sport: "Futsal", surface: "Rumput sintetis", indoor: false, priceDay: 65000, priceNight: 90000 },
  ],
  facilities: ["Parkir Luas", "Toilet Bersih", "Kantin", "Ruang Ganti", "WiFi 50Mbps"],
}

const SLOTS = [
  { time: "07.00", status: "booked" },
  { time: "08.00", status: "booked" },
  { time: "09.00", status: "open" },
  { time: "10.00", status: "open" },
  { time: "11.00", status: "open" },
  { time: "12.00", status: "open" },
  { time: "13.00", status: "booked" },
  { time: "14.00", status: "booked" },
  { time: "15.00", status: "open" },
  { time: "16.00", status: "open" },
  { time: "17.00", status: "open" },
  { time: "18.00", status: "booked" },
  { time: "19.00", status: "open" },
  { time: "20.00", status: "open" },
  { time: "21.00", status: "booked" },
]

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

export default function LapanganDetailPage() {
  const [activeCourt, setActiveCourt] = useState(0)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const court = VENUE.courts[activeCourt]
  
  // Logic malam
  const isNight = selectedSlot ? parseInt(selectedSlot) >= 18 : false
  const price = isNight ? court.priceNight : court.priceDay
  const serviceFee = 2000

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      
      {/* Breadcrumb - Dark */}
      <div className="border-b border-slate-800 bg-slate-950 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Link href="/" className="transition-colors hover:text-lime-400">Beranda</Link>
          <span>/</span>
          <span className="text-lime-400">{VENUE.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">

          {/* Left Side: info + slots */}
          <div className="space-y-6 lg:col-span-2">

            {/* Venue Header - Sporty */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
              {/* Background Accent */}
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-500/10 blur-3xl"></div>
              
              <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div>
                  <h1 className="text-2xl font-black uppercase italic tracking-tight text-white md:text-3xl">
                    {VENUE.name}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-400">
                    <svg className="h-4 w-4 text-lime-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    {VENUE.address}
                  </p>
                  <p className="mt-2 text-sm font-bold text-lime-400">
                    Operasional: {VENUE.openTime} – {VENUE.closeTime} WIB
                  </p>
                </div>
                <span className="shrink-0 rounded bg-lime-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-lime-400 border border-lime-500/20 shadow-[0_0_15px_rgba(132,204,22,0.15)]">
                  Buka
                </span>
              </div>

              {/* Facilities Tags */}
              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-slate-800/60 pt-6">
                {VENUE.facilities.map((f) => (
                  <span key={f} className="rounded-md border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs font-bold tracking-wide text-slate-300">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Court Selection & Slots */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
              
              <h2 className="mb-4 text-sm font-black uppercase tracking-widest text-slate-400">Pilih Area Pertandingan</h2>
              
              {/* Court Tabs - Pill Style */}
              <div className="mb-6 flex flex-wrap gap-3">
                {VENUE.courts.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => { setActiveCourt(i); setSelectedSlot(null) }}
                    className={`relative overflow-hidden rounded-lg border-2 px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-all ${
                      activeCourt === i
                        ? "border-lime-500 bg-lime-500/10 text-lime-400 shadow-[0_0_15px_rgba(132,204,22,0.15)]"
                        : "border-slate-800 bg-transparent text-slate-500 hover:border-slate-700 hover:text-slate-300"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              {/* Specific Court Info */}
              <div className="mb-8 flex flex-wrap gap-2">
                {[court.sport, court.surface, court.indoor ? "Indoor Arena" : "Outdoor Arena"].map((tag) => (
                  <span key={tag} className="flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-slate-400 border border-slate-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-500"></span>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Slot Header */}
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Jadwal Slot</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">Pilih waktu untuk melihat tarif.</p>
                </div>
                
                {/* Legend */}
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wide text-slate-500 border border-slate-800 bg-slate-950 rounded-lg px-3 py-2">
                  <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-800 border border-slate-600"></span>Kosong</span>
                  <span className="flex items-center gap-1.5 text-lime-400"><span className="h-2.5 w-2.5 rounded-full bg-lime-500 shadow-[0_0_8px_rgba(132,204,22,0.8)]"></span>Pilihanmu</span>
                  <span className="flex items-center gap-1.5 text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-red-500/20 border border-red-500/30"></span>Penuh</span>
                </div>
              </div>
              
              {/* Slot Grid */}
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-5 xl:grid-cols-6">
                {SLOTS.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={slot.status === "booked"}
                    onClick={() => setSelectedSlot(slot.time === selectedSlot ? null : slot.time)}
                    className={`relative flex h-12 items-center justify-center rounded-lg border-2 text-[13px] font-black transition-all ${
                      slot.status === "booked"
                        ? "cursor-not-allowed border-transparent bg-slate-950/50 text-slate-700/50"
                        : selectedSlot === slot.time
                        ? "border-lime-500 bg-lime-500 text-slate-950 shadow-[0_0_20px_rgba(132,204,22,0.4)]"
                        : "border-slate-700 bg-slate-800 text-slate-300 hover:border-lime-500/50 hover:bg-slate-700"
                    }`}
                  >
                    {slot.status === "booked" && (
                       <span className="absolute inset-0 block h-full w-full opacity-30 bg-[linear-gradient(to_top_right,transparent_45%,#ef4444_50%,transparent_55%)]"></span>
                    )}
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Booking Summary (Sticky Struk) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
              
              <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 text-center">
                <h2 className="text-base font-black uppercase italic tracking-tight text-white">Tiket Pertandingan</h2>
              </div>

              <div className="p-6">
                {selectedSlot ? (
                  <>
                    <div className="mb-6 space-y-4 text-sm">
                      {[
                        ["Arena", VENUE.name],
                        ["Lapangan", court.name],
                        ["Waktu", `${selectedSlot} – ${String(parseInt(selectedSlot) + 1).padStart(2,"0")}.00 WIB`],
                        ["Sesi", isNight ? "Malam (Lampu Menyala)" : "Siang"],
                      ].map(([label, val]) => (
                        <div key={label} className="flex justify-between gap-4">
                          <span className="font-medium text-slate-500">{label}</span>
                          <span className="font-bold text-white text-right">{val}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Pembatas ala struk putus-putus */}
                    <div className="border-t-2 border-dashed border-slate-700 pt-6 space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-500">Sewa Lapangan</span>
                        <span className="font-bold text-slate-300">{formatRupiah(price)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-500">Biaya Aplikasi</span>
                        <span className="font-bold text-slate-300">{formatRupiah(serviceFee)}</span>
                      </div>
                      
                      <div className="mt-4 flex items-center justify-between rounded-lg bg-lime-500/10 p-3 border border-lime-500/20">
                        <span className="font-black uppercase tracking-wide text-lime-400">Total</span>
                        <span className="text-xl font-black tracking-tight text-lime-400">{formatRupiah(price + serviceFee)}</span>
                      </div>
                    </div>

                    <Link
                      href="/checkout"
                      className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-lime-500 py-3.5 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95"
                    >
                      Pesan Sekarang
                    </Link>
                    <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Menerima QRIS & Transfer Bank
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center opacity-70">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-slate-700 bg-slate-950">
                      <span className="text-2xl drop-shadow-lg">⏱️</span>
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-300">Pilih Waktu Main</h3>
                    <p className="mt-2 text-xs font-medium text-slate-500 px-4">Klik salah satu slot jam yang tersedia untuk melihat rincian biaya tiket.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}