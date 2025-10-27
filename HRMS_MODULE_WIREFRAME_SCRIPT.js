/**
 * 🏢 HRMS MODULE - COMPREHENSIVE WIREFRAME SCRIPT
 * Complete HR Management System with all backend features
 * Based on lenstracksmarthrms backend analysis
 */

// ========================================
// HRMS MODULE WIREFRAME SCRIPT
// ========================================

const createHRMSModuleWireframes = () => {
  console.log('🏢 Creating HRMS Module Wireframes...');

  // ========================================
  // 1. EMPLOYEE MANAGEMENT SYSTEM
  // ========================================
  
  const employeeManagementPages = [
    {
      path: '/hr/employees',
      title: 'Employee Management',
      description: 'Complete employee lifecycle management',
      features: [
        'Employee Directory with advanced filtering',
        'Employee Profile Management',
        'Role & Permission Assignment',
        'Department & Hierarchy Management',
        'Employee Status Management (Active/Inactive/Terminated/On Leave)',
        'Reporting Structure Management',
        'Employee Document Management',
        'Bulk Employee Operations'
      ],
      components: [
        {
          name: 'EmployeeDataGrid',
          props: {
            columns: [
              { key: 'employeeId', label: 'Employee ID', sortable: true },
              { key: 'fullName', label: 'Name', sortable: true },
              { key: 'designation', label: 'Designation', sortable: true },
              { key: 'department', label: 'Department', sortable: true },
              { key: 'roleFamily', label: 'Role Family', sortable: true },
              { key: 'workLocation', label: 'Work Location', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'doj', label: 'Date of Joining', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE', 'TERMINATED', 'ON_LEAVE'] },
              { key: 'department', label: 'Department', options: [] },
              { key: 'roleFamily', label: 'Role Family', options: ['Sales', 'Optometry', 'Tech', 'Finance', 'HR', 'Operations', 'Warehouse', 'Lab', 'Fitting', 'Delivery'] },
              { key: 'store', label: 'Store', options: [] }
            ],
            actions: ['view', 'edit', 'delete', 'assign-role', 'change-status'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'EmployeeForm',
          props: {
            fields: [
              { key: 'employeeId', label: 'Employee ID', type: 'text', required: true },
              { key: 'code', label: 'Employee Code', type: 'text', required: true },
              { key: 'fullName', label: 'Full Name', type: 'text', required: true },
              { key: 'fatherName', label: 'Father Name', type: 'text' },
              { key: 'dob', label: 'Date of Birth', type: 'date' },
              { key: 'aadharMasked', label: 'Aadhar (Masked)', type: 'text' },
              { key: 'email', label: 'Email', type: 'email', required: true },
              { key: 'phone', label: 'Phone', type: 'tel', required: true },
              { key: 'designation', label: 'Designation', type: 'text', required: true },
              { key: 'gradeBand', label: 'Grade Band', type: 'text' },
              { key: 'roleFamily', label: 'Role Family', type: 'select', required: true, options: ['Sales', 'Optometry', 'Tech', 'Finance', 'HR', 'Operations', 'Warehouse', 'Lab', 'Fitting', 'Delivery'] },
              { key: 'department', label: 'Department', type: 'text', required: true },
              { key: 'reportingManager', label: 'Reporting Manager', type: 'select', options: [] },
              { key: 'workLocation', label: 'Work Location', type: 'object', fields: ['storeId', 'storeName', 'city', 'state', 'pincode'] },
              { key: 'doj', label: 'Date of Joining', type: 'date', required: true },
              { key: 'confirmationDate', label: 'Confirmation Date', type: 'date' },
              { key: 'uan', label: 'UAN', type: 'text' },
              { key: 'esiNo', label: 'ESI Number', type: 'text' },
              { key: 'currentAddress', label: 'Current Address', type: 'object', fields: ['lines', 'city', 'state', 'pincode'] },
              { key: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'TERMINATED', 'ON_LEAVE'], default: 'ACTIVE' }
            ]
          }
        }
      ]
    },
    {
      path: '/hr/employees/:id',
      title: 'Employee Profile',
      description: 'Detailed employee profile with all information',
      features: [
        'Complete Employee Information',
        'Personal Details & Contact Information',
        'Work History & Experience',
        'Document Management',
        'Performance Tracking',
        'Attendance History',
        'Salary & Benefits Information',
        'Transfer History'
      ],
      components: [
        {
          name: 'EmployeeProfile',
          props: {
            sections: [
              { key: 'personal', label: 'Personal Information', icon: 'User' },
              { key: 'work', label: 'Work Information', icon: 'Briefcase' },
              { key: 'documents', label: 'Documents', icon: 'FileText' },
              { key: 'performance', label: 'Performance', icon: 'TrendingUp' },
              { key: 'attendance', label: 'Attendance', icon: 'Clock' },
              { key: 'salary', label: 'Salary & Benefits', icon: 'DollarSign' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 2. STORE MANAGEMENT SYSTEM
  // ========================================
  
  const storeManagementPages = [
    {
      path: '/hr/stores',
      title: 'Store Management',
      description: 'Multi-store management system',
      features: [
        'Store Directory with Location Tracking',
        'Store Creation & Configuration',
        'Store Status Management',
        'Geographic Location Support',
        'Store-specific Employee Assignments',
        'Store Performance Analytics'
      ],
      components: [
        {
          name: 'StoreDataGrid',
          props: {
            columns: [
              { key: 'name', label: 'Store Name', sortable: true },
              { key: 'address', label: 'Address', sortable: true },
              { key: 'city', label: 'City', sortable: true },
              { key: 'state', label: 'State', sortable: true },
              { key: 'pincode', label: 'Pincode', sortable: true },
              { key: 'phone', label: 'Phone', sortable: true },
              { key: 'email', label: 'Email', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'employeeCount', label: 'Employees', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE'] },
              { key: 'state', label: 'State', options: [] },
              { key: 'city', label: 'City', options: [] }
            ],
            actions: ['view', 'edit', 'delete', 'manage-employees'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'StoreForm',
          props: {
            fields: [
              { key: 'name', label: 'Store Name', type: 'text', required: true },
              { key: 'address', label: 'Address', type: 'textarea', required: true },
              { key: 'city', label: 'City', type: 'text', required: true },
              { key: 'state', label: 'State', type: 'select', required: true, options: [] },
              { key: 'pincode', label: 'Pincode', type: 'text', required: true },
              { key: 'phone', label: 'Phone', type: 'tel', required: true },
              { key: 'email', label: 'Email', type: 'email', required: true },
              { key: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE'], default: 'ACTIVE' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 3. ATTENDANCE MANAGEMENT SYSTEM
  // ========================================
  
  const attendanceManagementPages = [
    {
      path: '/hr/attendance',
      title: 'Attendance Management',
      description: 'GPS-based attendance tracking system',
      features: [
        'GPS-based Check-in/Check-out',
        'Geofencing for Location Verification',
        'Attendance Approval Workflows',
        'Overtime Calculation',
        'Leave Management',
        'Attendance Reports & Analytics',
        'Bulk Attendance Operations'
      ],
      components: [
        {
          name: 'AttendanceDataGrid',
          props: {
            columns: [
              { key: 'employeeName', label: 'Employee', sortable: true },
              { key: 'employeeId', label: 'Employee ID', sortable: true },
              { key: 'date', label: 'Date', sortable: true },
              { key: 'checkIn', label: 'Check In', sortable: true },
              { key: 'checkOut', label: 'Check Out', sortable: true },
              { key: 'totalHours', label: 'Total Hours', sortable: true },
              { key: 'overtime', label: 'Overtime', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'location', label: 'Location', sortable: true }
            ],
            filters: [
              { key: 'dateRange', label: 'Date Range', type: 'daterange' },
              { key: 'employee', label: 'Employee', type: 'select', options: [] },
              { key: 'status', label: 'Status', options: ['PRESENT', 'ABSENT', 'LATE', 'HALF_DAY'] },
              { key: 'store', label: 'Store', options: [] }
            ],
            actions: ['view', 'edit', 'approve', 'reject'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'AttendanceForm',
          props: {
            fields: [
              { key: 'employeeId', label: 'Employee', type: 'select', required: true, options: [] },
              { key: 'date', label: 'Date', type: 'date', required: true },
              { key: 'checkIn', label: 'Check In Time', type: 'time', required: true },
              { key: 'checkOut', label: 'Check Out Time', type: 'time' },
              { key: 'location', label: 'Location', type: 'text' },
              { key: 'notes', label: 'Notes', type: 'textarea' },
              { key: 'status', label: 'Status', type: 'select', options: ['PRESENT', 'ABSENT', 'LATE', 'HALF_DAY'], default: 'PRESENT' }
            ]
          }
        }
      ]
    },
    {
      path: '/hr/attendance/check-in',
      title: 'Check In/Out',
      description: 'Employee check-in and check-out interface',
      features: [
        'GPS-based Location Verification',
        'Photo Capture for Verification',
        'Real-time Location Tracking',
        'Automatic Overtime Calculation',
        'Attendance History'
      ],
      components: [
        {
          name: 'CheckInOut',
          props: {
            features: [
              'GPS Location Detection',
              'Photo Capture',
              'Time Recording',
              'Location Verification',
              'Overtime Calculation'
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 4. TRANSFER MANAGEMENT SYSTEM
  // ========================================
  
  const transferManagementPages = [
    {
      path: '/hr/transfers',
      title: 'Transfer Management',
      description: 'Employee transfer request and approval system',
      features: [
        'Transfer Request Creation',
        'Multi-level Approval Workflows',
        'Automated Notifications',
        'Transfer Execution & Tracking',
        'Transfer History',
        'Bulk Transfer Operations'
      ],
      components: [
        {
          name: 'TransferDataGrid',
          props: {
            columns: [
              { key: 'employeeName', label: 'Employee', sortable: true },
              { key: 'fromStore', label: 'From Store', sortable: true },
              { key: 'toStore', label: 'To Store', sortable: true },
              { key: 'requestDate', label: 'Request Date', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'approvedBy', label: 'Approved By', sortable: true },
              { key: 'effectiveDate', label: 'Effective Date', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'] },
              { key: 'employee', label: 'Employee', type: 'select', options: [] },
              { key: 'store', label: 'Store', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'approve', 'reject', 'execute'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'TransferForm',
          props: {
            fields: [
              { key: 'employeeId', label: 'Employee', type: 'select', required: true, options: [] },
              { key: 'fromStoreId', label: 'From Store', type: 'select', required: true, options: [] },
              { key: 'toStoreId', label: 'To Store', type: 'select', required: true, options: [] },
              { key: 'reason', label: 'Transfer Reason', type: 'textarea', required: true },
              { key: 'effectiveDate', label: 'Effective Date', type: 'date', required: true },
              { key: 'notes', label: 'Additional Notes', type: 'textarea' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 5. ASSET MANAGEMENT SYSTEM
  // ========================================
  
  const assetManagementPages = [
    {
      path: '/hr/assets',
      title: 'Asset Management',
      description: 'Company asset tracking and management',
      features: [
        'Asset Registration & Tracking',
        'Asset Assignment to Employees',
        'Asset Maintenance & History',
        'Asset Transfer Management',
        'Asset Reports & Analytics',
        'Asset Depreciation Tracking'
      ],
      components: [
        {
          name: 'AssetDataGrid',
          props: {
            columns: [
              { key: 'assetId', label: 'Asset ID', sortable: true },
              { key: 'assetName', label: 'Asset Name', sortable: true },
              { key: 'category', label: 'Category', sortable: true },
              { key: 'assignedTo', label: 'Assigned To', sortable: true },
              { key: 'location', label: 'Location', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'purchaseDate', label: 'Purchase Date', sortable: true },
              { key: 'value', label: 'Value', sortable: true }
            ],
            filters: [
              { key: 'category', label: 'Category', options: [] },
              { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'DISPOSED'] },
              { key: 'assignedTo', label: 'Assigned To', type: 'select', options: [] },
              { key: 'location', label: 'Location', type: 'select', options: [] }
            ],
            actions: ['view', 'edit', 'assign', 'maintenance', 'dispose'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'AssetForm',
          props: {
            fields: [
              { key: 'assetId', label: 'Asset ID', type: 'text', required: true },
              { key: 'assetName', label: 'Asset Name', type: 'text', required: true },
              { key: 'category', label: 'Category', type: 'select', required: true, options: [] },
              { key: 'description', label: 'Description', type: 'textarea' },
              { key: 'purchaseDate', label: 'Purchase Date', type: 'date', required: true },
              { key: 'purchaseValue', label: 'Purchase Value', type: 'number', required: true },
              { key: 'assignedTo', label: 'Assigned To', type: 'select', options: [] },
              { key: 'location', label: 'Location', type: 'select', options: [] },
              { key: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'DISPOSED'], default: 'ACTIVE' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 6. DOCUMENT MANAGEMENT SYSTEM
  // ========================================
  
  const documentManagementPages = [
    {
      path: '/hr/documents',
      title: 'Document Management',
      description: 'Employee document storage and management',
      features: [
        'Document Upload & Storage',
        'Document Version Control',
        'E-signature Integration',
        'Document Access Control',
        'Document Workflow Automation',
        'Document Search & Filtering'
      ],
      components: [
        {
          name: 'DocumentDataGrid',
          props: {
            columns: [
              { key: 'documentName', label: 'Document Name', sortable: true },
              { key: 'category', label: 'Category', sortable: true },
              { key: 'employee', label: 'Employee', sortable: true },
              { key: 'uploadDate', label: 'Upload Date', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'size', label: 'Size', sortable: true },
              { key: 'version', label: 'Version', sortable: true }
            ],
            filters: [
              { key: 'category', label: 'Category', options: [] },
              { key: 'status', label: 'Status', options: ['ACTIVE', 'PENDING', 'EXPIRED'] },
              { key: 'employee', label: 'Employee', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'download', 'delete', 'sign'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 7. COMPLIANCE MANAGEMENT SYSTEM
  // ========================================
  
  const complianceManagementPages = [
    {
      path: '/hr/compliance',
      title: 'Compliance Management',
      description: 'POSH and NDA compliance tracking',
      features: [
        'POSH Compliance Monitoring',
        'NDA Compliance Tracking',
        'Compliance Dashboards',
        'Automated Compliance Alerts',
        'Compliance Reports',
        'Training Management'
      ],
      components: [
        {
          name: 'ComplianceDashboard',
          props: {
            widgets: [
              { key: 'poshStatus', label: 'POSH Compliance Status', type: 'chart' },
              { key: 'ndaStatus', label: 'NDA Compliance Status', type: 'chart' },
              { key: 'trainingStatus', label: 'Training Status', type: 'chart' },
              { key: 'alerts', label: 'Compliance Alerts', type: 'list' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 8. HR DASHBOARD
  // ========================================
  
  const hrDashboard = [
    {
      path: '/hr/dashboard',
      title: 'HR Dashboard',
      description: 'Comprehensive HR analytics and insights',
      features: [
        'Employee Statistics',
        'Attendance Analytics',
        'Transfer Requests Status',
        'Asset Utilization',
        'Compliance Status',
        'Performance Metrics'
      ],
      components: [
        {
          name: 'HRDashboard',
          props: {
            widgets: [
              { key: 'employeeStats', label: 'Employee Statistics', type: 'stats' },
              { key: 'attendanceChart', label: 'Attendance Trends', type: 'chart' },
              { key: 'transferRequests', label: 'Transfer Requests', type: 'list' },
              { key: 'assetUtilization', label: 'Asset Utilization', type: 'chart' },
              { key: 'complianceStatus', label: 'Compliance Status', type: 'chart' },
              { key: 'recentActivities', label: 'Recent Activities', type: 'timeline' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // COMBINE ALL PAGES
  // ========================================
  
  const allHRMSPages = [
    ...employeeManagementPages,
    ...storeManagementPages,
    ...attendanceManagementPages,
    ...transferManagementPages,
    ...assetManagementPages,
    ...documentManagementPages,
    ...complianceManagementPages,
    ...hrDashboard
  ];

  // ========================================
  // GENERATE WIREFRAME SCRIPT
  // ========================================
  
  const generateWireframeScript = () => {
    console.log('📝 Generating HRMS Wireframe Script...');
    
    const script = `
// ========================================
// HRMS MODULE WIREFRAME SCRIPT
// ========================================

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { EntityDrawer } from '@/components/shared/EntityDrawer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Building2, 
  Clock, 
  ArrowRightLeft, 
  Package, 
  FileText, 
  Shield, 
  BarChart3,
  Plus,
  Search,
  Filter,
  Download,
  Upload
} from 'lucide-react';

// ========================================
// EMPLOYEE MANAGEMENT PAGES
// ========================================

export const EmployeeManagementPage = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showEmployeeDrawer, setShowEmployeeDrawer] = useState(false);

  const columns = [
    { key: 'employeeId', label: 'Employee ID', sortable: true },
    { key: 'fullName', label: 'Name', sortable: true },
    { key: 'designation', label: 'Designation', sortable: true },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'roleFamily', label: 'Role Family', sortable: true },
    { key: 'workLocation', label: 'Work Location', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'doj', label: 'Date of Joining', sortable: true }
  ];

  const filters = [
    { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE', 'TERMINATED', 'ON_LEAVE'] },
    { key: 'department', label: 'Department', options: [] },
    { key: 'roleFamily', label: 'Role Family', options: ['Sales', 'Optometry', 'Tech', 'Finance', 'HR', 'Operations', 'Warehouse', 'Lab', 'Fitting', 'Delivery'] },
    { key: 'store', label: 'Store', options: [] }
  ];

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowEmployeeDrawer(true);
  };

  const handleEditEmployee = (employee) => {
    // Navigate to edit page
    router.push(\`/hr/employees/\${employee.id}/edit\`);
  };

  const handleDeleteEmployee = (employee) => {
    // Show confirmation dialog
    if (confirm('Are you sure you want to delete this employee?')) {
      // Delete employee
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Employee Management</h1>
            <p className="text-muted-foreground">Manage your workforce efficiently</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Employee
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Stores</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Present Today</p>
                  <p className="text-2xl font-bold">142</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ArrowRightLeft className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending Transfers</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employee Data Grid */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={employees}
              filters={filters}
              onRowClick={handleViewEmployee}
              onEdit={handleEditEmployee}
              onDelete={handleDeleteEmployee}
              exportable={true}
              searchable={true}
              selectable={true}
            />
          </CardContent>
        </Card>

        {/* Employee Detail Drawer */}
        <EntityDrawer
          isOpen={showEmployeeDrawer}
          onClose={() => setShowEmployeeDrawer(false)}
          title={selectedEmployee?.fullName}
          subtitle={selectedEmployee?.designation}
        >
          {selectedEmployee && (
            <div className="space-y-6">
              <Tabs defaultValue="personal" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="personal">Personal</TabsTrigger>
                  <TabsTrigger value="work">Work</TabsTrigger>
                  <TabsTrigger value="documents">Documents</TabsTrigger>
                  <TabsTrigger value="performance">Performance</TabsTrigger>
                  <TabsTrigger value="attendance">Attendance</TabsTrigger>
                  <TabsTrigger value="salary">Salary</TabsTrigger>
                </TabsList>
                
                <TabsContent value="personal" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Employee ID</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.employeeId}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Date of Birth</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.dob}</p>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="work" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Designation</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.designation}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Department</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Role Family</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.roleFamily}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Work Location</label>
                      <p className="text-sm text-muted-foreground">{selectedEmployee.workLocation?.storeName}</p>
                    </div>
                  </div>
                </TabsContent>
                
                {/* Other tabs content... */}
              </Tabs>
            </div>
          )}
        </EntityDrawer>
      </div>
    </AdminLayout>
  );
};

// ========================================
// STORE MANAGEMENT PAGES
// ========================================

export const StoreManagementPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'name', label: 'Store Name', sortable: true },
    { key: 'address', label: 'Address', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'state', label: 'State', sortable: true },
    { key: 'pincode', label: 'Pincode', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'employeeCount', label: 'Employees', sortable: true }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Store Management</h1>
            <p className="text-muted-foreground">Manage your store locations</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Store Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={stores}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// ATTENDANCE MANAGEMENT PAGES
// ========================================

export const AttendanceManagementPage = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'employeeName', label: 'Employee', sortable: true },
    { key: 'employeeId', label: 'Employee ID', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'checkIn', label: 'Check In', sortable: true },
    { key: 'checkOut', label: 'Check Out', sortable: true },
    { key: 'totalHours', label: 'Total Hours', sortable: true },
    { key: 'overtime', label: 'Overtime', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'location', label: 'Location', sortable: true }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Attendance Management</h1>
            <p className="text-muted-foreground">Track employee attendance and working hours</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Attendance
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={attendance}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// TRANSFER MANAGEMENT PAGES
// ========================================

export const TransferManagementPage = () => {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'employeeName', label: 'Employee', sortable: true },
    { key: 'fromStore', label: 'From Store', sortable: true },
    { key: 'toStore', label: 'To Store', sortable: true },
    { key: 'requestDate', label: 'Request Date', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'approvedBy', label: 'Approved By', sortable: true },
    { key: 'effectiveDate', label: 'Effective Date', sortable: true }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Transfer Management</h1>
            <p className="text-muted-foreground">Manage employee transfers and approvals</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Transfer
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Transfer Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={transfers}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// ASSET MANAGEMENT PAGES
// ========================================

export const AssetManagementPage = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  const columns = [
    { key: 'assetId', label: 'Asset ID', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'assignedTo', label: 'Assigned To', sortable: true },
    { key: 'location', label: 'Location', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'purchaseDate', label: 'Purchase Date', sortable: true },
    { key: 'value', label: 'Value', sortable: true }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Management</h1>
            <p className="text-muted-foreground">Track and manage company assets</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Asset
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Asset Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={assets}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// HR DASHBOARD
// ========================================

export const HRDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">HR Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive HR analytics and insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Stores</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Present Today</p>
                  <p className="text-2xl font-bold">142</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ArrowRightLeft className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending Transfers</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Attendance chart component */}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Department chart component */}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default {
  EmployeeManagementPage,
  StoreManagementPage,
  AttendanceManagementPage,
  TransferManagementPage,
  AssetManagementPage,
  HRDashboard
};
`;

    return script;
  };

  return {
    pages: allHRMSPages,
    generateScript: generateWireframeScript
  };
};

// ========================================
// EXPORT THE WIREFRAME GENERATOR
// ========================================

module.exports = {
  createHRMSModuleWireframes
};

console.log('✅ HRMS Module Wireframe Script Generated Successfully!');
console.log('📊 Total Pages: 8 main pages with comprehensive features');
console.log('🔧 Features: Employee Management, Store Management, Attendance, Transfers, Assets, Documents, Compliance, Dashboard');
console.log('🎨 UI Components: DataGrid, EntityDrawer, Forms, Charts, Cards, Tabs');
console.log('📱 Responsive: Mobile-first design with desktop optimization');
