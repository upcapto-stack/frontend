'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ReportLayout } from '../_components/ReportLayout'
import { StoreSelect } from '../_components/StoreSelect'
import { useReportStoresQuery } from '../_hooks/useReportStoresQuery'
import { LensPowerHeatmap } from './_components/LensPowerHeatmap'
import { CLStockTable } from './_components/CLStockTable'
import { DeadStockTable } from './_components/DeadStockTable'
import { AuditMismatchAccordion } from './_components/AuditMismatchAccordion'
import { DamageTable } from './_components/DamageTable'

const TABS = ['Lens Power Stock', 'CL Stock', 'Dead Stock', 'Audit Mismatches', 'Damage'] as const
type Tab = (typeof TABS)[number]

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function InventoryReportsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Lens Power Stock')
  const [storeId, setStoreId] = useState('')
  const [auditMonth, setAuditMonth] = useState(monthKey(new Date()))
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
      <StoreSelect
        stores={stores}
        value={storeId}
        onChange={setStoreId}
        loading={storesLoading}
      />
      {activeTab === 'Audit Mismatches' ? (
        <div>
          <Label className="text-xs text-gray-500">Month</Label>
          <Input
            type="month"
            value={auditMonth}
            onChange={(e) => setAuditMonth(e.target.value)}
            className="mt-1 w-44"
          />
        </div>
      ) : null}
      {activeTab === 'Damage' ? (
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
        title="Inventory reports"
        description="Lens power, CL stock, dead stock, audit mismatches, and damage — filtered by store from your tenant directory."
        tabBar={tabBar}
        filters={filters}
      >
        {activeTab === 'Lens Power Stock' ? <LensPowerHeatmap storeId={storeId} /> : null}
        {activeTab === 'CL Stock' ? <CLStockTable storeId={storeId} /> : null}
        {activeTab === 'Dead Stock' ? <DeadStockTable storeId={storeId} /> : null}
        {activeTab === 'Audit Mismatches' ? <AuditMismatchAccordion storeId={storeId} month={auditMonth} /> : null}
        {activeTab === 'Damage' ? <DamageTable storeId={storeId} dateFrom={dateFrom} dateTo={dateTo} /> : null}
      </ReportLayout>
    </AdminLayout>
  )
}
