'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Edit, Trash2, TestTube, Save, RotateCcw, ArrowRight, Database, Settings } from 'lucide-react'

interface FieldMapping {
  id: string
  inventoryField: string
  erpField: string
  dataType: string
  required: boolean
  transformation?: string
}

interface TransformationRule {
  id: string
  name: string
  sourceField: string
  targetField: string
  transformation: string
  description: string
}

export default function DataMapping() {
  const [fieldMappings, setFieldMappings] = useState<FieldMapping[]>([])
  const [transformationRules, setTransformationRules] = useState<TransformationRule[]>([])
  const [showAddMapping, setShowAddMapping] = useState(false)
  const [showAddRule, setShowAddRule] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Mock data
  useEffect(() => {
    const mockFieldMappings: FieldMapping[] = [
      {
        id: '1',
        inventoryField: 'Product Name',
        erpField: 'MATNR',
        dataType: 'String',
        required: true
      },
      {
        id: '2',
        inventoryField: 'SKU',
        erpField: 'MATNR',
        dataType: 'String',
        required: true
      },
      {
        id: '3',
        inventoryField: 'Category',
        erpField: 'MATKL',
        dataType: 'String',
        required: true
      },
      {
        id: '4',
        inventoryField: 'Current Stock',
        erpField: 'LABST',
        dataType: 'Number',
        required: true
      },
      {
        id: '5',
        inventoryField: 'Unit Price',
        erpField: 'NETPR',
        dataType: 'Number',
        required: true
      },
      {
        id: '6',
        inventoryField: 'Location',
        erpField: 'WERKS',
        dataType: 'String',
        required: true
      },
      {
        id: '7',
        inventoryField: 'Supplier',
        erpField: 'LIFNR',
        dataType: 'String',
        required: false
      },
      {
        id: '8',
        inventoryField: 'Last Updated',
        erpField: 'LAEDA',
        dataType: 'Date',
        required: true
      }
    ]
    setFieldMappings(mockFieldMappings)

    const mockTransformationRules: TransformationRule[] = [
      {
        id: '1',
        name: 'Convert Currency',
        sourceField: 'NETPR',
        targetField: 'Unit Price',
        transformation: 'USD to INR',
        description: 'Convert USD prices to INR using current exchange rate'
      },
      {
        id: '2',
        name: 'Format Date',
        sourceField: 'LAEDA',
        targetField: 'Last Updated',
        transformation: 'DD/MM/YYYY',
        description: 'Format date from ERP format to standard DD/MM/YYYY'
      },
      {
        id: '3',
        name: 'Uppercase Text',
        sourceField: 'MATNR',
        targetField: 'SKU',
        transformation: 'To Upper Case',
        description: 'Convert SKU to uppercase for consistency'
      },
      {
        id: '4',
        name: 'Round Numbers',
        sourceField: 'LABST',
        targetField: 'Current Stock',
        transformation: 'Round to Integer',
        description: 'Round stock quantities to whole numbers'
      }
    ]
    setTransformationRules(mockTransformationRules)
  }, [])

  const handleAddMapping = () => {
    setShowAddMapping(true)
  }

  const handleAddRule = () => {
    setShowAddRule(true)
  }

  const handleEditMapping = (id: string) => {
    console.log(`Edit mapping ${id}`)
  }

  const handleDeleteMapping = (id: string) => {
    if (confirm('Are you sure you want to delete this field mapping?')) {
      setFieldMappings(prev => prev.filter(mapping => mapping.id !== id))
    }
  }

  const handleEditRule = (id: string) => {
    console.log(`Edit rule ${id}`)
  }

  const handleDeleteRule = (id: string) => {
    if (confirm('Are you sure you want to delete this transformation rule?')) {
      setTransformationRules(prev => prev.filter(rule => rule.id !== id))
    }
  }

  const handleTestMapping = async () => {
    setIsTesting(true)
    // Simulate mapping test
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsTesting(false)
    alert('Mapping test completed successfully!')
  }

  const handleSaveMapping = async () => {
    setIsSaving(true)
    // Simulate save
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert('Mapping configuration saved successfully!')
  }

  const handleResetMapping = () => {
    if (confirm('Are you sure you want to reset all mapping configurations?')) {
      // Reset to default mappings
      console.log('Resetting mappings...')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">🔗</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Data Field Mapping</h1>
                  <p className="text-sm text-gray-600">Configure data field mappings and transformations</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleTestMapping}
                disabled={isTesting}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TestTube className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                {isTesting ? 'Testing...' : 'Test Mapping'}
              </button>
              <button
                onClick={handleSaveMapping}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Field Mapping Configuration */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Field Mapping Configuration</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddMapping}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Mapping
                </button>
                <button
                  onClick={handleResetMapping}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Inventory System Field</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ERP System Field</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {fieldMappings.map((mapping) => (
                  <tr key={mapping.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{mapping.inventoryField}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{mapping.erpField}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{mapping.dataType}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        mapping.required ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {mapping.required ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditMapping(mapping.id)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMapping(mapping.id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Data Transformation Rules */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Data Transformation Rules</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAddRule}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Rule
                </button>
                <button
                  onClick={handleTestMapping}
                  disabled={isTesting}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <TestTube className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                  Test Mapping
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rule Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source Field</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target Field</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Transformation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/20">
                {transformationRules.map((rule) => (
                  <tr key={rule.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{rule.name}</div>
                        <div className="text-sm text-gray-500">{rule.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rule.sourceField}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rule.targetField}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rule.transformation}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditRule(rule.id)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteRule(rule.id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
