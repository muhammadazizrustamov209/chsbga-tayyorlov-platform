"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { BookOpen, Home, Trophy, User, LogOut, Menu, X, GraduationCap, BarChart3, Shield } from "lucide-react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState, useEffect } from "react"

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  const navItems = [
    { href: "/", label: "Bosh sahifa", icon: Home },
    { href: "/fanlar", label: "Fanlar", icon: BookOpen },
    { href: "/natijalar", label: "Natijalar", icon: BarChart3 },
    { href: "/reyting", label: "Reyting", icon: Trophy },
    { href: "/qoidalar", label: "Qoidalar", icon: Shield },
  ]

  const isAdmin = user?.user_metadata?.is_admin === true

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-blue-500/30 glass-premium backdrop-blur-2xl shadow-xl shadow-purple-500/10">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 shadow-xl group-hover:shadow-purple-500/50 transition-all duration-300">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              CHSB Test
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={`gap-2 font-bold text-base ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30"
                        : "text-gray-300 hover:text-blue-400 hover:bg-blue-900/20"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
            {isAdmin && (
              <Link href="/admin">
                <Button
                  variant="ghost"
                  className={`gap-2 font-bold text-base ${
                    pathname.startsWith("/admin")
                      ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30"
                      : "text-gray-300 hover:text-purple-400 hover:bg-purple-900/20"
                  }`}
                >
                  <Shield className="h-5 w-5" />
                  Admin
                </Button>
              </Link>
            )}
          </div>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <Link href="/profil">
                  <Button
                    variant="ghost"
                    className="gap-2 font-bold text-gray-300 hover:text-blue-400 hover:bg-blue-900/20"
                  >
                    <User className="h-5 w-5" />
                    Profil
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="gap-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 font-bold"
                >
                  <LogOut className="h-5 w-5" />
                  Chiqish
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" className="font-bold text-gray-300 hover:text-blue-400 hover:bg-blue-900/20">
                    Kirish
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 font-black shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300">
                    Ro'yxatdan o'tish
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-blue-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 space-y-3 border-t border-blue-500/30">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href} onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start gap-2 font-bold text-base ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30"
                        : "text-gray-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
            {isAdmin && (
              <Link href="/admin" onClick={() => setIsMenuOpen(false)}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start gap-2 font-bold text-base ${
                    pathname.startsWith("/admin")
                      ? "bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30"
                      : "text-gray-300"
                  }`}
                >
                  <Shield className="h-5 w-5" />
                  Admin
                </Button>
              </Link>
            )}
            <div className="pt-2 border-t space-y-2">
              {user ? (
                <>
                  <Link href="/profil" onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2 font-bold text-gray-300 hover:text-blue-400 hover:bg-blue-900/20"
                    >
                      <User className="h-5 w-5" />
                      Profil
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setIsMenuOpen(false)
                      handleLogout()
                    }}
                    className="w-full justify-start gap-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 font-bold"
                  >
                    <LogOut className="h-5 w-5" />
                    Chiqish
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      className="w-full font-bold text-gray-300 hover:text-blue-400 hover:bg-blue-900/20"
                    >
                      Kirish
                    </Button>
                  </Link>
                  <Link href="/auth/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 font-black shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300">
                      Ro'yxatdan o'tish
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
