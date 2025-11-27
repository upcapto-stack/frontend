'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Download, Share2, Award, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function CertificatePage() {
  const params = useParams()
  const router = useRouter()
  const trainingId = params?.id as string

  const [certificateData, setCertificateData] = useState({
    trainingName: 'BlueCut Pitch 101',
    employeeName: 'John Doe',
    score: 85,
    completionDate: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    certificateId: 'CERT-2024-001'
  })

  const handleDownload = () => {
    // Generate and download PDF certificate
    window.print()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Training Certificate',
        text: `I completed ${certificateData.trainingName} training!`,
        url: window.location.href
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Certificate link copied to clipboard!')
    }
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 max-w-4xl mx-auto">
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

      {/* Certificate */}
      <Card className="border-0 shadow-2xl mb-6">
        <CardContent className="p-8 sm:p-12">
          <div className="text-center">
            {/* Certificate Header */}
            <div className="mb-8">
              <Award className="h-20 w-20 text-[#0062FF] mx-auto mb-4" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Certificate of Completion
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                This is to certify that
              </p>
            </div>

            {/* Employee Name */}
            <div className="my-8">
              <h2 className="text-4xl sm:text-5xl font-bold text-[#0062FF] mb-4">
                {certificateData.employeeName}
              </h2>
              <div className="w-32 h-1 bg-[#0062FF] mx-auto"></div>
            </div>

            {/* Training Details */}
            <div className="my-8">
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-2">
                has successfully completed the training course
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                {certificateData.trainingName}
              </h3>
              
              <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                <CheckCircle className="h-5 w-5 text-[#4CAF50]" />
                <span>Score: {certificateData.score}%</span>
              </div>
            </div>

            {/* Date and Signature */}
            <div className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Date of Completion</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {certificateData.completionDate}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Certificate ID</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {certificateData.certificateId}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-700">
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Etelios</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Training Department</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          onClick={handleDownload}
          variant="outline"
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        <Button
          onClick={handleShare}
          variant="outline"
          className="gap-2"
        >
          <Share2 className="h-4 w-4" />
          Share Certificate
        </Button>
        <Button
          onClick={() => router.push('/training/learner')}
          className="bg-[#0062FF] hover:bg-[#0052E6]"
        >
          Back to Trainings
        </Button>
      </div>
    </div>
  )
}

