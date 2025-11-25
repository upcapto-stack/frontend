# 💰 BACKEND DOCUMENTATION - PART 6: FINANCIAL & SALES MODULE APIs

## 📋 Table of Contents
1. [Financial Module Overview](#financial-module-overview)
2. [Sales Module Overview](#sales-module-overview)
3. [Expense Management APIs](#expense-management-apis)
4. [Invoice Management APIs](#invoice-management-apis)
5. [Payment Management APIs](#payment-management-apis)
6. [Accounts Receivable APIs](#accounts-receivable-apis)
7. [Accounts Payable APIs](#accounts-payable-apis)
8. [Budget Management APIs](#budget-management-apis)
9. [Financial Reports APIs](#financial-reports-apis)
10. [Sales Order APIs](#sales-order-apis)
11. [Quotation APIs](#quotation-apis)
12. [POS APIs](#pos-apis)

---

## 🎯 Financial Module Overview

### Service Details
- **Base URL**: `/api/financial`
- **Service Port**: 3009
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/financial`

### Module Purpose
Complete financial management including expenses, invoices, payments, accounts receivable/payable, budgets, and financial reporting.

---

## 🎯 Sales Module Overview

### Service Details
- **Base URL**: `/api/sales`
- **Service Port**: 3007
- **Production URL**: `https://etelios-hr-service-backend-a4ayeqefdsbsc2g3.centralindia-01.azurewebsites.net/api/sales`

### Module Purpose
Sales order management, quotations, POS transactions, and sales reporting.

---

## 💸 Expense Management APIs

### Expense Data Model

```typescript
interface Expense {
  id: string
  expenseId: string            // Unique code (e.g., EXP-001)
  employeeId: string
  employeeName: string
  department: string
  category: 'Travel' | 'Meals' | 'Accommodation' | 'Transport' | 'Office Supplies' | 'Communication' | 'Training' | 'Entertainment' | 'Medical' | 'Other'
  subcategory?: string
  description: string
  amount: number
  currency: string             // 'INR', 'USD', etc.
  expenseDate: string          // ISO 8601 date
  submissionDate: string
  status: 'Draft' | 'Submitted' | 'Pending Approval' | 'Approved' | 'Rejected' | 'Paid'
  approvalLevel?: number       // 1-5
  approvedBy?: string
  approvedDate?: string
  rejectedBy?: string
  rejectionReason?: string
  reimbursementStatus?: 'Pending' | 'Processing' | 'Paid'
  paymentDate?: string
  paymentMethod?: string
  receiptUrl?: string
  vendor?: string
  project?: string
  billable?: boolean
  taxAmount?: number
  taxRate?: number
  netAmount?: number
  notes?: string
  mileage?: number
  location?: string
  attendees?: string[]
  businessPurpose?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Expenses

**Endpoint**: `GET /api/financial/expenses`

**Query Parameters**:
- `page`, `limit`
- `search`
- `category`
- `status`
- `employeeId`
- `dateFrom`, `dateTo`
- `department`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "exp-001",
      "expenseId": "EXP-001",
      "employeeId": "EMP-001",
      "employeeName": "Rajesh Kumar",
      "department": "Sales",
      "category": "Travel",
      "subcategory": "Flight",
      "description": "Business trip to Delhi",
      "amount": 15000,
      "currency": "INR",
      "expenseDate": "2024-01-15",
      "status": "Approved",
      "reimbursementStatus": "Paid",
      "taxAmount": 2700,
      "netAmount": 12300
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 200
  }
}
```

---

### 2. Submit Expense

**Endpoint**: `POST /api/financial/expenses`

**Request Body**:
```json
{
  "employeeId": "EMP-001",
  "category": "Travel",
  "subcategory": "Flight",
  "description": "Business trip to Delhi for client meeting",
  "amount": 15000,
  "currency": "INR",
  "expenseDate": "2024-01-15",
  "vendor": "IndiGo Airlines",
  "project": "Client Acquisition",
  "billable": true,
  "taxRate": 18,
  "receiptUrl": "https://example.com/receipt.pdf",
  "location": "Delhi",
  "businessPurpose": "Contract negotiation",
  "notes": "Client meeting for new contract"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "exp-001",
    "expenseId": "EXP-001",
    "status": "Submitted",
    "submissionDate": "2024-01-16T10:30:00Z"
  },
  "message": "Expense submitted successfully"
}
```

---

### 3. Approve Expense

**Endpoint**: `POST /api/financial/expenses/{id}/approve`

**Request Body**:
```json
{
  "comments": "Approved",
  "approvalLevel": 1
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "exp-001",
    "status": "Approved",
    "approvedBy": "MGR-001",
    "approvedDate": "2024-01-17T10:30:00Z"
  },
  "message": "Expense approved successfully"
}
```

---

### 4. Reject Expense

**Endpoint**: `POST /api/financial/expenses/{id}/reject`

**Request Body**:
```json
{
  "rejectionReason": "Receipt not provided",
  "comments": "Please provide valid receipt"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "exp-001",
    "status": "Rejected",
    "rejectionReason": "Receipt not provided"
  },
  "message": "Expense rejected"
}
```

---

## 🧾 Invoice Management APIs

### Invoice Data Model

```typescript
interface Invoice {
  id: string
  invoiceNumber: string
  customerId: string
  customerName: string
  orderId?: string
  invoiceDate: string
  dueDate: string
  items: {
    itemId: string
    name: string
    quantity: number
    unitPrice: number
    taxRate: number
    taxAmount: number
    total: number
  }[]
  subtotal: number
  taxAmount: number
  discount?: number
  totalAmount: number
  currency: string
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled'
  paymentStatus: 'Unpaid' | 'Partially Paid' | 'Paid'
  paidAmount: number
  balance: number
  paymentTerms?: string
  notes?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Invoices

**Endpoint**: `GET /api/financial/invoices`

**Query Parameters**:
- `page`, `limit`
- `search`
- `status`
- `paymentStatus`
- `customerId`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "inv-001",
      "invoiceNumber": "INV-2024-001",
      "customerId": "CUST-001",
      "customerName": "Rajesh Kumar",
      "invoiceDate": "2024-01-15",
      "dueDate": "2024-02-14",
      "totalAmount": 118000,
      "status": "Sent",
      "paymentStatus": "Unpaid",
      "balance": 118000
    }
  ]
}
```

---

### 2. Create Invoice

**Endpoint**: `POST /api/financial/invoices`

**Request Body**:
```json
{
  "customerId": "CUST-001",
  "orderId": "ORD-001",
  "invoiceDate": "2024-01-15",
  "dueDate": "2024-02-14",
  "items": [
    {
      "itemId": "PROD-001",
      "name": "Product 1",
      "quantity": 10,
      "unitPrice": 10000,
      "taxRate": 18
    }
  ],
  "discount": 0,
  "paymentTerms": "Net 30",
  "notes": "Thank you for your business"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "inv-001",
    "invoiceNumber": "INV-2024-001",
    "totalAmount": 118000,
    "status": "Draft",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Invoice created successfully"
}
```

---

### 3. Send Invoice

**Endpoint**: `POST /api/financial/invoices/{id}/send`

**Request Body**:
```json
{
  "sendEmail": true,
  "emailTo": ["customer@example.com"],
  "emailSubject": "Invoice INV-2024-001",
  "emailMessage": "Please find attached invoice"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "inv-001",
    "status": "Sent",
    "sentAt": "2024-01-15T10:30:00Z"
  },
  "message": "Invoice sent successfully"
}
```

---

## 💳 Payment Management APIs

### Payment Data Model

```typescript
interface Payment {
  id: string
  paymentNumber: string
  invoiceId?: string
  customerId?: string
  vendorId?: string
  type: 'Receipt' | 'Payment' | 'Refund'
  amount: number
  currency: string
  paymentDate: string
  paymentMethod: 'Cash' | 'Bank Transfer' | 'Cheque' | 'Credit Card' | 'UPI' | 'Other'
  referenceNumber?: string
  bankAccount?: string
  status: 'Pending' | 'Completed' | 'Failed' | 'Cancelled'
  notes?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Payments

**Endpoint**: `GET /api/financial/payments`

**Query Parameters**:
- `page`, `limit`
- `type`
- `status`
- `customerId`
- `vendorId`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "pay-001",
      "paymentNumber": "PAY-2024-001",
      "invoiceId": "inv-001",
      "customerId": "CUST-001",
      "type": "Receipt",
      "amount": 118000,
      "paymentDate": "2024-01-20",
      "paymentMethod": "Bank Transfer",
      "status": "Completed"
    }
  ]
}
```

---

### 2. Record Payment

**Endpoint**: `POST /api/financial/payments`

**Request Body**:
```json
{
  "invoiceId": "inv-001",
  "type": "Receipt",
  "amount": 118000,
  "paymentDate": "2024-01-20",
  "paymentMethod": "Bank Transfer",
  "referenceNumber": "TXN123456",
  "bankAccount": "ACC-001",
  "notes": "Payment received"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "pay-001",
    "paymentNumber": "PAY-2024-001",
    "status": "Completed",
    "createdAt": "2024-01-20T10:30:00Z"
  },
  "message": "Payment recorded successfully"
}
```

---

## 📊 Accounts Receivable APIs

### 1. Get Accounts Receivable

**Endpoint**: `GET /api/financial/accounts-receivable`

**Query Parameters**:
- `customerId`
- `status` (All, Current, Overdue)
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalReceivables": 5000000,
    "currentReceivables": 3000000,
    "overdueReceivables": 2000000,
    "invoices": [
      {
        "invoiceId": "inv-001",
        "invoiceNumber": "INV-2024-001",
        "customerId": "CUST-001",
        "customerName": "Rajesh Kumar",
        "invoiceDate": "2024-01-15",
        "dueDate": "2024-02-14",
        "amount": 118000,
        "paidAmount": 0,
        "balance": 118000,
        "daysOverdue": 0,
        "status": "Current"
      }
    ],
    "agedReceivables": {
      "0-30": 3000000,
      "31-60": 1500000,
      "61-90": 1000000,
      "90+": 500000
    }
  }
}
```

---

### 2. Get Aged Receivables

**Endpoint**: `GET /api/financial/aged-receivables`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "byCustomer": [
      {
        "customerId": "CUST-001",
        "customerName": "Rajesh Kumar",
        "current": 500000,
        "days30": 200000,
        "days60": 100000,
        "days90": 50000,
        "over90": 25000,
        "total": 875000
      }
    ],
    "summary": {
      "current": 3000000,
      "days30": 1500000,
      "days60": 1000000,
      "days90": 500000,
      "over90": 500000,
      "total": 6500000
    }
  }
}
```

---

## 💰 Accounts Payable APIs

### 1. Get Accounts Payable

**Endpoint**: `GET /api/financial/accounts-payable`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalPayables": 3000000,
    "currentPayables": 2000000,
    "overduePayables": 1000000,
    "bills": [
      {
        "billId": "bill-001",
        "billNumber": "BILL-2024-001",
        "vendorId": "VEND-001",
        "vendorName": "ABC Supplies",
        "billDate": "2024-01-15",
        "dueDate": "2024-02-14",
        "amount": 118000,
        "paidAmount": 0,
        "balance": 118000,
        "daysOverdue": 0,
        "status": "Current"
      }
    ],
    "agedPayables": {
      "0-30": 2000000,
      "31-60": 800000,
      "61-90": 150000,
      "90+": 50000
    }
  }
}
```

---

## 📈 Budget Management APIs

### Budget Data Model

```typescript
interface Budget {
  id: string
  budgetId: string
  name: string
  category: string
  department?: string
  period: 'Monthly' | 'Quarterly' | 'Annual'
  startDate: string
  endDate: string
  allocatedAmount: number
  spentAmount: number
  remainingAmount: number
  status: 'Draft' | 'Active' | 'Closed'
  createdAt: string
  updatedAt: string
}
```

### 1. Get Budgets

**Endpoint**: `GET /api/financial/budgets`

**Query Parameters**:
- `page`, `limit`
- `category`
- `department`
- `period`
- `status`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "budget-001",
      "budgetId": "BUD-2024-001",
      "name": "Sales Department Budget Q1 2024",
      "category": "Operations",
      "department": "Sales",
      "period": "Quarterly",
      "startDate": "2024-01-01",
      "endDate": "2024-03-31",
      "allocatedAmount": 1000000,
      "spentAmount": 750000,
      "remainingAmount": 250000,
      "status": "Active"
    }
  ]
}
```

---

### 2. Create Budget

**Endpoint**: `POST /api/financial/budgets`

**Request Body**:
```json
{
  "name": "Sales Department Budget Q1 2024",
  "category": "Operations",
  "department": "Sales",
  "period": "Quarterly",
  "startDate": "2024-01-01",
  "endDate": "2024-03-31",
  "allocatedAmount": 1000000
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "budget-001",
    "budgetId": "BUD-2024-001",
    "status": "Draft",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Budget created successfully"
}
```

---

### 3. Get Budget vs Actual

**Endpoint**: `GET /api/financial/budgets/{id}/vs-actual`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "budgetId": "budget-001",
    "allocatedAmount": 1000000,
    "spentAmount": 750000,
    "remainingAmount": 250000,
    "variance": -250000,
    "variancePercentage": -25.0,
    "breakdown": [
      {
        "category": "Travel",
        "budgeted": 200000,
        "actual": 150000,
        "variance": -50000
      }
    ]
  }
}
```

---

## 📊 Financial Reports APIs

### 1. Get Profit & Loss Statement

**Endpoint**: `GET /api/financial/reports/profit-loss`

**Query Parameters**:
- `startDate`
- `endDate`
- `department`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "period": {
      "startDate": "2024-01-01",
      "endDate": "2024-03-31"
    },
    "revenue": {
      "total": 10000000,
      "breakdown": {
        "Sales": 8000000,
        "Services": 2000000
      }
    },
    "expenses": {
      "total": 7000000,
      "breakdown": {
        "Cost of Goods Sold": 4000000,
        "Operating Expenses": 2500000,
        "Administrative": 500000
      }
    },
    "netProfit": 3000000,
    "profitMargin": 30.0
  }
}
```

---

### 2. Get Balance Sheet

**Endpoint**: `GET /api/financial/reports/balance-sheet`

**Query Parameters**:
- `asOfDate`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "asOfDate": "2024-03-31",
    "assets": {
      "current": {
        "cash": 2000000,
        "accountsReceivable": 5000000,
        "inventory": 3000000,
        "total": 10000000
      },
      "fixed": {
        "property": 5000000,
        "equipment": 2000000,
        "total": 7000000
      },
      "total": 17000000
    },
    "liabilities": {
      "current": {
        "accountsPayable": 3000000,
        "shortTermDebt": 1000000,
        "total": 4000000
      },
      "longTerm": {
        "longTermDebt": 2000000,
        "total": 2000000
      },
      "total": 6000000
    },
    "equity": {
      "capital": 8000000,
      "retainedEarnings": 3000000,
      "total": 11000000
    },
    "totalLiabilitiesAndEquity": 17000000
  }
}
```

---

## 🛒 Sales Order APIs

### Sales Order Data Model

```typescript
interface SalesOrder {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  orderDate: string
  deliveryDate?: string
  items: {
    itemId: string
    name: string
    quantity: number
    unitPrice: number
    taxRate: number
    taxAmount: number
    total: number
  }[]
  subtotal: number
  taxAmount: number
  discount?: number
  totalAmount: number
  currency: string
  status: 'Draft' | 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  paymentStatus: 'Unpaid' | 'Partially Paid' | 'Paid'
  shippingAddress?: {
    street: string
    city: string
    state: string
    country: string
    pincode: string
  }
  notes?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Sales Orders

**Endpoint**: `GET /api/sales/orders`

**Query Parameters**:
- `page`, `limit`
- `search`
- `status`
- `customerId`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "ord-001",
      "orderNumber": "ORD-2024-001",
      "customerId": "CUST-001",
      "customerName": "Rajesh Kumar",
      "orderDate": "2024-01-15",
      "totalAmount": 118000,
      "status": "Confirmed",
      "paymentStatus": "Unpaid"
    }
  ]
}
```

---

### 2. Create Sales Order

**Endpoint**: `POST /api/sales/orders`

**Request Body**:
```json
{
  "customerId": "CUST-001",
  "orderDate": "2024-01-15",
  "deliveryDate": "2024-01-25",
  "items": [
    {
      "itemId": "PROD-001",
      "quantity": 10,
      "unitPrice": 10000,
      "taxRate": 18
    }
  ],
  "discount": 0,
  "shippingAddress": {
    "street": "123 Customer Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "country": "India",
    "pincode": "400001"
  }
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "ord-001",
    "orderNumber": "ORD-2024-001",
    "totalAmount": 118000,
    "status": "Draft",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Sales order created successfully"
}
```

---

## 📄 Quotation APIs

### Quotation Data Model

```typescript
interface Quotation {
  id: string
  quotationNumber: string
  customerId: string
  customerName: string
  quotationDate: string
  validUntil: string
  items: {
    itemId: string
    name: string
    quantity: number
    unitPrice: number
    taxRate: number
    total: number
  }[]
  subtotal: number
  taxAmount: number
  discount?: number
  totalAmount: number
  currency: string
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired'
  notes?: string
  createdAt: string
  updatedAt: string
}
```

### 1. Get Quotations

**Endpoint**: `GET /api/sales/quotations`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "quo-001",
      "quotationNumber": "QUO-2024-001",
      "customerId": "CUST-001",
      "customerName": "Rajesh Kumar",
      "quotationDate": "2024-01-15",
      "validUntil": "2024-02-15",
      "totalAmount": 118000,
      "status": "Sent"
    }
  ]
}
```

---

### 2. Create Quotation

**Endpoint**: `POST /api/sales/quotations`

**Request Body**:
```json
{
  "customerId": "CUST-001",
  "quotationDate": "2024-01-15",
  "validUntil": "2024-02-15",
  "items": [
    {
      "itemId": "PROD-001",
      "quantity": 10,
      "unitPrice": 10000,
      "taxRate": 18
    }
  ],
  "discount": 5000,
  "notes": "Special pricing for bulk order"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "quo-001",
    "quotationNumber": "QUO-2024-001",
    "status": "Draft",
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "Quotation created successfully"
}
```

---

### 3. Convert Quotation to Order

**Endpoint**: `POST /api/sales/quotations/{id}/convert`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "orderId": "ord-001",
    "orderNumber": "ORD-2024-001",
    "quotationStatus": "Accepted"
  },
  "message": "Quotation converted to order successfully"
}
```

---

## 🏪 POS APIs

### POS Transaction Data Model

```typescript
interface POSTransaction {
  id: string
  transactionNumber: string
  storeId: string
  storeName: string
  customerId?: string
  items: {
    itemId: string
    name: string
    quantity: number
    unitPrice: number
    discount?: number
    total: number
  }[]
  subtotal: number
  taxAmount: number
  discount?: number
  totalAmount: number
  paymentMethod: 'Cash' | 'Card' | 'UPI' | 'Wallet'
  amountPaid: number
  change?: number
  transactionDate: string
  cashierId: string
  cashierName: string
  createdAt: string
}
```

### 1. Get POS Transactions

**Endpoint**: `GET /api/sales/pos/transactions`

**Query Parameters**:
- `page`, `limit`
- `storeId`
- `dateFrom`, `dateTo`
- `cashierId`

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "pos-001",
      "transactionNumber": "POS-2024-001",
      "storeId": "ST-001",
      "storeName": "Mumbai Central",
      "totalAmount": 5000,
      "paymentMethod": "Cash",
      "transactionDate": "2024-01-15T10:30:00Z",
      "cashierName": "Employee Name"
    }
  ]
}
```

---

### 2. Create POS Transaction

**Endpoint**: `POST /api/sales/pos/transactions`

**Request Body**:
```json
{
  "storeId": "ST-001",
  "customerId": "CUST-001",
  "items": [
    {
      "itemId": "PROD-001",
      "quantity": 2,
      "unitPrice": 2000,
      "discount": 0
    }
  ],
  "paymentMethod": "Cash",
  "amountPaid": 5000,
  "cashierId": "EMP-001"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "pos-001",
    "transactionNumber": "POS-2024-001",
    "totalAmount": 4720,
    "change": 280,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  "message": "POS transaction completed successfully"
}
```

---

### 3. Get POS Stats

**Endpoint**: `GET /api/sales/pos/stats`

**Query Parameters**:
- `storeId`
- `dateFrom`, `dateTo`

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "totalTransactions": 500,
    "totalRevenue": 2500000,
    "averageTransactionValue": 5000,
    "byPaymentMethod": {
      "Cash": 1500000,
      "Card": 800000,
      "UPI": 200000
    },
    "byStore": [
      {
        "storeId": "ST-001",
        "storeName": "Mumbai Central",
        "transactions": 200,
        "revenue": 1000000
      }
    ]
  }
}
```

---

## ✅ Checklist for Financial & Sales Implementation

- [ ] Expense management
- [ ] Expense approval workflow
- [ ] Invoice generation
- [ ] Payment recording
- [ ] Accounts receivable tracking
- [ ] Accounts payable tracking
- [ ] Budget management
- [ ] Budget vs actual reporting
- [ ] Profit & Loss statements
- [ ] Balance sheet
- [ ] Sales order management
- [ ] Quotation management
- [ ] POS transaction processing
- [ ] Financial reporting
- [ ] Multi-tenant data isolation
- [ ] Role-based access control
- [ ] Audit logging

---

**Document Version**: 1.0  
**Last Updated**: 2024-01-15  
**Author**: Frontend Team  
**Status**: Ready for Backend Implementation

