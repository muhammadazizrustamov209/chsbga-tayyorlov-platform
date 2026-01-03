import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Trophy, CheckCircle, XCircle, Clock, AlertTriangle, TrendingUp } from "lucide-react"

export default async function NatijalarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Foydalanuvchining barcha natijalarini olish
  const { data: results } = await supabase
    .from("test_results")
    .select("*, subjects(name)")
    .eq("user_id", user.id)
    .order("completed_at", { ascending: false })

  // Statistikalarni hisoblash
  const totalTests = results?.length || 0
  const passedTests = results?.filter((r) => !r.is_disqualified && r.score >= 50).length || 0
  const averageScore =
    results && results.length > 0
      ? Math.round(results.filter((r) => !r.is_disqualified).reduce((sum, r) => sum + r.score, 0) / totalTests)
      : 0
  const bestScore = results && results.length > 0 ? Math.max(...results.map((r) => r.score)) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Mening natijalarim
            </h1>
            <p className="text-lg text-gray-600">Topshirgan testlaringiz va ko'rsatkichlaringiz</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Jami testlar</p>
                    <CardTitle className="text-3xl">{totalTests}</CardTitle>
                  </div>
                  <Trophy className="h-10 w-10 text-blue-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">O'tgan testlar</p>
                    <CardTitle className="text-3xl">{passedTests}</CardTitle>
                  </div>
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">O'rtacha ball</p>
                    <CardTitle className="text-3xl">{averageScore}%</CardTitle>
                  </div>
                  <TrendingUp className="h-10 w-10 text-purple-600" />
                </div>
              </CardHeader>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Eng yaxshi</p>
                    <CardTitle className="text-3xl">{bestScore}%</CardTitle>
                  </div>
                  <Trophy className="h-10 w-10 text-amber-600" />
                </div>
              </CardHeader>
            </Card>
          </div>

          {/* Results List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Test natijalari</h2>

            {results && results.length > 0 ? (
              results.map((result) => (
                <Card
                  key={result.id}
                  className={`border-2 ${result.is_disqualified ? "border-red-300 bg-red-50/50" : ""}`}
                >
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div
                          className={`h-12 w-12 rounded-full flex items-center justify-center ${
                            result.is_disqualified
                              ? "bg-red-100"
                              : result.score >= 90
                                ? "bg-green-100"
                                : result.score >= 70
                                  ? "bg-blue-100"
                                  : result.score >= 50
                                    ? "bg-amber-100"
                                    : "bg-gray-100"
                          }`}
                        >
                          {result.is_disqualified ? (
                            <AlertTriangle className="h-6 w-6 text-red-600" />
                          ) : (
                            <Trophy
                              className={`h-6 w-6 ${
                                result.score >= 90
                                  ? "text-green-600"
                                  : result.score >= 70
                                    ? "text-blue-600"
                                    : result.score >= 50
                                      ? "text-amber-600"
                                      : "text-gray-600"
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{result.subjects?.name}</CardTitle>
                          <p className="text-sm text-gray-600">
                            {new Date(result.completed_at).toLocaleDateString("uz-UZ", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>

                      {result.is_disqualified ? (
                        <div className="bg-red-100 border border-red-300 rounded-lg p-4">
                          <p className="text-sm font-semibold text-red-600">Chetlatilgan</p>
                          <p className="text-xs text-red-500 mt-1">{result.disqualification_reason}</p>
                        </div>
                      ) : (
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-3xl font-bold text-blue-600">{result.score}%</p>
                            <p className="text-xs text-gray-600">Ball</p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm">
                                To'g'ri: <strong>{result.correct_answers}</strong>
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <XCircle className="h-4 w-4 text-red-600" />
                              <span className="text-sm">
                                Noto'g'ri: <strong>{result.incorrect_answers}</strong>
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span>{Math.floor(result.time_spent / 60)} daqiqa</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              ))
            ) : (
              <Card className="border-2">
                <CardContent className="p-12 text-center space-y-4">
                  <Trophy className="h-16 w-16 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-lg font-semibold text-gray-600">Hali test topshirmadingiz</p>
                    <p className="text-sm text-gray-500 mt-2">Fanlar sahifasiga o'ting va birinchi testni boshlang</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
