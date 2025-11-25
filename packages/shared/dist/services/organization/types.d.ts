/**
 * Organization Service Types
 * Core data models for Department, Employee, and Hierarchy
 */
export interface Department {
    id: string;
    name: string;
    code: string;
    managerId?: string;
    manager?: Employee;
    parentDepartmentId?: string;
    parentDepartment?: Department;
    location?: string;
    phone?: string;
    email?: string;
    established?: string;
    description?: string;
    budget?: number;
    status: 'Active' | 'Inactive';
    employeeCount?: number;
    createdAt: string;
    updatedAt: string;
}
export interface Employee {
    id: string;
    employeeId: string;
    name: string;
    fullName?: string;
    firstName?: string;
    lastName?: string;
    email: string;
    phone?: string;
    departmentId: string;
    department?: Department;
    reportingManagerId?: string;
    reportingManager?: Employee;
    reportingManagerName?: string;
    role: string;
    designation: string;
    permissions?: any[];
    customPermissions?: any[];
    joiningDate?: string;
    doj?: string;
    status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED';
    workLocation?: {
        storeId?: string;
        storeName?: string;
        city?: string;
        state?: string;
        pincode?: string;
    };
    level?: number;
    directReports?: number;
    totalTeamSize?: number;
    createdAt?: string;
    updatedAt?: string;
}
export interface OrgNode {
    id: string;
    name: string;
    type: 'department' | 'employee';
    department?: Department;
    employee?: Employee;
    children: OrgNode[];
    level: number;
    directReports?: number;
    totalTeamSize?: number;
}
export interface OrgHierarchy {
    departments: Department[];
    employees: Employee[];
    tree: OrgNode[];
    departmentTree: OrgNode[];
    employeeTree: OrgNode[];
    combinedTree: OrgNode[];
}
export interface ValidationResult {
    valid: boolean;
    errors: string[];
    warnings: string[];
}
export interface DepartmentCreateData {
    name: string;
    code: string;
    managerId?: string;
    parentDepartmentId?: string;
    location?: string;
    phone?: string;
    email?: string;
    established?: string;
    description?: string;
    budget?: number;
    status?: 'Active' | 'Inactive';
}
export interface EmployeeCreateData {
    employeeId: string;
    name: string;
    email: string;
    phone?: string;
    departmentId: string;
    reportingManagerId?: string;
    role: string;
    designation: string;
    joiningDate?: string;
    status?: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'TERMINATED';
    workLocation?: {
        storeId?: string;
        city?: string;
        state?: string;
    };
}
