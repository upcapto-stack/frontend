'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Play, CheckCircle, Clock, Award } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

interface TrainingDetail {
  id: string
  title: string
  description: string
  duration: string
  progress: number
  status: string
  videoUrl?: string
  content?: string
  hasQuiz: boolean
  quizCompleted: boolean
  watchProgress: number
}

export default function TrainingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const trainingId = params?.id as string

  const [training, setTraining] = useState<TrainingDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [watchProgress, setWatchProgress] = useState(0)
  const [isWatching, setIsWatching] = useState(false)

  useEffect(() => {
    // Fetch training details
    // Mock data for now
    const mockTraining: TrainingDetail = {
      id: trainingId || '1',
      title: 'BlueCut Pitch 101',
      description: 'Learn the fundamentals of BlueCut pitch presentation. This comprehensive training covers all aspects of presenting BlueCut products effectively to customers.',
      duration: '5 min',
      progress: 75,
      status: 'In Progress',
      videoUrl: '/sample-video.mp4',
      content: 'This training module covers:\n\n1. Introduction to BlueCut products\n2. Key selling points\n3. Customer objection handling\n4. Closing techniques\n5. Best practices',
      hasQuiz: true,
      quizCompleted: false,
      watchProgress: 75
    }
    
    setTimeout(() => {
      setTraining(mockTraining)
      setWatchProgress(mockTraining.watchProgress)
      setLoading(false)
    }, 500)
  }, [trainingId])

  const handleStartQuiz = () => {
    router.push(`/training/learner/${trainingId}/quiz`)
  }

  const handleWatchVideo = () => {
    setIsWatching(true)
    // Simulate video watching progress
    const interval = setInterval(() => {
      setWatchProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsWatching(false)
          return 100
        }
        return prev + 1
      })
    }, 100)
  }

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center py-12">Loading training details...</div>
      </div>
    )
  }

  if (!training) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center py-12">Training not found</div>
      </div>
    )
  }

  const canTakeQuiz = watchProgress >= 75 && !training.quizCompleted

  return (
    <div className="p-3 sm:p-4 lg:p-6 max-w-6xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/training/learner')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Trainings
        </Button>
      </div>

      {/* Training Header */}
      <Card className="border-0 shadow-lg mb-6">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  {training.title}
                </h1>
                <Badge className="bg-[#FFC107] text-white">
                  {training.status}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {training.description}
              </p>
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  {training.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <CheckCircle className="h-4 w-4" />
                  {training.progress}% Complete
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Overall Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-400">Overall Progress</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {training.progress}%
              </span>
            </div>
            <Progress value={training.progress} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Video Section */}
      <Card className="border-0 shadow-lg mb-6">
        <CardHeader>
          <CardTitle>Training Video</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center mb-4">
            {isWatching ? (
              <div className="text-white text-center">
                <Play className="h-16 w-16 mx-auto mb-4 opacity-80" />
                <p className="text-lg">Video Playing...</p>
                <p className="text-sm text-gray-400 mt-2">{watchProgress}% watched</p>
              </div>
            ) : (
              <div className="text-white text-center">
                <Play className="h-16 w-16 mx-auto mb-4 opacity-80" />
                <Button
                  onClick={handleWatchVideo}
                  className="bg-[#0062FF] hover:bg-[#0052E6]"
                  size="lg"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Video
                </Button>
              </div>
            )}
          </div>
          
          {/* Watch Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600 dark:text-gray-400">Watch Progress</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {watchProgress}%
              </span>
            </div>
            <Progress value={watchProgress} className="h-2" />
            {watchProgress < 75 && (
              <p className="text-xs text-gray-500 mt-2">
                Watch at least 75% to unlock quiz
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Content Section */}
      {training.content && (
        <Card className="border-0 shadow-lg mb-6">
          <CardHeader>
            <CardTitle>Training Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                {training.content}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quiz Section */}
      {training.hasQuiz && (
        <Card className="border-0 shadow-lg mb-6">
          <CardHeader>
            <CardTitle>Quiz</CardTitle>
          </CardHeader>
          <CardContent>
            {training.quizCompleted ? (
              <div className="text-center py-8">
                <CheckCircle className="h-16 w-16 text-[#4CAF50] mx-auto mb-4" />
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Quiz Completed!
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  You scored 85% on this quiz
                </p>
                <Button
                  onClick={() => router.push(`/training/learner/${trainingId}/certificate`)}
                  className="bg-[#0062FF] hover:bg-[#0052E6]"
                >
                  <Award className="mr-2 h-4 w-4" />
                  View Certificate
                </Button>
              </div>
            ) : canTakeQuiz ? (
              <div className="text-center py-8">
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Ready to take the quiz?
                </p>
                <Button
                  onClick={handleStartQuiz}
                  className="bg-[#0062FF] hover:bg-[#0052E6]"
                  size="lg"
                >
                  Start Quiz
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Watch at least 75% of the video to unlock the quiz
                </p>
                <p className="text-sm text-gray-500">
                  Current watch progress: {watchProgress}%
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 justify-end">
        <Button
          variant="outline"
          onClick={() => router.push('/training/learner')}
        >
          Back to Trainings
        </Button>
        {canTakeQuiz && (
          <Button
            onClick={handleStartQuiz}
            className="bg-[#0062FF] hover:bg-[#0052E6]"
          >
            Take Quiz
          </Button>
        )}
      </div>
    </div>
  )
}

