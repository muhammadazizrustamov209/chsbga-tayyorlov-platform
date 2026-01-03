"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { PlusCircle, Trash2, Search } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface Subject {
  id: string
  name: string
}

interface Question {
  id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: string
  difficulty: string
  subject_id: string
  subjects?: { name: string }
}

export function QuestionManager({
  subjects,
  initialQuestions,
}: {
  subjects: Subject[]
  initialQuestions: Question[]
}) {
  const router = useRouter()
  const [questions, setQuestions] = useState(initialQuestions)
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddForm, setShowAddForm] = useState(false)

  // Yangi savol uchun state
  const [newQuestion, setNewQuestion] = useState({
    subject_id: "",
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: "A",
    difficulty: "medium",
  })

  const handleAddQuestion = async () => {
    const supabase = createClient()

    const { error } = await supabase.from("questions").insert(newQuestion)

    if (!error) {
      setShowAddForm(false)
      setNewQuestion({
        subject_id: "",
        question_text: "",
        option_a: "",
        option_b: "",
        option_c: "",
        option_d: "",
        correct_answer: "A",
        difficulty: "medium",
      })
      router.refresh()
    }
  }

  const handleDeleteQuestion = async (id: string) => {
    if (!confirm("Ushbu savolni o'chirishni xohlaysizmi?")) return

    const supabase = createClient()
    const { error } = await supabase.from("questions").delete().eq("id", id)

    if (!error) {
      setQuestions(questions.filter((q) => q.id !== id))
    }
  }

  const filteredQuestions = questions.filter(
    (q) =>
      q.question_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.subjects?.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Savollarni boshqarish
        </h1>
        <p className="text-lg text-gray-600">Yangi savollar qo'shing yoki mavjudlarini o'chiring</p>
      </div>

      {/* Add Question Button */}
      <div className="flex justify-between items-center">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Savollarni qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-11"
            />
          </div>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <PlusCircle className="mr-2 h-5 w-5" />
          Yangi savol qo'shish
        </Button>
      </div>

      {/* Add Question Form */}
      {showAddForm && (
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Yangi savol qo'shish</CardTitle>
            <CardDescription>Barcha maydonlarni to'ldiring</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="subject">Fan</Label>
                <Select
                  value={newQuestion.subject_id}
                  onValueChange={(value) => setNewQuestion({ ...newQuestion, subject_id: value })}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Fanni tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="question">Savol matni</Label>
                <Textarea
                  id="question"
                  placeholder="Savolni kiriting..."
                  value={newQuestion.question_text}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question_text: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="option_a">A variant</Label>
                  <Input
                    id="option_a"
                    value={newQuestion.option_a}
                    onChange={(e) => setNewQuestion({ ...newQuestion, option_a: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="option_b">B variant</Label>
                  <Input
                    id="option_b"
                    value={newQuestion.option_b}
                    onChange={(e) => setNewQuestion({ ...newQuestion, option_b: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="option_c">C variant</Label>
                  <Input
                    id="option_c"
                    value={newQuestion.option_c}
                    onChange={(e) => setNewQuestion({ ...newQuestion, option_c: e.target.value })}
                    className="h-11"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="option_d">D variant</Label>
                  <Input
                    id="option_d"
                    value={newQuestion.option_d}
                    onChange={(e) => setNewQuestion({ ...newQuestion, option_d: e.target.value })}
                    className="h-11"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="correct">To'g'ri javob</Label>
                  <Select
                    value={newQuestion.correct_answer}
                    onValueChange={(value) => setNewQuestion({ ...newQuestion, correct_answer: value })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                      <SelectItem value="D">D</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="difficulty">Qiyinchilik darajasi</Label>
                  <Select
                    value={newQuestion.difficulty}
                    onValueChange={(value) => setNewQuestion({ ...newQuestion, difficulty: value })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Oson</SelectItem>
                      <SelectItem value="medium">O'rtacha</SelectItem>
                      <SelectItem value="hard">Qiyin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={handleAddQuestion} className="flex-1 bg-green-600 hover:bg-green-700">
                  Saqlash
                </Button>
                <Button onClick={() => setShowAddForm(false)} variant="outline" className="flex-1 bg-transparent">
                  Bekor qilish
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Mavjud savollar ({filteredQuestions.length})</h2>
        {filteredQuestions.map((question) => (
          <Card key={question.id} className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded">
                      {question.subjects?.name}
                    </span>
                    <span className="text-sm px-2 py-1 bg-purple-100 text-purple-700 rounded capitalize">
                      {question.difficulty === "easy"
                        ? "Oson"
                        : question.difficulty === "medium"
                          ? "O'rtacha"
                          : "Qiyin"}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-relaxed">{question.question_text}</CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteQuestion(question.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-2 text-sm">
                <div
                  className={`p-2 rounded ${question.correct_answer === "A" ? "bg-green-50 border border-green-200" : "bg-gray-50"}`}
                >
                  <span className="font-semibold">A:</span> {question.option_a}
                </div>
                <div
                  className={`p-2 rounded ${question.correct_answer === "B" ? "bg-green-50 border border-green-200" : "bg-gray-50"}`}
                >
                  <span className="font-semibold">B:</span> {question.option_b}
                </div>
                <div
                  className={`p-2 rounded ${question.correct_answer === "C" ? "bg-green-50 border border-green-200" : "bg-gray-50"}`}
                >
                  <span className="font-semibold">C:</span> {question.option_c}
                </div>
                <div
                  className={`p-2 rounded ${question.correct_answer === "D" ? "bg-green-50 border border-green-200" : "bg-gray-50"}`}
                >
                  <span className="font-semibold">D:</span> {question.option_d}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredQuestions.length === 0 && (
          <Card className="border-2">
            <CardContent className="p-12 text-center text-gray-600">
              <p className="text-lg">Savollar topilmadi</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
