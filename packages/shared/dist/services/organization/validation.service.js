/**
 * Organization Validation Service
 * Validates Department, Employee, and Hierarchy relationships
 */
export class OrganizationValidationService {
    /**
     * Validate Department Creation
     */
    static validateDepartment(data, existingDepartments, employees) {
        const errors = [];
        const warnings = [];
        // Required fields
        if (!data.name?.trim()) {
            errors.push('Department name is required');
        }
        if (!data.code?.trim()) {
            errors.push('Department code is required');
        }
        // Unique code validation
        const codeExists = existingDepartments.some(dept => dept.code.toLowerCase() === data.code?.toLowerCase() && dept.id !== data.code);
        if (codeExists) {
            errors.push(`Department code "${data.code}" already exists`);
        }
        // Manager validation
        if (data.managerId) {
            const manager = employees.find(emp => emp.id === data.managerId || emp.employeeId === data.managerId);
            if (!manager) {
                errors.push(`Manager with ID "${data.managerId}" not found`);
            }
            else {
                // Check if manager has appropriate role
                const managerRoles = ['hr-head', 'finance-head', 'sales-head', 'inventory-head', 'manager', 'hr-manager', 'finance-manager', 'sales-manager', 'store-manager'];
                const managerRoleStr = typeof manager.role === 'string' ? manager.role : (manager.role != null ? String(manager.role) : '');
                if (!managerRoles.includes(managerRoleStr.toLowerCase())) {
                    warnings.push(`Manager "${manager.name}" has role "${manager.role}" which may not be appropriate for department head`);
                }
            }
        }
        // Parent department validation
        if (data.parentDepartmentId) {
            const parentDept = existingDepartments.find(dept => dept.id === data.parentDepartmentId);
            if (!parentDept) {
                errors.push(`Parent department with ID "${data.parentDepartmentId}" not found`);
            }
            else if (parentDept.status !== 'Active') {
                warnings.push(`Parent department "${parentDept.name}" is not active`);
            }
        }
        // Email validation
        if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.push('Invalid email format');
        }
        // Phone validation
        if (data.phone && !/^[\d\s\-\+\(\)]+$/.test(data.phone)) {
            errors.push('Invalid phone number format');
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }
    /**
     * Validate Employee Creation/Update
     */
    static validateEmployee(data, existingEmployees, departments) {
        const errors = [];
        const warnings = [];
        // Required fields
        if (!data.employeeId?.trim()) {
            errors.push('Employee ID is required');
        }
        if (!data.name?.trim()) {
            errors.push('Employee name is required');
        }
        if (!data.email?.trim()) {
            errors.push('Email is required');
        }
        if (!data.departmentId?.trim()) {
            errors.push('Department is required');
        }
        // Unique employee ID
        const employeeIdExists = existingEmployees.some(emp => emp.employeeId?.toLowerCase() === data.employeeId?.toLowerCase());
        if (employeeIdExists) {
            errors.push(`Employee ID "${data.employeeId}" already exists`);
        }
        // Unique email
        const emailExists = existingEmployees.some(emp => emp.email?.toLowerCase() === data.email?.toLowerCase());
        if (emailExists) {
            errors.push(`Email "${data.email}" already exists`);
        }
        // Email format
        if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.push('Invalid email format');
        }
        // Department validation
        const department = departments.find(dept => dept.id === data.departmentId);
        if (!department) {
            errors.push(`Department with ID "${data.departmentId}" not found`);
        }
        else if (department.status !== 'Active') {
            warnings.push(`Department "${department.name}" is not active`);
        }
        // Reporting Manager validation
        if (data.reportingManagerId) {
            const manager = existingEmployees.find(emp => emp.id === data.reportingManagerId || emp.employeeId === data.reportingManagerId);
            if (!manager) {
                errors.push(`Reporting manager with ID "${data.reportingManagerId}" not found`);
            }
            else {
                // Check if manager is in same department
                if (manager.departmentId !== data.departmentId) {
                    warnings.push(`Manager "${manager.name}" is in different department. Cross-department reporting may require special permissions.`);
                }
                // Check hierarchy level (manager should have higher role level)
                // This will be checked in hierarchy service
            }
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }
    /**
     * Check for circular reference in manager hierarchy
     */
    static checkCircularReference(employeeId, managerId, employees) {
        const errors = [];
        const visited = new Set();
        // Build employee map
        const employeeMap = new Map();
        employees.forEach(emp => {
            employeeMap.set(emp.id, emp);
            employeeMap.set(emp.employeeId, emp);
        });
        // Check if managerId would create a cycle
        let currentManagerId = managerId;
        while (currentManagerId) {
            if (visited.has(currentManagerId)) {
                errors.push('Circular reference detected in manager hierarchy');
                break;
            }
            if (currentManagerId === employeeId) {
                errors.push('Employee cannot be their own manager (direct circular reference)');
                break;
            }
            visited.add(currentManagerId);
            const currentManager = employeeMap.get(currentManagerId);
            if (!currentManager) {
                break;
            }
            currentManagerId = currentManager.reportingManagerId;
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings: []
        };
    }
    /**
     * Validate Department Manager Assignment
     */
    static validateDepartmentManager(departmentId, managerId, departments, employees) {
        const errors = [];
        const warnings = [];
        const department = departments.find(dept => dept.id === departmentId);
        if (!department) {
            errors.push(`Department with ID "${departmentId}" not found`);
            return { valid: false, errors, warnings };
        }
        const manager = employees.find(emp => emp.id === managerId || emp.employeeId === managerId);
        if (!manager) {
            errors.push(`Manager with ID "${managerId}" not found`);
            return { valid: false, errors, warnings };
        }
        // Check if manager is in the department
        if (manager.departmentId !== departmentId) {
            warnings.push(`Manager "${manager.name}" is not in department "${department.name}". Consider moving manager to this department first.`);
        }
        // Check if manager has appropriate role
        const managerRoles = ['hr-head', 'finance-head', 'sales-head', 'inventory-head', 'manager', 'hr-manager', 'finance-manager', 'sales-manager', 'store-manager', 'tenant-admin'];
        const managerRoleStr = typeof manager.role === 'string' ? manager.role : (manager.role != null ? String(manager.role) : '');
        if (!managerRoles.includes(managerRoleStr.toLowerCase())) {
            warnings.push(`Manager "${manager.name}" has role "${manager.role}" which may not be appropriate for department head`);
        }
        // Check if manager is already a department manager elsewhere
        const alreadyManager = departments.find(dept => dept.managerId === managerId && dept.id !== departmentId);
        if (alreadyManager) {
            warnings.push(`Manager "${manager.name}" is already managing department "${alreadyManager.name}"`);
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }
    /**
     * Validate Reporting Manager Assignment
     */
    static validateReportingManager(employeeId, managerId, departmentId, employees) {
        const errors = [];
        const warnings = [];
        const manager = employees.find(emp => emp.id === managerId || emp.employeeId === managerId);
        if (!manager) {
            errors.push(`Manager with ID "${managerId}" not found`);
            return { valid: false, errors, warnings };
        }
        // Check circular reference
        const circularCheck = this.checkCircularReference(employeeId, managerId, employees);
        if (!circularCheck.valid) {
            errors.push(...circularCheck.errors);
        }
        // Check if manager is in same department
        if (manager.departmentId !== departmentId) {
            warnings.push(`Manager "${manager.name}" is in different department. Cross-department reporting may require special permissions.`);
        }
        // Check role hierarchy (manager should have higher or equal role level)
        // This is a soft check - warnings only
        const roleLevels = {
            'super-admin': 7,
            'tenant-admin': 6,
            'hr-head': 5,
            'finance-head': 5,
            'sales-head': 5,
            'inventory-head': 5,
            'manager': 4,
            'hr-manager': 4,
            'finance-manager': 4,
            'sales-manager': 4,
            'store-manager': 4,
            'hr-staff': 3,
            'finance-staff': 3,
            'sales-staff': 3,
            'store-staff': 3,
            'employee': 2
        };
        const employee = employees.find(emp => emp.id === employeeId || emp.employeeId === employeeId);
        if (employee) {
            const mRole = typeof manager.role === 'string' ? manager.role : (manager.role != null ? String(manager.role) : '');
            const eRole = typeof employee.role === 'string' ? employee.role : (employee.role != null ? String(employee.role) : '');
            const managerLevel = roleLevels[mRole.toLowerCase()] || 0;
            const employeeLevel = roleLevels[eRole.toLowerCase()] || 0;
            if (managerLevel < employeeLevel) {
                warnings.push(`Manager "${manager.name}" has lower role level than employee. This may cause hierarchy issues.`);
            }
        }
        return {
            valid: errors.length === 0,
            errors,
            warnings
        };
    }
}
