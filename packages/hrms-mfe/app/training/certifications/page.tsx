'use client'

import { Award, Download, Share2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function CertificationsPage() {
  const certificates = [
    {
      id: '1',
      employee: 'A. Sharma',
      lesson: 'BlueCut Pitch 101',
      score: 90,
      date: '22 Oct 2024',
      certifiedBy: 'Etelios'
    }
  ]

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Certifications
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          View and manage issued certificates
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <Card key={cert.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Award className="h-8 w-8 text-[#0062FF]" />
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Score</p>
                  <p className="text-2xl font-bold text-[#4CAF50]">{cert.score}%</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                {cert.lesson}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {cert.employee}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Issued</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{cert.date}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

