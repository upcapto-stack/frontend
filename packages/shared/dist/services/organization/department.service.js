/**
 * Department Service
 * Handles Department CRUD operations and relationships
 */
import { OrganizationValidationService } from './validation.service';
export class DepartmentService {
    /**
     * Create Department with validation
     */
    static async createDepartment(data, existingDepartments, employees) {
        // Validate
        const validation = OrganizationValidationService.validateDepartment(data, existingDepartments, employees);
        if (!validation.valid) {
            return { success: false, validation };
        }
        // If managerId provided, validate manager
        if (data.managerId) {
            const managerValidation = OrganizationValidationService.validateDepartmentManager('', // Will be set after creation
            data.managerId, existingDepartments, employees);
            if (!managerValidation.valid) {
                return {
                    success: false,
                    validation: {
                        valid: false,
                        errors: [...validation.errors, ...managerValidation.errors],
                        warnings: [...validation.warnings, ...managerValidation.warnings]
                    }
                };
            }
        }
        // Create department object
        const department = {
            id: `DEPT${Date.now()}`,
            name: data.name.trim(),
            code: data.code.trim().toUpperCase(),
            managerId: data.managerId || undefined,
            parentDepartmentId: data.parentDepartmentId || undefined,
            location: data.location?.trim() || undefined,
            phone: data.phone?.trim() || undefined,
            email: data.email?.trim() || undefined,
            established: data.established || undefined,
            description: data.description?.trim() || undefined,
            budget: data.budget ? parseFloat(String(data.budget)) : undefined,
            status: data.status || 'Active',
            employeeCount: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        // Populate manager if managerId provided
        if (department.managerId) {
            const manager = employees.find(emp => emp.id === department.managerId || emp.employeeId === department.managerId);
            if (manager) {
                department.manager = manager;
            }
        }
        return {
            success: true,
            data: department,
            validation
        };
    }
    /**
     * Update Department
     */
    static async updateDepartment(departmentId, data, existingDepartments, employees) {
        const department = existingDepartments.find(dept => dept.id === departmentId);
        if (!department) {
            return {
                success: false,
                validation: {
                    valid: false,
                    errors: [`Department with ID "${departmentId}" not found`],
                    warnings: []
                }
            };
        }
        // Merge with existing data
        const updateData = {
            name: data.name ?? department.name,
            code: data.code ?? department.code,
            managerId: data.managerId ?? department.managerId,
            parentDepartmentId: data.parentDepartmentId ?? department.parentDepartmentId,
            location: data.location ?? department.location,
            phone: data.phone ?? department.phone,
            email: data.email ?? department.email,
            established: data.established ?? department.established,
            description: data.description ?? department.description,
            budget: data.budget ?? department.budget,
            status: data.status ?? department.status
        };
        // Validate (exclude current department from duplicate check)
        const otherDepartments = existingDepartments.filter(dept => dept.id !== departmentId);
        const validation = OrganizationValidationService.validateDepartment(updateData, otherDepartments, employees);
        if (!validation.valid) {
            return { success: false, validation };
        }
        // Validate manager if changed
        if (data.managerId && data.managerId !== department.managerId) {
            const managerValidation = OrganizationValidationService.validateDepartmentManager(departmentId, data.managerId, existingDepartments, employees);
            if (!managerValidation.valid) {
                return {
                    success: false,
                    validation: {
                        valid: false,
                        errors: [...validation.errors, ...managerValidation.errors],
                        warnings: [...validation.warnings, ...managerValidation.warnings]
                    }
                };
            }
        }
        // Update department
        const updatedDepartment = {
            ...department,
            ...updateData,
            managerId: updateData.managerId || undefined,
            parentDepartmentId: updateData.parentDepartmentId || undefined,
            updatedAt: new Date().toISOString()
        };
        // Populate manager
        if (updatedDepartment.managerId) {
            const manager = employees.find(emp => emp.id === updatedDepartment.managerId || emp.employeeId === updatedDepartment.managerId);
            if (manager) {
                updatedDepartment.manager = manager;
            }
        }
        return {
            success: true,
            data: updatedDepartment,
            validation
        };
    }
    /**
     * Get Department with populated relationships
     */
    static getDepartmentWithRelations(departmentId, departments, employees) {
        const department = departments.find(dept => dept.id === departmentId);
        if (!department)
            return null;
        // Populate manager
        if (department.managerId) {
            const manager = employees.find(emp => emp.id === department.managerId || emp.employeeId === department.managerId);
            if (manager) {
                department.manager = manager;
            }
        }
        // Populate parent department
        if (department.parentDepartmentId) {
            const parent = departments.find(dept => dept.id === department.parentDepartmentId);
            if (parent) {
                department.parentDepartment = parent;
            }
        }
        // Calculate employee count
        department.employeeCount = employees.filter(emp => emp.departmentId === departmentId).length;
        return department;
    }
    /**
     * Get all departments with populated relationships
     */
    static getAllDepartmentsWithRelations(departments, employees) {
        return departments.map(dept => {
            const populated = this.getDepartmentWithRelations(dept.id, departments, employees);
            return populated || dept;
        });
    }
    /**
     * Get eligible managers for department
     */
    static getEligibleManagers(departmentId, employees) {
        // Filter employees with manager/head roles
        const managerRoles = [
            'hr-head', 'finance-head', 'sales-head', 'inventory-head',
            'manager', 'hr-manager', 'finance-manager', 'sales-manager', 'store-manager',
            'tenant-admin'
        ];
        return employees.filter(emp => {
            const roleStr = typeof emp.role === 'string' ? emp.role : (emp.role != null ? String(emp.role) : '');
            const hasManagerRole = managerRoles.includes(roleStr.toLowerCase());
            const isActive = emp.status === 'ACTIVE';
            // If departmentId provided, prefer employees in that department
            if (departmentId) {
                return hasManagerRole && isActive && emp.departmentId === departmentId;
            }
            return hasManagerRole && isActive;
        });
    }
    /**
     * Auto-assign Department Manager
     * Finds highest role employee in department
     */
    static autoAssignDepartmentManager(departmentId, employees) {
        const departmentEmployees = employees.filter(emp => emp.departmentId === departmentId && emp.status === 'ACTIVE');
        if (departmentEmployees.length === 0) {
            return null;
        }
        // Role priority (higher number = higher priority)
        const rolePriority = {
            'tenant-admin': 10,
            'hr-head': 9,
            'finance-head': 9,
            'sales-head': 9,
            'inventory-head': 9,
            'hr-manager': 8,
            'finance-manager': 8,
            'sales-manager': 8,
            'store-manager': 8,
            'manager': 7,
            'hr-staff': 6,
            'finance-staff': 6,
            'sales-staff': 6,
            'store-staff': 6,
            'employee': 5
        };
        // Sort by role priority, then by joining date (oldest first)
        departmentEmployees.sort((a, b) => {
            const aRoleStr = typeof a.role === 'string' ? a.role : (a.role != null ? String(a.role) : '');
            const bRoleStr = typeof b.role === 'string' ? b.role : (b.role != null ? String(b.role) : '');
            const aPriority = rolePriority[aRoleStr.toLowerCase()] || 0;
            const bPriority = rolePriority[bRoleStr.toLowerCase()] || 0;
            if (aPriority !== bPriority) {
                return bPriority - aPriority; // Higher priority first
            }
            // If same priority, oldest employee first
            const aDate = new Date(a.joiningDate || a.doj || a.createdAt || 0);
            const bDate = new Date(b.joiningDate || b.doj || b.createdAt || 0);
            return aDate.getTime() - bDate.getTime();
        });
        return departmentEmployees[0] || null;
    }
    /**
     * Get sub-departments
     */
    static getSubDepartments(departmentId, departments) {
        return departments.filter(dept => dept.parentDepartmentId === departmentId);
    }
    /**
     * Check for circular department references
     */
    static checkCircularDepartmentReference(departmentId, parentDepartmentId, departments) {
        const visited = new Set();
        let currentId = parentDepartmentId;
        while (currentId) {
            if (visited.has(currentId)) {
                return true; // Circular reference detected
            }
            if (currentId === departmentId) {
                return true; // Direct circular reference
            }
            visited.add(currentId);
            const dept = departments.find(d => d.id === currentId);
            if (!dept || !dept.parentDepartmentId) {
                break;
            }
            currentId = dept.parentDepartmentId;
        }
        return false;
    }
}
