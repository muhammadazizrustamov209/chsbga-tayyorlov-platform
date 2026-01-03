"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { UserPlus, Mail, Lock, User, School, GraduationCap, Sparkles } from "lucide-react"

export default function SignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [school, setSchool] = useState("")
  const [grade, setGrade] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (password !== repeatPassword) {
      setError("Parollar bir xil emas")
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak")
      setIsLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/`,
          data: {
            full_name: fullName,
            school: school || null,
            grade: grade ? Number.parseInt(grade) : null,
          },
        },
      })
      if (error) throw error
      router.push("/auth/success")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Xatolik yuz berdi")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 dark mesh-gradient particles-bg relative">
      <div className="w-full max-w-lg relative z-10 animate-fade-in-up">
        <Card className="border-0 shadow-2xl glass-premium neon-border overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10" />
          <CardHeader className="space-y-4 relative pt-10">
            <div className="flex justify-center mb-4">
              <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 flex items-center justify-center shadow-2xl animate-gradient animate-pulse-glow">
                <UserPlus className="h-10 w-10 text-white animate-float" />
              </div>
            </div>
            <CardTitle className="text-4xl font-black text-center bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent animate-neon-flicker">
              Ro'yxatdan O'tish
            </CardTitle>
            <CardDescription className="text-center text-lg text-gray-300 font-semibold">
              Yangi hisob yaratish
            </CardDescription>
          </CardHeader>
          <CardContent className="relative p-8">
            <form onSubmit={handleSignUp}>
              <div className="flex flex-col gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="fullName" className="text-base font-bold text-gray-300">
                    <User className="h-4 w-4 inline mr-2" />
                    To'liq ism
                  </Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Ism Familiya"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-12 text-base glass border-purple-500/30 focus:border-pink-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                <div className="grid gap-2">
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
                    className="h-12 text-base glass border-purple-500/30 focus:border-pink-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="school" className="text-base font-bold text-gray-300">
                    <School className="h-4 w-4 inline mr-2" />
                    Maktab (ixtiyoriy)
                  </Label>
                  <Input
                    id="school"
                    type="text"
                    placeholder="Maktab nomi"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="h-12 text-base glass border-purple-500/30 focus:border-pink-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="grade" className="text-base font-bold text-gray-300">
                    <GraduationCap className="h-4 w-4 inline mr-2" />
                    Sinf (ixtiyoriy)
                  </Label>
                  <Select value={grade} onValueChange={setGrade}>
                    <SelectTrigger className="h-12 text-base glass border-purple-500/30 text-gray-200">
                      <SelectValue placeholder="Sinfni tanlang" />
                    </SelectTrigger>
                    <SelectContent className="glass border-purple-500/30">
                      {[5, 6, 7, 8, 9, 10, 11].map((g) => (
                        <SelectItem key={g} value={g.toString()} className="text-base">
                          {g}-sinf
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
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
                    className="h-12 text-base glass border-purple-500/30 focus:border-pink-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="repeat-password" className="text-base font-bold text-gray-300">
                    <Lock className="h-4 w-4 inline mr-2" />
                    Parolni takrorlang
                  </Label>
                  <Input
                    id="repeat-password"
                    type="password"
                    required
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    className="h-12 text-base glass border-purple-500/30 focus:border-pink-500 text-gray-200 placeholder:text-gray-500"
                  />
                </div>
                {error && (
                  <div className="bg-red-500/20 text-red-300 text-base p-4 rounded-lg border border-red-500/30 font-semibold">
                    {error}
                  </div>
                )}
                <Button
                  type="submit"
                  className="w-full h-14 text-lg bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:via-pink-500 hover:to-rose-500 font-black shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 transition-all duration-300 animate-gradient hover:scale-105 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Ro'yxatdan o'tish..."
                  ) : (
                    <>
                      <UserPlus className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                      Ro'yxatdan O'tish
                      <Sparkles className="ml-2 h-5 w-5 animate-glow-pulse" />
                    </>
                  )}
                </Button>
              </div>
              <div className="mt-8 text-center text-base">
                <span className="text-gray-400 font-medium">Hisobingiz bormi? </span>
                <Link
                  href="/auth/login"
                  className="font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text hover:from-purple-300 hover:to-pink-300 transition-all"
                >
                  Kirish
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
