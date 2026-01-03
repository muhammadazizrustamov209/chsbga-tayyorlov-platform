import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Trophy, Medal, Award, TrendingUp } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default async function ReytingPage({ searchParams }: { searchParams: { subject?: string } }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Fanlarni olish
  const { data: subjects } = await supabase.from("subjects").select("*").order("name")

  const selectedSubject = searchParams.subject

  // Reytingni olish
  let query = supabase
    .from("test_results")
    .select("*, profiles(full_name, school, grade)")
    .eq("is_disqualified", false)
    .order("score", { ascending: false })

  if (selectedSubject) {
    query = query.eq("subject_id", selectedSubject)
  }

  const { data: allResults } = await query

  // Har bir foydalanuvchining eng yaxshi natijasini olish
  const userBestScores = new Map<string, any>()

  allResults?.forEach((result) => {
    const existing = userBestScores.get(result.user_id)
    if (!existing || result.score > existing.score) {
      userBestScores.set(result.user_id, result)
    }
  })

  const rankings = Array.from(userBestScores.values())
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return b.correct_answers - a.correct_answers
    })
    .slice(0, 50)

  const currentUserRank = user ? rankings.findIndex((r) => r.user_id === user.id) + 1 : 0

  const getMedalIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-amber-500" />
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />
    if (rank === 3) return <Award className="h-6 w-6 text-amber-700" />
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Reyting
            </h1>
            <p className="text-lg text-gray-600">Eng yaxshi natijalar ko'rsatgan o'quvchilar</p>
          </div>

          {/* Filter */}
          <Card className="border-2">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center gap-4">
                <label className="text-sm font-semibold">Fan bo'yicha filtrlash:</label>
                <Select defaultValue={selectedSubject || "all"}>
                  <SelectTrigger className="w-full md:w-64 h-11">
                    <SelectValue placeholder="Barcha fanlar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">
                      <a href="/reyting">Barcha fanlar</a>
                    </SelectItem>
                    {subjects?.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        <a href={`/reyting?subject=${subject.id}`}>{subject.name}</a>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {currentUserRank > 0 && (
                  <div className="ml-auto flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <span className="text-sm">
                      Sizning o'rningiz: <strong className="text-blue-600">{currentUserRank}</strong>
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Top 3 Podium */}
          {rankings.length >= 3 && (
            <div className="grid grid-cols-3 gap-4 items-end">
              {/* 2nd Place */}
              <Card className="border-2 border-gray-300 mt-8">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-2">
                    <Medal className="h-12 w-12 text-gray-400" />
                  </div>
                  <CardTitle className="text-lg">{rankings[1]?.profiles?.full_name || "Noma'lum"}</CardTitle>
                  <p className="text-3xl font-bold text-gray-600">{rankings[1]?.score}%</p>
                </CardHeader>
              </Card>

              {/* 1st Place */}
              <Card className="border-2 border-amber-400 bg-gradient-to-b from-amber-50 to-white">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-2">
                    <Trophy className="h-16 w-16 text-amber-500" />
                  </div>
                  <CardTitle className="text-xl">{rankings[0]?.profiles?.full_name || "Noma'lum"}</CardTitle>
                  <p className="text-4xl font-bold text-amber-600">{rankings[0]?.score}%</p>
                </CardHeader>
              </Card>

              {/* 3rd Place */}
              <Card className="border-2 border-amber-700 mt-12">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-2">
                    <Award className="h-10 w-10 text-amber-700" />
                  </div>
                  <CardTitle className="text-base">{rankings[2]?.profiles?.full_name || "Noma'lum"}</CardTitle>
                  <p className="text-2xl font-bold text-amber-700">{rankings[2]?.score}%</p>
                </CardHeader>
              </Card>
            </div>
          )}

          {/* Rankings List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">To'liq reyting ({rankings.length})</h2>

            {rankings.map((result, index) => (
              <Card
                key={result.id}
                className={`border-2 transition-all ${
                  user && result.user_id === user.id
                    ? "border-blue-500 bg-blue-50/50 shadow-lg"
                    : index < 3
                      ? "border-amber-300"
                      : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white font-bold text-lg flex-shrink-0">
                      {index < 3 ? getMedalIcon(index + 1) : index + 1}
                    </div>

                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {result.profiles?.full_name || "Noma'lum"}
                        {user && result.user_id === user.id && (
                          <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">Siz</span>
                        )}
                      </CardTitle>
                      <div className="flex gap-4 text-sm text-gray-600 mt-1">
                        {result.profiles?.school && <span>{result.profiles.school}</span>}
                        {result.profiles?.grade && <span>{result.profiles.grade}-sinf</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-blue-600">{result.score}%</p>
                        <p className="text-xs text-gray-600">Ball</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-semibold text-green-600">{result.correct_answers}</p>
                        <p className="text-xs text-gray-600">To'g'ri</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}

            {rankings.length === 0 && (
              <Card className="border-2">
                <CardContent className="p-12 text-center space-y-4">
                  <Trophy className="h-16 w-16 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-lg font-semibold text-gray-600">Hali natijalar yo'q</p>
                    <p className="text-sm text-gray-500 mt-2">Birinchi bo'lib test topshiring va reytingda ko'rining</p>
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
