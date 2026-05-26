"use client"

// =====================
// LOGIN PAGE
// app/(auth)/login/page.tsx
// =====================

import Link from "next/link"

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">L</div>
          <h1 className="text-xl font-semibold text-gray-900">Masuk ke Lapangin</h1>
          <p className="mt-1 text-sm text-gray-400">Masukkan email dan password kamu</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="kamu@email.com"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <Link href="/lupa-password" className="text-xs text-blue-600 hover:underline">Lupa password?</Link>
            </div>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <button className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-transform">
            Masuk
          </button>
        </div>

        <p className="mt-4 text-center text-sm text-gray-400">
          Belum punya akun?{" "}
          <Link href="/register" className="font-medium text-blue-600 hover:underline">Daftar sekarang</Link>
        </p>
      </div>
    </div>
  )
}


export default LoginPage