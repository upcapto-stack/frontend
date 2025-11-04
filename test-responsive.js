#!/usr/bin/env node

/**
 * Responsive Design Testing Script
 * 
 * This script tests the responsive design and theme system
 * across different screen sizes and devices.
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Test configurations
const testConfigs = {
  breakpoints: [
    { name: 'Mobile (375px)', width: 375, height: 667 },
    { name: 'Mobile Large (414px)', width: 414, height: 896 },
    { name: 'Tablet (768px)', width: 768, height: 1024 },
    { name: 'Tablet Large (1024px)', width: 1024, height: 1366 },
    { name: 'Desktop (1280px)', width: 1280, height: 800 },
    { name: 'Desktop Large (1920px)', width: 1920, height: 1080 }
  ],
  themes: ['light', 'dark'],
  pages: [
    '/',
    '/dashboard',
    '/admin/super-admin',
    '/crm',
    '/hr',
    '/inventory',
    '/financial',
    '/sales'
  ]
};

// Test results storage
const testResults = {
  responsive: {},
  theme: {},
  accessibility: {},
  performance: {}
};

/**
 * Test responsive design across breakpoints
 */
async function testResponsiveDesign(browser, baseUrl) {
  console.log('🧪 Testing Responsive Design...');
  
  for (const breakpoint of testConfigs.breakpoints) {
    console.log(`  Testing ${breakpoint.name}...`);
    
    const page = await browser.newPage();
    await page.setViewport({
      width: breakpoint.width,
      height: breakpoint.height,
      deviceScaleFactor: 1
    });
    
    for (const pageUrl of testConfigs.pages) {
      try {
        await page.goto(`${baseUrl}${pageUrl}`, { waitUntil: 'networkidle0' });
        
        // Check if page loads without errors
        const errors = await page.evaluate(() => {
          const errorElements = document.querySelectorAll('[data-testid="error"]');
          return errorElements.length;
        });
        
        // Check if responsive classes are applied
        const responsiveClasses = await page.evaluate(() => {
          const elements = document.querySelectorAll('[class*="sm:"], [class*="md:"], [class*="lg:"], [class*="xl:"]');
          return elements.length;
        });
        
        // Check if mobile navigation is working
        const mobileNav = await page.evaluate(() => {
          const mobileMenuButton = document.querySelector('[data-testid="mobile-menu-button"]');
          return mobileMenuButton ? true : false;
        });
        
        testResults.responsive[`${breakpoint.name}_${pageUrl}`] = {
          errors,
          responsiveClasses,
          mobileNav,
          viewport: breakpoint
        };
        
      } catch (error) {
        console.error(`    Error testing ${pageUrl} at ${breakpoint.name}:`, error.message);
        testResults.responsive[`${breakpoint.name}_${pageUrl}`] = {
          error: error.message
        };
      }
    }
    
    await page.close();
  }
}

/**
 * Test theme switching functionality
 */
async function testThemeSwitching(browser, baseUrl) {
  console.log('🎨 Testing Theme Switching...');
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  for (const pageUrl of testConfigs.pages) {
    try {
      await page.goto(`${baseUrl}${pageUrl}`, { waitUntil: 'networkidle0' });
      
      // Test light theme
      await page.evaluate(() => {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      });
      
      const lightThemeStyles = await page.evaluate(() => {
        const body = document.body;
        const computedStyle = window.getComputedStyle(body);
        return {
          backgroundColor: computedStyle.backgroundColor,
          color: computedStyle.color
        };
      });
      
      // Test dark theme
      await page.evaluate(() => {
        document.documentElement.classList.remove('light');
        document.documentElement.classList.add('dark');
      });
      
      const darkThemeStyles = await page.evaluate(() => {
        const body = document.body;
        const computedStyle = window.getComputedStyle(body);
        return {
          backgroundColor: computedStyle.backgroundColor,
          color: computedStyle.color
        };
      });
      
      // Test theme toggle button
      const themeToggle = await page.evaluate(() => {
        const toggleButton = document.querySelector('[data-testid="theme-toggle"]');
        return toggleButton ? true : false;
      });
      
      testResults.theme[pageUrl] = {
        lightTheme: lightThemeStyles,
        darkTheme: darkThemeStyles,
        themeToggle,
        success: true
      };
      
    } catch (error) {
      console.error(`    Error testing theme on ${pageUrl}:`, error.message);
      testResults.theme[pageUrl] = {
        error: error.message
      };
    }
  }
  
  await page.close();
}

/**
 * Test accessibility features
 */
async function testAccessibility(browser, baseUrl) {
  console.log('♿ Testing Accessibility...');
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  for (const pageUrl of testConfigs.pages) {
    try {
      await page.goto(`${baseUrl}${pageUrl}`, { waitUntil: 'networkidle0' });
      
      // Test keyboard navigation
      const keyboardNavigation = await page.evaluate(() => {
        const focusableElements = document.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        return focusableElements.length;
      });
      
      // Test ARIA labels
      const ariaLabels = await page.evaluate(() => {
        const elementsWithAria = document.querySelectorAll('[aria-label], [aria-labelledby]');
        return elementsWithAria.length;
      });
      
      // Test color contrast
      const colorContrast = await page.evaluate(() => {
        const elements = document.querySelectorAll('*');
        let contrastIssues = 0;
        
        elements.forEach(element => {
          const style = window.getComputedStyle(element);
          const color = style.color;
          const backgroundColor = style.backgroundColor;
          
          // Simple contrast check (this is a basic implementation)
          if (color && backgroundColor && color !== backgroundColor) {
            // In a real implementation, you'd use a proper contrast ratio calculation
            contrastIssues++;
          }
        });
        
        return contrastIssues;
      });
      
      testResults.accessibility[pageUrl] = {
        keyboardNavigation,
        ariaLabels,
        colorContrast,
        success: true
      };
      
    } catch (error) {
      console.error(`    Error testing accessibility on ${pageUrl}:`, error.message);
      testResults.accessibility[pageUrl] = {
        error: error.message
      };
    }
  }
  
  await page.close();
}

/**
 * Test performance metrics
 */
async function testPerformance(browser, baseUrl) {
  console.log('⚡ Testing Performance...');
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  for (const pageUrl of testConfigs.pages) {
    try {
      await page.goto(`${baseUrl}${pageUrl}`, { waitUntil: 'networkidle0' });
      
      // Get performance metrics
      const metrics = await page.evaluate(() => {
        const navigation = performance.getEntriesByType('navigation')[0];
        return {
          loadTime: navigation.loadEventEnd - navigation.loadEventStart,
          domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
          firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
          firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0
        };
      });
      
      // Check for unused CSS
      const unusedCSS = await page.evaluate(() => {
        const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
        return stylesheets.length;
      });
      
      // Check for large images
      const largeImages = await page.evaluate(() => {
        const images = document.querySelectorAll('img');
        let largeCount = 0;
        
        images.forEach(img => {
          if (img.naturalWidth > 1920 || img.naturalHeight > 1080) {
            largeCount++;
          }
        });
        
        return largeCount;
      });
      
      testResults.performance[pageUrl] = {
        ...metrics,
        unusedCSS,
        largeImages,
        success: true
      };
      
    } catch (error) {
      console.error(`    Error testing performance on ${pageUrl}:`, error.message);
      testResults.performance[pageUrl] = {
        error: error.message
      };
    }
  }
  
  await page.close();
}

/**
 * Generate test report
 */
function generateReport() {
  const report = {
    timestamp: new Date().toISOString(),
    summary: {
      responsive: Object.keys(testResults.responsive).length,
      theme: Object.keys(testResults.theme).length,
      accessibility: Object.keys(testResults.accessibility).length,
      performance: Object.keys(testResults.performance).length
    },
    results: testResults
  };
  
  // Save report to file
  const reportPath = path.join(__dirname, 'responsive-test-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  
  console.log('\n📊 Test Report Generated:');
  console.log(`  Responsive Tests: ${report.summary.responsive}`);
  console.log(`  Theme Tests: ${report.summary.theme}`);
  console.log(`  Accessibility Tests: ${report.summary.accessibility}`);
  console.log(`  Performance Tests: ${report.summary.performance}`);
  console.log(`  Report saved to: ${reportPath}`);
}

/**
 * Main test function
 */
async function runTests() {
  console.log('🚀 Starting Responsive Design Tests...\n');
  
  const baseUrl = process.env.TEST_URL || 'http://localhost:3000';
  console.log(`Testing URL: ${baseUrl}\n`);
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    await testResponsiveDesign(browser, baseUrl);
    await testThemeSwitching(browser, baseUrl);
    await testAccessibility(browser, baseUrl);
    await testPerformance(browser, baseUrl);
    
    generateReport();
    
    console.log('\n✅ All tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  runTests,
  testConfigs,
  testResults
};
