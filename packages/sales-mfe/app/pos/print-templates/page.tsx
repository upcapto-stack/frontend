'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit, Eye, Star, Trash2 } from 'lucide-react'

interface Template {
  id: string
  name: string
  type: 'thermal' | 'a4'
  width: string
  isDefault: boolean
}

export default function PrintTemplatesPage() {
  const router = useRouter()
  const [templates] = useState<Template[]>([
    {
      id: '1',
      name: 'Thermal Receipt (80mm)',
      type: 'thermal',
      width: '80mm',
      isDefault: true,
    },
    {
      id: '2',
      name: 'A4 Invoice',
      type: 'a4',
      width: 'A4',
      isDefault: false,
    },
  ])

  const handleSetDefault = (templateId: string) => {
    // Set template as default
    console.log('Setting default template:', templateId)
  }

  const handleDelete = (templateId: string) => {
    if (confirm('Are you sure you want to delete this template?')) {
      // Delete template
      console.log('Deleting template:', templateId)
    }
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-[#111827]">Print Templates</h1>
          </div>
          <Button className="bg-[#2563EB] text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Template
          </Button>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            {templates.map((template) => (
              <Card key={template.id} className="bg-white border border-[#E5E7EB] rounded-lg">
                <CardHeader className="border-b border-[#E5E7EB] flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-semibold text-[#111827]">
                      TEMPLATE: {template.name}
                    </CardTitle>
                    {template.isDefault && (
                      <Badge className="bg-blue-500 text-white mt-2">Default</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Preview Area */}
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-6">
                      <div className={`${template.type === 'thermal' ? 'w-64' : 'w-full'} mx-auto bg-white border-2 border-dashed border-[#E5E7EB] rounded p-4 text-center space-y-2 text-xs`}>
                        <div className="font-semibold mb-4">[LOGO]</div>
                        <div>Store Name</div>
                        <div>Invoice #: {'{invoice_no}'}</div>
                        <div>Date: {'{date}'}</div>
                        <div className="border-t border-gray-200 my-2"></div>
                        <div>Items: {'{items}'}</div>
                        <div className="border-t border-gray-200 my-2"></div>
                        <div>Total: {'{total}'}</div>
                        {template.type === 'a4' && (
                          <>
                            <div className="mt-4 text-left">
                              <p>Full invoice with all details</p>
                              <p>Customer information</p>
                              <p>Item breakdown</p>
                              <p>Tax information</p>
                              <p>Payment details</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Template Actions */}
                    <div className="flex flex-col justify-center space-y-3">
                      <Button variant="outline" className="w-full">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="outline" className="w-full">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => handleSetDefault(template.id)}
                        disabled={template.isDefault}
                      >
                        <Star className="h-4 w-4 mr-2" />
                        {template.isDefault ? 'Default Template' : 'Set Default'}
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(template.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

