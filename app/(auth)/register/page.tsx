"use client"


import Link from "next/link"

export function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white">L</div>
          <h1 className="text-xl font-semibold text-gray-900">Daftar ke Lapangin</h1>
          <p className="mt-1 text-sm text-gray-400">Buat akun gratis sekarang</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
          {/* Role selector */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Daftar sebagai</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "user", label: "Penyewa", desc: "Mau booking lapangan" },
                { value: "owner", label: "Pemilik", desc: "Punya venue / lapangan" },
              ].map((r) => (
                <label key={r.value} className="flex cursor-pointer flex-col rounded-lg border border-gray-200 p-3 hover:border-blue-300 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50">
                  <input type="radio" name="role" value={r.value} defaultChecked={r.value === "user"} className="sr-only" />
                  <span className="text-sm font-medium text-gray-800">{r.label}</span>
                  <span className="text-xs text-gray-400">{r.desc}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Nama lengkap</label>
            <input
              type="text"
              placeholder="Nama kamu"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="kamu@email.com"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">No. WhatsApp</label>
            <input
              type="tel"
              placeholder="08xxxxxxxxxx"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Min. 8 karakter"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700 active:scale-95 transition-transform">
            Buat akun
          </button>

          <p className="text-center text-xs text-gray-400">
            Dengan mendaftar kamu setuju dengan{" "}
            <Link href="/syarat" className="text-blue-600 hover:underline">syarat & ketentuan</Link> kami.
          </p>
        </div>

        <p className="mt-4 text-center text-sm text-gray-400">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-medium text-blue-600 hover:underline">Masuk</Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage