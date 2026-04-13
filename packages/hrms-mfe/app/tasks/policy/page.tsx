'use client'

export const dynamic = 'force-dynamic'

import Link from 'next/link'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, BookOpen, LayoutGrid, FileText } from 'lucide-react'
import { PolicyApiPanels } from './PolicyApiPanels'

export default function JtsPolicyPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="outline" size="sm" asChild>
          <Link href="/tasks">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Tasks home
          </Link>
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              JTS policy & configuration
            </CardTitle>
            <p className="text-sm text-muted-foreground font-normal">
              HRMS MFE surfaces task workflows; tenant-wide SLA policy, task types, and recurrence are typically owned by
              the JTS / admin backend. This page documents expectations for operators.
            </p>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Transitions</strong> — enforced by API; UI uses shared
                transition-guards as hints only.
              </li>
              <li>
                <strong className="text-foreground">Review</strong> — tasks may require a reviewer; queue at{' '}
                <Link className="text-primary underline" href="/tasks/review-queue">
                  /tasks/review-queue
                </Link>
                .
              </li>
              <li>
                <strong className="text-foreground">Evidence & timer</strong> — optional flags on create; panels on task
                detail.
              </li>
              <li>
                <strong className="text-foreground">Admin APIs</strong> — task types, SLA templates, global policies:
                configure in backend or future admin shell; not duplicated here.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <LayoutGrid className="h-5 w-5" />
              Where things live in HRMS
            </CardTitle>
            <p className="text-sm text-muted-foreground font-normal">
              Same routes appear in the sidebar under <strong>JTS - Jobs & Performance</strong>. From{' '}
              <Link className="text-primary underline" href="/tasks">
                /tasks
              </Link>{' '}
              you also get a <strong>JTS shortcuts</strong> grid.
            </p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <Link className="text-primary underline" href="/tasks/board">
                  Board
                </Link>
                ,{' '}
                <Link className="text-primary underline" href="/tasks/approvals">
                  Approvals
                </Link>
                ,{' '}
                <Link className="text-primary underline" href="/tasks/review-queue">
                  Review queue
                </Link>
                ,{' '}
                <Link className="text-primary underline" href="/tasks/analytics">
                  Analytics
                </Link>
                .
              </li>
              <li>
                <strong className="text-foreground">Shell app</strong> (admin): JTS entries deep-link into this MFE with
                auth; paths match <code className="text-xs">mfeRoute</code> in shell sidebar config.
              </li>
              <li>
                <strong className="text-foreground">Backend contract</strong> for your live API: see the repo doc{' '}
                <code className="text-xs">docs/JTS_BACKEND_DEVELOPER_REQUIREMENTS.md</code> — share it with backend so
                paths and payloads stay aligned.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="h-5 w-5" />
              Backend checklist (summary)
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              OpenAPI/Swagger, canonical <code className="text-xs">TaskStatus</code> enums, and confirmation of
              which analytics query params (`range`, `from`, `to`) you support. Full table in{' '}
              <code className="text-xs">docs/JTS_BACKEND_DEVELOPER_REQUIREMENTS.md</code>.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Live API probes</CardTitle>
            <p className="text-sm text-muted-foreground font-normal">
              On-demand calls through <code className="text-xs">jtsClient</code> (RBAC applies). Use for integration
              checks, not as end-user workflows.
            </p>
          </CardHeader>
          <CardContent>
            <PolicyApiPanels />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
