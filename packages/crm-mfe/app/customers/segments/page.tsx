'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Users,
  BarChart3,
  Settings,
  Plus,
  ArrowLeft,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Filter
} from 'lucide-react'

export default function CustomerSegments() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [newSegment, setNewSegment] = useState({
    name: '',
    description: '',
    rules: ''
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setNewSegment(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Creating Segment:', newSegment)
    alert('Segment Created!')
    setNewSegment({ name: '', description: '', rules: '' })
  }

  // Mock data
  const segmentStats = {
    totalSegments: 8,
    activeSegments: 6,
    segmentRules: 15,
    autoSegments: 3,
    highValue: 150,
    regularValue: 800,
    lowValue: 230,
    newCustomers: 45
  }

  const segments = [
    { id: 'SEG-001', name: 'High Value', description: 'Customers > ₹100K', customers: 150, rules: 3, status: 'Active' },
    { id: 'SEG-002', name: 'Regular Value', description: 'Customers ₹10K-100K', customers: 800, rules: 2, status: 'Active' },
    { id: 'SEG-003', name: 'Low Value', description: 'Customers < ₹10K', customers: 230, rules: 1, status: 'Active' },
    { id: 'SEG-004', name: 'New Customers', description: 'Customers < 30 days', customers: 45, rules: 1, status: 'Active' }
  ]

  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };
return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-40`}>
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => router.back()}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Customer Segments
              </h1>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Advanced segmentation with automated rules
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className={`${darkMode ? 'border-gray-600 text-gray-300' : 'border-gray-300 text-gray-700'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Segment Overview */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Segment Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg p-4 border ${darkMode ? 'border-gray-600' : 'border-blue-200'}`}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-blue-900'}`}>Total Segments</h3>
                  <BarChart3 className={`h-5 w-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-blue-900'}`}>{segmentStats.totalSegments} Segments</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
