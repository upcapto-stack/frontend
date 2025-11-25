/**
 * Organization Validation Service
 * Validates Department, Employee, and Hierarchy relationships
 */
import type { Department, Employee, ValidationResult, DepartmentCreateData, EmployeeCreateData } from './types';
export declare class OrganizationValidationService {
    /**
     * Validate Department Creation
     */
    static validateDepartment(data: DepartmentCreateData, existingDepartments: Department[], employees: Employee[]): ValidationResult;
    /**
     * Validate Employee Creation/Update
     */
    static validateEmployee(data: EmployeeCreateData, existingEmployees: Employee[], departments: Department[]): ValidationResult;
    /**
     * Check for circular reference in manager hierarchy
     */
    static checkCircularReference(employeeId: string, managerId: string, employees: Employee[]): ValidationResult;
    /**
     * Validate Department Manager Assignment
     */
    static validateDepartmentManager(departmentId: string, managerId: string, departments: Department[], employees: Employee[]): ValidationResult;
    /**
     * Validate Reporting Manager Assignment
     */
    static validateReportingManager(employeeId: string, managerId: string, departmentId: string, employees: Employee[]): ValidationResult;
}
