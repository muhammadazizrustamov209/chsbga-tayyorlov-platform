"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

interface Question {
  id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: string
}

interface TestInterfaceProps {
  subject: { id: string; name: string }
  questions: Question[]
  userId: string
}

export function TestInterface({ subject, questions, userId }: TestInterfaceProps) {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [timeLeft, setTimeLeft] = useState(questions.length * 60) // 1 daqiqa har bir savol uchun
  const [tabSwitches, setTabSwitches] = useState(0)
  const [isDisqualified, setIsDisqualified] = useState(false)
  const [disqualificationReason, setDisqualificationReason] = useState("")
  const [showWarning, setShowWarning] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Test sessiyasini yaratish
  useEffect(() => {
    const supabase = createClient()
    const createSession = async () => {
      const { data, error } = await supabase
        .from("test_sessions")
        .insert({
          user_id: userId,
          subject_id: subject.id,
        })
        .select()
        .single()

      if (!error && data) {
        setSessionId(data.id)
      }
    }
    createSession()
  }, [userId, subject.id])

  // Timer
  useEffect(() => {
    if (isDisqualified) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isDisqualified])

  // Anti-cheating: Fokus yo'qolishini kuzatish
  useEffect(() => {
    if (isDisqualified) return

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const newCount = tabSwitches + 1
        setTabSwitches(newCount)

        if (newCount === 1) {
          setShowWarning(true)
          setTimeout(() => setShowWarning(false), 3000)
        } else if (newCount >= 2) {
          disqualifyTest("Sahifadan 2 marta chiqish")
        }
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [tabSwitches, isDisqualified])

  // Anti-cheating: Copy/Paste bloklash
  useEffect(() => {
    const preventCopy = (e: ClipboardEvent) => {
      e.preventDefault()
      setShowWarning(true)
      setTimeout(() => setShowWarning(false), 2000)
    }

    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    document.addEventListener("copy", preventCopy)
    document.addEventListener("cut", preventCopy)
    document.addEventListener("contextmenu", preventContextMenu)

    return () => {
      document.removeEventListener("copy", preventCopy)
      document.removeEventListener("cut", preventCopy)
      document.removeEventListener("contextmenu", preventContextMenu)
    }
  }, [])

  // Anti-cheating: Developer Tools
  useEffect(() => {
    const detectDevTools = () => {
      const threshold = 160
      if (window.outerWidth - window.innerWidth > threshold || window.outerHeight - window.innerHeight > threshold) {
        disqualifyTest("Developer Tools ochish")
      }
    }

    const interval = setInterval(detectDevTools, 1000)
    return () => clearInterval(interval)
  }, [])

  const disqualifyTest = useCallback(
    async (reason: string) => {
      setIsDisqualified(true)
      setDisqualificationReason(reason)

      const supabase = createClient()
      if (sessionId) {
        await supabase
          .from("test_sessions")
          .update({ is_disqualified: true, is_active: false, ended_at: new Date().toISOString() })
          .eq("id", sessionId)
      }

      await supabase.from("test_results").insert({
        user_id: userId,
        subject_id: subject.id,
        score: 0,
        total_questions: questions.length,
        correct_answers: 0,
        incorrect_answers: 0,
        time_spent: questions.length * 60 - timeLeft,
        is_disqualified: true,
        disqualification_reason: reason,
      })
    },
    [sessionId, userId, subject.id, questions.length, timeLeft],
  )

  const handleSubmit = async () => {
    if (isSubmitting) return
    setIsSubmitting(true)

    const supabase = createClient()

    // Javoblarni tekshirish
    let correctCount = 0
    questions.forEach((question, index) => {
      if (answers[index] === question.correct_answer) {
        correctCount++
      }
    })

    const score = Math.round((correctCount / questions.length) * 100)

    // Natijani saqlash
    await supabase.from("test_results").insert({
      user_id: userId,
      subject_id: subject.id,
      score,
      total_questions: questions.length,
      correct_answers: correctCount,
      incorrect_answers: questions.length - correctCount,
      time_spent: questions.length * 60 - timeLeft,
      is_disqualified: false,
    })

    // Sessiyani yopish
    if (sessionId) {
      await supabase
        .from("test_sessions")
        .update({ is_active: false, ended_at: new Date().toISOString(), tab_switches: tabSwitches })
        .eq("id", sessionId)
    }

    router.push(`/test/${subject.id}/natija?score=${score}&correct=${correctCount}&total=${questions.length}`)
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (isDisqualified) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto border-2 border-red-500">
          <CardContent className="p-12 text-center space-y-6">
            <div className="flex justify-center">
              <XCircle className="h-20 w-20 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-red-600">Test bekor qilindi</h2>
            <p className="text-lg text-gray-700">
              Sabab: <strong>{disqualificationReason}</strong>
            </p>
            <p className="text-gray-600">
              Siz test qoidalarini buzdingiz. Natijangiz saqlanmadi. Iltimos, qoidalarga rioya qiling.
            </p>
            <Button
              onClick={() => router.push("/fanlar")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Fanlar sahifasiga qaytish
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {showWarning && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top">
          <Card className="border-2 border-amber-500 bg-amber-50">
            <CardContent className="p-4 flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
              <p className="font-semibold text-amber-900">Ogohlantirish! Qoidani buzmang!</p>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="border-2">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-2xl">{subject.name}</CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Savol {currentQuestionIndex + 1} / {questions.length}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span className={`font-bold text-lg ${timeLeft < 60 ? "text-red-600" : "text-blue-600"}`}>
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Progress */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-gray-600 text-center">{Math.round(progress)}% bajarildi</p>
        </div>

        {/* Question */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl leading-relaxed">{currentQuestion.question_text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { key: "A", value: currentQuestion.option_a },
              { key: "B", value: currentQuestion.option_b },
              { key: "C", value: currentQuestion.option_c },
              { key: "D", value: currentQuestion.option_d },
            ].map((option) => (
              <button
                key={option.key}
                onClick={() => setAnswers({ ...answers, [currentQuestionIndex]: option.key })}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  answers[currentQuestionIndex] === option.key
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex-shrink-0 h-8 w-8 rounded-full border-2 flex items-center justify-center font-semibold ${
                      answers[currentQuestionIndex] === option.key
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-gray-300 text-gray-600"
                    }`}
                  >
                    {option.key}
                  </div>
                  <span className="text-base">{option.value}</span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <Button
            onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
            disabled={currentQuestionIndex === 0}
            variant="outline"
            size="lg"
            className="md:w-auto w-full"
          >
            Oldingi savol
          </Button>

          <div className="flex gap-4">
            {currentQuestionIndex === questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                {isSubmitting ? "Yuborilmoqda..." : "Testni yakunlash"}
              </Button>
            ) : (
              <Button
                onClick={() => setCurrentQuestionIndex(Math.min(questions.length - 1, currentQuestionIndex + 1))}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Keyingi savol
              </Button>
            )}
          </div>
        </div>

        {/* Question Grid */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-lg">Savollar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`h-10 w-10 rounded-lg border-2 font-semibold transition-all ${
                    currentQuestionIndex === index
                      ? "border-blue-600 bg-blue-600 text-white"
                      : answers[index]
                        ? "border-green-500 bg-green-50 text-green-700"
                        : "border-gray-300 hover:border-blue-300"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
