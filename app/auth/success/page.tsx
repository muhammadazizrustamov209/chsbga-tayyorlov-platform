import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <div className="w-full max-w-md">
        <Card className="border-2">
          <CardHeader className="space-y-4 text-center">
            <div className="flex justify-center">
              <CheckCircle2 className="w-16 h-16 text-green-500" />
            </div>
            <CardTitle className="text-2xl font-bold">Muvaffaqiyatli ro'yxatdan o'tdingiz!</CardTitle>
            <CardDescription className="text-base">
              Email manzilingizga tasdiqlash xabari yuborildi. Iltimos, emailingizni tekshiring va havolani bosing.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button
              asChild
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <Link href="/auth/login">Kirish sahifasiga o'tish</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
