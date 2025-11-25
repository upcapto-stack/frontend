/**
 * Organization Service - Main Export
 * Unified service layer for Department, Employee, and Hierarchy management
 */
export * from './types';
export { DepartmentService } from './department.service';
export { EmployeeService } from './employee.service';
export { HierarchyService } from './hierarchy.service';
export { OrganizationValidationService } from './validation.service';
export { OrganizationCacheService } from './cache.service';
export type { Department, Employee, OrgNode, OrgHierarchy, ValidationResult, DepartmentCreateData, EmployeeCreateData } from './types';
