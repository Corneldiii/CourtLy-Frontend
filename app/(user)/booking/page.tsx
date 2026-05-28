"use client"

import api from "@/lib/api"
import Link from "next/link"
import { useEffect, useState } from "react"

type Booking = {
  id: number
  booking_code: string
  status: string
  total_price: number 
  service_fee: number
  created_at: string
  slot: {
    date: string
    start_time: string
    end_time: string
  }
  court: {
    name: string
    sport_type: string
  }
  venue: {
    id: number
    name: string
    city: string
  }
  payment: {
    method: string
    bank: string | null
    status: string
    paid_at: string | null
  }
}

const STATUS_MAP: Record<string, { label: string; className: string }> = {
  confirmed: { label: "Siap Tempur",  className: "bg-lime-500/10 text-lime-400 border border-lime-500/20" },
  pending:   { label: "Menunggu",     className: "bg-amber-500/10 text-amber-400 border border-amber-500/20" },
  cancelled: { label: "Batal",        className: "bg-red-500/10 text-red-400 border border-red-500/20" },
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  })
}

function formatTime(timeStr: string) {
  return timeStr.substring(0, 5).replace(":", ".")
}

export default function BookingPage() {
  const [bookings, setBookings]   = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError]         = useState<string | null>(null)

  console.log(bookings)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/booking/my")
        setBookings(res.data)
      } catch (err) {
        setError("Gagal memuat data booking.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchBookings()
  }, [])

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-lime-400">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-lime-500 border-t-transparent"></div>
        <p className="animate-pulse text-sm font-bold uppercase tracking-widest">Memuat arena...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-950 text-slate-400">
        <span className="mb-2 text-4xl">⚠️</span>
        <p className="text-sm">{error}</p>
        <Link href="/" className="mt-2 text-lime-400 hover:underline">Kembali ke Beranda</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">

        {/* Header */}
        <div className="mb-8 border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-black uppercase italic tracking-tight text-white md:text-3xl">
            Arena <span className="text-lime-400">Pilihanmu</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-400">
            Daftar jadwal pertandingan dan booking lapangamu.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 px-6 py-20 text-center shadow-lg">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/50 to-transparent"></div>
            <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-700 bg-slate-800">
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
          <div className="space-y-4">
            {bookings.map((b) => {
              const s        = STATUS_MAP[b.status] ?? STATUS_MAP.pending
              const startFmt = formatTime(b.slot.start_time)
              const endFmt   = formatTime(b.slot.end_time)

              return (
                <Link
                  key={b.booking_code}
                  href={`/booking/${b.booking_code}`}
                  className="group flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition-all hover:-translate-y-1 hover:border-lime-500/50 hover:shadow-[0_8px_30px_rgba(132,204,22,0.15)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <span className="text-base font-bold text-white transition-colors group-hover:text-lime-400">
                        {b.venue.name}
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
                        {formatDate(b.slot.date)}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="flex items-center gap-1.5">
                        <svg className="h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {startFmt} – {endFmt}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span>{b.court.name}</span>
                      <span className="text-slate-600">•</span>
                      <span className="capitalize">{b.court.sport_type}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <span className="text-lg font-black tracking-tight text-white transition-colors group-hover:text-lime-400">
                      {formatRupiah(Number(b.total_price) + Number(b.service_fee))}
                    </span>
                    <span className="text-[11px] font-bold tracking-widest text-slate-500">
                      {b.booking_code}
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