#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');

// Microservice configurations
const microservices = {
  shell: { port: 3000, basePath: '' },
  crm: { port: 3001, basePath: '/crm' },
  hrms: { port: 3002, basePath: '/hrms' },
  inventory: { port: 3003, basePath: '/inventory' },
  financial: { port: 3004, basePath: '/financial' },
  sales: { port: 3005, basePath: '/sales' },
  admin: { port: 3006, basePath: '/admin' },
};

// Function to extract routes from app directory
function extractRoutes(dir, baseRoute = '') {
  const routes = [];
  
  if (!fs.existsSync(dir)) {
    return routes;
  }
  
  const items = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    const routePath = baseRoute ? `${baseRoute}/${item.name}` : `/${item.name}`;
    
    if (item.isDirectory()) {
      // Skip certain directories
      if (['node_modules', '.next', 'api', '__tests__'].includes(item.name)) {
        continue;
      }
      
      // Check if directory has a page.tsx
      const pagePath = path.join(fullPath, 'page.tsx');
      if (fs.existsSync(pagePath)) {
        routes.push({
          route: routePath,
          file: pagePath,
          type: 'page'
        });
      }
      
      // Recursively get routes from subdirectories
      routes.push(...extractRoutes(fullPath, routePath));
    } else if (item.name === 'page.tsx' && baseRoute) {
      // This is a page file in a directory
      routes.push({
        route: baseRoute,
        file: fullPath,
        type: 'page'
      });
    }
  }
  
  return routes;
}

// Function to test if a route is accessible
function testRoute(port, route, basePath = '') {
  return new Promise((resolve) => {
    const fullPath = basePath ? `${basePath}${route}` : route;
    const url = `http://localhost:${port}${fullPath}`;
    
    const req = http.get(url, { timeout: 3000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          route: fullPath,
          status: res.statusCode,
          accessible: res.statusCode < 500,
          url: url
        });
      });
    });
    
    req.on('error', (err) => {
      resolve({
        route: fullPath,
        status: 'ERROR',
        accessible: false,
        error: err.message,
        url: url
      });
    });
    
    req.on('timeout', () => {
      req.destroy();
      resolve({
        route: fullPath,
        status: 'TIMEOUT',
        accessible: false,
        error: 'Request timeout',
        url: url
      });
    });
  });
}

// Main function
async function main() {
  const projectRoot = __dirname;
  const results = {};
  
  console.log('🔍 Extracting routes from all microservices...\n');
  
  for (const [name, config] of Object.entries(microservices)) {
    console.log(`\n📦 Processing ${name.toUpperCase()} (Port ${config.port})...`);
    
    const appDir = path.join(projectRoot, 'packages', name === 'shell' ? 'shell' : `${name}-mfe`, 'app');
    
    if (!fs.existsSync(appDir)) {
      console.log(`   ⚠️  App directory not found: ${appDir}`);
      results[name] = { routes: [], tested: [] };
      continue;
    }
    
    // Extract routes
    const routes = extractRoutes(appDir);
    
    // Remove duplicates and sort
    const uniqueRoutes = Array.from(
      new Map(routes.map(r => [r.route, r])).values()
    ).sort((a, b) => a.route.localeCompare(b.route));
    
    console.log(`   ✅ Found ${uniqueRoutes.length} routes`);
    
    // Test first 10 routes as a sample
    console.log(`   🧪 Testing routes...`);
    const testedRoutes = [];
    const sampleSize = Math.min(10, uniqueRoutes.length);
    
    for (let i = 0; i < sampleSize; i++) {
      const route = uniqueRoutes[i];
      const result = await testRoute(config.port, route.route, config.basePath);
      testedRoutes.push(result);
      
      const status = result.accessible ? '✅' : '❌';
      console.log(`      ${status} ${result.route} (${result.status})`);
      
      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    results[name] = {
      routes: uniqueRoutes,
      tested: testedRoutes,
      total: uniqueRoutes.length,
      testedCount: testedRoutes.length,
      accessible: testedRoutes.filter(r => r.accessible).length
    };
  }
  
  // Generate report
  console.log('\n\n' + '='.repeat(80));
  console.log('📊 ROUTE EXTRACTION & TESTING REPORT');
  console.log('='.repeat(80) + '\n');
  
  for (const [name, data] of Object.entries(results)) {
    const config = microservices[name];
    console.log(`\n${name.toUpperCase()} (Port ${config.port}${config.basePath ? `, Base: ${config.basePath}` : ''})`);
    console.log('-'.repeat(80));
    console.log(`Total Routes Found: ${data.total || 0}`);
    console.log(`Routes Tested: ${data.testedCount || 0}`);
    console.log(`Accessible: ${data.accessible || 0}/${data.testedCount || 0}`);
    
    if (data.routes && data.routes.length > 0) {
      console.log(`\nAll Routes:`);
      data.routes.slice(0, 20).forEach(route => {
        console.log(`  • ${route.route}`);
      });
      if (data.routes.length > 20) {
        console.log(`  ... and ${data.routes.length - 20} more routes`);
      }
    }
  }
  
  // Save detailed report to file
  const reportPath = path.join(projectRoot, 'route-extraction-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`\n\n📄 Detailed report saved to: ${reportPath}`);
  
  // Generate markdown report
  const mdReport = generateMarkdownReport(results);
  const mdReportPath = path.join(projectRoot, 'ROUTE_EXTRACTION_REPORT.md');
  fs.writeFileSync(mdReportPath, mdReport);
  console.log(`📄 Markdown report saved to: ${mdReportPath}`);
}

function generateMarkdownReport(results) {
  let md = '# Route Extraction & Testing Report\n\n';
  md += `Generated: ${new Date().toISOString()}\n\n`;
  md += '---\n\n';
  
  for (const [name, data] of Object.entries(results)) {
    const config = microservices[name];
    md += `## ${name.toUpperCase()} Microservice\n\n`;
    md += `- **Port:** ${config.port}\n`;
    md += `- **Base Path:** ${config.basePath || '/'}\n`;
    md += `- **Total Routes:** ${data.total || 0}\n`;
    md += `- **Routes Tested:** ${data.testedCount || 0}\n`;
    md += `- **Accessible:** ${data.accessible || 0}/${data.testedCount || 0}\n\n`;
    
    if (data.routes && data.routes.length > 0) {
      md += `### All Routes (${data.routes.length})\n\n`;
      md += '| Route | Status |\n';
      md += '|-------|--------|\n';
      
      data.routes.forEach(route => {
        const tested = data.tested.find(t => t.route === (config.basePath + route.route));
        const status = tested ? (tested.accessible ? '✅' : '❌') : '⏳';
        md += `| \`${route.route}\` | ${status} |\n`;
      });
      
      md += '\n';
    }
  }
  
  return md;
}

// Run the script
main().catch(console.error);

