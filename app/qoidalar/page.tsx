import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { AlertTriangle, Shield, Clock, XCircle } from "lucide-react"

export default function QoidalarPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Test qoidalari
            </h1>
            <p className="text-lg text-gray-600">
              Testni to'g'ri va halol topshirish uchun quyidagi qoidalarga rioya qiling
            </p>
          </div>

          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Vaqt cheklovi</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <p>Har bir test uchun aniq vaqt belgilangan. Vaqt tugagach, test avtomatik yakunlanadi.</p>
              <p>Testni boshlashdan oldin vaqtni diqqat bilan o'qing va mashg'ulot uchun tayyor bo'ling.</p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-red-600" />
                </div>
                <CardTitle className="text-2xl">Anti-Cheating qoidalari</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Qat'iyan man etilgan harakatlar:
                </h3>
                <ul className="space-y-2 ml-7 list-disc">
                  <li>
                    <strong>Sahifadan chiqish:</strong> Test paytida boshqa sahifaga o'tish yoki yangi tab ochish
                  </li>
                  <li>
                    <strong>Nusxa olish:</strong> Savollarni yoki javoblarni copy/paste qilish
                  </li>
                  <li>
                    <strong>Developer Tools:</strong> Brauzer konsolini yoki developer tools'ni ochish
                  </li>
                  <li>
                    <strong>Fokusni yo'qotish:</strong> Test sahifasidan fokusni olib ketish (2 martadan ko'p)
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4 space-y-2">
                <h3 className="font-semibold text-red-700 flex items-center gap-2">
                  <XCircle className="h-5 w-5" />
                  Ogohlantirish:
                </h3>
                <p className="text-red-700">
                  Birinchi qoidabuzarlikda ogohlantirish beriladi. Ikkinchi marta qoida buzilsa, test avtomatik bekor
                  qilinadi va natija saqlanmaydi.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Umumiy ko'rsatmalar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-gray-700 leading-relaxed">
              <ul className="space-y-2 list-disc ml-5">
                <li>Testni boshlashdan oldin internetingiz barqaror ekanligiga ishonch hosil qiling</li>
                <li>Savollarni diqqat bilan o'qing va javoblarni tanlab belgilang</li>
                <li>Javobni o'zgartirishingiz mumkin, lekin testni topshirganingizdan keyin emas</li>
                <li>Barcha savollarga javob berishga harakat qiling</li>
                <li>Test yakunlangach, natijangizni darhol ko'rasiz</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-6 text-center">
              <p className="text-lg font-semibold">
                Qoidalarga rioya qilgan holda test topshiring va o'z bilimingizni halol baholang!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
