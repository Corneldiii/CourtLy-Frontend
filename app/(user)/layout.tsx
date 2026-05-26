// app/(user)/layout.tsx
import Navbar from "@/components/user/Navbar"
import Footer from "@/components/Footer"

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={{ name : "abdul", role : "user"}} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}