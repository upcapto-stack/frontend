'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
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
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
  ArrowRight, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react'

export default function ReturnAssetPage() {
  const [assetDetails, setAssetDetails] = useState({
    id: 'AST001',
    name: 'Dell Laptop XPS 13',
    employee: 'John Doe',
    employeeId: 'EMP001',
    issueDate: '20/01/2024',
    expectedReturn: '20/04/2024',
    daysAssigned: 15
  })

  const [returnDetails, setReturnDetails] = useState({
    returnDate: '04/02/2024',
    reason: 'Assignment Complete',
    condition: 'Excellent',
    accessories: {
      charger: true,
      mouse: true,
      bag: true
    },
    notes: 'Asset returned in excellent condition. No issues reported.'
  })

  const [conditionAssessment, setConditionAssessment] = useState({
    physical: 'Excellent',
    functionality: 'Working Perfectly',
    accessories: 'All Present',
    damage: 'None',
    maintenance: 'No'
  })

  const handleReturnAsset = () => {
    // Handle asset return logic
    console.log('Returning asset:', {
      asset: assetDetails,
      return: returnDetails,
      condition: conditionAssessment
    })
  }

  
  const handleCancel = () => {
    console.log('Cancel clicked');
    // TODO: Implement Cancel functionality
  };
return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Buttonvariant="outline" size="sm" onClick={handleArrowLeftclassNamew4h4mr2Back}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center">
                  <span className="text-2xl font-bold text-blue-600">RETURN ASSET</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-1 animate-pulse"></div>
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
                <Package className="w-5 h-5 text-blue-600" />
                Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Asset:</span>
                      <span className="text-gray-700">{assetDetails.name} ({assetDetails.id})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Assigned To:</span>
                      <span className="text-gray-700">{assetDetails.employee} ({assetDetails.employeeId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Issue Date:</span>
                      <span className="text-gray-700">{assetDetails.issueDate}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Expected Return:</span>
                      <span className="text-gray-700">{assetDetails.expectedReturn}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">Days Assigned:</span>
                      <span className="text-gray-700">{assetDetails.daysAssigned} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">Ready for Return</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Return Details */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Return Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Date*</label>
                    <input
                      type="date"
                      value={returnDetails.returnDate}
                      onChange={(e) => setReturnDetails({...returnDetails, returnDate: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Return Reason</label>
                    <select 
                      value={returnDetails.reason}
                      onChange={(e) => setReturnDetails({...returnDetails, reason: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Assignment Complete</option>
                      <option>Employee Transfer</option>
                      <option>Asset Upgrade</option>
                      <option>End of Project</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Asset Condition</label>
                    <select 
                      value={returnDetails.condition}
                      onChange={(e) => setReturnDetails({...returnDetails, condition: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                      <option>Damaged</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">All Accessories Returned</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.charger}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, charger: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Charger</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.mouse}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, mouse: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Mouse</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={returnDetails.accessories.bag}
                          onChange={(e) => setReturnDetails({
                            ...returnDetails, 
                            accessories: {...returnDetails.accessories, bag: e.target.checked}
                          })}
                        />
                        <span className="text-sm text-gray-700">Bag</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={returnDetails.notes}
                      onChange={(e) => setReturnDetails({...returnDetails, notes: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Additional notes about the return..."
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Condition Assessment */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                Condition Assessment
              </CardTitle>
              <CardDescription>Detailed assessment of the returned asset</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Physical Condition</label>
                    <select 
                      value={conditionAssessment.physical}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, physical: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Excellent</option>
                      <option>Good</option>
                      <option>Fair</option>
                      <option>Poor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Functionality</label>
                    <select 
                      value={conditionAssessment.functionality}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, functionality: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Working Perfectly</option>
                      <option>Minor Issues</option>
                      <option>Major Issues</option>
                      <option>Not Working</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Accessories</label>
                    <select 
                      value={conditionAssessment.accessories}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, accessories: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>All Present</option>
                      <option>Some Missing</option>
                      <option>Most Missing</option>
                      <option>None Present</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Damage Report</label>
                    <select 
                      value={conditionAssessment.damage}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, damage: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>None</option>
                      <option>Minor Scratches</option>
                      <option>Visible Damage</option>
                      <option>Severe Damage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Required</label>
                    <select 
                      value={conditionAssessment.maintenance}
                      onChange={(e) => setConditionAssessment({...conditionAssessment, maintenance: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>No</option>
                      <option>Minor Cleaning</option>
                      <option>Software Update</option>
                      <option>Hardware Repair</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-blue-800">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">Return Summary</span>
                    </div>
                    <div className="text-sm text-blue-700 mt-2">
                      <div>Days Assigned: {assetDetails.daysAssigned} days</div>
                      <div>Condition: {returnDetails.condition}</div>
                      <div>Accessories: {Object.values(returnDetails.accessories).filter(Boolean).length}/3 returned</div>
                    </div>
                  </div>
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
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={handleReturnAsset}
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Return Asset
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
