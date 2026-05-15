'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Play, Lock, CheckCircle, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface TrainingCard {
  id: string
  title: string
  progress: number
  status: string
  duration: string
  thumbnail?: string
}

export default function LearnerDashboard() {
  const router = useRouter()
  const [trainings, setTrainings] = useState<TrainingCard[]>([
    {
      id: '1',
      title: 'BlueCut Pitch 101',
      progress: 75,
      status: 'In Progress',
      duration: '5 min'
    },
    {
      id: '2',
      title: 'Sales Fundamentals',
      progress: 0,
      status: 'Assigned',
      duration: '10 min'
    },
    {
      id: '3',
      title: 'Customer Service Excellence',
      progress: 100,
      status: 'Certified',
      duration: '8 min'
    }
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Certified':
        return <Badge className="bg-[#4CAF50] text-white">Certified</Badge>
      case 'In Progress':
        return <Badge className="bg-[#FFC107] text-white">In Progress</Badge>
      case 'Assigned':
        return <Badge className="bg-[#0062FF] text-white">Assigned</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 max-w-full overflow-x-hidden">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          My Trainings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          View and complete your assigned trainings
        </p>
      </div>

      {/* Training Cards - Masonry Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainings.map((training) => (
          <Card
            key={training.id}
            className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150 cursor-pointer"
            onClick={() => {
              // Navigate to training detail page
              router.push(`/training/learner/${training.id}`)
            }}
          >
            <div className="relative">
              {/* Thumbnail */}
              <div className="w-full h-48 bg-gradient-to-br from-[#0062FF] to-[#0052E6] rounded-t-xl flex items-center justify-center">
                <Play className="h-16 w-16 text-white opacity-80" />
              </div>
              
              {/* Duration Badge */}
              <div className="absolute top-4 right-4">
                <Badge className="bg-black bg-opacity-50 text-white">
                  {training.duration}
                </Badge>
              </div>
            </div>

            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {training.title}
              </h3>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Progress</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {training.progress}%
                  </span>
                </div>
                <Progress value={training.progress} className="h-2" />
              </div>

              {/* Status */}
              <div className="flex items-center justify-between">
                {getStatusBadge(training.status)}
                <Button
                  className="bg-[#0062FF] hover:bg-[#0052E6]"
                  size="sm"
                  disabled={training.status === 'Assigned'}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (training.progress === 100) {
                      // View certificate
                      router.push(`/training/learner/${training.id}/certificate`)
                    } else {
                      // Start/Continue training
                      router.push(`/training/learner/${training.id}`)
                    }
                  }}
                >
                  {training.progress === 100 ? (
                    <>
                      <Award className="mr-2 h-4 w-4" />
                      View Certificate
                    </>
                  ) : training.progress > 0 ? (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Continue
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Start
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

