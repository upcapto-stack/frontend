'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Search,
  Filter,
  Edit,
  MoreHorizontal,
  Download,
  Mail,
  UserPlus,
  Trash2,
  UserCheck,
  UserX,
  User,
  Users,
  Plus,
  X,
  Check} from 'lucide-react'

export default function UserManagementPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('All Roles')
  const [selectedStore, setSelectedStore] = useState('All Stores')
  const [selectedStatus, setSelectedStatus] = useState('All Status')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const [users] = useState([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@company.com',
      role: 'Admin',
      store: 'Store A',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@company.com',
      role: 'HR',
      store: 'Store B',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '3',
      name: 'Bob Wilson',
      email: 'bob@company.com',
      role: 'Employee',
      store: 'Store A',
      status: 'Inactive',
      avatar: '👤'
    },
    {
      id: '4',
      name: 'Alice M.',
      email: 'alice@company.com',
      role: 'Manager',
      store: 'Store C',
      status: 'Active',
      avatar: '👤'
    },
    {
      id: '5',
      name: 'Mike R.',
      email: 'mike@company.com',
      role: 'Employee',
      store: 'Store B',
      status: 'Active',
      avatar: '👤'
    }
  ])

  const roles = ['All Roles', 'Admin', 'HR', 'Manager', 'Employee']
  const stores = ['All Stores', 'Store A', 'Store B', 'Store C']
  const statuses = ['All Status', 'Active', 'Inactive', 'Pending']

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleSelectAll = () => {
    if (selectedUsers.length === users.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(users.map(user => user.id))
    }
  }

  const handleBulkAction = async (action: string) => {
    if (selectedUsers.length === 0) {
      alert('Please select users first')
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert(`${action} action performed on ${selectedUsers.length} users`)
      setSelectedUsers([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditUser = (userId: string) => {
    router.push(`/auth/users/${userId}/edit`)
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        user.id.includes(searchTerm)
    // display filter only — not route ACL
    const matchesRole = selectedRole === 'All Roles' || user.role === selectedRole
    const matchesStore = selectedStore === 'All Stores' || user.store === selectedStore
    const matchesStatus = selectedStatus === 'All Status' || user.status === selectedStatus

    return matchesSearch && matchesRole && matchesStore && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>
      case 'Pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">👥 USER MANAGEMENT TABLE</h1>
          <p className="text-gray-600">Manage system users, roles, and permissions</p>
        </div>

        {/* Search & Filters */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              SEARCH & FILTERS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search" className="text-sm font-medium text-gray-700">
                  Search:
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Enter name, email, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Role:</Label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Store:</Label>
                <select
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {stores.map(store => (
                    <option key={store} value={store}>{store}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Status:</Label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border-2 border-gray-300 focus:border-blue-500 focus:outline-none"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}