'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp } from 'lucide-react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export default function PerformanceMeTrendsChart({ trends }: { trends: Record<string, unknown>[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Performance Trends
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2} name="Overall Score" />
            <Line type="monotone" dataKey="completion" stroke="#10B981" strokeWidth={2} name="Completion" />
            <Line type="monotone" dataKey="sla" stroke="#F59E0B" strokeWidth={2} name="SLA" />
            <Line type="monotone" dataKey="quality" stroke="#8B5CF6" strokeWidth={2} name="Quality" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
