import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { TestInterface } from "@/components/test-interface"
import { Navbar } from "@/components/navbar"

export default async function TestPage({ params }: { params: { subjectId: string } }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fan ma'lumotlarini olish
  const { data: subject } = await supabase.from("subjects").select("*").eq("id", params.subjectId).single()

  if (!subject) {
    redirect("/fanlar")
  }

  // Savollarni olish
  const { data: questions } = await supabase.from("questions").select("*").eq("subject_id", params.subjectId)

  if (!questions || questions.length === 0) {
    redirect("/fanlar")
  }

  // Savollarni aralashtirib berish
  const shuffledQuestions = [...questions].sort(() => Math.random() - 0.5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />
      <TestInterface subject={subject} questions={shuffledQuestions} userId={user.id} />
    </div>
  )
}
