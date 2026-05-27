"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import api from "@/lib/api"

export default function LoginPage() {
  const route = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const login = async () => {
    if (!email || !password) {
      setErrorMsg("Email dan password wajib diisi!");
      return;
    }

    setIsLoading(true)
    setErrorMsg("")

    try {
      const res = await api.post('/login', { email, password })
      const {token,user} = res.data

      const safeUser = {
        id : user.id,
        name : user.name,
        role : user.role
      }

      if (user && token) {
        document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
        document.cookie = `user=${JSON.stringify(safeUser)}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
        route.push('/')
      }
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.response?.data?.message || "Gagal masuk. Periksa kembali email & password kamu.");
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 font-sans text-slate-200">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-500/5 blur-[100px]"></div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-500/20 bg-lime-500/10 text-2xl font-black text-lime-400 shadow-[0_0_20px_rgba(132,204,22,0.15)]">
            L
          </div>
          <h1 className="text-2xl font-black uppercase italic tracking-tight text-white">
            Masuk CourtLy
          </h1>
          <p className="mt-2 text-xs font-medium tracking-wide text-slate-500">
            SIAP BERKERINGAT? MASUK UNTUK LANJUT
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-500/5 blur-3xl"></div>

          <div className="relative space-y-5">
            {/* Tampilkan Pesan Error jika ada */}
            {errorMsg && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs font-bold text-red-400">
                ⚠️ {errorMsg}
              </div>
            )}

            <div>
              <label className="mb-2 block text-[11px] font-black uppercase tracking-widest text-slate-400">
                Alamat Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // <-- WAJIB ADA
                placeholder="atlet@lapangin.com"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[11px] font-black uppercase tracking-widest text-slate-400">
                  Kata Sandi
                </label>
                <Link href="/lupa-password" className="text-[11px] font-bold text-lime-400 transition-colors hover:text-lime-300">
                  LUPA SANDI?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} // <-- WAJIB ADA
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none transition-all focus:border-lime-500/50 focus:ring-1 focus:ring-lime-500/50"
              />
            </div>

            <button
              onClick={login}
              disabled={isLoading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-lime-500 py-3.5 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_20px_rgba(132,204,22,0.4)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Memproses..." : "Mulai Main"}
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-xs font-medium tracking-wide text-slate-500">
          BELUM PUNYA AKUN?{" "}
          <Link href="/register" className="font-bold text-lime-400 transition-colors hover:text-lime-300 hover:underline">
            DAFTAR SEKARANG
          </Link>
        </p>
      </div>
    </div>
  )
}