'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Environment, JobData } from '../types'

interface JobsTabProps {
  environment: Environment['id']
}

// Mock jobs data - in production, this would come from backend
const MOCK_JOBS: JobData[] = [
  { env: 'retail', title: 'Customer follow-up calls', owner: 'Rita', unit: 'Marine Drive Store', sla: '4h', status: 'In Progress' },
  { env: 'retail', title: 'Home delivery tracking', owner: 'Kavya', unit: 'Mowa Store', sla: '24h', status: 'Planned' },
  { env: 'office', title: 'Monthly GST filing', owner: 'Rohit', unit: 'Accounts Department', sla: '48h', status: 'Pending' },
  { env: 'office', title: 'Ticket backlog cleanup', owner: 'Neha', unit: 'CRM & Telecalling', sla: '8h', status: 'In Progress' },
  { env: 'warehouse', title: 'Wave #23 Picklist', owner: 'Ramesh', unit: 'Outbound & Packing', sla: '2h', status: 'In Progress' },
  { env: 'warehouse', title: 'Cycle count – Zone B', owner: 'Yash', unit: 'Storage & Bin Management', sla: '6h', status: 'Planned' },
  { env: 'lab', title: 'Batch #1203 Edging', owner: 'Amit Sharma', unit: 'Lab – Processing / Manufacturing', sla: '6h', status: 'Planned' },
  { env: 'lab', title: 'Random QC sample', owner: 'Vivek', unit: 'Lab – QC', sla: '4h', status: 'In Progress' },
]

export function JobsTab({ environment }: JobsTabProps) {
  const jobs = MOCK_JOBS.filter((j) => j.env === environment)

  const getStatusBadge = (status: JobData['status']) => {
    const classes = {
      'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      'Planned': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      'Pending': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
      'Completed': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    }
    return <Badge className={classes[status]}>{status}</Badge>
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="col-span-2">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-gray-900 dark:text-white">
              Jobs & Workload – {environment.charAt(0).toUpperCase() + environment.slice(1)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {jobs.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">No jobs configured for this environment.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                    <th className="py-2">Job</th>
                    <th>Owner</th>
                    <th>Unit</th>
                    <th>SLA</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((j, idx) => (
                    <tr key={j.title + idx} className="border-b border-gray-100 dark:border-gray-700">
                      <td className="py-1 font-medium text-gray-800 dark:text-gray-200">{j.title}</td>
                      <td className="text-gray-700 dark:text-gray-300">{j.owner}</td>
                      <td className="text-gray-700 dark:text-gray-300">{j.unit}</td>
                      <td className="text-gray-700 dark:text-gray-300">{j.sla}</td>
                      <td>{getStatusBadge(j.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="col-span-1">
        <Card className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 text-xs">
          <h3 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">KRA / KPI Examples</h3>
          {environment === 'retail' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Sales vs Target</li>
              <li>Conversion % & AOV</li>
              <li>Attach rate (blue cut, AR, etc.).</li>
            </ul>
          )}
          {environment === 'office' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Tasks completed vs assigned.</li>
              <li>SLA adherence %.</li>
              <li>Error / rework rate.</li>
            </ul>
          )}
          {environment === 'warehouse' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Orders processed per shift.</li>
              <li>Pick/pack SLA hit rate.</li>
              <li>Wrong pick / error rate.</li>
            </ul>
          )}
          {environment === 'lab' && (
            <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
              <li>Batches completed vs planned.</li>
              <li>Rejection / defect rate.</li>
              <li>Machine uptime vs downtime.</li>
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}

