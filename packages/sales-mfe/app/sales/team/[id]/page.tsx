'use client'

import React, { useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Edit, 
  User,
  Phone,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  TrendingUp,
  Target,
  Award,
  DollarSign
} from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  phone: string
  employeeId: string
  department: string
  designation: string
  territory: string
  joinDate: string
  manager: string
  status: string
  totalSales: number
  currentMonthSales: number
  targets: number
  achievements: number
  commissions: number
}

export default function TeamMemberViewPage() {
  const router = useRouter()
  const params = useParams()
  const memberId = params?.id != null ? String(params.id) : ''
  const [activeTab, setActiveTab] = useState<'overview' | 'performance' | 'activity'>('overview')

  const [member] = useState<TeamMember>({
    id: memberId,
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 9876543210',
    employeeId: 'EMP-001',
    department: 'Sales',
    designation: 'Sales Executive',
    territory: 'North Region',
    joinDate: '2023-01-15',
    manager: 'Sarah Johnson',
    status: 'Active',
    totalSales: 2450000,
    currentMonthSales: 125000,
    targets: 150000,
    achievements: 83,
    commissions: 12500
  })

  const recentActivities = [
    { id: '1', type: 'Sale', description: 'Completed sale #1234', amount: '₹25,000', date: '2024-01-20' },
    { id: '2', type: 'Meeting', description: 'Client meeting with ABC Corp', date: '2024-01-19' },
    { id: '3', type: 'Sale', description: 'Completed sale #1233', amount: '₹15,000', date: '2024-01-18' },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Inactive':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'On Leave':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => router.back()}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Team Member Details</h1>
              <p className="text-black dark:text-white">View and manage team member information</p>
            </div>
          </div>
          <Button 
            onClick={() => router.push(`/sales/team/${memberId}/edit`)}
            className="bg-orange-400 hover:bg-orange-600 text-white"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>

        {/* Member Header Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start space-x-6">
              <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-orange-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-2xl font-bold text-black dark:text-white">{member.name}</h2>
                  <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">{member.designation}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-black dark:text-white">{member.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-black dark:text-white">{member.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-black dark:text-white">ID: {member.employeeId}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Sales</p>
                    <p className="text-xl font-bold text-black dark:text-white">₹{member.totalSales.toLocaleString()}</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">This Month</p>
                    <p className="text-xl font-bold text-black dark:text-white">₹{member.currentMonthSales.toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Target Achievement</p>
                    <p className="text-xl font-bold text-black dark:text-white">{member.achievements}%</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Commissions</p>
                    <p className="text-xl font-bold text-black dark:text-white">₹{member.commissions.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Navigation */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'performance'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
              }`}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'activity'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
              }`}
            >
              Activity
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-black dark:text-white">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Full Name</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phone</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Employee ID</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.employeeId}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Work Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-black dark:text-white">Work Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Department</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.department}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Designation</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.designation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Territory</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.territory}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Reporting Manager</p>
                      <p className="text-sm font-medium text-black dark:text-white">{member.manager}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Join Date</p>
                      <p className="text-sm font-medium text-black dark:text-white">{new Date(member.joinDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                      <Badge className={getStatusColor(member.status)}>{member.status}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Sales Target
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-black dark:text-white mb-2">
                  ₹{member.targets.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly target</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Achievement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-black dark:text-white mb-2">
                  {member.achievements}%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {member.currentMonthSales.toLocaleString()} of {member.targets.toLocaleString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-black dark:text-white flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Commissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-black dark:text-white mb-2">
                  ₹{member.commissions.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">This month</p>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'activity' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-black dark:text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-orange-500 mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-black dark:text-white">{activity.description}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <p className="text-xs text-gray-600 dark:text-gray-400">{activity.date}</p>
                        {activity.amount && (
                          <p className="text-xs font-medium text-green-600">{activity.amount}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  )
}








