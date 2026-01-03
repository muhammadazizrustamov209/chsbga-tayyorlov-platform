import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, FileText, Trophy, PlusCircle } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Admin tekshiruvi
  const isAdmin = user.user_metadata?.is_admin === true

  if (!isAdmin) {
    redirect("/")
  }

  // Statistikalarni olish
  const { count: subjectCount } = await supabase.from("subjects").select("*", { count: "exact", head: true })

  const { count: questionCount } = await supabase.from("questions").select("*", { count: "exact", head: true })

  const { count: userCount } = await supabase.from("profiles").select("*", { count: "exact", head: true })

  const { count: resultCount } = await supabase.from("test_results").select("*", { count: "exact", head: true })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Admin Panel
            </h1>
            <p className="text-lg text-gray-600">Platformani boshqarish va nazorat qilish</p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription>Fanlar</CardDescription>
                    <CardTitle className="text-3xl">{subjectCount || 0}</CardTitle>
                  </div>
                  <BookOpen className="h-10 w-10 text-blue-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription>Savollar</CardDescription>
                    <CardTitle className="text-3xl">{questionCount || 0}</CardTitle>
                  </div>
                  <FileText className="h-10 w-10 text-purple-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription>Foydalanuvchilar</CardDescription>
                    <CardTitle className="text-3xl">{userCount || 0}</CardTitle>
                  </div>
                  <Users className="h-10 w-10 text-green-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription>Natijalar</CardDescription>
                    <CardTitle className="text-3xl">{resultCount || 0}</CardTitle>
                  </div>
                  <Trophy className="h-10 w-10 text-amber-600" />
                </div>
              </CardHeader>
            </Card>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">Savollarni boshqarish</CardTitle>
                <CardDescription className="text-base">
                  Yangi savollar qo'shing yoki mavjudlarini tahrirlang
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/savollar">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    Savollarni boshqarish
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">Natijalarni ko'rish</CardTitle>
                <CardDescription className="text-base">
                  Barcha foydalanuvchilarning natijalarini ko'ring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/natijalar">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Trophy className="mr-2 h-5 w-5" />
                    Natijalarni ko'rish
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">Foydalanuvchilar</CardTitle>
                <CardDescription className="text-base">Ro'yxatdan o'tgan foydalanuvchilarni ko'ring</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin/foydalanuvchilar">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Users className="mr-2 h-5 w-5" />
                    Foydalanuvchilar ro'yxati
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">Fanlar</CardTitle>
                <CardDescription className="text-base">Mavjud fanlarni ko'ring</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/fanlar">
                  <Button variant="outline" className="w-full bg-transparent">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Fanlar ro'yxati
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
