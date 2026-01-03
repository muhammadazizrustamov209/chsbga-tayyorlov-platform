import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { User, Mail, School, GraduationCap, Calendar, Trophy, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function ProfilPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Profil ma'lumotlarini olish
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Statistikalarni olish
  const { data: results } = await supabase.from("test_results").select("*").eq("user_id", user.id)

  const totalTests = results?.length || 0
  const passedTests = results?.filter((r) => !r.is_disqualified && r.score >= 50).length || 0
  const averageScore =
    results && results.length > 0
      ? Math.round(results.filter((r) => !r.is_disqualified).reduce((sum, r) => sum + r.score, 0) / totalTests)
      : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mening profilim
            </h1>
          </div>

          {/* Profile Info */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Shaxsiy ma'lumotlar</CardTitle>
              <CardDescription>Sizning hisob ma'lumotlaringiz</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <User className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">To'liq ism</p>
                    <p className="font-semibold">{profile?.full_name || "Belgilanmagan"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Mail className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold">{user.email}</p>
                  </div>
                </div>

                {profile?.school && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <School className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Maktab</p>
                      <p className="font-semibold">{profile.school}</p>
                    </div>
                  </div>
                )}

                {profile?.grade && (
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Sinf</p>
                      <p className="font-semibold">{profile.grade}-sinf</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Ro'yxatdan o'tgan</p>
                    <p className="font-semibold">{new Date(profile?.created_at || "").toLocaleDateString("uz-UZ")}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Natijalar statistikasi</CardTitle>
              <CardDescription>Sizning umumiy ko'rsatkichlaringiz</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Trophy className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-blue-600">{totalTests}</p>
                  <p className="text-sm text-gray-600 mt-1">Jami testlar</p>
                </div>

                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <Target className="h-10 w-10 text-green-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-green-600">{passedTests}</p>
                  <p className="text-sm text-gray-600 mt-1">O'tgan testlar</p>
                </div>

                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <Trophy className="h-10 w-10 text-purple-600 mx-auto mb-2" />
                  <p className="text-3xl font-bold text-purple-600">{averageScore}%</p>
                  <p className="text-sm text-gray-600 mt-1">O'rtacha ball</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/natijalar">
              <Button className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Trophy className="mr-2 h-5 w-5" />
                Barcha natijalarimni ko'rish
              </Button>
            </Link>
            <Link href="/fanlar">
              <Button variant="outline" className="w-full h-12 bg-transparent">
                <GraduationCap className="mr-2 h-5 w-5" />
                Yangi test topshirish
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
