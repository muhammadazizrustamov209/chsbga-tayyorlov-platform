import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { QuestionManager } from "@/components/admin/question-manager"

export default async function AdminSavollarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || !user.user_metadata?.is_admin) {
    redirect("/")
  }

  const { data: subjects } = await supabase.from("subjects").select("*").order("name")

  const { data: questions } = await supabase
    .from("questions")
    .select("*, subjects(name)")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <QuestionManager subjects={subjects || []} initialQuestions={questions || []} />
      </div>
    </div>
  )
}
