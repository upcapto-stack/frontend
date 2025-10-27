'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { 
  Crown,
  UserCheck,
  User,
  Building2,
  ArrowLeft,
  Shield,
  Users,
  Settings,
  CheckCircle,
  Star,
  Trophy,
  BarChart3
} from 'lucide-react'

export default function RoleSelector() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState('')

  const roles = [
    {
      id: 'admin',
      name: 'Administrator',
      description: 'Full system access, organization-wide view, all controls',
      icon: Crown,
      color: 'red',
      features: [
        'Organization-wide performance overview',
        'Store performance ranking',
        'Employee performance management',
        'System configuration and settings',
        'Advanced analytics and reporting',
        'Incentive structure management'
      ],
      access: 'Full Access',
      path: '/performance/admin'
    },
    {
      id: 'hr',
      name: 'HR Manager',
      description: 'Team management, performance reviews, employee oversight',
      icon: UserCheck,
      color: 'blue',
      features: [
        'Team performance management',
        'Employee performance tracking',
        'Performance review scheduling',
        'Goal setting and monitoring',
        'Team analytics and reporting',
        'HR-specific controls'
      ],
      access: 'Team Management',
      path: '/performance/hr'
    },
    {
      id: 'employee',
      name: 'Employee',
      description: 'Personal performance tracking, goals, achievements',
      icon: User,
      color: 'green',
      features: [
        'Personal performance dashboard',
        'Individual goal tracking',
        'Achievement history',
        'Performance reviews',
        'Personal analytics',
        'Reward and incentive tracking'
      ],
      access: 'Personal Access',
      path: '/performance/employee'
    }
  ]

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
    const role = roles.find(r => r.id === roleId)
    if (role) {
      // Store role in localStorage for session
      localStorage.setItem('performanceRole', roleId)
      // Navigate to role-specific dashboard
      router.push(role.path)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/')}
                className="mr-3 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Select Your Role</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Performance Management System
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose your role to access the appropriate performance management features and controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => {
            const IconComponent = role.icon
            const isSelected = selectedRole === role.id
            
            return (
              <div
                key={role.id}
                className={`relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border-2 transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? `border-${role.color}-500 shadow-${role.color}-100 dark:shadow-${role.color}-900/20` 
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
                onClick={() => handleRoleSelect(role.id)}
              >
                {isSelected && (
                  <div className="absolute top-4 right-4">
                    <CheckCircle className={`w-6 h-6 text-${role.color}-500`} />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 bg-${role.color}-100 dark:bg-${role.color}-900/20 rounded-lg flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 text-${role.color}-600`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {role.name}
                      </h3>
                      <p className={`text-sm text-${role.color}-600 dark:text-${role.color}-400 font-medium`}>
                        {role.access}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {role.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {role.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <div className={`w-1.5 h-1.5 bg-${role.color}-500 rounded-full`}></div>
                          {feature}
                        </li>
                      ))}
                      {role.features.length > 3 && (
                        <li className="text-sm text-gray-500 dark:text-gray-400">
                          +{role.features.length - 3} more features
                        </li>
                      )}
                    </ul>
                  </div>
                  
                  <div className="mt-6">
                    <button
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                        isSelected
                          ? `bg-${role.color}-500 text-white hover:bg-${role.color}-600`
                          : `bg-${role.color}-50 text-${role.color}-600 hover:bg-${role.color}-100 dark:bg-${role.color}-900/20 dark:text-${role.color}-400 dark:hover:bg-${role.color}-900/30`
                      }`}
                    >
                      {isSelected ? 'Selected' : `Access as ${role.name}`}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Role Comparison */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Role Comparison
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Feature</th>
                  <th className="text-center py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <Crown className="w-4 h-4 text-red-500" />
                      <span className="text-sm font-medium">Admin</span>
                    </div>
                  </th>
                  <th className="text-center py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <UserCheck className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-medium">HR</span>
                    </div>
                  </th>
                  <th className="text-center py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <User className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-medium">Employee</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Performance Dashboard</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Goal Management</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Performance Reviews</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Incentive Management</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Analytics & Reporting</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Organization-wide View</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="w-5 h-5 mx-auto"></div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="w-5 h-5 mx-auto"></div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">Team Management</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="w-5 h-5 mx-auto"></div>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4 font-medium">System Configuration</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="w-5 h-5 mx-auto"></div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className="w-5 h-5 mx-auto"></div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Access */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Already know your role? Quick access:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/performance/admin"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
            >
              <Crown className="w-4 h-4" />
              Admin Access
            </Link>
            <Link
              href="/performance/hr"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
            >
              <UserCheck className="w-4 h-4" />
              HR Access
            </Link>
            <Link
              href="/performance/employee"
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
            >
              <User className="w-4 h-4" />
              Employee Access
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
