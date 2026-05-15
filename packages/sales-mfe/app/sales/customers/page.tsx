'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Phone, 
  Mail, 
  MapPin, 
  User,
  Filter
} from 'lucide-react'
import Link from 'next/link'
import type { Customer } from '@etelios/shared/api/customers'

export default function CustomerManagement() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 20

  const [customers] = useState<Customer[]>([
    { id: '1', fullName: 'Raj Kumar', phone: '98765', email: 'raj@..', customerType: 'Individual', city: '', state: '', pinCode: '' },
    { id: '2', fullName: 'Priya S.', phone: '87654', email: 'priya@..', customerType: 'Corporate', city: '', state: '', pinCode: '' },
    { id: '3', fullName: 'Amit Shah', phone: '76543', email: 'amit@..', customerType: 'Individual', city: '', state: '', pinCode: '' },
    { id: '4', fullName: 'Sneha Patel', phone: '65432', email: 'sneha@..', customerType: 'Individual', city: '', state: '', pinCode: '' },
    { id: '5', fullName: 'Vikram Singh', phone: '54321', email: 'vikram@..', customerType: 'Corporate', city: '', state: '', pinCode: '' },
  ])

  const filteredCustomers = customers.filter(customer =>
    customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm) ||
    (customer.email ?? '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex)

  const handleSearch = () => {
    // Search functionality is already handled by filteredCustomers
    setCurrentPage(1) // Reset to first page on new search
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Sales Module</h1>
          </div>
        </div>

        <div className="p-6">
          {/* Page Header */}
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-[#111827]">👥 Customer Management</h1>
            <Link href="/sales/customers/new">
              <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-11 px-6 rounded-lg font-medium">
                <Plus className="h-4 w-4 mr-2" />
                ➕ Add Customer
              </Button>
            </Link>
          </div>

          {/* Search Bar */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
            <CardContent className="p-5">
              <div className="mb-4">
                <div className="flex items-center space-x-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      type="text"
                      placeholder="Search by Name, Phone, Email, ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 h-11 border-2 border-[#E5E7EB] rounded-lg text-base"
                    />
                  </div>
                  <Button 
                    onClick={handleSearch}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white h-11 px-6 rounded-lg"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search 🔍
                  </Button>
                </div>
              </div>
              
              {/* Search Filters */}
              <div className="flex items-center space-x-2 flex-wrap">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveFilter(activeFilter === 'phone' ? null : 'phone')}
                  className={`h-9 px-4 rounded-md text-sm border border-[#E5E7EB] ${
                    activeFilter === 'phone' 
                      ? 'bg-[#2563EB] text-white border-[#2563EB]' 
                      : 'bg-[#F9FAFB] text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <Phone className="h-4 w-4 mr-1" />
                  📱 Phone
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveFilter(activeFilter === 'email' ? null : 'email')}
                  className={`h-9 px-4 rounded-md text-sm border border-[#E5E7EB] ${
                    activeFilter === 'email' 
                      ? 'bg-[#2563EB] text-white border-[#2563EB]' 
                      : 'bg-[#F9FAFB] text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <Mail className="h-4 w-4 mr-1" />
                  ✉️ Email
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveFilter(activeFilter === 'id' ? null : 'id')}
                  className={`h-9 px-4 rounded-md text-sm border border-[#E5E7EB] ${
                    activeFilter === 'id' 
                      ? 'bg-[#2563EB] text-white border-[#2563EB]' 
                      : 'bg-[#F9FAFB] text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <User className="h-4 w-4 mr-1" />
                  🆔 ID
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveFilter(activeFilter === 'location' ? null : 'location')}
                  className={`h-9 px-4 rounded-md text-sm border border-[#E5E7EB] ${
                    activeFilter === 'location' 
                      ? 'bg-[#2563EB] text-white border-[#2563EB]' 
                      : 'bg-[#F9FAFB] text-[#111827] hover:bg-[#F3F4F6]'
                  }`}
                >
                  <MapPin className="h-4 w-4 mr-1" />
                  📍 Location
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-4 rounded-md text-sm border border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:bg-[#F3F4F6]"
                >
                  <Filter className="h-4 w-4 mr-1" />
                  Filters ▼
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Customer List Table */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F9FAFB] border-b-2 border-[#E5E7EB]">
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">#</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Name</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Phone</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Email</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Type</th>
                    <th className="h-12 px-4 text-left text-sm font-semibold text-[#374151]">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCustomers.map((customer, index) => (
                    <tr 
                      key={customer.id} 
                      className="h-16 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <td className="px-4 text-sm text-[#111827]">{index + 1}</td>
                      <td className="px-4 text-sm font-medium text-[#111827]">{customer.fullName}</td>
                      <td className="px-4 text-sm text-[#111827]">{customer.phone}...</td>
                      <td className="px-4 text-sm text-[#111827]">{customer.email}</td>
                      <td className="px-4 text-sm text-[#111827]">{customer.customerType === 'Individual' ? 'Indv' : 'Corp'}</td>
                      <td className="px-4">
                        <div className="flex items-center space-x-2">
                          <Link href={`/sales/customers/${customer.id}`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]">
                              <Eye className="h-4 w-4 text-[#6B7280]" />
                            </Button>
                          </Link>
                          <Link href={`/sales/customers/${customer.id}/edit`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md hover:bg-[#F3F4F6]">
                              <Edit className="h-4 w-4 text-[#6B7280]" />
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center h-12 border-t border-[#E5E7EB] bg-[#F9FAFB]">
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                >
                  ← Previous
                </Button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1
                  return (
                    <Button 
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`h-10 w-10 rounded-md ${
                        currentPage === page
                          ? 'bg-[#2563EB] text-white'
                          : 'border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {page}
                    </Button>
                  )
                })}
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="h-10 px-4 rounded-md border border-[#E5E7EB] disabled:opacity-50"
                >
                  Next →
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}