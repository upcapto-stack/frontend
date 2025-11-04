'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Building2, Plus, Edit, Trash2 } from 'lucide-react'

export default function VendorManagementPage() {
  const router = useRouter()
  const [vendors, setVendors] = useState([
    {
      id: 1,
      name: 'ABC Supplies Ltd',
      email: 'contact@abcsupplies.com',
      phone: '+1-555-0123',
      address: '123 Business St, City, State 12345',
      status: 'active'
    },
    {
      id: 2,
      name: 'XYZ Services Inc',
      email: 'info@xyzservices.com',
      phone: '+1-555-0456',
      address: '456 Service Ave, City, State 12345',
      status: 'active'
    }
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleAddVendor = () => {
    setShowForm(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newVendor = {
      id: vendors.length + 1,
      ...formData,
      status: 'active'
    }
    setVendors([...vendors, newVendor])
    setFormData({ name: '', email: '', phone: '', address: '' })
    setShowForm(false)
    alert('Vendor added successfully!')
  }

  const handleEdit = (id: number) => {
    console.log('Editing vendor:', id)
    alert('Edit vendor functionality')
  }

  const handleDelete = (id: number) => {
    console.log('Deleting vendor:', id)
    alert('Delete vendor functionality')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Building2 className="h-8 w-8 text-purple-600" />
                Vendor Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage vendor information and relationships
              </p>
            </div>
          </div>
          <Button onClick={handleAddVendor} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Vendor
          </Button>
        </div>

        {/* Add Vendor Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Add New Vendor</CardTitle>
              <CardDescription>
                Enter vendor information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Vendor Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter vendor name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Enter address"
                      rows={2}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Add Vendor
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}