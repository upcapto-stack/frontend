'use client'

import Link from 'next/link'
import Layout from '@/components/layout/Layout'
import BackButton from '@/components/BackButton'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Users, TrendingUp, DollarSign, Calendar, DollarSign as DollarIcon, Calendar as CalendarIcon } from 'lucide-react'

export default function TrainingPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <BackButton href="/" label="Back to HR Dashboard" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Training</h1>
              <p className="text-gray-600 dark:text-gray-300">HR management and tracking</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}