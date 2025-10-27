'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import AdminLayout from '@/components/layout/AdminLayout'
import { Users, Search, Filter, Plus, Edit, Trash2, Eye, UserCheck, Shield, Mail, Phone, Calendar, User, Star, Check, Download, MoreHorizontal } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  role: string
  store: string
  status: 'active' | 'inactive' | 'suspended'
  lastLogin: string
  createdAt: string
}

export default function UsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStore, setFilterStore] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])

  useEffect(() => {
    const demoUsers: User[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@company.com',
        role: 'Admin',
        store: 'Store A',
        status: 'active',
        lastLogin: '2024-12-19T10:30:00Z',
        createdAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@company.com',
        role: 'HR',
        store: 'Store B',
        status: 'active',
        lastLogin: '2024-12-19T09:15:00Z',
        createdAt: '2024-03-20'
      },
      {
        id: '3',
        name: 'Bob Wilson',
        email: 'bob@company.com',
        role: 'Employee',
        store: 'Store A',
        status: 'inactive',
        lastLogin: '2024-12-15T14:20:00Z',
        createdAt: '2024-06-10'
      },
      {
        id: '4',
        name: 'Alice M.',
        email: 'alice@company.com',
        role: 'Manager',
        store: 'Store C',
        status: 'active',
        lastLogin: '2024-12-19T11:00:00Z',
        createdAt: '2024-08-05'
      },
      {
        id: '5',
        name: 'Mike R.',
        email: 'mike@company.com',
        role: 'Employee',
        store: 'Store B',
        status: 'active',
        lastLogin: '2024-12-19T08:30:00Z',
        createdAt: '2024-02-28'
      }
    ]

    setTimeout(() => {
      setUsers(demoUsers)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role.toLowerCase() === filterRole.toLowerCase()
    const matchesStore = filterStore === 'all' || user.store.toLowerCase() === filterStore.toLowerCase()
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStore && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
      case 'inactive': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'suspended': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(filteredUsers.map(user => user.id))
    } else {
      setSelectedUsers([])
    }
  }

  const handleSelectUser = (userId: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers(prev => [...prev, userId])
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId))
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-200">Loading Users...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Main Container */}
          <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden">
            
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <Users className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">👥 USER MANAGEMENT TABLE</h1>
            </div>

            <div className="p-8">
              {/* Search & Filters */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-8 shadow-xl mb-8">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">SEARCH & FILTERS</h2>
                
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          type="text"
                          placeholder="🔍 Enter name, email, or ID..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 h-12 text-base"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4">
                      <select
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                        className="px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="all">All Roles ▼</option>
                        <option value="admin">Admin</option>
                        <option value="hr">HR</option>
                        <option value="manager">Manager</option>
                        <option value="employee">Employee</option>
                      </select>
                      
                      <select
                        value={filterStore}
                        onChange={(e) => setFilterStore(e.target.value)}
                        className="px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="all">All Stores ▼</option>
                        <option value="store a">Store A</option>
                        <option value="store b">Store B</option>
                        <option value="store c">Store C</option>
                      </select>
                      
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="all">All Status ▼</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <Button variant="gradient" className="h-12 px-8 text-base font-semibold">
                      [SEARCH]
                    </Button>
                  </div>
                </div>
              </div>

              {/* Users Table */}
              <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl shadow-xl overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white">USERS TABLE</h2>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 dark:bg-slate-700/50">
                      <tr>
                        <th className="px-6 py-4 text-left">
                          <Checkbox
                            checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                            onCheckedChange={handleSelectAll}
                          />
                        </th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">ID</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Avatar</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Role</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Store</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900 dark:text-white">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                          <td className="px-6 py-4">
                            <Checkbox
                              checked={selectedUsers.includes(user.id)}
                              onCheckedChange={(checked) => handleSelectUser(user.id, checked as boolean)}
                            />
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">{user.id}</td>
                          <td className="px-6 py-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {user.name.charAt(0)}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{user.name}</td>
                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{user.email}</td>
                          <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">{user.role}</td>
                          <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">{user.store}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                              {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-blue-600 hover:text-blue-800"
                            >
                              [Edit]
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bulk Actions */}
              <div className="mt-8">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6 shadow-xl">
                  <h3 className="text-lg font-bold text-center text-slate-900 dark:text-white mb-4">BULK ACTIONS</h3>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">Select All</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-800">
                        [Deactivate]
                      </Button>
                      <Button variant="outline" size="sm" className="text-green-600 hover:text-green-800">
                        [Activate]
                      </Button>
                      <Button variant="outline" size="sm" className="text-blue-600 hover:text-blue-800">
                        [Export]
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-800">
                        [Delete]
                      </Button>
                      <Button variant="outline" size="sm" className="text-purple-600 hover:text-purple-800">
                        [Send Email]
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pagination */}
              <div className="mt-8">
                <div className="bg-gradient-to-br from-white/90 to-white/70 dark:from-slate-800/90 dark:to-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 rounded-xl p-6 shadow-xl">
                  <h3 className="text-lg font-bold text-center text-slate-900 dark:text-white mb-4">PAGINATION</h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Showing 1-10 of 150 users
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">◀ Previous</Button>
                      <Button variant="gradient" size="sm">1</Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <Button variant="outline" size="sm">4</Button>
                      <Button variant="outline" size="sm">5</Button>
                      <Button variant="outline" size="sm">Next ▶</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

