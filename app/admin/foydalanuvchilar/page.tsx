import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { User } from "lucide-react"

export default async function AdminFoydalanuvchilarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !user.user_metadata?.is_admin) {
    redirect("/")
  }

  const { data: profiles } = await supabase.from("profiles").select("*").order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Foydalanuvchilar
            </h1>
            <p className="text-lg text-gray-600">Ro'yxatdan o'tgan foydalanuvchilar ro'yxati</p>
          </div>

          <div className="grid gap-4">
            {profiles?.map((profile) => (
              <Card key={profile.id} className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{profile.full_name}</CardTitle>
                      <div className="flex gap-4 text-sm text-gray-600 mt-1">
                        {profile.school && <span>Maktab: {profile.school}</span>}
                        {profile.grade && <span>Sinf: {profile.grade}</span>}
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      Ro'yxatdan o'tgan: {new Date(profile.created_at).toLocaleDateString("uz-UZ")}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {!profiles || profiles.length === 0 ? (
            <Card className="border-2">
              <CardContent className="p-12 text-center text-gray-600">
                <p className="text-lg">Foydalanuvchilar topilmadi</p>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
