'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Label } from '../../../components/ui/label'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import { Eye, Save, Upload, Download, Plus, Check, AlertCircle, Info, X, X as XIcon, Eye as EyeIcon, Plus as PlusIcon, Download as DownloadIcon, Upload as UploadIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function RxCapturePage() {
  const [rxData, setRxData] = useState({
    rightEye: {
      sph: '',
      cyl: '',
      axis: '',
      add: '',
      pd: ''
    },
    leftEye: {
      sph: '',
      cyl: '',
      axis: '',
      add: '',
      pd: ''
    },
    prescriptionType: 'single-vision',
    prescriptionDate: '',
    doctorName: '',
    notes: ''
  })

  const handleInputChange = (eye: 'rightEye' | 'leftEye', field: string, value: string) => {
    setRxData({
      ...rxData,
      [eye]: {
        ...rxData[eye],
        [field]: value
      }
    })
  }

  const validateRx = () => {
    // Validation logic
    const errors = []
    
    // SPH validation (-20.00 to +20.00)
    if (rxData.rightEye.sph && (parseFloat(rxData.rightEye.sph) < -20 || parseFloat(rxData.rightEye.sph) > 20)) {
      errors.push('Right Eye SPH must be between -20.00 and +20.00')
    }
    
    // CYL validation (-6.00 to 0.00)
    if (rxData.rightEye.cyl && (parseFloat(rxData.rightEye.cyl) < -6 || parseFloat(rxData.rightEye.cyl) > 0)) {
      errors.push('Right Eye CYL must be between -6.00 and 0.00')
    }
    
    // AXIS validation (0-180)
    if (rxData.rightEye.axis && (parseInt(rxData.rightEye.axis) < 0 || parseInt(rxData.rightEye.axis) > 180)) {
      errors.push('Right Eye AXIS must be between 0 and 180')
    }

    return errors
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Eye className="w-8 h-8 mr-3 text-blue-400" />
                Prescription Capture
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Digital prescription entry with validation (Lenskart-style)
              </p>
            </div>
            <div className="flex gap-3">
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}