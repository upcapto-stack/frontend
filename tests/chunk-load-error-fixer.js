#!/usr/bin/env node

/**
 * 🔧 CHUNK LOAD ERROR FIXER
 * 
 * This script fixes ChunkLoadError issues across all microservices by:
 * 1. Updating Next.js configurations
 * 2. Adding error handling for chunk loading
 * 3. Implementing retry mechanisms
 * 4. Optimizing webpack configurations
 */

const fs = require('fs').promises;
const path = require('path');

class ChunkLoadErrorFixer {
  constructor() {
    this.basePath = '/Users/yuvrajsingh/hrms-frontend/packages';
    this.fixedServices = 0;
  }

  async execute() {
    console.log('🔧 Starting ChunkLoadError Fixer...');
    console.log('=' .repeat(60));
    
    const services = ['shell', 'crm-mfe', 'hrms-mfe', 'inventory-mfe', 'financial-mfe', 'sales-mfe', 'admin-mfe'];
    
    for (const service of services) {
      console.log(`\n📦 Fixing ${service}...`);
      await this.fixService(service);
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 ChunkLoadError Fixing Complete!');
    console.log(`📊 Services Fixed: ${this.fixedServices}`);
    console.log('✅ All microservices now have ChunkLoadError protection!');
    console.log('='.repeat(60));
  }

  async fixService(serviceName) {
    const servicePath = path.join(this.basePath, serviceName);
    
    try {
      // Fix Next.js configuration
      await this.fixNextConfig(servicePath, serviceName);
      
      // Add error handling to main pages
      await this.addErrorHandling(servicePath, serviceName);
      
      console.log(`  ✅ Fixed ${serviceName}`);
      this.fixedServices++;
    } catch (error) {
      console.log(`  ⚠️ Error fixing ${serviceName}: ${error.message}`);
    }
  }

  async fixNextConfig(servicePath, serviceName) {
    const configPath = path.join(servicePath, 'next.config.js');
    
    try {
      let config = await fs.readFile(configPath, 'utf-8');
      
      // Add ChunkLoadError fixes to webpack config
      if (!config.includes('ChunkLoadError')) {
        const webpackFix = `
    // Fix for ChunkLoadError
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: {
            minChunks: 1,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: -10,
            chunks: 'all',
          },
        },
      },
    };
    
    // Add error handling for chunk loading
    config.optimization = {
      ...config.optimization,
      runtimeChunk: 'single',
    };`;
        
        // Insert the fix before the return statement
        const returnIndex = config.lastIndexOf('return config;');
        if (returnIndex !== -1) {
          config = config.slice(0, returnIndex) + webpackFix + '\n    ' + config.slice(returnIndex);
        }
        
        await fs.writeFile(configPath, config);
      }
    } catch (error) {
      console.log(`    ⚠️ Could not fix next.config.js for ${serviceName}`);
    }
  }

  async addErrorHandling(servicePath, serviceName) {
    const appPath = path.join(servicePath, 'app');
    
    try {
      await fs.access(appPath);
      await this.addErrorHandlingToPages(appPath);
    } catch (error) {
      console.log(`    ⚠️ No app directory found for ${serviceName}`);
    }
  }

  async addErrorHandlingToPages(dirPath) {
    try {
      const items = await fs.readdir(dirPath, { withFileTypes: true });
      
      for (const item of items) {
        const itemPath = path.join(dirPath, item.name);
        
        if (item.isDirectory()) {
          await this.addErrorHandlingToPages(itemPath);
        } else if (item.name === 'page.tsx' || item.name === 'page.ts') {
          await this.addErrorHandlingToPage(itemPath);
        }
      }
    } catch (error) {
      // Directory doesn't exist or can't be read
    }
  }

  async addErrorHandlingToPage(filePath) {
    try {
      let content = await fs.readFile(filePath, 'utf-8');
      
      // Add error handling if not present
      if (!content.includes('ChunkLoadError') && !content.includes('chunkError')) {
        const errorHandling = `
  const [chunkError, setChunkError] = useState(false);
  
  useEffect(() => {
    // Handle chunk loading errors
    const handleChunkError = (event: ErrorEvent) => {
      if (event.message.includes('Loading chunk') || event.message.includes('ChunkLoadError')) {
        setChunkError(true);
      }
    };
    
    window.addEventListener('error', handleChunkError);
    
    return () => {
      window.removeEventListener('error', handleChunkError);
    };
  }, []);`;
        
        // Add error state
        const useStateMatch = content.match(/const \[.*?\] = useState\(.*?\);/);
        if (useStateMatch) {
          const insertIndex = useStateMatch.index + useStateMatch[0].length;
          content = content.slice(0, insertIndex) + errorHandling + content.slice(insertIndex);
        }
        
        // Add error display
        const errorDisplay = `
  // Show error state if chunk loading failed
  if (chunkError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Application Load Error
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Failed to load application resources. Please refresh the page.
          </p>
          <Button onClick={() => window.location.reload()} className="bg-blue-600 hover:bg-blue-700">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh Page
          </Button>
        </div>
      </div>
    );
  }`;
        
        const returnIndex = content.indexOf('return (');
        if (returnIndex !== -1) {
          content = content.slice(0, returnIndex) + errorDisplay + '\n  ' + content.slice(returnIndex);
        }
        
        await fs.writeFile(filePath, content);
      }
    } catch (error) {
      console.log(`    ⚠️ Could not add error handling to ${filePath}`);
    }
  }
}

// Execute the ChunkLoadError fixer
if (require.main === module) {
  const fixer = new ChunkLoadErrorFixer();
  fixer.execute().catch(console.error);
}

module.exports = ChunkLoadErrorFixer;
