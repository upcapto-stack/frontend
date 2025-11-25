/**
 * Employee Service
 * Handles Employee CRUD operations and relationships
 */
import type { Employee, Department, EmployeeCreateData, ValidationResult } from './types';
export declare class EmployeeService {
    /**
     * Create Employee with validation
     */
    static createEmployee(data: EmployeeCreateData, existingEmployees: Employee[], departments: Department[]): Promise<{
        success: boolean;
        data?: Employee;
        validation: ValidationResult;
    }>;
    /**
     * Update Employee
     */
    static updateEmployee(employeeId: string, data: Partial<EmployeeCreateData>, existingEmployees: Employee[], departments: Department[]): Promise<{
        success: boolean;
        data?: Employee;
        validation: ValidationResult;
    }>;
    /**
     * Get Employee with populated relationships
     */
    static getEmployeeWithRelations(employeeId: string, employees: Employee[], departments: Department[]): Employee | null;
    /**
     * Get all employees with populated relationships
     */
    static getAllEmployeesWithRelations(employees: Employee[], departments: Department[]): Employee[];
    /**
     * Get eligible reporting managers for employee
     */
    static getEligibleReportingManagers(departmentId: string, employeeId: string | null, employees: Employee[]): Employee[];
    /**
     * Get suggested reporting manager (department manager)
     */
    static getSuggestedReportingManager(departmentId: string, departments: Department[], employees: Employee[]): Employee | null;
    /**
     * Get manager's team (direct reports)
     */
    static getManagerTeam(managerId: string, employees: Employee[], includeNested?: boolean): Employee[];
    /**
     * Get department employees
     */
    static getDepartmentEmployees(departmentId: string, employees: Employee[], includeSubDepartments?: boolean, departments?: Department[]): Employee[];
    /**
     * Calculate employee hierarchy metadata
     */
    static calculateHierarchyMetadata(employee: Employee, employees: Employee[]): {
        level: number;
        directReports: number;
        totalTeamSize: number;
    };
}
