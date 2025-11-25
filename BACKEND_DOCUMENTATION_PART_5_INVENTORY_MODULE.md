# 📦 BACKEND DOCUMENTATION - PART 5: INVENTORY MODULE APIs

## 📋 Table of Contents
1. [Inventory Module Overview](#inventory-module-overview)
2. [Product Master APIs](#product-master-apis)
3. [Inventory Items APIs](#inventory-items-apis)
4. [Stock Management APIs](#stock-management-apis)
5. [Warehouse Management APIs](#warehouse-management-apis)
6. [Supplier Management APIs](#supplier-management-apis)
7. [Stock Transfer APIs](#stock-transfer-apis)
8. [Purchase Order APIs](#purchase-order-apis)
9. [Asset Management APIs](#asset-management-apis)
10. [Analytics & Reports APIs](#analytics--reports-apis)

---

## 🎯 Inventory Module Overview

### Service Details
- **Base URL**: `/api/inventory`
- **Service Port**: 3006
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/inventory`

### Module Purpose
Complete inventory management system for products, stock, warehouses, suppliers, and asset tracking.

---

## 🏷️ Product Master APIs

### Product Master Data Model

```typescript
interface ProductMaster {
  id?: string
  model_number: string
  product_type_id: string
  brand_id: string
  sub_brand_id?: string
  name: string
  description?: string
  shape_id?: string
  material_id?: string
  measurements?: {
    a_size?: number
    b_size?: number
    dia?: number
    dbl?: number
    temple_length?: number
    bridge_size?: number
  }
  gender?: 'MEN' | 'WOMEN' | 'UNISEX' | 'KIDS_MALE' | 'KIDS_FEMALE' | 'KIDS_UNISEX'
  rxable?: boolean
  purchase_price?: number
  b2b_price?: number
  mrp?: number
  mode_of_sales?: ('ONLINE' | 'OFFLINE' | 'BOTH')[]
  traits?: {
    variants_matrix?: boolean
    serial_tracking?: boolean
    batch_expiry?: boolean
    service_item?: boolean
    rx_required?: boolean
    recipe_bom?: boolean
  }
  is_active?: boolean
  images?: string[]              // Image URLs
  primary_image_index?: number
  createdAt?: string
  updatedAt?: string
}
```

### 1. Get Product Masters

**Endpoint**: `GET /api/inventory/product-masters`

**Query Parameters**:
- `page`, `limit`
- `search`
- `brand_id`
- `product_type_id`
- `is_active`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "prod-001",
      "model_number": "MOD-001",
      "name": "Designer Frame - Classic",
      "brand_id": "BRAND-001",
      "product_type_id": "TYPE-001",
      "mrp": 5000,
      "purchase_price": 2000,
      "b2b_price": 3000,
      "is_active": true,
      "gender": "UNISEX"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 500
  }
}
```

---

### 2. Create Product Master

**Endpoint**: `POST /api/inventory/product-masters`

**Request Body**:
```json
{
  "model_number": "MOD-001",
  "product_type_id": "TYPE-001",
  "brand_id": "BRAND-001",
  "name": "Designer Frame - Classic",
  "description": "Premium designer frame",
  "mrp": 5000,
  "purchase_price": 2000,
  "b2b_price": 3000,
  "gender": "UNISEX",
  "rxable": true,
  "mode_of_sales": ["ONLINE", "OFFLINE"],
  "traits": {
    "variants_matrix": true,
    "serial_tracking": false
  },
  "is_active": true
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "prod-001",
    "model_number": "MOD-001",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Product master created successfully"
}
```

---

## 📦 Inventory Items APIs

### Inventory Item Data Model

```typescript
interface InventoryItem {
  id: string
  sku: string                   // Stock Keeping Unit
  name: string
  description: string
  category: string
  subcategory: string
  brand: string
  model: string
  productType: string           // 'Finished', 'Component', 'Raw Material'
  variant: string
  currentStock: number
  minStock: number
  maxStock: number
  reorderLevel: number
  reorderQty: number
  unit: string                  // 'pcs', 'kg', 'liters', etc.
  location: string              // Warehouse ID
  bin: string                   // Bin location
  unitPrice: number
  costPrice: number
  taxRate: number
  currency: string
  supplier: string              // Supplier ID
  status: 'active' | 'inactive' | 'discontinued'
  lastUpdated: string
  createdBy: string
}
```

### 1. Get Inventory Items

**Endpoint**: `GET /api/inventory/items`

**Query Parameters**:
- `page`, `limit`
- `q` (search query)
- `category`
- `status`
- `location` (warehouse)
- `lowStock` (boolean)

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "INV-1001",
      "sku": "SKU-1001",
      "name": "Product 1",
      "description": "High quality item",
      "category": "Electronics",
      "subcategory": "Laptops",
      "brand": "Dell",
      "model": "M-1",
      "productType": "Finished",
      "currentStock": 150,
      "minStock": 25,
      "maxStock": 300,
      "reorderLevel": 30,
      "unit": "pcs",
      "location": "WH-A",
      "unitPrice": 1500,
      "costPrice": 1200,
      "status": "active"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 1000
  }
}
```

---

### 2. Get Inventory Item by ID

**Endpoint**: `GET /api/inventory/items/{id}`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "INV-1001",
    "sku": "SKU-1001",
    "name": "Product 1",
    "description": "High quality item",
    "category": "Electronics",
    "currentStock": 150,
    "minStock": 25,
    "maxStock": 300,
    "reorderLevel": 30,
    "unitPrice": 1500,
    "costPrice": 1200,
    "status": "active",
    "stockHistory": [
      {
        "date": "2024-01-15",
        "type": "In",
        "quantity": 50,
        "balance": 150
      }
    ],
    "lastUpdated": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Inventory Item

**Endpoint**: `POST /api/inventory/items`

**Request Body**:
```json
{
  "sku": "SKU-1001",
  "name": "Product 1",
  "description": "High quality item",
  "category": "Electronics",
  "subcategory": "Laptops",
  "brand": "Dell",
  "model": "M-1",
  "productType": "Finished",
  "currentStock": 0,
  "minStock": 25,
  "maxStock": 300,
  "reorderLevel": 30,
  "reorderQty": 50,
  "unit": "pcs",
  "location": "WH-A",
  "bin": "B-1",
  "unitPrice": 1500,
  "costPrice": 1200,
  "taxRate": 18,
  "currency": "INR",
  "supplier": "SUP-001"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "INV-1001",
    "sku": "SKU-1001",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Inventory item created successfully"
}
```

---

### 4. Update Inventory Item

**Endpoint**: `PUT /api/inventory/items/{id}`

**Request Body**:
```json
{
  "name": "Product 1 - Updated",
  "unitPrice": 1600,
  "minStock": 30,
  "maxStock": 350
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "INV-1001",
    "name": "Product 1 - Updated",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Inventory item updated successfully"
}
```

---

### 5. Get Low Stock Items

**Endpoint**: `GET /api/inventory/items/low-stock`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "INV-1001",
      "sku": "SKU-1001",
      "name": "Product 1",
      "currentStock": 20,
      "minStock": 25,
      "reorderLevel": 30,
      "reorderQty": 50,
      "status": "low_stock"
    }
  ]
}
```

---

## 📊 Stock Management APIs

### Stock Movement Data Model

```typescript
interface StockMovement {
  id: string
  itemId: string
  sku: string
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'TRANSFER' | 'RETURN'
  quantity: number
  balance: number              // Stock after movement
  reference?: string           // Reference to order, transfer, etc.
  referenceId?: string
  location: string             // Warehouse ID
  reason?: string
  createdBy: string
  createdAt: string
}
```

### 1. Get Stock Movements

**Endpoint**: `GET /api/inventory/stock/movements`

**Query Parameters**:
- `itemId`
- `location`
- `type`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "mov-001",
      "itemId": "INV-1001",
      "sku": "SKU-1001",
      "type": "IN",
      "quantity": 50,
      "balance": 150,
      "reference": "PO-001",
      "location": "WH-A",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 2. Stock Adjustment

**Endpoint**: `POST /api/inventory/stock/adjust`

**Request Body**:
```json
{
  "itemId": "INV-1001",
  "location": "WH-A",
  "type": "ADJUSTMENT",
  "quantity": -5,
  "reason": "Damaged items",
  "reference": "ADJ-001"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "mov-001",
    "balance": 145,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Stock adjusted successfully"
}
```

---

### 3. Get Stock Summary

**Endpoint**: `GET /api/inventory/stock/summary`

**Query Parameters**:
- `location`
- `category`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalItems": 1000,
    "inStock": 950,
    "lowStock": 30,
    "outOfStock": 20,
    "totalValue": 5000000,
    "byCategory": {
      "Electronics": {
        "items": 500,
        "value": 3000000
      },
      "Furniture": {
        "items": 300,
        "value": 1500000
      }
    }
  }
}
```

---

## 🏭 Warehouse Management APIs

### Warehouse Data Model

```typescript
interface Warehouse {
  id: string
  code: string
  name: string
  type: 'Main' | 'Distribution' | 'Store' | 'Transit'
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  contact: {
    phone: string
    email: string
    manager?: string
  }
  capacity?: {
    total: number
    used: number
    unit: string
  }
  status: 'Active' | 'Inactive'
  isDefault?: boolean
  createdAt: string
  updatedAt: string
}
```

### 1. Get Warehouses

**Endpoint**: `GET /api/inventory/warehouses`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "WH-001",
      "code": "WH-A",
      "name": "Mumbai Central Warehouse",
      "type": "Main",
      "address": {
        "city": "Mumbai",
        "state": "Maharashtra"
      },
      "status": "Active",
      "capacity": {
        "total": 10000,
        "used": 7500,
        "unit": "sqft"
      }
    }
  ]
}
```

---

### 2. Create Warehouse

**Endpoint**: `POST /api/inventory/warehouses`

**Request Body**:
```json
{
  "code": "WH-A",
  "name": "Mumbai Central Warehouse",
  "type": "Main",
  "address": {
    "street": "123 Industrial Area",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "contact": {
    "phone": "+91-9876543210",
    "email": "warehouse@company.com",
    "manager": "Manager Name"
  },
  "capacity": {
    "total": 10000,
    "unit": "sqft"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "WH-001",
    "code": "WH-A",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Warehouse created successfully"
}
```

---

## 🏢 Supplier Management APIs

### Supplier Data Model

```typescript
interface Supplier {
  id: string
  code: string
  name: string
  contactPerson: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  gstin?: string
  pan?: string
  paymentTerms?: string
  creditLimit?: number
  rating?: number              // 1-5
  status: 'Active' | 'Inactive'
  products?: string[]          // Product IDs
  createdAt: string
  updatedAt: string
}
```

### 1. Get Suppliers

**Endpoint**: `GET /api/inventory/suppliers`

**Query Parameters**:
- `page`, `limit`
- `search`
- `status`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "SUP-001",
      "code": "SUP-ABC",
      "name": "ABC Supplies",
      "contactPerson": "John Doe",
      "email": "contact@abcsupplies.com",
      "phone": "+91-9876543210",
      "rating": 4.5,
      "status": "Active"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 50
  }
}
```

---

### 2. Create Supplier

**Endpoint**: `POST /api/inventory/suppliers`

**Request Body**:
```json
{
  "code": "SUP-ABC",
  "name": "ABC Supplies",
  "contactPerson": "John Doe",
  "email": "contact@abcsupplies.com",
  "phone": "+91-9876543210",
  "address": {
    "street": "123 Supplier Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  },
  "gstin": "27ABCDE1234F1Z5",
  "paymentTerms": "Net 30",
  "creditLimit": 500000
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "SUP-001",
    "code": "SUP-ABC",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Supplier created successfully"
}
```

---

### 3. Get Supplier Performance

**Endpoint**: `GET /api/inventory/suppliers/{id}/performance`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "supplierId": "SUP-001",
    "totalOrders": 50,
    "onTimeDelivery": 45,
    "onTimeRate": 90.0,
    "averageRating": 4.5,
    "totalValue": 5000000,
    "qualityScore": 4.3,
    "responseTime": "24 hours"
  }
}
```

---

## 🚚 Stock Transfer APIs

### Stock Transfer Data Model

```typescript
interface StockTransfer {
  id: string
  transferNumber: string
  type: 'MANUAL' | 'AUTOMATED' | 'INTER_WAREHOUSE' | 'BRANCH_TRANSFER' | 'RETURN_TRANSFER' | 'EMERGENCY_TRANSFER'
  fromLocation: string          // Warehouse ID
  toLocation: string            // Warehouse ID
  items: {
    itemId: string
    sku: string
    quantity: number
    unitPrice: number
  }[]
  status: 'Draft' | 'Pending' | 'In Transit' | 'Completed' | 'Cancelled'
  requestedBy: string
  requestedAt: string
  approvedBy?: string
  approvedAt?: string
  shippedAt?: string
  receivedAt?: string
  notes?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Stock Transfers

**Endpoint**: `GET /api/inventory/transfers`

**Query Parameters**:
- `page`, `limit`
- `status`
- `fromLocation`
- `toLocation`
- `type`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "TRF-001",
      "transferNumber": "TRF-2024-001",
      "type": "INTER_WAREHOUSE",
      "fromLocation": "WH-A",
      "toLocation": "WH-B",
      "status": "Completed",
      "items": [
        {
          "itemId": "INV-1001",
          "sku": "SKU-1001",
          "quantity": 50
        }
      ],
      "requestedAt": "2024-01-15T10:00:00Z",
      "completedAt": "2024-01-15T14:00:00Z"
    }
  ]
}
```

---

### 2. Create Stock Transfer

**Endpoint**: `POST /api/inventory/transfers`

**Request Body**:
```json
{
  "type": "INTER_WAREHOUSE",
  "fromLocation": "WH-A",
  "toLocation": "WH-B",
  "items": [
    {
      "itemId": "INV-1001",
      "quantity": 50
    }
  ],
  "notes": "Stock rebalancing"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "TRF-001",
    "transferNumber": "TRF-2024-001",
    "status": "Pending",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Stock transfer created successfully"
}
```

---

### 3. Approve Stock Transfer

**Endpoint**: `POST /api/inventory/transfers/{id}/approve`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "TRF-001",
    "status": "In Transit",
    "approvedAt": "2024-01-15T11:00:00Z"
  },
  "message": "Transfer approved successfully"
}
```

---

### 4. Receive Stock Transfer

**Endpoint**: `POST /api/inventory/transfers/{id}/receive`

**Request Body**:
```json
{
  "items": [
    {
      "itemId": "INV-1001",
      "quantity": 50,
      "receivedQuantity": 50
    }
  ],
  "notes": "All items received in good condition"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "TRF-001",
    "status": "Completed",
    "receivedAt": "2024-01-15T14:00:00Z"
  },
  "message": "Transfer received successfully"
}
```

---

## 📋 Purchase Order APIs

### Purchase Order Data Model

```typescript
interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  supplierName: string
  items: {
    itemId: string
    sku: string
    name: string
    quantity: number
    unitPrice: number
    total: number
  }[]
  totalAmount: number
  taxAmount: number
  grandTotal: number
  status: 'Draft' | 'Pending' | 'Approved' | 'Ordered' | 'Received' | 'Cancelled'
  orderDate?: string
  expectedDeliveryDate?: string
  receivedDate?: string
  createdBy: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Purchase Orders

**Endpoint**: `GET /api/inventory/purchase-orders`

**Query Parameters**:
- `page`, `limit`
- `status`
- `supplierId`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "PO-001",
      "poNumber": "PO-2024-001",
      "supplierId": "SUP-001",
      "supplierName": "ABC Supplies",
      "totalAmount": 100000,
      "grandTotal": 118000,
      "status": "Ordered",
      "orderDate": "2024-01-15",
      "expectedDeliveryDate": "2024-01-25"
    }
  ]
}
```

---

### 2. Create Purchase Order

**Endpoint**: `POST /api/inventory/purchase-orders`

**Request Body**:
```json
{
  "supplierId": "SUP-001",
  "items": [
    {
      "itemId": "INV-1001",
      "quantity": 100,
      "unitPrice": 1000
    }
  ],
  "expectedDeliveryDate": "2024-01-25"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "PO-001",
    "poNumber": "PO-2024-001",
    "status": "Draft",
    "grandTotal": 118000,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Purchase order created successfully"
}
```

---

## 🏢 Asset Management APIs

### Asset Data Model

```typescript
interface Asset {
  id: string
  assetCode: string
  name: string
  category: string
  type: string
  brand?: string
  model?: string
  serialNumber?: string
  purchaseDate?: string
  purchasePrice?: number
  currentValue?: number
  location: string              // Warehouse/Store ID
  status: 'Active' | 'Inactive' | 'Under Maintenance' | 'Disposed'
  assignedTo?: string           // Employee ID
  assignedAt?: string
  warrantyExpiry?: string
  maintenanceSchedule?: {
    frequency: string
    lastMaintenance?: string
    nextMaintenance?: string
  }
  createdAt: string
  updatedAt: string
}
```

### 1. Get Assets

**Endpoint**: `GET /api/inventory/assets`

**Query Parameters**:
- `page`, `limit`
- `search`
- `category`
- `status`
- `location`
- `assignedTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "AST-001",
      "assetCode": "AST-2024-001",
      "name": "Laptop - Dell",
      "category": "IT Equipment",
      "type": "Laptop",
      "brand": "Dell",
      "model": "Latitude 5420",
      "serialNumber": "SN123456",
      "purchasePrice": 50000,
      "currentValue": 35000,
      "location": "WH-A",
      "status": "Active",
      "assignedTo": "EMP-001"
    }
  ]
}
```

---

### 2. Assign Asset

**Endpoint**: `POST /api/inventory/assets/{id}/assign`

**Request Body**:
```json
{
  "assignedTo": "EMP-001",
  "location": "ST-001",
  "notes": "Assigned for store operations"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "AST-001",
    "assignedTo": "EMP-001",
    "assignedAt": "2024-01-15T10:30:00Z"
  },
  "message": "Asset assigned successfully"
}
```

---

## 📊 Analytics & Reports APIs

### 1. Get Inventory Analytics

**Endpoint**: `GET /api/inventory/analytics`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "stockLevels": {
      "inStock": 1250,
      "lowStock": 45,
      "outOfStock": 55,
      "total": 1350
    },
    "categoryDistribution": [
      {
        "category": "Electronics",
        "count": 520,
        "percentage": 38.5,
        "value": 2250000
      }
    ],
    "movementTrends": [
      {
        "month": "Jan",
        "incoming": 200,
        "outgoing": 180,
        "net": 20
      }
    ],
    "valueAnalysis": {
      "totalValue": 45200000,
      "averageValue": 33500,
      "topValueItems": 42,
      "valueGrowth": 12.4
    },
    "locationAnalysis": [
      {
        "location": "Warehouse A",
        "items": 520,
        "value": 1800000,
        "utilization": 78
      }
    ],
    "supplierPerformance": [
      {
        "supplier": "ABC Supplies",
        "items": 340,
        "value": 920000,
        "rating": 4.6
      }
    ]
  }
}
```

---

## ✅ Checklist for Inventory Implementation

- [ ] Product master management
- [ ] Inventory items CRUD
- [ ] Stock level tracking
- [ ] Stock movements logging
- [ ] Stock adjustments
- [ ] Warehouse management
- [ ] Supplier management
- [ ] Stock transfer workflow
- [ ] Purchase order management
- [ ] Asset management
- [ ] Low stock alerts
- [ ] Reorder point management
- [ ] Inventory valuation
- [ ] Analytics and reporting
- [ ] Multi-warehouse support
- [ ] Multi-tenant data isolation
- [ ] Role-based access control
- [ ] Audit logging

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation

