#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');

// Load the extracted routes
const reportPath = path.join(__dirname, 'route-extraction-report.json');
const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

const microservices = {
  shell: { port: 3000, basePath: '', directPath: '' },
  crm: { port: 3001, basePath: '/crm', directPath: '' },
  hrms: { port: 3002, basePath: '/hrms', directPath: '' },
  inventory: { port: 3003, basePath: '/inventory', directPath: '' },
  financial: { port: 3004, basePath: '/financial', directPath: '' },
  sales: { port: 3005, basePath: '/sales', directPath: '' },
  admin: { port: 3006, basePath: '/admin', directPath: '' },
};

// Function to test a route
function testRoute(port, route, description = '') {
  return new Promise((resolve) => {
    const url = `http://localhost:${port}${route}`;
    
    const req = http.get(url, { timeout: 5000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          route: route,
          url: url,
          status: res.statusCode,
          accessible: res.statusCode < 500,
          redirect: res.statusCode >= 300 && res.statusCode < 400,
          description: description
        });
      });
    });
    
    req.on('error', (err) => {
      resolve({
        route: route,
        url: url,
        status: 'ERROR',
        accessible: false,
        error: err.message,
        description: description
      });
    });
    
    req.on('timeout', () => {
      req.destroy();
      resolve({
        route: route,
        url: url,
        status: 'TIMEOUT',
        accessible: false,
        error: 'Request timeout',
        description: description
      });
    });
  });
}

// Test routes for a microservice - both with and without basePath
async function testMicroserviceRoutes(name, config, routes) {
  console.log(`\n🔍 Testing ${name.toUpperCase()} routes...`);
  console.log(`   Total routes: ${routes.length}`);
  
  const results = [];
  const sampleRoutes = routes.slice(0, 20); // Test first 20 routes as sample
  
  for (const route of sampleRoutes) {
    // Test direct access (without basePath) on the microservice port
    const directRoute = route.route;
    const directResult = await testRoute(config.port, directRoute, 'Direct access');
    results.push(directResult);
    
    // Small delay
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  // Also test root route
  const rootResult = await testRoute(config.port, '/', 'Root route');
  results.push(rootResult);
  
  return results;
}

// Main function
async function main() {
  console.log('🚀 Testing Routes - Direct Access on Microservice Ports\n');
  console.log('='.repeat(80));
  
  const allResults = {};
  
  for (const [name, config] of Object.entries(microservices)) {
    if (!report[name] || !report[name].routes) {
      console.log(`\n⚠️  No routes found for ${name}`);
      continue;
    }
    
    const routes = report[name].routes;
    const results = await testMicroserviceRoutes(name, config, routes);
    
    const accessible = results.filter(r => r.accessible).length;
    const working = results.filter(r => r.status === 200).length;
    const redirects = results.filter(r => r.redirect).length;
    const notFound = results.filter(r => r.status === 404).length;
    const errors = results.filter(r => !r.accessible && r.status !== 404).length;
    
    allResults[name] = {
      total: routes.length,
      tested: results.length,
      accessible,
      working: working,
      redirects,
      notFound,
      errors,
      results: results
    };
    
    console.log(`\n📊 ${name.toUpperCase()} Results (Port ${config.port}):`);
    console.log(`   ✅ Accessible: ${accessible}/${results.length}`);
    console.log(`   ✅ Working (200): ${working}`);
    console.log(`   🔄 Redirects: ${redirects}`);
    console.log(`   ❌ 404 Not Found: ${notFound}`);
    console.log(`   🔴 Errors: ${errors}`);
    
    // Show sample of working routes
    const workingRoutes = results.filter(r => r.status === 200);
    if (workingRoutes.length > 0) {
      console.log(`\n   ✅ Working Routes (sample):`);
      workingRoutes.slice(0, 5).forEach(r => {
        console.log(`      • ${r.route} - ${r.url}`);
      });
    }
    
    // Show sample of 404 routes
    const notFoundRoutes = results.filter(r => r.status === 404);
    if (notFoundRoutes.length > 0 && notFoundRoutes.length < 10) {
      console.log(`\n   ❌ 404 Routes:`);
      notFoundRoutes.slice(0, 5).forEach(r => {
        console.log(`      • ${r.route} - ${r.url}`);
      });
    }
  }
  
  // Generate summary
  console.log('\n\n' + '='.repeat(80));
  console.log('📊 ROUTE TESTING SUMMARY');
  console.log('='.repeat(80) + '\n');
  
  console.log('| Microservice | Port | Total Routes | Working (200) | Accessible | 404 |');
  console.log('|--------------|------|--------------|---------------|------------|-----|');
  
  for (const [name, data] of Object.entries(allResults)) {
    const config = microservices[name];
    console.log(`| ${name.padEnd(12)} | ${String(config.port).padStart(4)} | ${String(data.total).padStart(12)} | ${String(data.working).padStart(13)} | ${String(data.accessible).padStart(10)} | ${String(data.notFound).padStart(3)} |`);
  }
  
  // Save results
  const resultsPath = path.join(__dirname, 'route-direct-test-results.json');
  fs.writeFileSync(resultsPath, JSON.stringify(allResults, null, 2));
  console.log(`\n📄 Results saved to: ${resultsPath}`);
  
  // Generate route list file
  generateRouteList(allResults);
}

function generateRouteList(allResults) {
  let md = '# Complete Route List - All Microservices\n\n';
  md += `Generated: ${new Date().toISOString()}\n\n`;
  md += '---\n\n';
  
  for (const [name, data] of Object.entries(allResults)) {
    const config = microservices[name];
    md += `## ${name.toUpperCase()} (Port ${config.port})\n\n`;
    
    if (data.results && data.results.length > 0) {
      const working = data.results.filter(r => r.status === 200);
      const redirects = data.results.filter(r => r.redirect);
      const notFound = data.results.filter(r => r.status === 404);
      
      if (working.length > 0) {
        md += `### ✅ Working Routes (${working.length})\n\n`;
        working.forEach(r => {
          md += `- \`${r.route}\` - [${r.url}](${r.url})\n`;
        });
        md += '\n';
      }
      
      if (redirects.length > 0) {
        md += `### 🔄 Redirect Routes (${redirects.length})\n\n`;
        redirects.slice(0, 10).forEach(r => {
          md += `- \`${r.route}\` - [${r.url}](${r.url}) (Status: ${r.status})\n`;
        });
        if (redirects.length > 10) {
          md += `- ... and ${redirects.length - 10} more redirect routes\n`;
        }
        md += '\n';
      }
      
      if (notFound.length > 0 && notFound.length < 20) {
        md += `### ❌ 404 Routes (${notFound.length})\n\n`;
        notFound.forEach(r => {
          md += `- \`${r.route}\` - [${r.url}](${r.url})\n`;
        });
        md += '\n';
      }
    }
    
    md += `\n**Total Routes in App Directory:** ${data.total}\n\n`;
    md += '---\n\n';
  }
  
  const mdPath = path.join(__dirname, 'COMPLETE_ROUTE_LIST.md');
  fs.writeFileSync(mdPath, md);
  console.log(`📄 Complete route list saved to: ${mdPath}`);
}

// Run the script
main().catch(console.error);

