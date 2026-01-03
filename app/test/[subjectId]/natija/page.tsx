import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Trophy } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function NatijaPage({
  searchParams,
}: { searchParams: { score: string; correct: string; total: string } }) {
  const score = Number.parseInt(searchParams.score || "0")
  const correct = Number.parseInt(searchParams.correct || "0")
  const total = Number.parseInt(searchParams.total || "0")
  const incorrect = total - correct

  const getGrade = (score: number) => {
    if (score >= 90) return { label: "A'lo", color: "text-green-600", bg: "bg-green-50" }
    if (score >= 70) return { label: "Yaxshi", color: "text-blue-600", bg: "bg-blue-50" }
    if (score >= 50) return { label: "Qoniqarli", color: "text-amber-600", bg: "bg-amber-50" }
    return { label: "Qoniqarsiz", color: "text-red-600", bg: "bg-red-50" }
  }

  const grade = getGrade(score)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <Card className="border-2">
            <CardHeader className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <Trophy className="h-10 w-10 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl">Test yakunlandi!</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-2">
                <div className={`inline-block px-6 py-3 rounded-lg ${grade.bg}`}>
                  <p className="text-sm text-gray-600">Natijangiz</p>
                  <p className={`text-5xl font-bold ${grade.color}`}>{score}%</p>
                  <p className={`text-lg font-semibold ${grade.color}`}>{grade.label}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{correct}</p>
                    <p className="text-sm text-green-700">To'g'ri javoblar</p>
                  </CardContent>
                </Card>

                <Card className="bg-red-50 border-red-200">
                  <CardContent className="p-4 text-center">
                    <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-600">{incorrect}</p>
                    <p className="text-sm text-red-700">Noto'g'ri javoblar</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/fanlar">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Boshqa test topshirish
                  </Button>
                </Link>
                <Link href="/natijalar">
                  <Button variant="outline" className="w-full bg-transparent">
                    Barcha natijalarimni ko'rish
                  </Button>
                </Link>
                <Link href="/reyting">
                  <Button variant="outline" className="w-full bg-transparent">
                    <Trophy className="mr-2 h-4 w-4" />
                    Reytingni ko'rish
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
