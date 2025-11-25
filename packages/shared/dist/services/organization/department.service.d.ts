/**
 * Department Service
 * Handles Department CRUD operations and relationships
 */
import type { Department, Employee, DepartmentCreateData, ValidationResult } from './types';
export declare class DepartmentService {
    /**
     * Create Department with validation
     */
    static createDepartment(data: DepartmentCreateData, existingDepartments: Department[], employees: Employee[]): Promise<{
        success: boolean;
        data?: Department;
        validation: ValidationResult;
    }>;
    /**
     * Update Department
     */
    static updateDepartment(departmentId: string, data: Partial<DepartmentCreateData>, existingDepartments: Department[], employees: Employee[]): Promise<{
        success: boolean;
        data?: Department;
        validation: ValidationResult;
    }>;
    /**
     * Get Department with populated relationships
     */
    static getDepartmentWithRelations(departmentId: string, departments: Department[], employees: Employee[]): Department | null;
    /**
     * Get all departments with populated relationships
     */
    static getAllDepartmentsWithRelations(departments: Department[], employees: Employee[]): Department[];
    /**
     * Get eligible managers for department
     */
    static getEligibleManagers(departmentId: string | null, employees: Employee[]): Employee[];
    /**
     * Auto-assign Department Manager
     * Finds highest role employee in department
     */
    static autoAssignDepartmentManager(departmentId: string, employees: Employee[]): Employee | null;
    /**
     * Get sub-departments
     */
    static getSubDepartments(departmentId: string, departments: Department[]): Department[];
    /**
     * Check for circular department references
     */
    static checkCircularDepartmentReference(departmentId: string, parentDepartmentId: string, departments: Department[]): boolean;
}
