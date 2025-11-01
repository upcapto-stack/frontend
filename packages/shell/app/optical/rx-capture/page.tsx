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

  
  const handleUploadclassNamew4h4mr2UploadRx = () => {
    console.log('<Upload className="w-4 h-4 mr-2" />
                Upload Rx clicked');
    // TODO: Implement <Upload className="w-4 h-4 mr-2" />
                Upload Rx functionality
  };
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
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50" onClick={handleUploadclassNamew4h4mr2UploadRx}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Rx
              </Button>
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

  
  const handleSaveclassNamew4h4mr2SavePrescription = () => {
    console.log('<Save className="w-4 h-4 mr-2" />
                Save Prescription clicked');
    // TODO: Implement <Save className="w-4 h-4 mr-2" />
                Save Prescription functionality
  };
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

  
  const handleUploadclassNamew4h4mr2UploadRx = () => {
    console.log('<Upload className="w-4 h-4 mr-2" />
                Upload Rx clicked');
    // TODO: Implement <Upload className="w-4 h-4 mr-2" />
                Upload Rx functionality
  };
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
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50" onClick={handleUploadclassNamew4h4mr2UploadRx}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Rx
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleSaveclassNamew4h4mr2SavePrescription}>
                <Save className="w-4 h-4 mr-2" />
                Save Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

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

  
  const handleSaveclassNamew4h4mr2SavePrescription = () => {
    console.log('<Save className="w-4 h-4 mr-2" />
                Save Prescription clicked');
    // TODO: Implement <Save className="w-4 h-4 mr-2" />
                Save Prescription functionality
  };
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
              <Button variant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50">
                <Upload className="w-4 h-4 mr-2" />
                Upload Rx
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleSaveclassNamew4h4mr2SavePrescription}>
                <Save className="w-4 h-4 mr-2" />
                Save Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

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

  
  const handleSaveclassNamew4h4mr2SavePrescription = () => {
    console.log('<Save className="w-4 h-4 mr-2" />
                Save Prescription clicked');
    // TODO: Implement <Save className="w-4 h-4 mr-2" />
                Save Prescription functionality
  };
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

  
  const handleUploadclassNamew4h4mr2UploadRx = () => {
    console.log('<Upload className="w-4 h-4 mr-2" />
                Upload Rx clicked');
    // TODO: Implement <Upload className="w-4 h-4 mr-2" />
                Upload Rx functionality
  };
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

  
  const handleUploadclassNamew4h4mr2UploadRx = () => {
    console.log('<Upload className="w-4 h-4 mr-2" />
                Upload Rx clicked');
    // TODO: Implement <Upload className="w-4 h-4 mr-2" />
                Upload Rx functionality
  };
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
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50" onClick={handleUploadclassNamew4h4mr2UploadRx}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Rx
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                <Save className="w-4 h-4 mr-2" />
                Save Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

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

  
  const handleSaveclassNamew4h4mr2SavePrescription = () => {
    console.log('<Save className="w-4 h-4 mr-2" />
                Save Prescription clicked');
    // TODO: Implement <Save className="w-4 h-4 mr-2" />
                Save Prescription functionality
  };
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
              <Buttonvariant="outline" className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50" onClick={handleUploadclassNamew4h4mr2UploadRx}>
                <Upload className="w-4 h-4 mr-2" />
                Upload Rx
              </Button>
              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleSaveclassNamew4h4mr2SavePrescription}>
                <Save className="w-4 h-4 mr-2" />
                Save Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

              <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handleSaveclassNamew4h4mr2SavePrescription}>
                <Save className="w-4 h-4 mr-2" />
                Save Prescription
              </Button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

            </div>
          </div>
        </div>

        {/* Info Alert */}
        <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Prescription Entry Guidelines</p>
                <ul className="text-sm text-gray-200 space-y-1">
                  <li>• SPH (Sphere): Enter values between -20.00 to +20.00</li>
                  <li>• CYL (Cylinder): Enter values between -6.00 to 0.00</li>
                  <li>• AXIS: Enter values between 0 to 180 degrees</li>
                  <li>• PD (Pupillary Distance): Typically between 54mm to 74mm</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Prescription Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Right Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-400" />
                Right Eye (OD)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="right-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="right-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.rightEye.sph}
                  onChange={(e) => handleInputChange('rightEye', 'sph', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -20.00 to +20.00</p>
              </div>

              <div>
                <Label htmlFor="right-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="right-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.rightEye.cyl}
                  onChange={(e) => handleInputChange('rightEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: -6.00 to 0.00</p>
              </div>

              <div>
                <Label htmlFor="right-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="right-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.rightEye.axis}
                  onChange={(e) => handleInputChange('rightEye', 'axis', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 0 to 180 degrees</p>
              </div>

              <div>
                <Label htmlFor="right-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="right-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.rightEye.add}
                  onChange={(e) => handleInputChange('rightEye', 'add', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">For progressive/bifocal lenses</p>
              </div>

              <div>
                <Label htmlFor="right-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="right-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.rightEye.pd}
                  onChange={(e) => handleInputChange('rightEye', 'pd', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-300 mt-1">Range: 25mm to 40mm (monocular)</p>
              </div>
            </CardContent>
          </Card>

          {/* Left Eye */}
          <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-green-400" />
                Left Eye (OS)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <Label htmlFor="left-sph" className="text-sm font-semibold">SPH (Sphere)</Label>
                <Input
                  id="left-sph"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -2.50"
                  value={rxData.leftEye.sph}
                  onChange={(e) => handleInputChange('leftEye', 'sph', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-cyl" className="text-sm font-semibold">CYL (Cylinder)</Label>
                <Input
                  id="left-cyl"
                  type="number"
                  step="0.25"
                  placeholder="e.g., -1.50"
                  value={rxData.leftEye.cyl}
                  onChange={(e) => handleInputChange('leftEye', 'cyl', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-axis" className="text-sm font-semibold">AXIS</Label>
                <Input
                  id="left-axis"
                  type="number"
                  min="0"
                  max="180"
                  placeholder="e.g., 90"
                  value={rxData.leftEye.axis}
                  onChange={(e) => handleInputChange('leftEye', 'axis', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-add" className="text-sm font-semibold">ADD (Addition)</Label>
                <Input
                  id="left-add"
                  type="number"
                  step="0.25"
                  placeholder="e.g., +2.00"
                  value={rxData.leftEye.add}
                  onChange={(e) => handleInputChange('leftEye', 'add', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="left-pd" className="text-sm font-semibold">PD (Pupillary Distance)</Label>
                <Input
                  id="left-pd"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 32"
                  value={rxData.leftEye.pd}
                  onChange={(e) => handleInputChange('leftEye', 'pd', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="rx-type" className="text-sm font-semibold">Prescription Type</Label>
                <select
                  id="rx-type"
                  className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
                  value={rxData.prescriptionType}
                  onChange={(e) => setRxData({ ...rxData, prescriptionType: e.target.value })}
                >
                  <option value="single-vision">Single Vision</option>
                  <option value="bifocal">Bifocal</option>
                  <option value="progressive">Progressive</option>
                  <option value="reading">Reading Only</option>
                </select>
              </div>

              <div>
                <Label htmlFor="rx-date" className="text-sm font-semibold">Prescription Date</Label>
                <Input
                  id="rx-date"
                  type="date"
                  value={rxData.prescriptionDate}
                  onChange={(e) => setRxData({ ...rxData, prescriptionDate: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="doctor-name" className="text-sm font-semibold">Doctor Name</Label>
                <Input
                  id="doctor-name"
                  type="text"
                  placeholder="Dr. Sharma"
                  value={rxData.doctorName}
                  onChange={(e) => setRxData({ ...rxData, doctorName: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="mt-6">
              <Label htmlFor="notes" className="text-sm font-semibold">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                placeholder="Add any special notes or requirements..."
                value={rxData.notes}
                onChange={(e) => setRxData({ ...rxData, notes: e.target.value })}
                className="w-full mt-1 px-4 py-2 border border-white/30 rounded-lg bg-white/20 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="mt-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>Prescription Preview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Right Eye (OD)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.rightEye.pd || '-'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Left Eye (OS)
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-200">SPH:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.sph || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">CYL:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.cyl || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">AXIS:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.axis || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">ADD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.add || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-200">PD:</span>
                    <span className="ml-2 font-bold text-white">{rxData.leftEye.pd || '-'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Prescription Summary</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-200">Type:</span>
                  <span className="ml-2 font-bold text-white capitalize">{rxData.prescriptionType.replace('-', ' ')}</span>
                </div>
                <div>
                  <span className="text-gray-200">Date:</span>
                  <span className="ml-2 font-bold text-white">{rxData.prescriptionDate || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-200">Doctor:</span>
                  <span className="ml-2 font-bold text-white">{rxData.doctorName || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
