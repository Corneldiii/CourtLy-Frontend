"use client"

import api from "@/lib/api"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

// Tambahin script Midtrans Snap di app/layout.tsx:
// <Script src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY} strategy="beforeInteractive" />

declare global {
  interface Window {
    snap: {
      pay: (token: string, options?: {
        onSuccess?: (result: unknown) => void
        onPending?: (result: unknown) => void
        onError?: (result: unknown) => void
        onClose?: () => void
      }) => void
    }
  }
}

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
  name: string
  address: string
  city: string
  district: string
  openTime: string
  closeTime: string
  courts: Court[]
}

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(n)
}

export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const date = searchParams.get("date")     // "2025-05-26"
  const time = searchParams.get("time")     // "11.00"
  const courtId = searchParams.get("court")    // "1"

  const [venue, setVenue] = useState<Venue | null>(null)
  const [court, setCourt] = useState<Court | null>(null)
  const [slotId, setSlotId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isBooking, setIsBooking] = useState(false)
  const [bookingCode, setBookingCode] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Hitung harga
  const isNight = time ? parseInt(time) >= 18 : false
  const priceRaw = isNight ? parseInt(court?.price_night ?? "0") : parseInt(court?.price_per_hour ?? "0")
  const serviceFee = 2000
  const totalPrice = priceRaw + serviceFee

  // Format tanggal tampilan
  const displayDate = date
    ? new Date(date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "-"

  // Format waktu tampilan
  const endTime = time ? `${String(parseInt(time) + 1).padStart(2, "0")}.00` : "-"

  useEffect(() => {
    if (!courtId || !date || !time) {
      setError("Parameter tidak lengkap. Silakan pilih ulang dari halaman lapangan.")
      setIsLoading(false)
      return
    }

    const fetchData = async () => {
      try {
        // 1. Fetch venue by court_id
        const venueRes = await api.get(`/court/${courtId}/venue`)
        setVenue(venueRes.data.venue)
        setCourt(venueRes.data.court)

        // 2. Fetch slot_id berdasarkan court + date + time
        const timeFormatted = time.replace(".", ":") + ":00" // "11.00" → "11:00:00"
        const slotRes = await api.get(`/slot/find`, {
          params: { court_id: courtId, date, start_time: timeFormatted }
        })
        setSlotId(slotRes.data.id)
      } catch (err) {
        setError("Gagal memuat data. Slot mungkin sudah tidak tersedia.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [courtId, date, time])

  async function handleBooking() {
    if (!slotId || !court) return
    setIsBooking(true)
    setError(null)

    try {
      const res = await api.post("/booking/store", {
        slot_id: slotId,
        total_price: priceRaw,
      })

      const { booking_code, snap_token } = res.data
      setBookingCode(booking_code)

      // Tunggu snap ready dulu
      const waitForSnap = () => new Promise<void>((resolve, reject) => {
        let tries = 0
        const interval = setInterval(() => {
          if (window.snap) {
            clearInterval(interval)
            resolve()
          }
          if (tries++ > 20) { // timeout 10 detik
            clearInterval(interval)
            reject(new Error("Midtrans gagal dimuat."))
          }
        }, 500)
      })

      await waitForSnap()

      window.snap.pay(snap_token, {
        onSuccess: (result) => {
          router.push(`/booking/${booking_code}?status=success`)
        },
        onPending: () => {
          router.push(`/booking/${booking_code}?status=pending`)
        },
        onError: () => {
          setError("Pembayaran gagal. Silakan coba lagi.")
          setIsBooking(false)
        },
        onClose: () => {
          setIsBooking(false)
        },
      })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Terjadi kesalahan."
      setError(msg)
      setIsBooking(false)
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-lime-400">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-lime-500 border-t-transparent"></div>
        <p className="animate-pulse text-sm font-bold uppercase tracking-widest">Memuat checkout...</p>
      </div>
    )
  }

  // Error / param tidak lengkap
  if (error && !venue) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-950 text-slate-400">
        <span className="mb-2 text-4xl">⚠️</span>
        <h2 className="text-xl font-bold text-white">Oops!</h2>
        <p className="text-sm">{error}</p>
        <Link href="/" className="mt-4 text-lime-400 hover:underline">Kembali ke Beranda</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">

      {/* Breadcrumb */}
      <div className="border-b border-slate-800 bg-slate-950 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Link href="/" className="transition-colors hover:text-lime-400">Beranda</Link>
          <span>/</span>
          <span className="transition-colors hover:text-lime-400 cursor-pointer" onClick={() => router.back()}>
            {venue?.name}
          </span>
          <span>/</span>
          <span className="text-lime-400">Checkout</span>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="mb-8 text-2xl font-black uppercase italic tracking-tight text-white">
          Konfirmasi <span className="text-lime-400">Booking</span>
        </h1>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">

          {/* Left: Detail booking */}
          <div className="space-y-4 lg:col-span-3">

            {/* Info venue */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="mb-4 text-xs font-black uppercase tracking-widest text-slate-400">Detail Arena</p>
              <div className="space-y-3 text-sm">
                {[
                  ["Arena", venue?.name ?? "-"],
                  ["Lapangan", court?.name ?? "-"],
                  ["Lokasi", `${venue?.district}, ${venue?.city}`],
                  ["Tanggal", displayDate],
                  ["Waktu", `${time} – ${endTime} WIB`],
                  ["Sesi", isNight ? "Malam (Lampu Menyala)" : "Siang"],
                  ["Tipe", court?.sport_type ?? "-"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="font-medium text-slate-500">{label}</span>
                    <span className="text-right font-bold text-white">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metode pembayaran info */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="mb-4 text-xs font-black uppercase tracking-widest text-slate-400">Metode Pembayaran</p>
              <div className="flex flex-wrap gap-3">
                {["Transfer BCA", "Transfer BNI", "Transfer BRI", "Transfer Mandiri", "QRIS"].map((m) => (
                  <span key={m} className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-300">
                    {m}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Pilih metode pembayaran setelah klik tombol Bayar Sekarang.
              </p>
            </div>

            {/* Syarat */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="mb-3 text-xs font-black uppercase tracking-widest text-slate-400">Ketentuan Booking</p>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-lime-400">✓</span>
                  Booking dikonfirmasi otomatis setelah pembayaran berhasil.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-lime-400">✓</span>
                  Pembayaran harus selesai sebelum slot dipilih orang lain.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-red-400">✕</span>
                  Booking yang sudah dikonfirmasi tidak dapat dibatalkan.
                </li>
              </ul>
            </div>
          </div>

          {/* Right: Ringkasan harga */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

              <div className="border-b border-slate-800 bg-slate-950 px-5 py-4 text-center">
                <h2 className="text-sm font-black uppercase italic tracking-tight text-white">Ringkasan Biaya</h2>
              </div>

              <div className="p-5">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Sewa lapangan</span>
                    <span className="font-bold text-slate-200">{formatRupiah(priceRaw)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Biaya aplikasi</span>
                    <span className="font-bold text-slate-200">{formatRupiah(serviceFee)}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg border border-lime-500/20 bg-lime-500/10 p-3">
                  <span className="font-black uppercase tracking-wide text-lime-400">Total</span>
                  <span className="text-xl font-black text-lime-400">{formatRupiah(totalPrice)}</span>
                </div>

                {/* Error message */}
                {error && (
                  <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-400">
                    {error}
                  </div>
                )}

                {/* CTA Button */}
                <button
                  onClick={handleBooking}
                  disabled={isBooking || !slotId}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-lime-500 py-3.5 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isBooking ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent"></div>
                      Memproses...
                    </>
                  ) : (
                    "Bayar Sekarang"
                  )}
                </button>

                <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Aman · Terenkripsi · Midtrans
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}