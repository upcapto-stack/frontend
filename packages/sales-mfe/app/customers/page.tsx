'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Users } from 'lucide-react'
import { useCustomers } from '@etelios/shared/hooks/useCustomers'
import type { Customer } from '@etelios/shared/hooks/useCustomers'

export default function CustomerSalesHistory() {
  const router = useRouter()
  const [search, setSearch] = React.useState('')
  const debouncedSearch = React.useDeferredValue(search)
  const { data: customers, isLoading, isError, error } = useCustomers(debouncedSearch)

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/sales')}
                  className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Sales</span>
                </Button>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">👤 Customer Sales History</h1>
                    <p className="text-gray-600 dark:text-gray-300">Customer purchase patterns and analytics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">Filter</Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>
          </div>

          {/* Customers Content */}
          <Card>
            <CardHeader>
              <CardTitle>Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input
                  type="search"
                  placeholder="Search by name, phone, email…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="max-w-md"
                />

                {isLoading && (
                  <p className="text-gray-600 dark:text-gray-400">Loading customers...</p>
                )}

                {isError && (
                  <p className="text-red-600 dark:text-red-400">
                    {error?.message ?? 'Failed to load customers.'}
                  </p>
                )}

                {!isLoading && !isError && customers && customers.length === 0 && (
                  <p className="text-gray-600 dark:text-gray-400">No customers found</p>
                )}

                {!isLoading && !isError && customers && customers.length > 0 && (
                  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {customers.map((customer: Customer) => (
                      <li key={customer.id}>
                        <Link
                          href={`/sales/customers/${customer.id}`}
                          className="block border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800 hover:shadow-md transition-shadow"
                        >
                          <h3 className="font-semibold text-gray-900 dark:text-white">{customer.fullName}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{customer.phone}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{customer.email}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{customer.city}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
