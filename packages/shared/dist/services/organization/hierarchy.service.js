/**
 * Hierarchy Service
 * Builds and manages organization hierarchy (Department + Employee)
 */
import { DepartmentService } from './department.service';
import { EmployeeService } from './employee.service';
export class HierarchyService {
    /**
     * Build complete organization hierarchy
     */
    static buildCompleteHierarchy(departments, employees) {
        // Populate relationships
        const populatedDepartments = DepartmentService.getAllDepartmentsWithRelations(departments, employees);
        const populatedEmployees = EmployeeService.getAllEmployeesWithRelations(employees, departments);
        // Build trees
        const departmentTree = this.buildDepartmentTree(populatedDepartments, populatedEmployees);
        const employeeTree = this.buildEmployeeTree(populatedEmployees);
        const combinedTree = this.buildCombinedTree(populatedDepartments, populatedEmployees);
        return {
            departments: populatedDepartments,
            employees: populatedEmployees,
            tree: combinedTree,
            departmentTree,
            employeeTree,
            combinedTree
        };
    }
    /**
     * Build Department Hierarchy Tree
     */
    static buildDepartmentTree(departments, employees) {
        const departmentMap = new Map();
        const roots = [];
        // Create department nodes
        departments.forEach(dept => {
            const node = {
                id: dept.id,
                name: dept.name,
                type: 'department',
                department: dept,
                children: [],
                level: 0,
                directReports: dept.employeeCount || 0
            };
            departmentMap.set(dept.id, node);
        });
        // Build parent-child relationships
        departments.forEach(dept => {
            const node = departmentMap.get(dept.id);
            if (!node)
                return;
            if (dept.parentDepartmentId) {
                const parent = departmentMap.get(dept.parentDepartmentId);
                if (parent) {
                    parent.children.push(node);
                    node.level = parent.level + 1;
                }
                else {
                    roots.push(node);
                }
            }
            else {
                roots.push(node);
            }
        });
        // Add employees to departments
        employees.forEach(emp => {
            if (emp.departmentId) {
                const deptNode = departmentMap.get(emp.departmentId);
                if (deptNode) {
                    const empNode = {
                        id: emp.id,
                        name: emp.name,
                        type: 'employee',
                        employee: emp,
                        children: [],
                        level: deptNode.level + 1,
                        directReports: emp.directReports || 0,
                        totalTeamSize: emp.totalTeamSize || 0
                    };
                    deptNode.children.push(empNode);
                }
            }
        });
        // Sort children
        const sortChildren = (node) => {
            node.children.sort((a, b) => {
                // Departments first, then employees
                if (a.type !== b.type) {
                    return a.type === 'department' ? -1 : 1;
                }
                return a.name.localeCompare(b.name);
            });
            node.children.forEach(sortChildren);
        };
        roots.forEach(sortChildren);
        return roots;
    }
    /**
     * Build Employee Hierarchy Tree
     */
    static buildEmployeeTree(employees) {
        const employeeMap = new Map();
        const roots = [];
        // First pass: create nodes for all employees
        employees.forEach(emp => {
            // Calculate hierarchy metadata
            const metadata = EmployeeService.calculateHierarchyMetadata(emp, employees);
            emp.level = metadata.level;
            emp.directReports = metadata.directReports;
            emp.totalTeamSize = metadata.totalTeamSize;
            const node = {
                id: emp.id,
                name: emp.name,
                type: 'employee',
                employee: emp,
                children: [],
                level: metadata.level,
                directReports: metadata.directReports,
                totalTeamSize: metadata.totalTeamSize
            };
            employeeMap.set(emp.id, node);
            employeeMap.set(emp.employeeId, node);
        });
        // Second pass: build parent-child relationships
        employees.forEach(emp => {
            const node = employeeMap.get(emp.id);
            if (!node)
                return;
            let parent;
            if (emp.reportingManagerId) {
                parent = employeeMap.get(emp.reportingManagerId);
                if (!parent && emp.reportingManager) {
                    parent = employeeMap.get(emp.reportingManager.id);
                }
            }
            if (parent) {
                parent.children.push(node);
                node.level = parent.level + 1;
            }
            else {
                // No manager found, this is a root node
                roots.push(node);
            }
        });
        // Sort children by name
        const sortChildren = (node) => {
            node.children.sort((a, b) => a.name.localeCompare(b.name));
            node.children.forEach(sortChildren);
        };
        roots.forEach(sortChildren);
        return roots;
    }
    /**
     * Build Combined Hierarchy Tree (Department + Employee)
     */
    static buildCombinedTree(departments, employees) {
        const departmentMap = new Map();
        const employeeMap = new Map();
        const roots = [];
        // Create department nodes
        departments.forEach(dept => {
            const node = {
                id: `dept-${dept.id}`,
                name: dept.name,
                type: 'department',
                department: dept,
                children: [],
                level: 0,
                directReports: dept.employeeCount || 0
            };
            departmentMap.set(dept.id, node);
        });
        // Build department hierarchy
        departments.forEach(dept => {
            const node = departmentMap.get(dept.id);
            if (!node)
                return;
            if (dept.parentDepartmentId) {
                const parent = departmentMap.get(dept.parentDepartmentId);
                if (parent) {
                    parent.children.push(node);
                    node.level = parent.level + 1;
                }
                else {
                    roots.push(node);
                }
            }
            else {
                roots.push(node);
            }
        });
        // Create employee nodes
        employees.forEach(emp => {
            const metadata = EmployeeService.calculateHierarchyMetadata(emp, employees);
            emp.level = metadata.level;
            emp.directReports = metadata.directReports;
            emp.totalTeamSize = metadata.totalTeamSize;
            const node = {
                id: emp.id,
                name: emp.name,
                type: 'employee',
                employee: emp,
                children: [],
                level: 0, // Will be set relative to department
                directReports: metadata.directReports,
                totalTeamSize: metadata.totalTeamSize
            };
            employeeMap.set(emp.id, node);
            employeeMap.set(emp.employeeId, node);
        });
        // Add employees to departments
        employees.forEach(emp => {
            if (emp.departmentId) {
                const deptNode = departmentMap.get(emp.departmentId);
                const empNode = employeeMap.get(emp.id);
                if (deptNode && empNode) {
                    empNode.level = deptNode.level + 1;
                    deptNode.children.push(empNode);
                }
            }
        });
        // Build employee hierarchy within departments
        employees.forEach(emp => {
            const empNode = employeeMap.get(emp.id);
            if (!empNode)
                return;
            let parent;
            if (emp.reportingManagerId) {
                parent = employeeMap.get(emp.reportingManagerId);
                if (!parent && emp.reportingManager) {
                    parent = employeeMap.get(emp.reportingManager.id);
                }
            }
            if (parent && parent !== empNode) {
                // Check if parent is already in the tree (not just in department)
                const parentInTree = this.findNodeInTree(roots, parent.id);
                if (parentInTree) {
                    // Move employee to be under manager
                    this.moveNodeToParent(empNode, parent, roots);
                }
            }
        });
        // Sort children
        const sortChildren = (node) => {
            node.children.sort((a, b) => {
                // Departments first, then employees
                if (a.type !== b.type) {
                    return a.type === 'department' ? -1 : 1;
                }
                // Within same type, sort by name
                return a.name.localeCompare(b.name);
            });
            node.children.forEach(sortChildren);
        };
        roots.forEach(sortChildren);
        return roots;
    }
    /**
     * Find node in tree
     */
    static findNodeInTree(nodes, nodeId) {
        for (const node of nodes) {
            if (node.id === nodeId) {
                return node;
            }
            const found = this.findNodeInTree(node.children, nodeId);
            if (found) {
                return found;
            }
        }
        return null;
    }
    /**
     * Move node to new parent
     */
    static moveNodeToParent(node, newParent, roots) {
        // Remove from current parent
        const removeFromParent = (parent) => {
            const index = parent.children.findIndex(child => child.id === node.id);
            if (index !== -1) {
                parent.children.splice(index, 1);
                return true;
            }
            for (const child of parent.children) {
                if (removeFromParent(child)) {
                    return true;
                }
            }
            return false;
        };
        // Remove from all roots
        for (const root of roots) {
            removeFromParent(root);
        }
        // Add to new parent
        node.level = newParent.level + 1;
        newParent.children.push(node);
    }
    /**
     * Get department hierarchy (flat list with levels)
     */
    static getDepartmentHierarchyFlat(departments) {
        const deptMap = new Map();
        const result = [];
        // Create map
        departments.forEach(dept => {
            deptMap.set(dept.id, { ...dept, level: 0 });
        });
        // Calculate levels
        const calculateLevel = (deptId, visited) => {
            if (visited.has(deptId)) {
                return 0; // Circular reference protection
            }
            visited.add(deptId);
            const dept = deptMap.get(deptId);
            if (!dept || !dept.parentDepartmentId) {
                return 0;
            }
            return 1 + calculateLevel(dept.parentDepartmentId, visited);
        };
        // Set levels
        departments.forEach(dept => {
            const level = calculateLevel(dept.id, new Set());
            const deptWithLevel = deptMap.get(dept.id);
            if (deptWithLevel) {
                deptWithLevel.level = level;
                result.push(deptWithLevel);
            }
        });
        return result.sort((a, b) => a.level - b.level);
    }
    /**
     * Get employee hierarchy (flat list with levels)
     */
    static getEmployeeHierarchyFlat(employees) {
        const empMap = new Map();
        const result = [];
        // Create map
        employees.forEach(emp => {
            empMap.set(emp.id, { ...emp, level: 0 });
            empMap.set(emp.employeeId, { ...emp, level: 0 });
        });
        // Calculate levels
        const calculateLevel = (empId, visited) => {
            if (visited.has(empId)) {
                return 0; // Circular reference protection
            }
            visited.add(empId);
            const emp = empMap.get(empId);
            if (!emp || !emp.reportingManagerId) {
                return 0;
            }
            return 1 + calculateLevel(emp.reportingManagerId, visited);
        };
        // Set levels
        employees.forEach(emp => {
            const level = calculateLevel(emp.id, new Set());
            const empWithLevel = empMap.get(emp.id);
            if (empWithLevel) {
                empWithLevel.level = level;
                result.push(empWithLevel);
            }
        });
        return result.sort((a, b) => a.level - b.level);
    }
    /**
     * Filter hierarchy by department
     */
    static filterByDepartment(hierarchy, departmentId) {
        const filteredDepartments = hierarchy.departments.filter(dept => dept.id === departmentId);
        const filteredEmployees = hierarchy.employees.filter(emp => emp.departmentId === departmentId);
        return this.buildCompleteHierarchy(filteredDepartments, filteredEmployees);
    }
    /**
     * Filter hierarchy by search term
     */
    static filterBySearch(hierarchy, searchTerm) {
        const term = searchTerm.toLowerCase();
        const filteredDepartments = hierarchy.departments.filter(dept => dept.name.toLowerCase().includes(term) ||
            dept.code.toLowerCase().includes(term));
        const filteredEmployees = hierarchy.employees.filter(emp => emp.name.toLowerCase().includes(term) ||
            emp.employeeId.toLowerCase().includes(term) ||
            emp.email.toLowerCase().includes(term) ||
            emp.designation.toLowerCase().includes(term));
        return this.buildCompleteHierarchy(filteredDepartments, filteredEmployees);
    }
}
