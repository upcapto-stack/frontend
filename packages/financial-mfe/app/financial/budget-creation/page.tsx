'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
  Save,
  Send,
  X
} from 'lucide-react'

export default function BudgetCreation() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [budgetData, setBudgetData] = useState({
    name: '',
    period: '',
    type: '',
    totalAmount: '',
    approvalRequired: true,
    approver: '',
    deadline: ''
  })

  const [categories, setCategories] = useState([
    { id: 1, name: 'Office Supplies', amount: '100000', description: 'Office supplies and stationery' },
    { id: 2, name: 'Marketing', amount: '200000', description: 'Marketing and advertising' },
    { id: 3, name: 'Salaries', amount: '1500000', description: 'Employee salaries and benefits' },
    { id: 4, name: 'Rent', amount: '300000', description: 'Office rent and utilities' },
    { id: 5, name: 'IT & Software', amount: '150000', description: 'IT infrastructure and software' }
  ])

  const [newCategory, setNewCategory] = useState({
    name: '',
    amount: '',
    description: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleInputChange = (field: string, value: string) => {
    setBudgetData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.amount) {
      const category = {
        id: categories.length + 1,
        name: newCategory.name,
        amount: newCategory.amount,
        description: newCategory.description
      }
      setCategories([...categories, category])
      setNewCategory({ name: '', amount: '', description: '' })
    }
  }

  const handleDeleteCategory = (id: number) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  const handleSaveDraft = () => {
    alert('Budget saved as draft successfully!')
  }

  const handleSubmitForApproval = () => {
    alert('Budget submitted for approval successfully!')
  }

  const totalBudget = categories.reduce((sum, cat) => sum + parseInt(cat.amount || '0'), 0)

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget Creation
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Setup */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Setup
            </CardTitle>
            <CardDescription>
              Configure your budget parameters and settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budgetName">Budget Name</Label>
                <Input
                  id="budgetName"
                  placeholder="Enter budget name"
                  value={budgetData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetPeriod">Budget Period</Label>
                <Select value={budgetData.period} onValueChange={(value) => handleInputChange('period', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetType">Budget Type</Label>
                <Select value={budgetData.type} onValueChange={(value) => handleInputChange('type', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operating">Operating</SelectItem>
                    <SelectItem value="capital">Capital</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="department">Department</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalAmount">Total Budget Amount</Label>
                <Input
                  id="totalAmount"
                  placeholder="Enter total budget amount"
                  value={budgetData.totalAmount}
                  onChange={(e) => handleInputChange('totalAmount', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Categories */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Categories
            </CardTitle>
            <CardDescription>
              Define your budget categories and allocations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.id} className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <Label className="text-sm font-medium">Category</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.name}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Amount</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        ₹{parseInt(category.amount).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Description</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.description}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
  Save,
  Send,
  X
} from 'lucide-react'

export default function BudgetCreation() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [budgetData, setBudgetData] = useState({
    name: '',
    period: '',
    type: '',
    totalAmount: '',
    approvalRequired: true,
    approver: '',
    deadline: ''
  })

  const [categories, setCategories] = useState([
    { id: 1, name: 'Office Supplies', amount: '100000', description: 'Office supplies and stationery' },
    { id: 2, name: 'Marketing', amount: '200000', description: 'Marketing and advertising' },
    { id: 3, name: 'Salaries', amount: '1500000', description: 'Employee salaries and benefits' },
    { id: 4, name: 'Rent', amount: '300000', description: 'Office rent and utilities' },
    { id: 5, name: 'IT & Software', amount: '150000', description: 'IT infrastructure and software' }
  ])

  const [newCategory, setNewCategory] = useState({
    name: '',
    amount: '',
    description: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleInputChange = (field: string, value: string) => {
    setBudgetData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.amount) {
      const category = {
        id: categories.length + 1,
        name: newCategory.name,
        amount: newCategory.amount,
        description: newCategory.description
      }
      setCategories([...categories, category])
      setNewCategory({ name: '', amount: '', description: '' })
    }
  }

  const handleDeleteCategory = (id: number) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  const handleSaveDraft = () => {
    alert('Budget saved as draft successfully!')
  }

  const handleSubmitForApproval = () => {
    alert('Budget submitted for approval successfully!')
  }

  const totalBudget = categories.reduce((sum, cat) => sum + parseInt(cat.amount || '0'), 0)

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget Creation
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Setup */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Setup
            </CardTitle>
            <CardDescription>
              Configure your budget parameters and settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budgetName">Budget Name</Label>
                <Input
                  id="budgetName"
                  placeholder="Enter budget name"
                  value={budgetData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetPeriod">Budget Period</Label>
                <Select value={budgetData.period} onValueChange={(value) => handleInputChange('period', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetType">Budget Type</Label>
                <Select value={budgetData.type} onValueChange={(value) => handleInputChange('type', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operating">Operating</SelectItem>
                    <SelectItem value="capital">Capital</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="department">Department</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalAmount">Total Budget Amount</Label>
                <Input
                  id="totalAmount"
                  placeholder="Enter total budget amount"
                  value={budgetData.totalAmount}
                  onChange={(e) => handleInputChange('totalAmount', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Categories */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Categories
            </CardTitle>
            <CardDescription>
              Define your budget categories and allocations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.id} className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <Label className="text-sm font-medium">Category</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.name}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Amount</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        ₹{parseInt(category.amount).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Description</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.description}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Buttonsize="sm" variant="outline" onClick={handleEditclassNameh4w4}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteCategory(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add New Category */}
              <div className={`p-4 rounded-lg border-2 border-dashed ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Add New Category
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryName">Category Name</Label>
                    <Input
                      id="newCategoryName"
                      placeholder="Enter category name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryAmount">Amount</Label>
                    <Input
                      id="newCategoryAmount"
                      placeholder="Enter amount"
                      value={newCategory.amount}
                      onChange={(e) => setNewCategory({...newCategory, amount: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryDescription">Description</Label>
                    <Input
                      id="newCategoryDescription"
                      placeholder="Enter description"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
                <Button onClick={handleAddCategory} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Approval */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Approval
            </CardTitle>
            <CardDescription>
              Configure approval settings and workflow
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="approvalRequired"
                  checked={budgetData.approvalRequired}
                  onCheckedChange={(checked) => handleInputChange('approvalRequired', checked.toString())}
                />
                <Label htmlFor="approvalRequired">Approval Required</Label>
              </div>
              
              {budgetData.approvalRequired && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="approver">Approver</Label>
                    <Select value={budgetData.approver} onValueChange={(value) => handleInputChange('approver', value)}>
                      <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                        <SelectValue placeholder="Select approver" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="director">Director</SelectItem>
                        <SelectItem value="ceo">CEO</SelectItem>
                        <SelectItem value="finance">Finance Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Approval Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={budgetData.deadline}
                      onChange={(e) => handleInputChange('deadline', e.target.value)}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Budget Summary */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Budget</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹{totalBudget.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Categories</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {categories.length}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Period</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {budgetData.period || 'Not selected'}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Draft
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button onClick={handleSaveDraft} variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Button variant="outline">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteCategory(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add New Category */}
              <div className={`p-4 rounded-lg border-2 border-dashed ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Add New Category
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryName">Category Name</Label>
                    <Input
                      id="newCategoryName"
                      placeholder="Enter category name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryAmount">Amount</Label>
                    <Input
                      id="newCategoryAmount"
                      placeholder="Enter amount"
                      value={newCategory.amount}
                      onChange={(e) => setNewCategory({...newCategory, amount: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryDescription">Description</Label>
                    <Input
                      id="newCategoryDescription"
                      placeholder="Enter description"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
                <Button onClick={handleAddCategory} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Approval */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Approval
            </CardTitle>
            <CardDescription>
              Configure approval settings and workflow
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="approvalRequired"
                  checked={budgetData.approvalRequired}
                  onCheckedChange={(checked) => handleInputChange('approvalRequired', checked.toString())}
                />
                <Label htmlFor="approvalRequired">Approval Required</Label>
              </div>
              
              {budgetData.approvalRequired && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="approver">Approver</Label>
                    <Select value={budgetData.approver} onValueChange={(value) => handleInputChange('approver', value)}>
                      <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                        <SelectValue placeholder="Select approver" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="director">Director</SelectItem>
                        <SelectItem value="ceo">CEO</SelectItem>
                        <SelectItem value="finance">Finance Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Approval Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={budgetData.deadline}
                      onChange={(e) => handleInputChange('deadline', e.target.value)}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Budget Summary */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Budget</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹{totalBudget.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Categories</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {categories.length}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Period</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {budgetData.period || 'Not selected'}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Draft
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button onClick={handleSaveDraft} variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  ArrowLeft,
  Plus,
  Trash2,
  Edit,
  Save,
  Send,
  X
} from 'lucide-react'

export default function BudgetCreation() {
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(false)
  const [budgetData, setBudgetData] = useState({
    name: '',
    period: '',
    type: '',
    totalAmount: '',
    approvalRequired: true,
    approver: '',
    deadline: ''
  })

  const [categories, setCategories] = useState([
    { id: 1, name: 'Office Supplies', amount: '100000', description: 'Office supplies and stationery' },
    { id: 2, name: 'Marketing', amount: '200000', description: 'Marketing and advertising' },
    { id: 3, name: 'Salaries', amount: '1500000', description: 'Employee salaries and benefits' },
    { id: 4, name: 'Rent', amount: '300000', description: 'Office rent and utilities' },
    { id: 5, name: 'IT & Software', amount: '150000', description: 'IT infrastructure and software' }
  ])

  const [newCategory, setNewCategory] = useState({
    name: '',
    amount: '',
    description: ''
  })

  const handleBack = () => {
    router.back()
  }

  const handleInputChange = (field: string, value: string) => {
    setBudgetData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAddCategory = () => {
    if (newCategory.name && newCategory.amount) {
      const category = {
        id: categories.length + 1,
        name: newCategory.name,
        amount: newCategory.amount,
        description: newCategory.description
      }
      setCategories([...categories, category])
      setNewCategory({ name: '', amount: '', description: '' })
    }
  }

  const handleDeleteCategory = (id: number) => {
    setCategories(categories.filter(cat => cat.id !== id))
  }

  const handleSaveDraft = () => {
    alert('Budget saved as draft successfully!')
  }

  const handleSubmitForApproval = () => {
    alert('Budget submitted for approval successfully!')
  }

  const totalBudget = categories.reduce((sum, cat) => sum + parseInt(cat.amount || '0'), 0)

  
  const handleXclassNameh4w4mr2Cancel = () => {
    console.log('<X className="h-4 w-4 mr-2" />
                Cancel clicked');
    // TODO: Implement <X className="h-4 w-4 mr-2" />
                Cancel functionality
  };
return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                📊 Budget Creation
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center gap-2"
              >
                {darkMode ? '☀️' : '🌙'} {darkMode ? 'Light' : 'Dark'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Budget Setup */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Setup
            </CardTitle>
            <CardDescription>
              Configure your budget parameters and settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budgetName">Budget Name</Label>
                <Input
                  id="budgetName"
                  placeholder="Enter budget name"
                  value={budgetData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetPeriod">Budget Period</Label>
                <Select value={budgetData.period} onValueChange={(value) => handleInputChange('period', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="budgetType">Budget Type</Label>
                <Select value={budgetData.type} onValueChange={(value) => handleInputChange('type', value)}>
                  <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operating">Operating</SelectItem>
                    <SelectItem value="capital">Capital</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="department">Department</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalAmount">Total Budget Amount</Label>
                <Input
                  id="totalAmount"
                  placeholder="Enter total budget amount"
                  value={budgetData.totalAmount}
                  onChange={(e) => handleInputChange('totalAmount', e.target.value)}
                  className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Categories */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Categories
            </CardTitle>
            <CardDescription>
              Define your budget categories and allocations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categories.map((category) => (
                <div key={category.id} className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <Label className="text-sm font-medium">Category</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.name}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Amount</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        ₹{parseInt(category.amount).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Description</Label>
                      <div className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {category.description}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteCategory(category.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add New Category */}
              <div className={`p-4 rounded-lg border-2 border-dashed ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}>
                <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Add New Category
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryName">Category Name</Label>
                    <Input
                      id="newCategoryName"
                      placeholder="Enter category name"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryAmount">Amount</Label>
                    <Input
                      id="newCategoryAmount"
                      placeholder="Enter amount"
                      value={newCategory.amount}
                      onChange={(e) => setNewCategory({...newCategory, amount: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newCategoryDescription">Description</Label>
                    <Input
                      id="newCategoryDescription"
                      placeholder="Enter description"
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
                <Button onClick={handleAddCategory} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget Approval */}
        <Card className={`mb-8 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <CardHeader>
            <CardTitle className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Budget Approval
            </CardTitle>
            <CardDescription>
              Configure approval settings and workflow
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="approvalRequired"
                  checked={budgetData.approvalRequired}
                  onCheckedChange={(checked) => handleInputChange('approvalRequired', checked.toString())}
                />
                <Label htmlFor="approvalRequired">Approval Required</Label>
              </div>
              
              {budgetData.approvalRequired && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="approver">Approver</Label>
                    <Select value={budgetData.approver} onValueChange={(value) => handleInputChange('approver', value)}>
                      <SelectTrigger className={darkMode ? 'bg-gray-700 border-gray-600' : ''}>
                        <SelectValue placeholder="Select approver" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="director">Director</SelectItem>
                        <SelectItem value="ceo">CEO</SelectItem>
                        <SelectItem value="finance">Finance Team</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Approval Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={budgetData.deadline}
                      onChange={(e) => handleInputChange('deadline', e.target.value)}
                      className={darkMode ? 'bg-gray-700 border-gray-600' : ''}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Budget Summary */}
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Budget Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Budget</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ₹{totalBudget.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Categories</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {categories.length}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Period</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {budgetData.period || 'Not selected'}
                  </div>
                </div>
                <div>
                  <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Status</div>
                  <div className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Draft
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button onClick={handleSaveDraft} variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleSubmitForApproval}>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </Button>
              <Buttonvariant="outline" onClick={handleXclassNameh4w4mr2Cancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
