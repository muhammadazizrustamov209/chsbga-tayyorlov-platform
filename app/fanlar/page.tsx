import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Brain, Sparkles, Zap } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { redirect } from "next/navigation"

export default async function FanlarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: subjects } = await supabase.from("subjects").select("*").order("name")

  // Har bir fan uchun savollar sonini olish
  const subjectsWithCount = await Promise.all(
    (subjects || []).map(async (subject) => {
      const { count } = await supabase
        .from("questions")
        .select("*", { count: "exact", head: true })
        .eq("subject_id", subject.id)
      return { ...subject, questionCount: count || 0 }
    }),
  )

  return (
    <div className="min-h-screen dark mesh-gradient particles-bg relative">
      <Navbar />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full neon-border glass-premium mb-4 shadow-2xl">
              <Sparkles className="h-6 w-6 text-purple-400" />
              <span className="text-base font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Fanlarni Tanlang
              </span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Fanlarni Tanlang
            </h1>
            <p className="text-2xl text-gray-300 font-semibold">Qaysi fandan test topshirishni xohlaysiz?</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjectsWithCount.map((subject) => (
              <Card
                key={subject.id}
                className="border-0 shadow-2xl card-3d glass-premium hover:shadow-purple-500/40 group overflow-hidden neon-border"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-black text-gray-200 group-hover:text-white transition-colors">
                      {subject.name}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                    {subject.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  <div className="flex items-center gap-3 text-base text-gray-400 font-semibold">
                    <Brain className="h-5 w-5 text-purple-400" />
                    <span>{subject.questionCount} ta savol</span>
                  </div>
                  <Link href={`/test/${subject.id}`}>
                    <Button className="w-full h-12 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 font-black text-base shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 group/btn">
                      <Zap className="mr-2 h-5 w-5 group-hover/btn:rotate-12 transition-transform" />
                      Testni Boshlash
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {subjectsWithCount.length === 0 && (
            <Card className="border-0 glass-premium shadow-2xl neon-border">
              <CardContent className="p-16 text-center">
                <p className="text-2xl text-gray-300 font-semibold">Hozircha fanlar mavjud emas</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
