import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BookOpen,
  Brain,
  Trophy,
  Clock,
  Shield,
  CheckCircle,
  Sparkles,
  Zap,
  Target,
  Award,
  TrendingUp,
  Users,
  Rocket,
  Star,
} from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: subjects } = await supabase.from("subjects").select("id")
  const subjectCount = subjects?.length || 0

  const { data: questions } = await supabase.from("questions").select("id")
  const questionCount = questions?.length || 0

  return (
    <div className="min-h-screen dark mesh-gradient particles-bg relative">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-40 relative z-10">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full neon-border glass-premium mb-8 shadow-2xl">
            <Star className="h-6 w-6 text-blue-400" />
            <span className="text-base font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Test Platform
            </span>
            <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
          </div>

          <h1 className="text-7xl md:text-9xl font-black text-balance leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl">
              CHSB TEST
            </span>
            <br />
            <span className="text-5xl md:text-7xl bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Platformasi
            </span>
          </h1>

          <p className="text-2xl md:text-3xl text-gray-300 text-pretty max-w-4xl mx-auto leading-relaxed font-semibold">
            Maktab fanlaridan professional tarzda tuzilgan testlarni yechib,
            <span className="text-purple-400 font-black"> bilimingizni oshiring </span>
            va imtihonlarga
            <span className="text-blue-400 font-black"> zamonaviy tayyorgarlik </span>
            ko'ring
          </p>

          <div className="flex flex-wrap gap-6 justify-center pt-8">
            {user ? (
              <Link href="/fanlar">
                <Button
                  size="lg"
                  className="h-20 px-14 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-xl font-black shadow-2xl shadow-purple-500/50 transition-all duration-300 hover:scale-110 group neon-border"
                >
                  <Rocket className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform" />
                  Testni Boshlash
                  <Sparkles className="ml-3 h-6 w-6" />
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="h-20 px-14 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-xl font-black shadow-2xl shadow-purple-500/50 transition-all duration-300 hover:scale-110 group neon-border"
                  >
                    <Zap className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform" />
                    Ro'yxatdan O'tish
                    <Star className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
                <Link href="/qoidalar">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-20 px-14 text-xl font-black border-3 border-purple-500/50 hover:bg-purple-900/30 transition-all duration-300 glass-premium hover:scale-105 hover:border-purple-400 bg-transparent text-gray-200 hover:text-white shadow-xl hover:shadow-purple-500/30"
                  >
                    <Shield className="mr-3 h-6 w-6" />
                    Qoidalar
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <Card className="text-center border-0 shadow-2xl card-3d glass-premium hover:shadow-blue-500/50 group overflow-hidden neon-border">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="relative pt-10">
              <div className="flex justify-center mb-6">
                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-2xl group-hover:shadow-blue-500/70 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
                  <BookOpen className="h-12 w-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-6xl font-black bg-gradient-to-br from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3">
                {subjectCount}
              </CardTitle>
              <CardDescription className="text-xl font-black text-gray-300">Turli Fan</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-0 shadow-2xl card-3d glass-premium hover:shadow-purple-500/50 group overflow-hidden neon-border">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="relative pt-10">
              <div className="flex justify-center mb-6">
                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-2xl group-hover:shadow-purple-500/70 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
                  <Brain className="h-12 w-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-6xl font-black bg-gradient-to-br from-purple-400 to-violet-400 bg-clip-text text-transparent mb-3">
                {questionCount}+
              </CardTitle>
              <CardDescription className="text-xl font-black text-gray-300">Test Savoli</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-0 shadow-2xl card-3d glass-premium hover:shadow-pink-500/50 group overflow-hidden neon-border">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="relative pt-10">
              <div className="flex justify-center mb-6">
                <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-2xl group-hover:shadow-pink-500/70 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
                  <Trophy className="h-12 w-12 text-white" />
                </div>
              </div>
              <CardTitle className="text-6xl font-black bg-gradient-to-br from-pink-400 to-rose-400 bg-clip-text text-transparent mb-3">
                Top
              </CardTitle>
              <CardDescription className="text-xl font-black text-gray-300">Reyting</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full neon-border glass-premium mb-6 shadow-2xl">
              <Target className="h-6 w-6 text-purple-400" />
              <span className="text-base font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Nima Uchun Bizni Tanlaysiz?
              </span>
            </div>
            <h2 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Premium Imkoniyatlar
            </h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-semibold">
              Professional darajadagi testlar va zamonaviy texnologiyalar bilan bilimingizni oshiring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                icon: Clock,
                title: "Vaqt Bilan Cheklangan",
                desc: "Har bir test uchun aniq vaqt. Real imtihon sharoitida mashq qiling va vaqtni professional boshqaring.",
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                icon: Shield,
                title: "Anti-Cheating Himoya",
                desc: "Testdan chiqish, nusxa olish va developer tools ishlatish kabi harakatlar avtomatik nazorat qilinadi.",
                gradient: "from-purple-500 to-violet-600",
              },
              {
                icon: CheckCircle,
                title: "Avtomatik Baholash",
                desc: "Test yakunida darhol natijangizni ko'ring. Ball, foiz va to'g'ri javoblar sonini aniqlang.",
                gradient: "from-green-500 to-emerald-600",
              },
              {
                icon: Trophy,
                title: "Reyting Tizimi",
                desc: "Eng yaxshi natijalarni ko'ring va o'zingizni boshqalar bilan solishtiring. Top reytingda bo'ling!",
                gradient: "from-amber-500 to-orange-600",
              },
              {
                icon: Award,
                title: "Professional Sertifikat",
                desc: "Muvaffaqiyatli test topshirganingizdan keyin professional sertifikat oling.",
                gradient: "from-pink-500 to-rose-600",
              },
              {
                icon: TrendingUp,
                title: "Progress Tracking",
                desc: "O'z rivojlanishingizni kuzating. Statistika va grafik ko'rinishda barcha natijalaringiz.",
                gradient: "from-indigo-500 to-blue-600",
              },
            ].map((feature, i) => (
              <Card
                key={i}
                className="border-0 shadow-2xl card-3d glass-premium hover:shadow-purple-500/40 group overflow-hidden neon-border"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative p-10">
                  <div className="flex items-start gap-6">
                    <div
                      className={`h-20 w-20 rounded-3xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0 shadow-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300`}
                    >
                      <feature.icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-3xl mb-4 font-black text-gray-200 group-hover:text-white transition-colors">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-lg leading-relaxed text-gray-400 font-semibold group-hover:text-gray-300 transition-colors">
                        {feature.desc}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="container mx-auto px-4 py-24 relative z-10">
          <Card className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 border-0 text-white shadow-2xl overflow-hidden relative card-3d neon-border">
            <div className="absolute inset-0">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            </div>
            <CardContent className="p-16 md:p-20 text-center space-y-10 relative z-10">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 mb-6 shadow-2xl neon-border">
                <Sparkles className="h-6 w-6 text-white" />
                <span className="text-lg font-black text-white">Bugun Bepul Boshlang</span>
                <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/70" />
              </div>
              <h2 className="text-6xl md:text-7xl font-black text-white drop-shadow-2xl">Hoziroq Ro'yxatdan O'ting!</h2>
              <p className="text-2xl md:text-3xl text-white/95 max-w-3xl mx-auto leading-relaxed font-bold">
                CHSB testlariga professional tayyorgarlik ko'ring.
                <span className="font-black"> Bepul </span>
                va
                <span className="font-black"> oson</span>.
              </p>
              <div className="flex gap-6 justify-center flex-wrap pt-4">
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="h-20 px-14 text-xl font-black shadow-2xl hover:shadow-white/60 hover:scale-110 transition-all duration-300 bg-white text-purple-600 hover:bg-gray-50 group neon-border"
                  >
                    <Rocket className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform" />
                    Boshlash
                    <Sparkles className="ml-3 h-6 w-6" />
                  </Button>
                </Link>
                <Link href="/qoidalar">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-20 px-14 text-xl font-black border-3 border-white/60 hover:bg-white/20 text-white hover:scale-105 transition-all duration-300 backdrop-blur-sm bg-transparent shadow-xl hover:border-white"
                  >
                    <Users className="mr-3 h-6 w-6" />
                    Ko'proq Ma'lumot
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-blue-500/30 glass-premium mt-24 relative z-10">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <span className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                CHSB Test Platform
              </span>
            </div>
            <p className="text-lg text-gray-400 font-bold">
              © 2025 CHSB Test Platformasi. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex items-center justify-center gap-3 text-base text-gray-500">
              <Star className="h-5 w-5 text-purple-400" />
              <span className="font-semibold">Professional Test Platform</span>
              <Star className="h-5 w-5 text-blue-400" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
