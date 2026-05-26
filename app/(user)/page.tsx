'use client'

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import api from "@/lib/api"

const SPORT_TYPES = ["Semua", "Futsal", "Badminton", "Basket", "Tenis"]

type Court = {
    name: string
    sport_type: string
    price_per_hour: string
    indoor : number
}

type Venue = {
    id: number
    owner_id: number
    name: string
    address: string
    city: string
    district: string
    mapsLink: string
    courts: Court[]
}



const SAMPLE_VENUES = [
    {
        id: 1,
        name: "GOR Futsal Majapahit",
        sport: "Futsal",
        location: "Semarang Selatan",
        distance: "1.2 km",
        price: 80000,
        slots: 4,
        indoor: true,
    },
    {
        id: 2,
        name: "Hall Badminton Diponegoro",
        sport: "Badminton",
        location: "Tembalang",
        distance: "0.8 km",
        price: 45000,
        slots: 6,
        indoor: true,
    },
    {
        id: 3,
        name: "Arena Basket Simpang Lima",
        sport: "Basket",
        location: "Semarang Tengah",
        distance: "3.1 km",
        price: 120000,
        slots: 2,
        indoor: false,
    },
    {
        id: 4,
        name: "Futsal Arena Banyumanik",
        sport: "Futsal",
        location: "Banyumanik",
        distance: "2.4 km",
        price: 70000,
        slots: 5,
        indoor: true,
    },
    {
        id: 5,
        name: "GOR Tri Lomba Juang",
        sport: "Badminton",
        location: "Semarang Utara",
        distance: "4.0 km",
        price: 50000,
        slots: 8,
        indoor: true,
    },
    {
        id: 6,
        name: "Sport Center Tembalang",
        sport: "Futsal",
        location: "Tembalang",
        distance: "1.5 km",
        price: 90000,
        slots: 1,
        indoor: false,
    },
]

function formatRupiah(n: number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(n)
}

function SportIcon({ sport }: { sport: string }) {
    const icons: Record<string, string> = {
        futsal: "⚽",
        badminton: "🏸",
        basket: "🏀",
        tenis: "🎾",
    }
    return <span aria-hidden="true" className="text-5xl drop-shadow-lg">{icons[sport] ?? "🏟️"}</span>
}

export default function HomePage() {
    const [data, setData] = useState<Venue[]>([])

    useEffect(() => {
        const venue = async () => {
            try {
                const getData = await api.get('/display')
                setData(getData.data)
            } catch (error) {
            }
        }

        venue()
    }, [])

    console.log(data)
    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-200">

            {/* Hero search bar - Dynamic & Aggressive */}
            <section className="relative overflow-hidden border-b border-slate-800 bg-slate-900 px-4 py-10 sm:px-6">
                {/* Decorative background element */}
                <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-lime-500/10 blur-3xl"></div>

                <div className="relative mx-auto max-w-7xl">
                    <h1 className="mb-6 text-2xl font-black uppercase italic tracking-tight text-white md:text-4xl">
                        Cari Arena <span className="text-lime-400">Juaranya</span> Purbalingga
                    </h1>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        {/* Search Input */}
                        <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 backdrop-blur-sm transition-all focus-within:border-lime-400 focus-within:ring-1 focus-within:ring-lime-400">
                            <svg className="h-5 w-5 shrink-0 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Nama tempat atau lokasi..."
                                className="w-full bg-transparent text-sm font-medium text-white placeholder-slate-500 outline-none"
                            />
                        </div>

                        {/* Date Input */}
                        <input
                            type="date"
                            className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-medium text-slate-300 outline-none backdrop-blur-sm transition-all focus:border-lime-400 focus:ring-1 focus:ring-lime-400 sm:w-48 [&::-webkit-calendar-picker-indicator]:invert"
                        />

                        {/* Action Button */}
                        <button className="flex items-center justify-center gap-2 rounded-lg bg-lime-500 px-8 py-3 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95">
                            Gas Cari
                        </button>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
                <div className="flex flex-col gap-8 lg:flex-row">

                    {/* Sidebar filter */}
                    <aside className="w-full shrink-0 lg:w-64">
                        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-lg">

                            <div className="mb-6">
                                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Jenis Olahraga</p>
                                <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-2">
                                    {SPORT_TYPES.map((s) => (
                                        <label key={s} className="group flex cursor-pointer items-center gap-3 rounded-lg border border-transparent px-2 py-2 transition-colors hover:bg-slate-800">
                                            <input type="checkbox" defaultChecked={s === "Semua"} className="h-4 w-4 accent-lime-500" />
                                            <span className="text-sm font-medium text-slate-300 group-hover:text-white">{s}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Harga / Jam</p>
                                <input type="range" min={0} max={200} defaultValue={150} className="w-full accent-lime-500" />
                                <div className="mt-2 flex justify-between text-xs font-medium text-slate-400">
                                    <span>Rp 0</span><span>Rp 150rb</span>
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">Fasilitas</p>
                                {["Parkir Luas", "Toilet Bersih", "Tribun Penonton", "Indoor"].map((f) => (
                                    <label key={f} className="group flex cursor-pointer items-center gap-3 rounded-lg border border-transparent px-2 py-2 transition-colors hover:bg-slate-800">
                                        <input type="checkbox" className="h-4 w-4 accent-lime-500" />
                                        <span className="text-sm font-medium text-slate-300 group-hover:text-white">{f}</span>
                                    </label>
                                ))}
                            </div>

                        </div>
                    </aside>

                    {/* Main content */}
                    <main className="flex-1">
                        {/* Result header */}
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-sm font-medium text-slate-400">
                                <span className="font-black text-lime-400">{SAMPLE_VENUES.length}</span> Arena Siap Tempur
                            </p>
                            <select className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 outline-none focus:border-lime-400">
                                <option>Paling Relevan</option>
                                <option>Terdekat</option>
                                <option>Harga Terendah</option>
                                <option>Slot Terbanyak</option>
                            </select>
                        </div>

                        {/* Grid - Sporty Cards */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {data.map((venue) => (
                                <Link
                                    key={venue.id}
                                    href={`/lapangan/${venue.id}`}
                                    className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 transition-all hover:-translate-y-1 hover:border-lime-500/50 hover:shadow-[0_8px_30px_rgba(132,204,22,0.15)]"
                                >
                                    {/* Image Area (Gradient placeholder for sporty look) */}
                                    <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-700/50 to-transparent"></div>
                                        <SportIcon sport={venue.courts[0].sport_type} />

                                        {venue.courts[0].indoor == 1 ?  (
                                            <span className="absolute top-3 right-3 rounded bg-slate-900/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-400 backdrop-blur-sm">
                                                Indoor
                                            </span>
                                        ) : (
                                            <span className="absolute top-3 right-3 rounded bg-slate-900/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-400 backdrop-blur-sm">
                                                Outdoor
                                            </span>
                                        )
                                        }
                                    </div>

                                    {/* Card Content */}
                                    <div className="flex flex-1 flex-col p-5">
                                        <h2 className="mb-2 text-base font-bold text-white transition-colors group-hover:text-lime-400">
                                            {venue.name}
                                        </h2>

                                        <p className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                                            <svg className="h-3.5 w-3.5 text-slate-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
                                            </svg>
                                            {venue.city} <span className="mx-1 text-slate-600">•</span> {venue.district}
                                        </p>

                                        <div className="mt-auto flex items-end justify-between border-t border-slate-800 pt-4">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Mulai dari</p>
                                                <span className="text-lg font-black tracking-tight text-white">
                                                    {formatRupiah(Math.min(...venue.courts.map(c => Number(c.price_per_hour))))}
                                                </span>
                                                <span className="text-xs font-medium text-slate-500">/jam</span>
                                            </div>

                                            <span className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide ${venue.courts.length > 3
                                                ? "bg-lime-500/10 text-lime-400 border border-lime-500/20"
                                                : venue.courts.length > 0
                                                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                                                }`}>
                                                {venue.courts.length > 0 ? `${venue.courts.length} Slot` : "Penuh"}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}