"use client"

import api from "@/lib/api"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useParams } from 'next/navigation';

type Court = {
  court_id: number
  name: string
  sport_type: string
  price_per_hour: string
  price_night: string
  indoor: number
}

type Venue = {
  id: number
  owner_id: number
  name: string
  address: string
  city: string
  district: string
  openTime: string
  closeTime: string
  mapsLink: string
  courts: Court[]
}

type Slot = {
  id: number
  court_id: number
  date: string
  start_time: string
  end_time: string
  status: string
}

const DUMMY_FACILITIES = ["Parkir Luas", "Toilet Bersih", "Kantin", "Ruang Ganti", "WiFi 50Mbps"]

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function getNext7Days() {
  const days = []
  const formatter = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: '2-digit', month: 'short' })

  for (let i = 0; i < 7; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)
    // Anggap belum ada data hari yang full dari API, set false dulu
    const isFull = false

    days.push({
      id: date.toISOString().split('T')[0],
      label: formatter.format(date),
      isFull: isFull,
    })
  }
  return days
}

export default function LapanganDetailPage() {
  const params = useParams();
  const id = params.id;

  const [activeCourt, setActiveCourt] = useState(0)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [selectedSlotID, setSelectedSlotID] = useState(0);
  const [availableDates] = useState(getNext7Days())


  const [detail, setDetail] = useState<Venue[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // STATE BARU KHUSUS UNTUK DATA SLOT
  const [slotsData, setSlotsData] = useState<Slot[]>([])
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)

  // 1. Fetch Venue Detail (Hanya jalan sekali di awal)
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const reslt = await api.get(`display/${id}`)
        setDetail(reslt.data)
      } catch (error) {
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchDetail()
  }, [id])

  const venue = detail[0]
  const court = venue?.courts[activeCourt]

  // 2. Fetch Slots secara dinamis (Jalan tiap kali ganti Tanggal atau ganti Lapangan)
  useEffect(() => {
    // Jangan jalankan kalau venue belum ada atau tanggal belum dipilih
    if (!selectedDate || !court) return;

    const fetchSlots = async () => {
      setIsLoadingSlots(true);
      try {
        // Menggunakan method GET dengan Query Parameter sesuai controller Laravelmu sebelumnya
        const reslt = await api.post('/slots', { 'court_id': court.court_id, 'date': selectedDate });
        setSlotsData(reslt.data);
      } catch (error) {
        console.error("Gagal mengambil data slot:", error);
      } finally {
        setIsLoadingSlots(false);
      }
    }

    fetchSlots();
  }, [selectedDate, activeCourt, court]); // Trigger ini akan menembak API ulang

  useEffect(()=> {
    const reslt = api.get('/bookingCode')
    const code = "FTB-"
  })


  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-lime-400 gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-lime-500 border-t-transparent"></div>
        <p className="font-bold tracking-widest uppercase text-sm animate-pulse">Memuat Arena...</p>
      </div>
    )
  }

  if (!detail || detail.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 gap-2">
        <span className="text-4xl mb-2">🏟️</span>
        <h2 className="text-xl font-bold text-white">Arena Tidak Ditemukan</h2>
        <p className="text-sm">Data GOR tidak tersedia atau salah ID.</p>
        <Link href="/" className="mt-4 text-lime-400 hover:underline">Kembali ke Beranda</Link>
      </div>
    )
  }

  const openFmt = venue.openTime.substring(0, 5).replace(':', '.')
  const closeFmt = venue.closeTime.substring(0, 5).replace(':', '.')

  const isNight = selectedSlot ? parseInt(selectedSlot) >= 18 : false
  const priceDay = parseInt(court.price_per_hour || "0")
  const priceNight = parseInt(court.price_night || "0")
  const currentPrice = isNight ? priceNight : priceDay
  const serviceFee = 2000

  const displayDate = selectedDate
    ? availableDates.find(d => d.id === selectedDate)?.label
    : "-"

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">

      {/* Breadcrumb */}
      <div className="border-b border-slate-800 bg-slate-950 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Link href="/" className="transition-colors hover:text-lime-400">Beranda</Link>
          <span>/</span>
          <span className="text-lime-400">{venue.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">

          {/* Left Side: info + slots */}
          <div className="space-y-6 lg:col-span-2">

            {/* Venue Header */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-500/10 blur-3xl"></div>

              <div className="relative flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div>
                  <h1 className="text-2xl font-black uppercase italic tracking-tight text-white md:text-3xl">
                    {venue.name}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-400">
                    <svg className="h-4 w-4 text-lime-400 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span>{venue.address}, {venue.district}, {venue.city}</span>
                  </p>
                  <p className="mt-2 text-sm font-bold text-lime-400">
                    Operasional: {openFmt} – {closeFmt} WIB
                  </p>
                </div>
                <Link href={venue.mapsLink} target="_blank" className="shrink-0 rounded bg-lime-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-lime-400 border border-lime-500/20 shadow-[0_0_15px_rgba(132,204,22,0.15)] hover:bg-lime-500/20 transition">
                  📍 Buka Maps
                </Link>
              </div>

              {/* Facilities Tags */}
              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-slate-800/60 pt-6">
                {DUMMY_FACILITIES.map((f) => (
                  <span key={f} className="rounded-md border border-slate-700 bg-slate-800/50 px-3 py-1.5 text-xs font-bold tracking-wide text-slate-300">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Selection Area */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">

              <h2 className="mb-4 text-sm font-black uppercase tracking-widest text-slate-400">Pilih Area Pertandingan</h2>

              {/* Court Tabs */}
              <div className="mb-6 flex flex-wrap gap-3">
                {venue.courts.map((c, i) => (
                  <button
                    key={c.court_id}
                    onClick={() => {
                      setActiveCourt(i);
                      setSelectedSlot(null);
                    }}
                    className={`relative overflow-hidden rounded-lg border-2 px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-all ${activeCourt === i
                      ? "border-lime-500 bg-lime-500/10 text-lime-400 shadow-[0_0_15px_rgba(132,204,22,0.15)]"
                      : "border-slate-800 bg-transparent text-slate-500 hover:border-slate-700 hover:text-slate-300"
                      }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="mb-8 flex flex-wrap gap-2">
                {[court.sport_type, court.indoor ? "Indoor Arena" : "Outdoor Arena"].map((tag) => (
                  <span key={tag} className="flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-bold text-slate-400 border border-slate-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime-500"></span>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Date Selection */}
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Pilih Tanggal Main</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">Tersedia untuk 7 hari ke depan.</p>
                </div>
              </div>

              <div className="mb-8 flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                {availableDates.map((d) => (
                  <button
                    key={d.id}
                    disabled={d.isFull}
                    onClick={() => {
                      setSelectedDate(d.id === selectedDate ? null : d.id)
                      setSelectedSlot(null)
                    }}
                    className={`relative flex min-w-[90px] flex-col items-center justify-center gap-1 rounded-lg border-2 p-3 transition-all ${d.isFull
                      ? "cursor-not-allowed border-transparent bg-slate-950/50 text-slate-700/50"
                      : selectedDate === d.id
                        ? "border-lime-500 bg-lime-500 text-slate-950 shadow-[0_0_20px_rgba(132,204,22,0.4)]"
                        : "border-slate-700 bg-slate-800 text-slate-300 hover:border-lime-500/50 hover:bg-slate-700"
                      }`}
                  >
                    {d.isFull && (
                      <span className="absolute inset-0 block h-full w-full opacity-30 bg-[linear-gradient(to_top_right,transparent_45%,#ef4444_50%,transparent_55%)]"></span>
                    )}
                    <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">{d.label.split(',')[0]}</span>
                    <span className="text-sm font-black">{d.label.split(',')[1]}</span>
                  </button>
                ))}
              </div>

              {/* Slot Schedule Section */}
              {selectedDate ? (
                <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-t border-slate-800/60 pt-6">
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Jadwal Slot</h3>
                      <p className="mt-1 text-xs font-medium text-slate-500">Pilih waktu untuk melihat tarif.</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wide text-slate-500 border border-slate-800 bg-slate-950 rounded-lg px-3 py-2">
                      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-800 border border-slate-600"></span>Kosong</span>
                      <span className="flex items-center gap-1.5 text-lime-400"><span className="h-2.5 w-2.5 rounded-full bg-lime-500 shadow-[0_0_8px_rgba(132,204,22,0.8)]"></span>Pilihanmu</span>
                      <span className="flex items-center gap-1.5 text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-red-500/20 border border-red-500/30"></span>Penuh</span>
                    </div>
                  </div>

                  {/* Kondisi Loading Slot dari API */}
                  {isLoadingSlots ? (
                    <div className="flex h-32 items-center justify-center">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-lime-500 border-t-transparent"></div>
                    </div>
                  ) : slotsData.length > 0 ? (
                    <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-5 xl:grid-cols-6">
                      {slotsData.map((slot) => {
                        // Memotong "09:00:00" menjadi "09.00" sesuai desain UI kamu
                        const uiTime = slot.start_time.substring(0, 5).replace(':', '.');

                        return (
                          <button
                            key={slot.id}
                            disabled={slot.status === "booked"}
                            onClick={() => {
                              setSelectedSlot(uiTime === selectedSlot ? null : uiTime)
                               setSelectedSlotID(slot.id)
                            }}
                            className={`relative flex h-12 items-center justify-center rounded-lg border-2 text-[13px] font-black transition-all ${slot.status === "booked"
                              ? "cursor-not-allowed border-transparent bg-slate-950/50 text-slate-700/50"
                              : selectedSlot === uiTime
                                ? "border-lime-500 bg-lime-500 text-slate-950 shadow-[0_0_20px_rgba(132,204,22,0.4)]"
                                : "border-slate-700 bg-slate-800 text-slate-300 hover:border-lime-500/50 hover:bg-slate-700"
                              }`}
                          >
                            {slot.status === "booked" && (
                              <span className="absolute inset-0 block h-full w-full opacity-30 bg-[linear-gradient(to_top_right,transparent_45%,#ef4444_50%,transparent_55%)]"></span>
                            )}
                            {uiTime}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-6 text-center text-slate-400">
                      Tidak ada jadwal slot yang tersedia pada tanggal ini.
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center opacity-70 border-t border-slate-800/60 mt-6 pt-10">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-slate-700 bg-slate-950">
                    <span className="text-2xl drop-shadow-lg">📅</span>
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-300">Tentukan Tanggal Dulu</h3>
                  <p className="mt-2 text-xs font-medium text-slate-500 px-4">Pilih tanggal main di atas untuk melihat slot waktu yang tersedia.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">

              <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 text-center">
                <h2 className="text-base font-black uppercase italic tracking-tight text-white">Tiket Pertandingan</h2>
              </div>

              <div className="p-6">
                {selectedSlot && selectedDate ? (
                  <>
                    <div className="mb-6 space-y-4 text-sm">
                      {[
                        ["Arena", venue.name],
                        ["Lapangan", court.name],
                        ["Tanggal", displayDate],
                        ["Waktu", `${selectedSlot} – ${String(parseInt(selectedSlot) + 1).padStart(2, "0")}.00 WIB`],
                        ["Sesi", isNight ? "Malam (Lampu Menyala)" : "Siang"],
                      ].map(([label, val]) => (
                        <div key={label} className="flex justify-between gap-4">
                          <span className="font-medium text-slate-500">{label}</span>
                          <span className="font-bold text-white text-right">{val}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t-2 border-dashed border-slate-700 pt-6 space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-500">Sewa Lapangan</span>
                        <span className="font-bold text-slate-300">{formatRupiah(currentPrice)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-slate-500">Biaya Aplikasi</span>
                        <span className="font-bold text-slate-300">{formatRupiah(serviceFee)}</span>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-lg bg-lime-500/10 p-3 border border-lime-500/20">
                        <span className="font-black uppercase tracking-wide text-lime-400">Total</span>
                        <span className="text-xl font-black tracking-tight text-lime-400">{formatRupiah(currentPrice + serviceFee)}</span>
                      </div>
                    </div>

                    <Link
                      href={`/checkout?date=${selectedDate}&time=${selectedSlot}&court=${court.court_id}`}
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
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-300">Belum Lengkap</h3>
                    <p className="mt-2 text-xs font-medium text-slate-500 px-4">Pilih tanggal dan slot waktu untuk melihat rincian biaya.</p>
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