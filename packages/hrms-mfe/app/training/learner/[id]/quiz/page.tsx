'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, CheckCircle, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const trainingId = params?.id as string

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  // Mock quiz questions
  const questions: QuizQuestion[] = [
    {
      id: '1',
      question: 'What is the primary benefit of BlueCut products?',
      options: [
        'Cost effectiveness',
        'Superior quality and durability',
        'Easy installation',
        'All of the above'
      ],
      correctAnswer: 3,
      explanation: 'BlueCut products offer all these benefits, making them the best choice.'
    },
    {
      id: '2',
      question: 'How should you handle customer objections?',
      options: [
        'Ignore them',
        'Listen actively and address concerns',
        'Be defensive',
        'Change the topic'
      ],
      correctAnswer: 1,
      explanation: 'Active listening and addressing concerns builds trust and helps close sales.'
    },
    {
      id: '3',
      question: 'What is the recommended closing technique?',
      options: [
        'Assumptive close',
        'Direct close',
        'Alternative close',
        'All of the above'
      ],
      correctAnswer: 3,
      explanation: 'Different situations call for different closing techniques.'
    }
  ]

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Calculate score
      let correct = 0
      questions.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
          correct++
        }
      })
      const calculatedScore = Math.round((correct / questions.length) * 100)
      setScore(calculatedScore)
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleViewCertificate = () => {
    router.push(`/training/learner/${trainingId}/certificate`)
  }

  if (showResults) {
    const passed = score >= 75
    return (
      <div className="p-3 sm:p-4 lg:p-6 max-w-4xl mx-auto">
        <Card className="border-0 shadow-lg">
          <CardContent className="pt-6">
            <div className="text-center py-8">
              {passed ? (
                <>
                  <CheckCircle className="h-20 w-20 text-[#4CAF50] mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Congratulations!
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    You passed the quiz
                  </p>
                  <div className="text-4xl font-bold text-[#4CAF50] mb-6">
                    {score}%
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    You answered {questions.filter((q, i) => selectedAnswers[i] === q.correctAnswer).length} out of {questions.length} questions correctly.
                  </p>
                  <Button
                    onClick={handleViewCertificate}
                    className="bg-[#0062FF] hover:bg-[#0052E6]"
                    size="lg"
                  >
                    View Certificate
                  </Button>
                </>
              ) : (
                <>
                  <X className="h-20 w-20 text-red-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Quiz Not Passed
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                    You scored {score}%
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    You need at least 75% to pass. Please review the training and try again.
                  </p>
                  <Button
                    onClick={() => router.push(`/training/learner/${trainingId}`)}
                    variant="outline"
                  >
                    Review Training
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const selectedAnswer = selectedAnswers[currentQuestion]

  return (
    <div className="p-3 sm:p-4 lg:p-6 max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push(`/training/learner/${trainingId}`)}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Training
        </Button>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600 dark:text-gray-400">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-[#0062FF] h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <Card className="border-0 shadow-lg mb-6">
        <CardHeader>
          <CardTitle className="text-xl">
            {currentQ.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={selectedAnswer?.toString()}
            onValueChange={(value) => handleAnswerSelect(parseInt(value))}
            className="space-y-4"
          >
            {currentQ.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label
                  htmlFor={`option-${index}`}
                  className="flex-1 cursor-pointer text-gray-900 dark:text-white"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          Previous
        </Button>
        <Button
          onClick={handleNext}
          className="bg-[#0062FF] hover:bg-[#0052E6]"
          disabled={selectedAnswer === undefined}
        >
          {currentQuestion === questions.length - 1 ? 'Submit Quiz' : 'Next'}
        </Button>
      </div>
    </div>
  )
}

