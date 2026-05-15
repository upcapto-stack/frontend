'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Phone, Mail, MapPin, User, CheckCircle2 } from 'lucide-react'
import type { Customer } from '@etelios/shared/api/customers'

interface CustomerSearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (customer: Customer) => void
  onAddNew: () => void
  onWalkIn: () => void
}

export function CustomerSearchModal({
  isOpen,
  onClose,
  onSelect,
  onAddNew,
  onWalkIn,
}: CustomerSearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'phone' | 'email' | 'id' | 'location'>('all')

  // Mock customers data
  const customers: Customer[] = [
    {
      id: '1',
      fullName: 'Raj Kumar',
      phone: '+91 98765 43210',
      email: 'raj@example.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      location: 'Mumbai',
      lastOrder: '2 days ago',
      lastPurchaseAmount: 5230,
    },
    {
      id: '2',
      fullName: 'Priya Sharma',
      phone: '+91 87654 32109',
      email: 'priya@example.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      location: 'Delhi',
      lastOrder: '5 days ago',
      lastPurchaseAmount: 2450,
    },
    {
      id: '3',
      fullName: 'Amit Shah',
      phone: '+91 76543 21098',
      email: 'amit@example.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      location: 'Bangalore',
      lastOrder: '1 week ago',
      lastPurchaseAmount: 8750,
    },
    {
      id: '4',
      fullName: 'Sneha Patel',
      phone: '+91 65432 10987',
      email: 'sneha@example.com',
      customerType: 'Individual',
      city: '',
      state: '',
      pinCode: '',
      location: 'Pune',
      lastOrder: '3 days ago',
      lastPurchaseAmount: 3890,
    },
  ]

  const filteredCustomers = customers.filter((customer) => {
    const query = searchQuery.toLowerCase()
    if (!query) return true

    switch (filter) {
      case 'phone':
        return customer.phone.toLowerCase().includes(query)
      case 'email':
        return (customer.email ?? '').toLowerCase().includes(query)
      case 'id':
        return customer.id.toLowerCase().includes(query)
      case 'location':
        return customer.location?.toLowerCase().includes(query) ?? false
      default:
        return (
          customer.fullName.toLowerCase().includes(query) ||
          customer.phone.toLowerCase().includes(query) ||
          (customer.email ?? '').toLowerCase().includes(query) ||
          (customer.location?.toLowerCase().includes(query) ?? false)
        )
    }
  })

  const handleSelect = (customer: Customer) => {
    onSelect(customer)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="👥 Select Customer"
      size="lg"
      className="max-w-[600px] max-h-[500px]"
    >
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search by Name, Phone, Email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filter === 'phone' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('phone')}
          >
            <Phone className="h-4 w-4 mr-1" />
            Phone
          </Button>
          <Button
            variant={filter === 'email' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('email')}
          >
            <Mail className="h-4 w-4 mr-1" />
            Email
          </Button>
          <Button
            variant={filter === 'id' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('id')}
          >
            🆔 ID
          </Button>
          <Button
            variant={filter === 'location' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('location')}
          >
            <MapPin className="h-4 w-4 mr-1" />
            Location
          </Button>
        </div>

        {/* Customer List */}
        <div className="max-h-96 overflow-y-auto space-y-2">
          {filteredCustomers.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No customers found
            </div>
          ) : (
            filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors min-h-[80px]"
                onClick={() => handleSelect(customer)}
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                    {customer.avatar ? (
                      <img
                        src={customer.avatar}
                        alt={customer.fullName}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="h-6 w-6" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-base">
                      {customer.fullName}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mt-1 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {customer.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {customer.email}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      Last Order: {customer.lastOrder} | ₹
                      {customer.lastPurchaseAmount?.toLocaleString()}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="w-[100px] h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-md flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSelect(customer)
                  }}
                >
                  <CheckCircle2 className="h-4 w-4 mr-1" />
                  Select
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="outline" className="flex-1" onClick={onWalkIn}>
            Walk-in Customer
          </Button>
          <Button className="flex-1" onClick={onAddNew}>
            ➕ Add New
          </Button>
        </div>
      </div>
    </Modal>
  )
}

