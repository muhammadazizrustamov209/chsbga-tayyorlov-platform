import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Trophy, CheckCircle, XCircle, AlertTriangle } from "lucide-react"

export default async function AdminNatijalarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !user.user_metadata?.is_admin) {
    redirect("/")
  }

  const { data: results } = await supabase
    .from("test_results")
    .select("*, profiles(full_name), subjects(name)")
    .order("completed_at", { ascending: false })
    .limit(50)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Test natijalari
            </h1>
            <p className="text-lg text-gray-600">Barcha foydalanuvchilarning oxirgi 50 ta natijasi</p>
          </div>

          <div className="grid gap-4">
            {results?.map((result) => (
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
                            : result.score >= 70
                              ? "bg-green-100"
                              : result.score >= 50
                                ? "bg-blue-100"
                                : "bg-amber-100"
                        }`}
                      >
                        {result.is_disqualified ? (
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        ) : (
                          <Trophy
                            className={`h-6 w-6 ${
                              result.score >= 70
                                ? "text-green-600"
                                : result.score >= 50
                                  ? "text-blue-600"
                                  : "text-amber-600"
                            }`}
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{result.profiles?.full_name || "Noma'lum"}</CardTitle>
                        <p className="text-sm text-gray-600">{result.subjects?.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      {result.is_disqualified ? (
                        <div className="text-center">
                          <p className="text-sm text-red-600 font-semibold">Chetlatilgan</p>
                          <p className="text-xs text-red-500">{result.disqualification_reason}</p>
                        </div>
                      ) : (
                        <>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">{result.score}%</p>
                            <p className="text-xs text-gray-600">Ball</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span className="text-sm font-semibold">{result.correct_answers}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <XCircle className="h-4 w-4 text-red-600" />
                              <span className="text-sm font-semibold">{result.incorrect_answers}</span>
                            </div>
                          </div>
                        </>
                      )}
                      <div className="text-xs text-gray-500">
                        {new Date(result.completed_at).toLocaleDateString("uz-UZ")}
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {!results || results.length === 0 ? (
            <Card className="border-2">
              <CardContent className="p-12 text-center text-gray-600">
                <p className="text-lg">Natijalar topilmadi</p>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
