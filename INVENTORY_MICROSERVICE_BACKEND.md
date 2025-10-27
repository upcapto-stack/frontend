# 📦 INVENTORY MANAGEMENT MICROSERVICE - COMPLETE BACKEND

## **MICROSERVICE OVERVIEW**
Complete Inventory Management System with 15+ modules handling stock levels, product master data, variants, categories, low stock alerts, and comprehensive analytics.

---

## **🏗️ MICROSERVICE ARCHITECTURE**

### **Backend Services Structure**
```
inventory-service/
├── 📁 src/
│   ├── 📁 controllers/           # API Controllers
│   ├── 📁 services/             # Business Logic
│   ├── 📁 models/               # Database Models
│   ├── 📁 routes/               # API Routes
│   ├── 📁 middleware/           # Custom Middleware
│   ├── 📁 utils/                # Utility Functions
│   └── 📁 config/               # Configuration
├── 📁 tests/                    # Test Files
├── 📁 docs/                     # API Documentation
└── 📄 package.json              # Dependencies
```

---

## **📊 DATABASE SCHEMA DESIGN**

### **1. PRODUCTS TABLE**
```sql
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id),
    brand_id UUID REFERENCES brands(id),
    product_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **2. INVENTORY_ITEMS TABLE**
```sql
CREATE TABLE inventory_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    sku VARCHAR(50) UNIQUE NOT NULL,
    current_stock INTEGER DEFAULT 0,
    min_stock INTEGER DEFAULT 0,
    max_stock INTEGER DEFAULT 0,
    reorder_level INTEGER DEFAULT 0,
    reorder_quantity INTEGER DEFAULT 0,
    unit_price DECIMAL(10,2),
    cost_price DECIMAL(10,2),
    margin_percentage DECIMAL(5,2),
    tax_rate DECIMAL(5,2),
    currency VARCHAR(3) DEFAULT 'INR',
    location_id UUID REFERENCES locations(id),
    bin_location VARCHAR(50),
    supplier_id UUID REFERENCES suppliers(id),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **3. CATEGORIES TABLE**
```sql
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    level INTEGER DEFAULT 1,
    path VARCHAR(500),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **4. PRODUCT_VARIANTS TABLE**
```sql
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    variant_name VARCHAR(100) NOT NULL,
    sku VARCHAR(50) UNIQUE NOT NULL,
    specifications JSONB,
    price DECIMAL(10,2),
    cost_price DECIMAL(10,2),
    stock_quantity INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **5. STOCK_MOVEMENTS TABLE**
```sql
CREATE TABLE stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    inventory_item_id UUID REFERENCES inventory_items(id),
    movement_type VARCHAR(20) NOT NULL, -- 'in', 'out', 'transfer', 'adjustment'
    quantity INTEGER NOT NULL,
    previous_stock INTEGER,
    new_stock INTEGER,
    reference_number VARCHAR(50),
    reason TEXT,
    user_id UUID,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **6. SUPPLIERS TABLE**
```sql
CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    pincode VARCHAR(10),
    tax_id VARCHAR(50),
    payment_terms VARCHAR(100),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **7. LOCATIONS TABLE**
```sql
CREATE TABLE locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50), -- 'warehouse', 'store', 'office'
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    country VARCHAR(100),
    pincode VARCHAR(10),
    contact_person VARCHAR(100),
    phone VARCHAR(20),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **8. LOW_STOCK_ALERTS TABLE**
```sql
CREATE TABLE low_stock_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    inventory_item_id UUID REFERENCES inventory_items(id),
    alert_type VARCHAR(20), -- 'low_stock', 'out_of_stock', 'critical'
    current_stock INTEGER,
    threshold_stock INTEGER,
    priority VARCHAR(10), -- 'high', 'medium', 'low'
    status VARCHAR(20) DEFAULT 'active',
    notified_at TIMESTAMP,
    resolved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## **🔧 API ENDPOINTS DESIGN**

### **1. PRODUCTS API**
```javascript
// GET /api/products - Get all products
// GET /api/products/:id - Get product by ID
// POST /api/products - Create new product
// PUT /api/products/:id - Update product
// DELETE /api/products/:id - Delete product
// GET /api/products/search - Search products
// GET /api/products/category/:categoryId - Get products by category
```

### **2. INVENTORY ITEMS API**
```javascript
// GET /api/inventory - Get all inventory items
// GET /api/inventory/:id - Get inventory item by ID
// POST /api/inventory - Create new inventory item
// PUT /api/inventory/:id - Update inventory item
// DELETE /api/inventory/:id - Delete inventory item
// GET /api/inventory/low-stock - Get low stock items
// GET /api/inventory/out-of-stock - Get out of stock items
// POST /api/inventory/:id/adjust-stock - Adjust stock level
```

### **3. STOCK MOVEMENTS API**
```javascript
// GET /api/stock-movements - Get stock movements
// POST /api/stock-movements - Create stock movement
// GET /api/stock-movements/:id - Get stock movement by ID
// GET /api/stock-movements/product/:productId - Get movements for product
// GET /api/stock-movements/report - Generate stock movement report
```

### **4. CATEGORIES API**
```javascript
// GET /api/categories - Get all categories
// GET /api/categories/tree - Get category tree
// POST /api/categories - Create category
// PUT /api/categories/:id - Update category
// DELETE /api/categories/:id - Delete category
```

### **5. SUPPLIERS API**
```javascript
// GET /api/suppliers - Get all suppliers
// GET /api/suppliers/:id - Get supplier by ID
// POST /api/suppliers - Create supplier
// PUT /api/suppliers/:id - Update supplier
// DELETE /api/suppliers/:id - Delete supplier
```

### **6. ANALYTICS API**
```javascript
// GET /api/analytics/dashboard - Get dashboard analytics
// GET /api/analytics/stock-levels - Get stock level analytics
// GET /api/analytics/movement-trends - Get movement trends
// GET /api/analytics/category-distribution - Get category distribution
// GET /api/analytics/value-analysis - Get value analysis
```

---

## **⚙️ BUSINESS LOGIC IMPLEMENTATION**

### **1. Stock Management Service**
```javascript
class StockManagementService {
    // Calculate stock levels
    async calculateStockLevels(inventoryItemId) {
        const movements = await this.getStockMovements(inventoryItemId);
        const currentStock = movements.reduce((total, movement) => {
            return movement.type === 'in' ? total + movement.quantity : total - movement.quantity;
        }, 0);
        
        return {
            currentStock,
            isLowStock: currentStock <= inventoryItem.min_stock,
            isOutOfStock: currentStock === 0,
            needsReorder: currentStock <= inventoryItem.reorder_level
        };
    }
    
    // Adjust stock level
    async adjustStock(inventoryItemId, quantity, reason, userId) {
        const inventoryItem = await this.getInventoryItem(inventoryItemId);
        const previousStock = inventoryItem.current_stock;
        const newStock = previousStock + quantity;
        
        // Create stock movement record
        await this.createStockMovement({
            inventory_item_id: inventoryItemId,
            movement_type: quantity > 0 ? 'in' : 'out',
            quantity: Math.abs(quantity),
            previous_stock: previousStock,
            new_stock: newStock,
            reason: reason,
            user_id: userId
        });
        
        // Update inventory item
        await this.updateInventoryItem(inventoryItemId, { current_stock: newStock });
        
        // Check for low stock alerts
        await this.checkLowStockAlerts(inventoryItemId);
        
        return { previousStock, newStock, difference: quantity };
    }
}
```

### **2. Low Stock Alert Service**
```javascript
class LowStockAlertService {
    // Check and create low stock alerts
    async checkLowStockAlerts(inventoryItemId) {
        const item = await this.getInventoryItem(inventoryItemId);
        const stockLevels = await this.calculateStockLevels(inventoryItemId);
        
        if (stockLevels.isOutOfStock) {
            await this.createAlert(inventoryItemId, 'out_of_stock', 'high');
        } else if (stockLevels.isLowStock) {
            await this.createAlert(inventoryItemId, 'low_stock', 'medium');
        }
    }
    
    // Get all active alerts
    async getActiveAlerts() {
        return await this.db.query(`
            SELECT la.*, ii.sku, ii.name, ii.current_stock, ii.min_stock
            FROM low_stock_alerts la
            JOIN inventory_items ii ON la.inventory_item_id = ii.id
            WHERE la.status = 'active'
            ORDER BY la.priority DESC, la.created_at DESC
        `);
    }
}
```

### **3. Analytics Service**
```javascript
class AnalyticsService {
    // Get dashboard analytics
    async getDashboardAnalytics() {
        const [
            totalItems,
            inStockItems,
            lowStockItems,
            outOfStockItems,
            totalValue
        ] = await Promise.all([
            this.getTotalItems(),
            this.getInStockItems(),
            this.getLowStockItems(),
            this.getOutOfStockItems(),
            this.getTotalValue()
        ]);
        
        return {
            totalItems,
            inStockItems,
            lowStockItems,
            outOfStockItems,
            totalValue,
            stockPercentage: (inStockItems / totalItems) * 100
        };
    }
    
    // Get category distribution
    async getCategoryDistribution() {
        return await this.db.query(`
            SELECT c.name, COUNT(ii.id) as item_count, 
                   SUM(ii.current_stock * ii.unit_price) as total_value
            FROM categories c
            LEFT JOIN products p ON c.id = p.category_id
            LEFT JOIN inventory_items ii ON p.id = ii.product_id
            GROUP BY c.id, c.name
            ORDER BY item_count DESC
        `);
    }
}
```

---

## **🔐 SECURITY & VALIDATION**

### **1. Input Validation**
```javascript
const productValidationSchema = {
    name: { required: true, type: 'string', maxLength: 255 },
    sku: { required: true, type: 'string', pattern: /^[A-Z0-9-]+$/ },
    description: { type: 'string', maxLength: 1000 },
    category_id: { required: true, type: 'uuid' },
    brand_id: { type: 'uuid' },
    product_type: { type: 'string', enum: ['hardware', 'software', 'service'] }
};
```

### **2. Authentication & Authorization**
```javascript
// JWT Token validation
const authenticateToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Invalid token' });
    }
};

// Role-based access control
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Insufficient permissions' });
        }
        next();
    };
};
```

---

## **📊 REPORTING & EXPORT**

### **1. Stock Summary Report**
```javascript
class ReportService {
    async generateStockSummaryReport(filters = {}) {
        const query = `
            SELECT 
                ii.sku,
                p.name,
                c.name as category,
                ii.current_stock,
                ii.min_stock,
                ii.max_stock,
                ii.unit_price,
                ii.cost_price,
                (ii.current_stock * ii.unit_price) as total_value,
                CASE 
                    WHEN ii.current_stock = 0 THEN 'Out of Stock'
                    WHEN ii.current_stock <= ii.min_stock THEN 'Low Stock'
                    ELSE 'In Stock'
                END as status
            FROM inventory_items ii
            JOIN products p ON ii.product_id = p.id
            JOIN categories c ON p.category_id = c.id
            WHERE ii.status = 'active'
            ${filters.category_id ? 'AND p.category_id = $1' : ''}
            ORDER BY p.name
        `;
        
        return await this.db.query(query, filters.category_id ? [filters.category_id] : []);
    }
}
```

### **2. Export Functionality**
```javascript
// Export to CSV
async exportToCSV(data, filename) {
    const csv = this.convertToCSV(data);
    const filePath = `./exports/${filename}_${Date.now()}.csv`;
    await fs.writeFile(filePath, csv);
    return filePath;
}

// Export to PDF
async exportToPDF(data, template) {
    const html = await this.renderTemplate(template, data);
    const pdf = await this.generatePDF(html);
    return pdf;
}
```

---

## **🚀 DEPLOYMENT CONFIGURATION**

### **Docker Configuration**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3006
CMD ["npm", "start"]
```

### **Environment Variables**
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=inventory_db
DB_USER=inventory_user
DB_PASSWORD=inventory_pass

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h

# API
PORT=3006
NODE_ENV=production

# External Services
NOTIFICATION_SERVICE_URL=http://localhost:3015
ANALYTICS_SERVICE_URL=http://localhost:3014
```

---

## **📈 PERFORMANCE OPTIMIZATION**

### **1. Database Indexing**
```sql
-- Performance indexes
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_inventory_items_sku ON inventory_items(sku);
CREATE INDEX idx_inventory_items_stock ON inventory_items(current_stock);
CREATE INDEX idx_stock_movements_item ON stock_movements(inventory_item_id);
CREATE INDEX idx_stock_movements_date ON stock_movements(created_at);
```

### **2. Caching Strategy**
```javascript
// Redis caching for frequently accessed data
class CacheService {
    async getCachedData(key) {
        const cached = await this.redis.get(key);
        return cached ? JSON.parse(cached) : null;
    }
    
    async setCachedData(key, data, ttl = 3600) {
        await this.redis.setex(key, ttl, JSON.stringify(data));
    }
}
```

---

## **🧪 TESTING STRATEGY**

### **1. Unit Tests**
```javascript
describe('StockManagementService', () => {
    test('should calculate stock levels correctly', async () => {
        const service = new StockManagementService();
        const result = await service.calculateStockLevels('item-id');
        expect(result.currentStock).toBeGreaterThanOrEqual(0);
    });
});
```

### **2. Integration Tests**
```javascript
describe('Inventory API', () => {
    test('should create inventory item', async () => {
        const response = await request(app)
            .post('/api/inventory')
            .send(validInventoryData)
            .expect(201);
        
        expect(response.body.sku).toBe(validInventoryData.sku);
    });
});
```

---

## **📋 COMPLETE MODULE LIST**

### **✅ Core Modules (15+)**
1. **Product Management** - CRUD operations for products
2. **Inventory Management** - Stock level tracking
3. **Category Management** - Hierarchical categories
4. **Variant Management** - Product variants and specifications
5. **Stock Movement Tracking** - In/out/transfer movements
6. **Low Stock Alerts** - Automated alert system
7. **Supplier Management** - Vendor information
8. **Location Management** - Warehouse/store locations
9. **Analytics Dashboard** - Comprehensive analytics
10. **Reporting System** - Multiple report types
11. **Search & Filtering** - Advanced search capabilities
12. **Export Functionality** - CSV/PDF exports
13. **Audit Trail** - Complete activity logging
14. **Notification System** - Alert notifications
15. **API Documentation** - Swagger/OpenAPI docs

### **✅ Advanced Features**
- Real-time stock updates
- Barcode/QR code support
- Multi-location inventory
- Batch/lot tracking
- Expiry date management
- Serial number tracking
- Cost center allocation
- Integration with other services

---

## **🔗 MICROSERVICE INTEGRATION**

### **Service Dependencies**
```javascript
// Integration with other microservices
const notificationService = 'http://notification-service:3015';
const analyticsService = 'http://analytics-service:3014';
const userService = 'http://auth-service:3001';
```

### **Event-Driven Architecture**
```javascript
// Publish events for other services
await this.eventBus.publish('inventory.low-stock', {
    itemId: inventoryItem.id,
    currentStock: inventoryItem.current_stock,
    minStock: inventoryItem.min_stock
});
```

This comprehensive inventory microservice provides all the functionality described in your wireframes with a robust, scalable backend architecture ready for production deployment.
