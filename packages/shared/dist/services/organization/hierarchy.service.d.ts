/**
 * Hierarchy Service
 * Builds and manages organization hierarchy (Department + Employee)
 */
import type { Department, Employee, OrgNode, OrgHierarchy } from './types';
export declare class HierarchyService {
    /**
     * Build complete organization hierarchy
     */
    static buildCompleteHierarchy(departments: Department[], employees: Employee[]): OrgHierarchy;
    /**
     * Build Department Hierarchy Tree
     */
    static buildDepartmentTree(departments: Department[], employees: Employee[]): OrgNode[];
    /**
     * Build Employee Hierarchy Tree
     */
    static buildEmployeeTree(employees: Employee[]): OrgNode[];
    /**
     * Build Combined Hierarchy Tree (Department + Employee)
     */
    static buildCombinedTree(departments: Department[], employees: Employee[]): OrgNode[];
    /**
     * Find node in tree
     */
    private static findNodeInTree;
    /**
     * Move node to new parent
     */
    private static moveNodeToParent;
    /**
     * Get department hierarchy (flat list with levels)
     */
    static getDepartmentHierarchyFlat(departments: Department[]): Array<Department & {
        level: number;
    }>;
    /**
     * Get employee hierarchy (flat list with levels)
     */
    static getEmployeeHierarchyFlat(employees: Employee[]): Array<Employee & {
        level: number;
    }>;
    /**
     * Filter hierarchy by department
     */
    static filterByDepartment(hierarchy: OrgHierarchy, departmentId: string): OrgHierarchy;
    /**
     * Filter hierarchy by search term
     */
    static filterBySearch(hierarchy: OrgHierarchy, searchTerm: string): OrgHierarchy;
}
