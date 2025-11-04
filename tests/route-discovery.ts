/**
 * 🔍 ROUTE DISCOVERY SYSTEM
 * 
 * Automatically discovers all routes across microservices by scanning
 * the file system and analyzing Next.js app directory structure.
 */

import * as fs from 'fs/promises';
import * as path from 'path';
import { RouteConfig, MicroserviceConfig } from './comprehensive-test-suite';

export class RouteDiscovery {
  private basePath: string;

  constructor(basePath: string = '/Users/yuvrajsingh/hrms-frontend/packages') {
    this.basePath = basePath;
  }

  /**
   * 🚀 DISCOVER ALL ROUTES ACROSS MICROSERVICES
   */
  async discoverAllRoutes(): Promise<MicroserviceConfig[]> {
    const microservices: MicroserviceConfig[] = [];
    
    const packages = await fs.readdir(this.basePath);
    
    for (const packageName of packages) {
      if (packageName.includes('-mfe') || packageName === 'shell') {
        const microservice = await this.discoverMicroserviceRoutes(packageName);
        if (microservice) {
          microservices.push(microservice);
        }
      }
    }
    
    return microservices;
  }

  /**
   * 📦 DISCOVER ROUTES FOR SPECIFIC MICROSERVICE
   */
  private async discoverMicroserviceRoutes(packageName: string): Promise<MicroserviceConfig | null> {
    const packagePath = path.join(this.basePath, packageName);
    const appPath = path.join(packagePath, 'app');
    
    try {
      await fs.access(appPath);
    } catch {
      console.log(`⚠️ No app directory found for ${packageName}`);
      return null;
    }

    const port = this.getPortForPackage(packageName);
    const routes = await this.scanAppDirectory(appPath, packageName);
    
    return {
      name: this.getMicroserviceName(packageName),
      port,
      baseUrl: `http://localhost:${port}`,
      routes,
      status: 'active'
    };
  }

  /**
   * 📁 SCAN APP DIRECTORY FOR ROUTES
   */
  private async scanAppDirectory(appPath: string, packageName: string, currentPath: string = ''): Promise<RouteConfig[]> {
    const routes: RouteConfig[] = [];
    
    try {
      const items = await fs.readdir(appPath, { withFileTypes: true });
      
      for (const item of items) {
        const itemPath = path.join(appPath, item.name);
        const routePath = currentPath + '/' + item.name;
        
        if (item.isDirectory()) {
          // Skip special Next.js directories
          if (['api', 'globals.css', 'layout.tsx', 'loading.tsx', 'error.tsx', 'not-found.tsx'].includes(item.name)) {
            continue;
          }
          
          // Recursively scan subdirectories
          const subRoutes = await this.scanAppDirectory(itemPath, packageName, routePath);
          routes.push(...subRoutes);
        } else if (item.name === 'page.tsx' || item.name === 'page.ts') {
          // Found a route
          const route = await this.analyzeRoute(itemPath, routePath, packageName);
          if (route) {
            routes.push(route);
          }
        }
      }
    } catch (error) {
      console.error(`Error scanning directory ${appPath}:`, error);
    }
    
    return routes;
  }

  /**
   * 🔍 ANALYZE INDIVIDUAL ROUTE
   */
  private async analyzeRoute(filePath: string, routePath: string, packageName: string): Promise<RouteConfig | null> {
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const component = this.extractComponentName(content);
      const interactiveElements = this.extractInteractiveElements(content);
      const apiEndpoints = this.extractApiEndpoints(content);
      const permissions = this.extractPermissions(content);
      
      return {
        path: routePath,
        component,
        permissions,
        apiEndpoints,
        interactiveElements
      };
    } catch (error) {
      console.error(`Error analyzing route ${filePath}:`, error);
      return null;
    }
  }

  /**
   * 🧩 EXTRACT COMPONENT NAME
   */
  private extractComponentName(content: string): string {
    const exportMatch = content.match(/export\s+default\s+function\s+(\w+)/);
    if (exportMatch) {
      return exportMatch[1];
    }
    
    const constMatch = content.match(/const\s+(\w+)\s*=\s*\(\)\s*=>/);
    if (constMatch) {
      return constMatch[1];
    }
    
    return 'UnknownComponent';
  }

  /**
   * 🎯 EXTRACT INTERACTIVE ELEMENTS
   */
  private extractInteractiveElements(content: string): any[] {
    const elements: any[] = [];
    
    // Extract buttons
    const buttonMatches = content.matchAll(/<Button[^>]*>(.*?)<\/Button>/gs);
    for (const match of buttonMatches) {
      const buttonText = match[1].trim();
      const hasOnClick = content.includes('onClick') && content.indexOf('onClick') < content.indexOf(match[0]);
      
      elements.push({
        type: 'button',
        selector: `button:contains("${buttonText}")`,
        text: buttonText,
        onClick: hasOnClick ? 'present' : undefined,
        loadingState: content.includes('loading') || content.includes('isLoading'),
        errorHandling: content.includes('try') && content.includes('catch')
      });
    }
    
    // Extract forms
    const formMatches = content.matchAll(/<form[^>]*>(.*?)<\/form>/gs);
    for (const match of formMatches) {
      const hasValidation = content.includes('validate') || content.includes('required');
      const hasSubmit = content.includes('onSubmit') || content.includes('handleSubmit');
      
      elements.push({
        type: 'form',
        selector: 'form',
        validation: hasValidation ? ['required', 'email', 'minLength'] : [],
        onSubmit: hasSubmit ? 'present' : undefined,
        errorHandling: content.includes('error') && content.includes('message')
      });
    }
    
    // Extract modals
    const modalMatches = content.matchAll(/<Modal[^>]*>(.*?)<\/Modal>/gs);
    for (const match of modalMatches) {
      elements.push({
        type: 'modal',
        selector: '[role="dialog"]',
        hasEscapeKey: content.includes('onEscapeKeyDown'),
        hasClickOutside: content.includes('onPointerDownOutside')
      });
    }
    
    // Extract links
    const linkMatches = content.matchAll(/<Link[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/Link>/gs);
    for (const match of linkMatches) {
      elements.push({
        type: 'link',
        selector: `a[href="${match[1]}"]`,
        href: match[1],
        text: match[2].trim()
      });
    }
    
    return elements;
  }

  /**
   * 🌐 EXTRACT API ENDPOINTS
   */
  private extractApiEndpoints(content: string): string[] {
    const endpoints: string[] = [];
    
    // Extract fetch calls
    const fetchMatches = content.matchAll(/fetch\(['"`]([^'"`]+)['"`]\)/g);
    for (const match of fetchMatches) {
      endpoints.push(match[1]);
    }
    
    // Extract axios calls
    const axiosMatches = content.matchAll(/axios\.(get|post|put|delete)\(['"`]([^'"`]+)['"`]\)/g);
    for (const match of axiosMatches) {
      endpoints.push(match[2]);
    }
    
    // Extract API route calls
    const apiMatches = content.matchAll(/['"`]\/api\/[^'"`]+['"`]/g);
    for (const match of apiMatches) {
      endpoints.push(match[0].replace(/['"`]/g, ''));
    }
    
    return [...new Set(endpoints)]; // Remove duplicates
  }

  /**
   * 🔐 EXTRACT PERMISSIONS
   */
  private extractPermissions(content: string): string[] {
    const permissions: string[] = [];
    
    // Look for role-based checks
    const roleMatches = content.matchAll(/role\s*[=:]\s*['"`]([^'"`]+)['"`]/g);
    for (const match of roleMatches) {
      permissions.push(match[1]);
    }
    
    // Look for permission checks
    const permMatches = content.matchAll(/permission\s*[=:]\s*['"`]([^'"`]+)['"`]/g);
    for (const match of permMatches) {
      permissions.push(match[1]);
    }
    
    // Look for user type checks
    const userTypeMatches = content.matchAll(/user\.(role|type)\s*[=:]\s*['"`]([^'"`]+)['"`]/g);
    for (const match of userTypeMatches) {
      permissions.push(match[2]);
    }
    
    return [...new Set(permissions)]; // Remove duplicates
  }

  /**
   * 🔌 GET PORT FOR PACKAGE
   */
  private getPortForPackage(packageName: string): number {
    const portMap: { [key: string]: number } = {
      'shell': 3000,
      'crm-mfe': 3001,
      'hrms-mfe': 3002,
      'inventory-mfe': 3003,
      'financial-mfe': 3004,
      'sales-mfe': 3005,
      'admin-mfe': 3006
    };
    
    return portMap[packageName] || 3000;
  }

  /**
   * 📦 GET MICROSERVICE NAME
   */
  private getMicroserviceName(packageName: string): string {
    const nameMap: { [key: string]: string } = {
      'shell': 'Shell',
      'crm-mfe': 'CRM',
      'hrms-mfe': 'HRMS',
      'inventory-mfe': 'Inventory',
      'financial-mfe': 'Financial',
      'sales-mfe': 'Sales',
      'admin-mfe': 'Admin'
    };
    
    return nameMap[packageName] || packageName;
  }
}

export default RouteDiscovery;
