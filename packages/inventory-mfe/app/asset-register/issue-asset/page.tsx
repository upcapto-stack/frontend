'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Button variant="outline" size="lg">
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleArrowLeftclassNamew4h4mr2Back = () => {
    console.log('<ArrowLeft className="w-4 h-4 mr-2" />
                Back clicked');
    // TODO: Implement <ArrowLeft className="w-4 h-4 mr-2" />
                Back functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  CheckCircle, 
  User, 
  Calendar,
  FileText,
  AlertCircle,
  Shield,
  Clock
} from 'lucide-react'

export default function IssueAssetPage() {
  const [selectedAsset, setSelectedAsset] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    category: 'IT Equipment',
    condition: 'Excellent',
    status: 'Available',
    location: 'Head Office',
    lastAssigned: 'Never'
  })

  const [selectedEmployee, setSelectedEmployee] = useState({
    id: 'EMP001',
    name: 'John Doe',
    department: 'IT Department',
    currentAssets: 2,
    assetLimit: 5,
    previousAssignments: 3,
    returnRate: 100
  })

  const [assignmentDetails, setAssignmentDetails] = useState({
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    purpose: 'Business Use',
    assignmentType: 'Temporary',
    duration: '3 months',
    notes: 'For software development work and client meetings'
  })

  const [termsAccepted, setTermsAccepted] = useState({
    responsibility: false,
    returnCondition: false,
    damageReport: false,
    terminationReturn: false,
    acknowledgment: false
  })

  const handleIssueAsset = () => {
    // Handle asset issue logic
    console.log('Issuing asset:', {
      asset: selectedAsset,
      employee: selectedEmployee,
      details: assignmentDetails,
      terms: termsAccepted
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-orange-600">ISSUE ASSET</span>
                  <div className="w-2 h-2 bg-amber-500 rounded-full ml-1 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="space-y-6">
          {/* Asset Information */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-orange-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Selected Asset</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedAsset.name} ({selectedAsset.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Category: {selectedAsset.category} • Condition: {selectedAsset.condition} • Status: {selectedAsset.status}
                    </div>
                    <div className="text-sm text-gray-600">
                      Current Location: {selectedAsset.location} • Last Assigned: {selectedAsset.lastAssigned}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asset Details</label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Excellent</Badge>
                    </div>
                    <div className="text-sm text-gray-600">
                      Serial Number: DLXPS13-2024-001<br />
                      Purchase Date: 15/12/2023<br />
                      Warranty: Until 15/12/2025
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employee Selection */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                Employee Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Employee*</label>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{selectedEmployee.name} ({selectedEmployee.id})</div>
                    <div className="text-sm text-gray-600 mt-1">
                      Department: {selectedEmployee.department} • Current Assets: {selectedEmployee.currentAssets} • Asset Limit: {selectedEmployee.assetLimit}
                    </div>
                    <div className="text-sm text-gray-600">
                      Previous Assignments: {selectedEmployee.previousAssignments} • Return Rate: {selectedEmployee.returnRate}%
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-blue-800">Asset Limit</div>
                    <div className="text-lg font-bold text-blue-600">{selectedEmployee.assetLimit}</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-green-800">Return Rate</div>
                    <div className="text-lg font-bold text-green-600">{selectedEmployee.returnRate}%</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="text-sm font-medium text-orange-800">Current Assets</div>
                    <div className="text-lg font-bold text-orange-600">{selectedEmployee.currentAssets}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assignment Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                Assignment Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date*</label>
                    <input
                      type="date"
                      value={assignmentDetails.issueDate}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, issueDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expected Return (Optional)</label>
                    <input
                      type="date"
                      value={assignmentDetails.expectedReturn}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, expectedReturn: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Business Use</option>
                      <option>Personal Use</option>
                      <option>Training</option>
                      <option>Project Specific</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>Temporary</option>
                      <option>Permanent</option>
                      <option>Project Based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option>3 months</option>
                      <option>6 months</option>
                      <option>1 year</option>
                      <option>Indefinite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={assignmentDetails.notes}
                      onChange={(e) => setAssignmentDetails({...assignmentDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="Additional notes about the assignment..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms & Conditions */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-600" />
                Terms & Conditions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.responsibility}
                      onChange={(e) => setTermsAccepted({...termsAccepted, responsibility: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee acknowledges responsibility for asset care</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.returnCondition}
                      onChange={(e) => setTermsAccepted({...termsAccepted, returnCondition: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee agrees to return asset in good condition</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.damageReport}
                      onChange={(e) => setTermsAccepted({...termsAccepted, damageReport: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will report any damage or issues immediately</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.terminationReturn}
                      onChange={(e) => setTermsAccepted({...termsAccepted, terminationReturn: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Asset must be returned upon termination or role change</span>
                  </label>
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={termsAccepted.acknowledgment}
                      onChange={(e) => setTermsAccepted({...termsAccepted, acknowledgment: e.target.checked})}
                      className="mt-1"
                    />
                    <span className="text-sm text-gray-700">Employee will complete acknowledgment within 24 hours</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4">
            <Buttonvariant="outline" size="lg" onClick={handleCancel}>
              Cancel
            </Button>
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleIssueAsset}
              disabled={!Object.values(termsAccepted).every(Boolean)}
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Issue Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
