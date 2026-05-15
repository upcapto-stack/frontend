/**
 * Employee Service
 * Handles Employee CRUD operations and relationships
 */
import { OrganizationValidationService } from './validation.service';
import { DepartmentService } from './department.service';
export class EmployeeService {
    /**
     * Create Employee with validation
     */
    static async createEmployee(data, existingEmployees, departments) {
        // Validate
        const validation = OrganizationValidationService.validateEmployee(data, existingEmployees, departments);
        if (!validation.valid) {
            return { success: false, validation };
        }
        // Validate reporting manager if provided
        if (data.reportingManagerId) {
            const managerValidation = OrganizationValidationService.validateReportingManager('', // Will be set after creation
            data.reportingManagerId, data.departmentId, existingEmployees);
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
            // Check circular reference
            const circularCheck = OrganizationValidationService.checkCircularReference('', // Will be set after creation
            data.reportingManagerId, existingEmployees);
            if (!circularCheck.valid) {
                return {
                    success: false,
                    validation: {
                        valid: false,
                        errors: [...validation.errors, ...circularCheck.errors],
                        warnings: validation.warnings
                    }
                };
            }
        }
        // Create employee object
        const employee = {
            id: `EMP${Date.now()}`,
            employeeId: data.employeeId.trim(),
            name: data.name.trim(),
            fullName: data.name.trim(),
            email: data.email.trim().toLowerCase(),
            phone: data.phone?.trim() || undefined,
            departmentId: data.departmentId,
            reportingManagerId: data.reportingManagerId || undefined,
            role: data.role,
            designation: data.designation.trim(),
            joiningDate: data.joiningDate || undefined,
            doj: data.joiningDate || undefined,
            status: data.status || 'ACTIVE',
            workLocation: data.workLocation || undefined,
            level: 0,
            directReports: 0,
            totalTeamSize: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        // Populate department
        const department = departments.find(dept => dept.id === data.departmentId);
        if (department) {
            employee.department = department;
        }
        // Populate reporting manager
        if (employee.reportingManagerId) {
            const manager = existingEmployees.find(emp => emp.id === employee.reportingManagerId || emp.employeeId === employee.reportingManagerId);
            if (manager) {
                employee.reportingManager = manager;
                employee.reportingManagerName = manager.name;
            }
        }
        return {
            success: true,
            data: employee,
            validation
        };
    }
    /**
     * Update Employee
     */
    static async updateEmployee(employeeId, data, existingEmployees, departments) {
        const employee = existingEmployees.find(emp => emp.id === employeeId || emp.employeeId === employeeId);
        if (!employee) {
            return {
                success: false,
                validation: {
                    valid: false,
                    errors: [`Employee with ID "${employeeId}" not found`],
                    warnings: []
                }
            };
        }
        // Merge with existing data
        const updateData = {
            employeeId: data.employeeId ?? employee.employeeId,
            name: data.name ?? employee.name,
            email: data.email ?? employee.email,
            phone: data.phone ?? employee.phone,
            departmentId: data.departmentId ?? employee.departmentId,
            reportingManagerId: data.reportingManagerId ?? employee.reportingManagerId,
            role: data.role ?? employee.role,
            designation: data.designation ?? employee.designation,
            joiningDate: data.joiningDate ?? employee.joiningDate ?? employee.doj,
            status: data.status ?? employee.status,
            workLocation: data.workLocation ?? employee.workLocation
        };
        // Validate (exclude current employee from duplicate check)
        const otherEmployees = existingEmployees.filter(emp => emp.id !== employeeId && emp.employeeId !== employee.employeeId);
        const validation = OrganizationValidationService.validateEmployee(updateData, otherEmployees, departments);
        if (!validation.valid) {
            return { success: false, validation };
        }
        // Validate reporting manager if changed
        if (data.reportingManagerId !== undefined && data.reportingManagerId !== employee.reportingManagerId) {
            if (data.reportingManagerId) {
                const managerValidation = OrganizationValidationService.validateReportingManager(employeeId, data.reportingManagerId, updateData.departmentId, existingEmployees);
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
                // Check circular reference
                const circularCheck = OrganizationValidationService.checkCircularReference(employeeId, data.reportingManagerId, existingEmployees);
                if (!circularCheck.valid) {
                    return {
                        success: false,
                        validation: {
                            valid: false,
                            errors: [...validation.errors, ...circularCheck.errors],
                            warnings: validation.warnings
                        }
                    };
                }
            }
        }
        // Update employee
        const updatedEmployee = {
            ...employee,
            ...updateData,
            reportingManagerId: updateData.reportingManagerId || undefined,
            doj: updateData.joiningDate || employee.doj,
            updatedAt: new Date().toISOString()
        };
        // Populate relationships
        const department = departments.find(dept => dept.id === updateData.departmentId);
        if (department) {
            updatedEmployee.department = department;
        }
        if (updatedEmployee.reportingManagerId) {
            const manager = existingEmployees.find(emp => emp.id === updatedEmployee.reportingManagerId || emp.employeeId === updatedEmployee.reportingManagerId);
            if (manager) {
                updatedEmployee.reportingManager = manager;
                updatedEmployee.reportingManagerName = manager.name;
            }
        }
        return {
            success: true,
            data: updatedEmployee,
            validation
        };
    }
    /**
     * Get Employee with populated relationships
     */
    static getEmployeeWithRelations(employeeId, employees, departments) {
        const employee = employees.find(emp => emp.id === employeeId || emp.employeeId === employeeId);
        if (!employee)
            return null;
        // Populate department
        if (employee.departmentId) {
            const department = departments.find(dept => dept.id === employee.departmentId);
            if (department) {
                employee.department = department;
            }
        }
        // Populate reporting manager
        if (employee.reportingManagerId) {
            const manager = employees.find(emp => emp.id === employee.reportingManagerId || emp.employeeId === employee.reportingManagerId);
            if (manager) {
                employee.reportingManager = manager;
                employee.reportingManagerName = manager.name;
            }
        }
        return employee;
    }
    /**
     * Get all employees with populated relationships
     */
    static getAllEmployeesWithRelations(employees, departments) {
        return employees.map(emp => {
            const populated = this.getEmployeeWithRelations(emp.id, employees, departments);
            return populated || emp;
        });
    }
    /**
     * Get eligible reporting managers for employee
     */
    static getEligibleReportingManagers(departmentId, employeeId, employees) {
        // Get all employees in the same department (excluding self)
        const departmentEmployees = employees.filter(emp => {
            const isInDepartment = emp.departmentId === departmentId;
            const isNotSelf = employeeId ? (emp.id !== employeeId && emp.employeeId !== employeeId) : true;
            const isActive = emp.status === 'ACTIVE';
            return isInDepartment && isNotSelf && isActive;
        });
        // Sort by role level (managers first)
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
        departmentEmployees.sort((a, b) => {
            const aRoleStr = typeof a.role === 'string' ? a.role : (a.role != null ? String(a.role) : '');
            const bRoleStr = typeof b.role === 'string' ? b.role : (b.role != null ? String(b.role) : '');
            const aLevel = roleLevels[aRoleStr.toLowerCase()] || 0;
            const bLevel = roleLevels[bRoleStr.toLowerCase()] || 0;
            return bLevel - aLevel; // Higher level first
        });
        return departmentEmployees;
    }
    /**
     * Get suggested reporting manager (department manager)
     */
    static getSuggestedReportingManager(departmentId, departments, employees) {
        const department = departments.find(dept => dept.id === departmentId);
        if (!department || !department.managerId) {
            return null;
        }
        const manager = employees.find(emp => emp.id === department.managerId || emp.employeeId === department.managerId);
        return manager && manager.status === 'ACTIVE' ? manager : null;
    }
    /**
     * Get manager's team (direct reports)
     */
    static getManagerTeam(managerId, employees, includeNested = false) {
        const directReports = employees.filter(emp => {
            return emp.reportingManagerId === managerId ||
                (emp.reportingManager && (emp.reportingManager.id === managerId || emp.reportingManager.employeeId === managerId));
        });
        if (!includeNested) {
            return directReports;
        }
        // Get nested reports recursively
        const nestedReports = [];
        directReports.forEach(emp => {
            const nested = this.getManagerTeam(emp.id, employees, true);
            nestedReports.push(...nested);
        });
        return [...directReports, ...nestedReports];
    }
    /**
     * Get department employees
     */
    static getDepartmentEmployees(departmentId, employees, includeSubDepartments = false, departments = []) {
        const deptIds = [departmentId];
        if (includeSubDepartments) {
            const subDepts = DepartmentService.getSubDepartments(departmentId, departments);
            deptIds.push(...subDepts.map(dept => dept.id));
        }
        return employees.filter(emp => deptIds.includes(emp.departmentId));
    }
    /**
     * Calculate employee hierarchy metadata
     */
    static calculateHierarchyMetadata(employee, employees) {
        // Build employee map
        const employeeMap = new Map();
        employees.forEach(emp => {
            employeeMap.set(emp.id, emp);
            employeeMap.set(emp.employeeId, emp);
        });
        // Calculate level
        let level = 0;
        let currentManagerId = employee.reportingManagerId;
        const visited = new Set();
        while (currentManagerId && !visited.has(currentManagerId)) {
            visited.add(currentManagerId);
            level++;
            const manager = employeeMap.get(currentManagerId);
            if (!manager)
                break;
            currentManagerId = manager.reportingManagerId;
        }
        // Calculate direct reports
        const directReports = employees.filter(emp => {
            return emp.reportingManagerId === employee.id || emp.reportingManagerId === employee.employeeId;
        }).length;
        // Calculate total team size (recursive)
        const getTotalTeamSize = (managerId) => {
            const reports = employees.filter(emp => {
                return emp.reportingManagerId === managerId || emp.reportingManagerId === managerId;
            });
            let total = reports.length;
            reports.forEach(emp => {
                total += getTotalTeamSize(emp.id);
            });
            return total;
        };
        const totalTeamSize = getTotalTeamSize(employee.id);
        return {
            level,
            directReports,
            totalTeamSize
        };
    }
}
