"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import api from "@/lib/api"
import { useRouter } from "next/navigation"

type User = {
  name: string
  role: "user" | "owner"
}

type NavbarProps = {
  user?: User | null
}

const userLinks = [
  { href: "/", label: "Cari Arena" },
  { href: "/booking", label: "Booking Saya" },
  { href: "/riwayat", label: "Riwayat" },
]

const ownerLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/booking", label: "Booking Masuk" },
  { href: "/slot", label: "Kelola Slot" },
  { href: "/laporan", label: "Laporan" },
]

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter()
  const pathname = usePathname()

  // Dipisah agar dropdown profil dan menu HP tidak terbuka bersamaan
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const links = user?.role === "owner" ? ownerLinks : userLinks

  const logout = async () => {
    try {
      await api.post('/logout');
      
      document.cookie = "token=; path=/; max-age=0"
      document.cookie = "user=; path=/; max-age=0"

      router.push('/login')
    } catch (error) {
      console.error(error)
    }
  }


  const userCookie = document.cookie
    .split("; ")
    .find(row => row.startsWith("user="))
    ?.split("=")[1]

  const users = userCookie ? JSON.parse(decodeURIComponent(userCookie)) : null

  const initials = users?.name
    ? users.name
      .split(" ")
      .slice(0, 2)
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
    : null

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Logo - Matching Footer Theme */}
        <Link href="/" className="flex items-center gap-2 font-black italic tracking-tight text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-500 text-xs font-black text-slate-950 shadow-[0_0_10px_rgba(132,204,22,0.3)]">
            C
          </span>
          <span className="text-[15px] uppercase">CourtLy</span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-1.5 text-sm font-bold uppercase tracking-wide transition-colors ${isActive
                  ? "bg-slate-800 text-lime-400"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                  }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Notif bell - Sporty Glow */}
              <button
                aria-label="Notifikasi"
                className="relative rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-lime-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {/* Unread dot */}
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-lime-500 shadow-[0_0_8px_rgba(132,204,22,0.8)]" />
              </button>

              {/* Avatar + dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-700 bg-slate-800 text-xs font-black text-lime-400 transition-all hover:border-lime-500 hover:shadow-[0_0_10px_rgba(132,204,22,0.2)]"
                >
                  {initials}
                </button>

                {/* Dropdown Menu - Dark Mode */}
                {profileOpen && (
                  <div className="absolute right-0 top-12 w-56 rounded-xl border border-slate-700 bg-slate-900 py-1 shadow-2xl">
                    <div className="border-b border-slate-800 px-4 py-3">
                      <p className="text-sm font-bold text-white">{users.name}</p>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-widest text-lime-400">{user.role}</p>
                    </div>
                    <div className="py-1">
                      <Link href="/profil" className="block px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white">
                        Profil Saya
                      </Link>
                      <Link href="/pengaturan" className="block px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white">
                        Pengaturan
                      </Link>
                    </div>
                    <div className="border-t border-slate-800 py-1">
                      <button
                        className="block w-full px-4 py-2 text-left text-sm font-bold text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                        onClick={() => {
                          logout()
                          setProfileOpen(false)
                        }}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-md px-4 py-2 text-sm font-bold uppercase tracking-wide text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 sm:block"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-lime-500 px-5 py-2 text-sm font-black uppercase tracking-wider text-slate-950 transition-all hover:bg-lime-400 hover:shadow-[0_0_15px_rgba(132,204,22,0.4)] active:scale-95"
              >
                Daftar
              </Link>
            </>
          )}

          {/* Mobile hamburger */}
          <button
            className="ml-2 rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-lime-400 md:hidden"
            aria-label="Menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-1 pt-3">
            {links.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-bold uppercase tracking-wide transition-colors ${isActive
                    ? "bg-slate-800 text-lime-400"
                    : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
                    }`}
                >
                  {link.label}
                </Link>
              )
            })}

            {/* Show Login on mobile if not authenticated */}
            {!user && (
              <Link
                href="/login"
                className="mt-2 rounded-lg px-4 py-3 text-sm font-bold uppercase tracking-wide text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200"
              >
                Masuk
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}