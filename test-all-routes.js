#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const http = require('http');

// Load the extracted routes
const reportPath = path.join(__dirname, 'route-extraction-report.json');
if (!fs.existsSync(reportPath)) {
  console.error('❌ Route extraction report not found. Please run extract-and-test-routes.js first.');
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

const microservices = {
  shell: { port: 3000, basePath: '' },
  crm: { port: 3001, basePath: '/crm' },
  hrms: { port: 3002, basePath: '/hrms' },
  inventory: { port: 3003, basePath: '/inventory' },
  financial: { port: 3004, basePath: '/financial' },
  sales: { port: 3005, basePath: '/sales' },
  admin: { port: 3006, basePath: '/admin' },
};

// Function to test a route
function testRoute(port, route, basePath = '') {
  return new Promise((resolve) => {
    const fullPath = basePath ? `${basePath}${route}` : route;
    const url = `http://localhost:${port}${fullPath}`;
    
    const req = http.get(url, { timeout: 5000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          route: fullPath,
          status: res.statusCode,
          accessible: res.statusCode < 500,
          url: url,
          redirect: res.statusCode >= 300 && res.statusCode < 400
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

// Test all routes for a microservice
async function testAllRoutes(name, config, routes) {
  console.log(`\n🧪 Testing all routes for ${name.toUpperCase()}...`);
  console.log(`   Total routes: ${routes.length}`);
  
  const results = [];
  let tested = 0;
  
  for (const route of routes) {
    tested++;
    const result = await testRoute(config.port, route.route, config.basePath);
    results.push(result);
    
    // Progress indicator
    if (tested % 10 === 0) {
      process.stdout.write(`   Progress: ${tested}/${routes.length} routes tested...\r`);
    }
    
    // Small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  console.log(`   ✅ Completed: ${tested}/${routes.length} routes tested`);
  
  return results;
}

// Main function
async function main() {
  console.log('🚀 Starting comprehensive route testing...\n');
  console.log('='.repeat(80));
  
  const allResults = {};
  
  for (const [name, config] of Object.entries(microservices)) {
    if (!report[name] || !report[name].routes) {
      console.log(`\n⚠️  No routes found for ${name}`);
      continue;
    }
    
    const routes = report[name].routes;
    const results = await testAllRoutes(name, config, routes);
    
    const accessible = results.filter(r => r.accessible).length;
    const errors = results.filter(r => !r.accessible && r.status === 'ERROR').length;
    const timeouts = results.filter(r => !r.accessible && r.status === 'TIMEOUT').length;
    const redirects = results.filter(r => r.redirect).length;
    const notFound = results.filter(r => r.status === 404).length;
    const serverErrors = results.filter(r => r.status >= 500).length;
    
    allResults[name] = {
      total: routes.length,
      tested: results.length,
      accessible,
      errors,
      timeouts,
      redirects,
      notFound,
      serverErrors,
      results: results
    };
    
    console.log(`\n📊 ${name.toUpperCase()} Results:`);
    console.log(`   ✅ Accessible: ${accessible}/${results.length}`);
    console.log(`   🔄 Redirects: ${redirects}`);
    console.log(`   ❌ 404 Not Found: ${notFound}`);
    console.log(`   ⚠️  Server Errors (5xx): ${serverErrors}`);
    console.log(`   🔴 Connection Errors: ${errors}`);
    console.log(`   ⏱️  Timeouts: ${timeouts}`);
  }
  
  // Generate summary
  console.log('\n\n' + '='.repeat(80));
  console.log('📊 COMPREHENSIVE ROUTE TESTING SUMMARY');
  console.log('='.repeat(80) + '\n');
  
  let totalRoutes = 0;
  let totalAccessible = 0;
  let totalErrors = 0;
  
  for (const [name, data] of Object.entries(allResults)) {
    totalRoutes += data.total;
    totalAccessible += data.accessible;
    totalErrors += data.errors + data.timeouts + data.serverErrors;
    
    const successRate = ((data.accessible / data.tested) * 100).toFixed(1);
    console.log(`${name.toUpperCase().padEnd(12)} | Routes: ${String(data.total).padStart(4)} | Accessible: ${String(data.accessible).padStart(4)}/${String(data.tested).padStart(4)} | Success: ${successRate}%`);
  }
  
  console.log('\n' + '-'.repeat(80));
  const overallSuccess = ((totalAccessible / totalRoutes) * 100).toFixed(1);
  console.log(`TOTAL         | Routes: ${String(totalRoutes).padStart(4)} | Accessible: ${String(totalAccessible).padStart(4)}/${String(totalRoutes).padStart(4)} | Success: ${overallSuccess}%`);
  
  // Save detailed results
  const resultsPath = path.join(__dirname, 'route-test-results.json');
  fs.writeFileSync(resultsPath, JSON.stringify(allResults, null, 2));
  console.log(`\n📄 Detailed results saved to: ${resultsPath}`);
  
  // Generate markdown report
  const mdReport = generateDetailedReport(allResults);
  const mdReportPath = path.join(__dirname, 'ROUTE_TEST_RESULTS.md');
  fs.writeFileSync(mdReportPath, mdReport);
  console.log(`📄 Markdown report saved to: ${mdReportPath}`);
  
  // List problematic routes
  console.log('\n\n⚠️  PROBLEMATIC ROUTES:\n');
  for (const [name, data] of Object.entries(allResults)) {
    const problematic = data.results.filter(r => !r.accessible && r.status !== 404);
    if (problematic.length > 0) {
      console.log(`\n${name.toUpperCase()} (${problematic.length} issues):`);
      problematic.slice(0, 10).forEach(r => {
        console.log(`   ❌ ${r.route} - ${r.status} ${r.error || ''}`);
      });
      if (problematic.length > 10) {
        console.log(`   ... and ${problematic.length - 10} more`);
      }
    }
  }
}

function generateDetailedReport(allResults) {
  let md = '# Comprehensive Route Testing Results\n\n';
  md += `Generated: ${new Date().toISOString()}\n\n`;
  md += '---\n\n';
  
  // Summary table
  md += '## Summary\n\n';
  md += '| Microservice | Total Routes | Accessible | Success Rate |\n';
  md += '|--------------|--------------|------------|--------------|\n';
  
  for (const [name, data] of Object.entries(allResults)) {
    const successRate = ((data.accessible / data.tested) * 100).toFixed(1);
    md += `| ${name} | ${data.total} | ${data.accessible}/${data.tested} | ${successRate}% |\n`;
  }
  
  md += '\n---\n\n';
  
  // Detailed results for each microservice
  for (const [name, data] of Object.entries(allResults)) {
    const config = microservices[name];
    md += `## ${name.toUpperCase()} Microservice\n\n`;
    md += `- **Port:** ${config.port}\n`;
    md += `- **Base Path:** ${config.basePath || '/'}\n`;
    md += `- **Total Routes:** ${data.total}\n`;
    md += `- **Accessible:** ${data.accessible}/${data.tested}\n`;
    md += `- **404 Not Found:** ${data.notFound}\n`;
    md += `- **Server Errors:** ${data.serverErrors}\n`;
    md += `- **Connection Errors:** ${data.errors}\n`;
    md += `- **Timeouts:** ${data.timeouts}\n\n`;
    
    // Route status table
    md += `### Route Status\n\n`;
    md += '| Route | Status | Accessible |\n';
    md += '|-------|--------|------------|\n';
    
    data.results.slice(0, 50).forEach(result => {
      const status = result.accessible ? '✅' : '❌';
      const statusCode = typeof result.status === 'number' ? result.status : result.status;
      md += `| \`${result.route}\` | ${statusCode} | ${status} |\n`;
    });
    
    if (data.results.length > 50) {
      md += `| ... | ... | ... |\n`;
      md += `| *${data.results.length - 50} more routes* | | |\n`;
    }
    
    md += '\n';
  }
  
  return md;
}

// Run the script
main().catch(console.error);

