import AppLayout from '@/components/AppLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <CardContent className="py-12">
            <div className="flex flex-col items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
              <p className="text-gray-600 dark:text-gray-300">Loading...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}






