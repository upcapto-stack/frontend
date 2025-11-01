'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import DataGrid from '@/components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Globe, Plus, Shield, CheckCircle, AlertCircle, Copy, ExternalLink, Settings, Lock, Edit, X, Info, Check, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Plus as PlusIcon, Shield as ShieldIcon, Lock as LockIcon, Globe as GlobeIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function DomainMappingPage() {
  const [showAddDomain, setShowAddDomain] = useState(false)
  const [newDomain, setNewDomain] = useState('')

  const domains = [
    {
      id: '1',
      domain: 'shop.etelios.com',
      type: 'subdomain',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-01-15',
      tenant: 'Etelios Optical',
      isPrimary: true
    },
    {
      id: '2',
      domain: 'myoptical.com',
      type: 'custom',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-03-20',
      tenant: 'Etelios Optical',
      isPrimary: false
    },
    {
      id: '3',
      domain: 'store.myoptical.com',
      type: 'subdomain',
      status: 'pending_verification',
      ssl: 'pending',
      addedDate: '2024-10-10',
      tenant: 'Etelios Optical',
      isPrimary: false
    }
  ]

  const dnsRecords = [
    { type: 'A', name: '@', value: '192.168.1.1', ttl: '3600' },
    { type: 'CNAME', name: 'www', value: 'etelios.com', ttl: '3600' },
    { type: 'TXT', name: '@', value: 'etelios-verification=abc123', ttl: '3600' }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending_verification: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      active: 'Active',
      pending_verification: 'Pending Verification',
      failed: 'Failed'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getSSLBadge = (ssl: string) => {
    return ssl === 'active'
      ? <Badge className="bg-green-100 text-green-700"><Lock className="h-3 w-3 mr-1" />SSL Active</Badge>
      : <Badge className="bg-yellow-100 text-yellow-700">SSL Pending</Badge>
  }

  const columns = [
    {
      key: 'domain',
      header: 'Domain',
      sortable: true,
      render: (value: string, row: { id: string; domain: string; status: string; ssl: boolean }) => (
        <div className="flex items-center gap-3">
          <Globe className="h-5 w-5 text-blue-400" />
          <div>
            <div className="font-semibold text-white">{value}</div>
            {row.isPrimary && <Badge variant="outline" className="text-xs mt-1">Primary</Badge>}
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value === 'custom' ? 'Custom Domain' : 'Subdomain'}</Badge>
      )
    },
    {
      key: 'ssl',
      header: 'SSL Status',
      sortable: true,
      render: (value: string) => getSSLBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    },
    {
      key: 'addedDate',
      header: 'Added Date',
      sortable: true
    }
  ]

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Globe className="w-8 h-8 mr-3 text-blue-400" />
                Domain Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Configure custom domains and SSL certificates
              </p>
            </div>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={() => setShowAddDomain(!showAddDomain)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Domain
            </Button>
          </div>
        </div>

        {/* Add Domain Form */}
        {showAddDomain && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
            <CardHeader>
              <CardTitle>Add New Domain</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Label>Domain Name</Label>
                  <Input
                    placeholder="yourdomain.com or subdomain.yourdomain.com"
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div className="flex gap-3">
                  'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import DataGrid from '@/components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Globe, Plus, Shield, CheckCircle, AlertCircle, Copy, ExternalLink, Settings, Lock, Edit, X, Info, Check, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Plus as PlusIcon, Shield as ShieldIcon, Lock as LockIcon, Globe as GlobeIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function DomainMappingPage() {
  const [showAddDomain, setShowAddDomain] = useState(false)
  const [newDomain, setNewDomain] = useState('')

  const domains = [
    {
      id: '1',
      domain: 'shop.etelios.com',
      type: 'subdomain',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-01-15',
      tenant: 'Etelios Optical',
      isPrimary: true
    },
    {
      id: '2',
      domain: 'myoptical.com',
      type: 'custom',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-03-20',
      tenant: 'Etelios Optical',
      isPrimary: false
    },
    {
      id: '3',
      domain: 'store.myoptical.com',
      type: 'subdomain',
      status: 'pending_verification',
      ssl: 'pending',
      addedDate: '2024-10-10',
      tenant: 'Etelios Optical',
      isPrimary: false
    }
  ]

  const dnsRecords = [
    { type: 'A', name: '@', value: '192.168.1.1', ttl: '3600' },
    { type: 'CNAME', name: 'www', value: 'etelios.com', ttl: '3600' },
    { type: 'TXT', name: '@', value: 'etelios-verification=abc123', ttl: '3600' }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending_verification: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      active: 'Active',
      pending_verification: 'Pending Verification',
      failed: 'Failed'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getSSLBadge = (ssl: string) => {
    return ssl === 'active'
      ? <Badge className="bg-green-100 text-green-700"><Lock className="h-3 w-3 mr-1" />SSL Active</Badge>
      : <Badge className="bg-yellow-100 text-yellow-700">SSL Pending</Badge>
  }

  const columns = [
    {
      key: 'domain',
      header: 'Domain',
      sortable: true,
      render: (value: string, row: { id: string; domain: string; status: string; ssl: boolean }) => (
        <div className="flex items-center gap-3">
          <Globe className="h-5 w-5 text-blue-400" />
          <div>
            <div className="font-semibold text-white">{value}</div>
            {row.isPrimary && <Badge variant="outline" className="text-xs mt-1">Primary</Badge>}
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value === 'custom' ? 'Custom Domain' : 'Subdomain'}</Badge>
      )
    },
    {
      key: 'ssl',
      header: 'SSL Status',
      sortable: true,
      render: (value: string) => getSSLBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    },
    {
      key: 'addedDate',
      header: 'Added Date',
      sortable: true
    }
  ]

  
  const handlePlusclassNameh4w4mr2AddDomain = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                    Add Domain clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                    Add Domain functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Globe className="w-8 h-8 mr-3 text-blue-400" />
                Domain Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Configure custom domains and SSL certificates
              </p>
            </div>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={() => setShowAddDomain(!showAddDomain)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Domain
            </Button>
          </div>
        </div>

        {/* Add Domain Form */}
        {showAddDomain && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
            <CardHeader>
              <CardTitle>Add New Domain</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Label>Domain Name</Label>
                  <Input
                    placeholder="yourdomain.com or subdomain.yourdomain.com"
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div className="flex gap-3">
                  <ButtonclassName="bg-gradient-to-r from-blue-600 to-purple-600" onClick={handlePlusclassNameh4w4mr2AddDomain}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Domain
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddDomain(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Domains List */}
        <DataGrid
          columns={columns}
          data={domains}
          pageSize={10}
          selectable={false}
          exportable={false}
          searchable={true}
          onView={(row) => console.log('View domain:', row)}
          onEdit={(row) => console.log('Edit domain:', row)}
          onDelete={(row) => console.log('Delete domain:', row)}
        />

        {/* DNS Configuration */}
        <Card className="mt-8">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>DNS Configuration</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-gray-200 mb-6">
              Add these DNS records to your domain provider to complete setup:
            </p>
            <div className="space-y-3">
              {dnsRecords.map((record, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-lg font-mono text-sm">
                  <div className="grid grid-cols-4 gap-4 flex-1">
                    <div>
                      <span className="text-gray-300">Type:</span>
                      <span className="ml-2 font-bold">{record.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-300">Name:</span>
                      <span className="ml-2 font-bold">{record.name}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-300">Value:</span>
                      <span className="ml-2 font-bold">{record.value}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SSL Info */}
        <Card className="mt-6">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              SSL Certificate
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-white mb-2">Automatic SSL Certificate</h4>
                <p className="text-gray-200 mb-4">
                  SSL certificates are automatically provisioned and renewed for all verified domains.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-200">
                  <Lock className="h-4 w-4" />
                  <span>256-bit encryption • Auto-renewal enabled</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}

                  <Button variant="outline" onClick={() => setShowAddDomain(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Domains List */}
        <DataGrid
          columns={columns}
          data={domains}
          pageSize={10}
          selectable={false}
          exportable={false}
          searchable={true}
          onView={(row) => console.log('View domain:', row)}
          onEdit={(row) => console.log('Edit domain:', row)}
          onDelete={(row) => console.log('Delete domain:', row)}
        />

        {/* DNS Configuration */}
        <Card className="mt-8">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>DNS Configuration</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-gray-200 mb-6">
              Add these DNS records to your domain provider to complete setup:
            </p>
            <div className="space-y-3">
              {dnsRecords.map((record, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-lg font-mono text-sm">
                  <div className="grid grid-cols-4 gap-4 flex-1">
                    <div>
                      <span className="text-gray-300">Type:</span>
                      <span className="ml-2 font-bold">{record.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-300">Name:</span>
                      <span className="ml-2 font-bold">{record.name}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-300">Value:</span>
                      <span className="ml-2 font-bold">{record.value}</span>
                    </div>
                  </div>
                  'use client'

import { useState } from 'react'
import AdminLayout from '@/components/layout/AdminLayout'
import DataGrid from '@/components/shared/DataGrid'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Globe, Plus, Shield, CheckCircle, AlertCircle, Copy, ExternalLink, Settings, Lock, Edit, X, Info, Check, X as XIcon, Settings as SettingsIcon, Edit as EditIcon, Plus as PlusIcon, Shield as ShieldIcon, Lock as LockIcon, Globe as GlobeIcon, Info as InfoIcon, AlertCircle as AlertCircleIcon, Check as CheckIcon } from 'lucide-react'

export default function DomainMappingPage() {
  const [showAddDomain, setShowAddDomain] = useState(false)
  const [newDomain, setNewDomain] = useState('')

  const domains = [
    {
      id: '1',
      domain: 'shop.etelios.com',
      type: 'subdomain',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-01-15',
      tenant: 'Etelios Optical',
      isPrimary: true
    },
    {
      id: '2',
      domain: 'myoptical.com',
      type: 'custom',
      status: 'active',
      ssl: 'active',
      addedDate: '2024-03-20',
      tenant: 'Etelios Optical',
      isPrimary: false
    },
    {
      id: '3',
      domain: 'store.myoptical.com',
      type: 'subdomain',
      status: 'pending_verification',
      ssl: 'pending',
      addedDate: '2024-10-10',
      tenant: 'Etelios Optical',
      isPrimary: false
    }
  ]

  const dnsRecords = [
    { type: 'A', name: '@', value: '192.168.1.1', ttl: '3600' },
    { type: 'CNAME', name: 'www', value: 'etelios.com', ttl: '3600' },
    { type: 'TXT', name: '@', value: 'etelios-verification=abc123', ttl: '3600' }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      pending_verification: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    }
    const labels = {
      active: 'Active',
      pending_verification: 'Pending Verification',
      failed: 'Failed'
    }
    return <Badge className={styles[status as keyof typeof styles]}>{labels[status as keyof typeof labels]}</Badge>
  }

  const getSSLBadge = (ssl: string) => {
    return ssl === 'active'
      ? <Badge className="bg-green-100 text-green-700"><Lock className="h-3 w-3 mr-1" />SSL Active</Badge>
      : <Badge className="bg-yellow-100 text-yellow-700">SSL Pending</Badge>
  }

  const columns = [
    {
      key: 'domain',
      header: 'Domain',
      sortable: true,
      render: (value: string, row: { id: string; domain: string; status: string; ssl: boolean }) => (
        <div className="flex items-center gap-3">
          <Globe className="h-5 w-5 text-blue-400" />
          <div>
            <div className="font-semibold text-white">{value}</div>
            {row.isPrimary && <Badge variant="outline" className="text-xs mt-1">Primary</Badge>}
          </div>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Type',
      sortable: true,
      render: (value: string) => (
        <Badge variant="outline">{value === 'custom' ? 'Custom Domain' : 'Subdomain'}</Badge>
      )
    },
    {
      key: 'ssl',
      header: 'SSL Status',
      sortable: true,
      render: (value: string) => getSSLBadge(value)
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value: string) => getStatusBadge(value)
    },
    {
      key: 'addedDate',
      header: 'Added Date',
      sortable: true
    }
  ]

  
  const handleCopyclassNameh4w4 = () => {
    console.log('<Copy className="h-4 w-4" /> clicked');
    // TODO: Implement <Copy className="h-4 w-4" /> functionality
  };
return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
                <Globe className="w-8 h-8 mr-3 text-blue-400" />
                Domain Management
              </h1>
              <p className="text-gray-200 mt-2 text-lg">
                Configure custom domains and SSL certificates
              </p>
            </div>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={() => setShowAddDomain(!showAddDomain)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Domain
            </Button>
          </div>
        </div>

        {/* Add Domain Form */}
        {showAddDomain && (
          <Card className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
            <CardHeader>
              <CardTitle>Add New Domain</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <Label>Domain Name</Label>
                  <Input
                    placeholder="yourdomain.com or subdomain.yourdomain.com"
                    value={newDomain}
                    onChange={(e) => setNewDomain(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div className="flex gap-3">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Domain
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddDomain(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Domains List */}
        <DataGrid
          columns={columns}
          data={domains}
          pageSize={10}
          selectable={false}
          exportable={false}
          searchable={true}
          onView={(row) => console.log('View domain:', row)}
          onEdit={(row) => console.log('Edit domain:', row)}
          onDelete={(row) => console.log('Delete domain:', row)}
        />

        {/* DNS Configuration */}
        <Card className="mt-8">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <CardTitle>DNS Configuration</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <p className="text-gray-200 mb-6">
              Add these DNS records to your domain provider to complete setup:
            </p>
            <div className="space-y-3">
              {dnsRecords.map((record, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-lg font-mono text-sm">
                  <div className="grid grid-cols-4 gap-4 flex-1">
                    <div>
                      <span className="text-gray-300">Type:</span>
                      <span className="ml-2 font-bold">{record.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-300">Name:</span>
                      <span className="ml-2 font-bold">{record.name}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-300">Value:</span>
                      <span className="ml-2 font-bold">{record.value}</span>
                    </div>
                  </div>
                  <Buttonsize="sm" variant="ghost" onClick={handleCopyclassNameh4w4}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SSL Info */}
        <Card className="mt-6">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              SSL Certificate
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-white mb-2">Automatic SSL Certificate</h4>
                <p className="text-gray-200 mb-4">
                  SSL certificates are automatically provisioned and renewed for all verified domains.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-200">
                  <Lock className="h-4 w-4" />
                  <span>256-bit encryption • Auto-renewal enabled</span>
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
              ))}
            </div>
          </CardContent>
        </Card>

        {/* SSL Info */}
        <Card className="mt-6">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-400" />
              SSL Certificate
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-white mb-2">Automatic SSL Certificate</h4>
                <p className="text-gray-200 mb-4">
                  SSL certificates are automatically provisioned and renewed for all verified domains.
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-200">
                  <Lock className="h-4 w-4" />
                  <span>256-bit encryption • Auto-renewal enabled</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
