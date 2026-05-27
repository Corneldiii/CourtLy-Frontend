"use client"

import Link from "next/link"
import { useState } from "react"
import api from "@/lib/api"
import { useRouter } from "next/navigation"


export default function RegisterPage() {
  const route = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState(0)
  const [role, setRole] = useState("")

  const register = async () => {
    try {
      const res = await api.post('/register', { name, email, password, phone, role })

      if (res.data.message === "Success") {
        route.push('/login')
      }
    } catch (error) {
      console.error(error);

    }
  }



  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10 font-sans text-slate-200">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-500/5 blur-[120px]"></div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-500/20 bg-lime-500/10 text-2xl font-black text-lime-400 shadow-[0_0_20px_rgba(132,204,22,0.15)]">
            L
          </div>
          <h1 className="text-2xl font-black uppercase italic tracking-tight text-white">
            Daftar CourtLy
          </h1>
          <p className="mt-2 text-xs font-medium tracking-wide text-slate-500">
            BUAT AKUN GRATIS SEKARANG
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8">
          {/* Subtle inner glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-500/5 blur-3xl"></div>

          <div className="relative space-y-5">
            {/* Role selector */}
            <div>
              <label className="mb-3 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                Pilih Tipe Akun
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "user", label: "Penyewa", desc: "Booking Arena" },
                  { value: "owner", label: "Pemilik", desc: "Kelola Arena" },
                ].map((r) => (
                  <label
                    key={r.value}
                    className="group relative flex cursor-pointer flex-col rounded-xl border-2 border-slate-800 bg-slate-950 p-4 transition-all hover:border-slate-700 has-[:checked]:border-lime-500 has-[:checked]:bg-lime-500/10 has-[:checked]:shadow-[0_0_15px_rgba(132,204,22,0.15)]"
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r.value}
                      defaultChecked={r.value === "user"}
                      onChange={() => setRole(r.value)}
                      className="sr-only"
                    />
                    <span className="text-sm font-black uppercase tracking-wider text-slate-400 transition-colors group-has-[:checked]:text-lime-400">
                      {r.label}
                    </span>
                    <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                      {r.desc}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                Nama Lengkap
              </label>
              <input
                type="text"
                placeholder="NAMA KAMU"
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                Alamat Email
              </label>
              <input
                type="email"
                placeholder="atlet@lapangin.com"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                No. WhatsApp
              </label>
              <input
                type="tel"
                placeholder="08XXXXXXXXXX"
                onChange={(e) => setPhone(parseInt(e.target.value))}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                Kata Sandi
              </label>
              <input
                type="password"
                placeholder="MIN. 8 KARAKTER"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <button
              onClick={() => register()}

              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-lime-500 py-3.5 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95">
              Buat Akun
            </button>

            <p className="mt-4 text-center text-[10px] font-medium tracking-wide text-slate-500">
              DENGAN MENDAFTAR KAMU SETUJU DENGAN{" "}
              <Link href="/syarat" className="font-bold text-lime-400 transition-colors hover:text-lime-300 hover:underline">
                SYARAT & KETENTUAN
              </Link>
              {" "}KAMI.
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-xs font-medium tracking-wide text-slate-500">
          SUDAH PUNYA AKUN?{" "}
          <Link href="/login" className="font-bold text-lime-400 transition-colors hover:text-lime-300 hover:underline">
            MASUK SEKARANG
          </Link>
        </p>
      </div>
    </div>
  )
}