'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  ArrowLeft,
  Save,
  Loader2,
  Map,
  Users,
  DollarSign,
  MapPin
} from 'lucide-react'

export default function EditTerritoryPage() {
  const router = useRouter()
  const params = useParams()
  const territoryId = params?.id as string
  const [isLoading, setIsLoading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    region: 'North',
    status: 'Active',
    manager: '',
    assignedSalesReps: [] as string[],
    totalCustomers: 0,
    totalRevenue: 0,
    targetRevenue: 0,
    description: '',
    states: [] as string[],
    notes: ''
  })
  const [availableSalesReps, setAvailableSalesReps] = useState<string[]>([])
  const [availableStates, setAvailableStates] = useState<string[]>([])

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setAvailableSalesReps([
      'John Smith', 'Sarah Brown', 'Mike Johnson', 'Jennifer Davis', 
      'David Lee', 'Lisa Wilson', 'Priya Sharma', 'Raj Kumar'
    ])
    setAvailableStates([
      'Delhi', 'Haryana', 'Punjab', 'Himachal Pradesh', 'Uttar Pradesh',
      'Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh',
      'Maharashtra', 'Gujarat', 'Goa', 'West Bengal', 'Odisha', 'Jharkhand',
      'Madhya Pradesh', 'Chhattisgarh', 'Rajasthan'
    ])
  }, [])

  useEffect(() => {
    const fetchTerritory = async () => {
      try {
        const response = await fetchWithBrowserAuth(`/api/territories/${territoryId}`)
        const result = await response.json()
        
        if (result.success && result.data) {
          const territory = result.data
          setFormData({
            name: territory.name || '',
            code: territory.code || '',
            region: territory.region || 'North',
            status: territory.status || 'Active',
            manager: territory.manager || '',
            assignedSalesReps: territory.assignedSalesReps || [],
            totalCustomers: territory.totalCustomers || 0,
            totalRevenue: territory.totalRevenue || 0,
            targetRevenue: territory.targetRevenue || 0,
            description: territory.description || '',
            states: territory.states || [],
            notes: territory.notes || ''
          })
        }
      } catch (error) {
        console.error('Error fetching territory:', error)
      } finally {
        setLoading(false)
      }
    }

    if (territoryId) {
      fetchTerritory()
    }
  }, [territoryId])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSalesRepToggle = (rep: string) => {
    setFormData(prev => ({
      ...prev,
      assignedSalesReps: prev.assignedSalesReps.includes(rep)
        ? prev.assignedSalesReps.filter(r => r !== rep)
        : [...prev.assignedSalesReps, rep]
    }))
  }

  const handleStateToggle = (state: string) => {
    setFormData(prev => ({
      ...prev,
      states: prev.states.includes(state)
        ? prev.states.filter(s => s !== state)
        : [...prev.states, state]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setIsLoading(true)
    try {
      const response = await fetchWithBrowserAuth(`/api/territories/${territoryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const result = await response.json()
        if (result.success) {
          alert('✅ Territory updated successfully!')
          router.push(`/sales/territories/${territoryId}`)
        } else {
          alert('❌ Failed to update territory: ' + (result.error || 'Unknown error'))
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        alert('❌ Failed to update territory: ' + (errorData.error || 'Server error'))
      }
    } catch (error) {
      console.error('Error updating territory:', error)
      alert('❌ Error updating territory. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Edit Territory</h1>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto p-6">
          <form onSubmit={handleSubmit}>
            {/* Territory Information */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <Map className="h-5 w-5 mr-2" />
                  Territory Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-[#374151] mb-2 block">
                      Territory Name <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="code" className="text-sm font-medium text-[#374151] mb-2 block">
                      Code <span className="text-[#EF4444]">*</span>
                    </Label>
                    <Input
                      id="code"
                      name="code"
                      value={formData.code}
                      onChange={handleChange}
                      required
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="region" className="text-sm font-medium text-[#374151] mb-2 block">
                      Region
                    </Label>
                    <select
                      id="region"
                      name="region"
                      value={formData.region}
                      onChange={handleChange}
                      className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                    >
                      <option value="North">North</option>
                      <option value="South">South</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                      <option value="Central">Central</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="status" className="text-sm font-medium text-[#374151] mb-2 block">
                      Status
                    </Label>
                    <select
                      id="status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description" className="text-sm font-medium text-[#374151] mb-2 block">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter territory description..."
                    className="min-h-[100px] border-2 border-[#E5E7EB] rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Team Assignment */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Team Assignment
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <Label htmlFor="manager" className="text-sm font-medium text-[#374151] mb-2 block">
                    Territory Manager
                  </Label>
                  <select
                    id="manager"
                    name="manager"
                    value={formData.manager}
                    onChange={handleChange}
                    className="w-full h-11 border-2 border-[#E5E7EB] rounded-lg px-4"
                  >
                    <option value="">Select Manager</option>
                    {availableSalesReps.map(rep => (
                      <option key={rep} value={rep}>{rep}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-sm font-medium text-[#374151] mb-2 block">
                    Assigned Sales Representatives
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 border border-[#E5E7EB] rounded-lg">
                    {availableSalesReps.map(rep => (
                      <label key={rep} className="flex items-center space-x-2 cursor-pointer p-2 hover:bg-[#F9FAFB] rounded">
                        <input
                          type="checkbox"
                          checked={formData.assignedSalesReps.includes(rep)}
                          onChange={() => handleSalesRepToggle(rep)}
                          className="w-4 h-4 text-[#2563EB]"
                        />
                        <span className="text-sm text-[#111827]">{rep}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Geographic Coverage */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Geographic Coverage
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Label className="text-sm font-medium text-[#374151] mb-2 block">
                  States Covered
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto p-2 border border-[#E5E7EB] rounded-lg">
                  {availableStates.map(state => (
                    <label key={state} className="flex items-center space-x-2 cursor-pointer p-2 hover:bg-[#F9FAFB] rounded">
                      <input
                        type="checkbox"
                        checked={formData.states.includes(state)}
                        onChange={() => handleStateToggle(state)}
                        className="w-4 h-4 text-[#2563EB]"
                      />
                      <span className="text-sm text-[#111827]">{state}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Financial Targets */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827] flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Financial Targets
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="targetRevenue" className="text-sm font-medium text-[#374151] mb-2 block">
                      Target Revenue (₹)
                    </Label>
                    <Input
                      id="targetRevenue"
                      name="targetRevenue"
                      type="number"
                      value={formData.targetRevenue}
                      onChange={(e) => setFormData(prev => ({ ...prev, targetRevenue: parseFloat(e.target.value) || 0 }))}
                      min="0"
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="totalRevenue" className="text-sm font-medium text-[#374151] mb-2 block">
                      Current Revenue (₹)
                    </Label>
                    <Input
                      id="totalRevenue"
                      name="totalRevenue"
                      type="number"
                      value={formData.totalRevenue}
                      onChange={(e) => setFormData(prev => ({ ...prev, totalRevenue: parseFloat(e.target.value) || 0 }))}
                      min="0"
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="totalCustomers" className="text-sm font-medium text-[#374151] mb-2 block">
                      Total Customers
                    </Label>
                    <Input
                      id="totalCustomers"
                      name="totalCustomers"
                      type="number"
                      value={formData.totalCustomers}
                      onChange={(e) => setFormData(prev => ({ ...prev, totalCustomers: parseInt(e.target.value) || 0 }))}
                      min="0"
                      className="h-11 border-2 border-[#E5E7EB] rounded-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm mb-6">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Additional Notes</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter any additional notes about this territory..."
                  className="min-h-[100px] border-2 border-[#E5E7EB] rounded-lg"
                />
              </CardContent>
            </Card>

            {/* Form Actions */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-[#E5E7EB]">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                disabled={isLoading}
                className="h-11 px-6 border-2 border-[#E5E7EB] rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="h-11 px-6 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-semibold disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Update Territory
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}

