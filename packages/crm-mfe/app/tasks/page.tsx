'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendaras DollarIconas CalendarIcon } from 'lucide-react'

export default function TasksPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black dark:text-white">Tasks</h1>
            <p className="text-gray-200">Crm management and tracking</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
