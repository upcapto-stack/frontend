'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ReportLayout } from '../_components/ReportLayout'
import { StoreSelect } from '../_components/StoreSelect'
import { useReportStoresQuery } from '../_hooks/useReportStoresQuery'
import { LabKanbanSummary } from './_components/LabKanbanSummary'
import { DelayAnalysisChart } from './_components/DelayAnalysisChart'
import { QCRejectionChart } from './_components/QCRejectionChart'
import { BreakageValueChart } from './_components/BreakageValueChart'

const TABS = ['Pending', 'Delay', 'QC rejections', 'Breakage'] as const
type Tab = (typeof TABS)[number]

export default function LabReportsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Pending')
  const [storeId, setStoreId] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const { data: stores = [], isFetching: storesLoading } = useReportStoresQuery()

  const tabBar = (
    <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActiveTab(tab)}
          className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === tab
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )

  const filters = (
    <>
      <StoreSelect stores={stores} value={storeId} onChange={setStoreId} loading={storesLoading} />
      {activeTab !== 'Pending' ? (
        <>
          <div>
            <Label className="text-xs text-gray-500">From</Label>
            <Input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label className="text-xs text-gray-500">To</Label>
            <Input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="mt-1" />
          </div>
        </>
      ) : null}
    </>
  )

  return (
    <AdminLayout>
      <ReportLayout
        title="Lab reports"
        description="Pending work, SLA delay, QC rejections, and breakage — scoped by store from your tenant directory."
        tabBar={tabBar}
        filters={filters}
      >
        {activeTab === 'Pending' ? <LabKanbanSummary storeId={storeId} /> : null}
        {activeTab === 'Delay' ? <DelayAnalysisChart storeId={storeId} dateFrom={dateFrom} dateTo={dateTo} /> : null}
        {activeTab === 'QC rejections' ? (
          <QCRejectionChart storeId={storeId} dateFrom={dateFrom} dateTo={dateTo} />
        ) : null}
        {activeTab === 'Breakage' ? <BreakageValueChart storeId={storeId} dateFrom={dateFrom} dateTo={dateTo} /> : null}
      </ReportLayout>
    </AdminLayout>
  )
}
