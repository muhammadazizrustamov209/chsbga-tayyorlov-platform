"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { LogIn, Mail, Lock, Sparkles } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/`,
        },
      })
      if (error) throw error
      router.push("/")
      router.refresh()
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Xatolik yuz berdi")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 dark mesh-gradient particles-bg relative">
      <div className="w-full max-w-lg relative z-10">
        <Card className="border-0 shadow-2xl glass-premium neon-border overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
          <CardHeader className="space-y-4 relative pt-10">
            <div className="flex justify-center mb-4">
              <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl">
                <LogIn className="h-10 w-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl font-black text-center bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Kirish
            </CardTitle>
            <CardDescription className="text-center text-lg text-gray-300 font-semibold">
              CHSB Test Platformasiga xush kelibsiz
            </CardDescription>
          </CardHeader>
          <CardContent className="relative p-8">
            <form onSubmit={handleLogin}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email" className="text-base font-bold text-gray-300">
                    <Mail className="h-4 w-4 inline mr-2" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="sizning@email.uz"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 text-base glass border-blue-500/30 focus:border-purple-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password" className="text-base font-bold text-gray-300">
                    <Lock className="h-4 w-4 inline mr-2" />
                    Parol
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 text-base glass border-blue-500/30 focus:border-purple-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                {error && (
                  <div className="bg-red-500/20 text-red-300 text-base p-4 rounded-lg border border-red-500/30 font-semibold">
                    {error}
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 font-black shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Kirish..."
                  ) : (
                    <>
                      <LogIn className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                      Kirish
                      <Sparkles className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
              <div className="mt-8 text-center text-base">
                <span className="text-gray-400 font-medium">Hisobingiz yo'qmi? </span>
                <Link
                  href="/auth/signup"
                  className="font-black text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text hover:from-blue-300 hover:to-purple-300 transition-all"
                >
                  Ro'yxatdan o'tish
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
