-- Sales & Purchase Order Module Database Schema
-- This schema supports the complete sales and purchase order management system

-- Customers Table
CREATE TABLE customers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    customer_code VARCHAR(50) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(20),
    website VARCHAR(255),
    industry VARCHAR(100),
    category ENUM('Enterprise', 'SMB', 'Startup'),
    gst_number VARCHAR(15),
    pan_number VARCHAR(10),
    credit_limit DECIMAL(15,2),
    payment_terms INT,
    status ENUM('Active', 'Inactive', 'Pending'),
    billing_address TEXT,
    shipping_address TEXT,
    sales_rep_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_customer_code (customer_code),
    INDEX idx_company_name (company_name),
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_category (category)
);

-- Sales Orders Table
CREATE TABLE sales_orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id BIGINT NOT NULL,
    sales_rep_id BIGINT,
    order_date DATE NOT NULL,
    delivery_date DATE,
    status ENUM('Draft', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'),
    subtotal DECIMAL(15,2),
    discount_amount DECIMAL(15,2),
    tax_amount DECIMAL(15,2),
    shipping_amount DECIMAL(15,2),
    total_amount DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'INR',
    payment_terms INT,
    reference VARCHAR(100),
    notes TEXT,
    priority ENUM('Low', 'Medium', 'High', 'Critical'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    INDEX idx_order_number (order_number),
    INDEX idx_customer_id (customer_id),
    INDEX idx_status (status),
    INDEX idx_order_date (order_date),
    INDEX idx_priority (priority)
);

-- Sales Order Items Table
CREATE TABLE sales_order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    discount_percent DECIMAL(5,2) DEFAULT 0,
    tax_rate DECIMAL(5,2) NOT NULL,
    line_total DECIMAL(15,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES sales_orders(id),
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);

-- Purchase Orders Table
CREATE TABLE purchase_orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    supplier_id BIGINT NOT NULL,
    buyer_id BIGINT,
    order_date DATE NOT NULL,
    expected_date DATE,
    received_date DATE,
    status ENUM('Draft', 'Pending', 'Approved', 'Ordered', 'Received', 'Cancelled'),
    subtotal DECIMAL(15,2),
    discount_amount DECIMAL(15,2),
    tax_amount DECIMAL(15,2),
    shipping_amount DECIMAL(15,2),
    total_amount DECIMAL(15,2),
    currency VARCHAR(3) DEFAULT 'INR',
    payment_terms INT,
    reference VARCHAR(100),
    notes TEXT,
    priority ENUM('Low', 'Medium', 'High', 'Critical'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_number (order_number),
    INDEX idx_supplier_id (supplier_id),
    INDEX idx_status (status),
    INDEX idx_order_date (order_date),
    INDEX idx_priority (priority)
);

-- Purchase Order Items Table
CREATE TABLE purchase_order_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    discount_percent DECIMAL(5,2) DEFAULT 0,
    tax_rate DECIMAL(5,2) NOT NULL,
    line_total DECIMAL(15,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES purchase_orders(id),
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);

-- Order Approvals Table
CREATE TABLE order_approvals (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    order_type ENUM('Sales', 'Purchase'),
    approver_id BIGINT NOT NULL,
    approval_level INT NOT NULL,
    status ENUM('Pending', 'Approved', 'Rejected', 'Overdue'),
    comments TEXT,
    approved_at TIMESTAMP NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_id (order_id),
    INDEX idx_approver_id (approver_id),
    INDEX idx_status (status),
    INDEX idx_approval_level (approval_level)
);

-- Order Fulfillment Table
CREATE TABLE order_fulfillment (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    order_type ENUM('Sales', 'Purchase'),
    status ENUM('Ready', 'In Progress', 'Shipped', 'Delivered', 'Returned'),
    carrier VARCHAR(100),
    tracking_number VARCHAR(100),
    weight DECIMAL(10,2),
    dimensions VARCHAR(50),
    shipping_address TEXT,
    contact_person VARCHAR(255),
    contact_phone VARCHAR(20),
    shipped_at TIMESTAMP NULL,
    delivered_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_order_id (order_id),
    INDEX idx_status (status),
    INDEX idx_tracking_number (tracking_number)
);

-- Products Table
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    unit_price DECIMAL(15,2),
    cost_price DECIMAL(15,2),
    tax_rate DECIMAL(5,2),
    unit VARCHAR(50),
    weight DECIMAL(10,2),
    dimensions VARCHAR(50),
    status ENUM('Active', 'Inactive'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_sku (sku),
    INDEX idx_name (name),
    INDEX idx_category (category),
    INDEX idx_status (status)
);

-- Suppliers Table
CREATE TABLE suppliers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    supplier_code VARCHAR(50) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(20),
    website VARCHAR(255),
    industry VARCHAR(100),
    gst_number VARCHAR(15),
    pan_number VARCHAR(10),
    payment_terms INT,
    status ENUM('Active', 'Inactive', 'Pending'),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_supplier_code (supplier_code),
    INDEX idx_company_name (company_name),
    INDEX idx_email (email),
    INDEX idx_status (status)
);

-- Users Table (Sales Reps, Buyers, Approvers)
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    role ENUM('Admin', 'Sales Rep', 'Buyer', 'Manager', 'Approver'),
    department VARCHAR(100),
    status ENUM('Active', 'Inactive'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status)
);

-- Sales Analytics Table
CREATE TABLE sales_analytics (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    date DATE NOT NULL,
    revenue DECIMAL(15,2),
    orders_count INT,
    avg_order_value DECIMAL(15,2),
    conversion_rate DECIMAL(5,2),
    sales_velocity DECIMAL(15,2),
    pipeline_value DECIMAL(15,2),
    win_rate DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (date)
);

-- Order Status History Table
CREATE TABLE order_status_history (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_id BIGINT NOT NULL,
    order_type ENUM('Sales', 'Purchase'),
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_by BIGINT,
    comments TEXT,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_order_id (order_id),
    INDEX idx_changed_at (changed_at)
);

-- Create views for common queries
CREATE VIEW sales_order_summary AS
SELECT 
    so.id,
    so.order_number,
    c.company_name as customer_name,
    so.order_date,
    so.status,
    so.total_amount,
    so.priority,
    u.first_name as sales_rep_name
FROM sales_orders so
JOIN customers c ON so.customer_id = c.id
LEFT JOIN users u ON so.sales_rep_id = u.id;

CREATE VIEW purchase_order_summary AS
SELECT 
    po.id,
    po.order_number,
    s.company_name as supplier_name,
    po.order_date,
    po.status,
    po.total_amount,
    po.priority,
    u.first_name as buyer_name
FROM purchase_orders po
JOIN suppliers s ON po.supplier_id = s.id
LEFT JOIN users u ON po.buyer_id = u.id;

-- Create indexes for better performance
CREATE INDEX idx_sales_orders_customer_status ON sales_orders(customer_id, status);
CREATE INDEX idx_sales_orders_date_status ON sales_orders(order_date, status);
CREATE INDEX idx_purchase_orders_supplier_status ON purchase_orders(supplier_id, status);
CREATE INDEX idx_purchase_orders_date_status ON purchase_orders(order_date, status);
CREATE INDEX idx_order_approvals_order_status ON order_approvals(order_id, status);
CREATE INDEX idx_order_fulfillment_order_status ON order_fulfillment(order_id, status);

-- Insert sample data
INSERT INTO users (username, email, first_name, last_name, role, department, status) VALUES
('admin', 'admin@company.com', 'Admin', 'User', 'Admin', 'IT', 'Active'),
('john.smith', 'john.smith@company.com', 'John', 'Smith', 'Sales Rep', 'Sales', 'Active'),
('mike.johnson', 'mike.johnson@company.com', 'Mike', 'Johnson', 'Sales Rep', 'Sales', 'Active'),
('sarah.brown', 'sarah.brown@company.com', 'Sarah', 'Brown', 'Buyer', 'Procurement', 'Active'),
('tom.davis', 'tom.davis@company.com', 'Tom', 'Davis', 'Manager', 'Sales', 'Active');

INSERT INTO customers (customer_code, company_name, contact_person, email, phone, industry, category, status, sales_rep_id) VALUES
('CUST-001', 'ABC Corporation', 'John Doe', 'john.doe@abccorp.com', '+91-9876543210', 'Manufacturing', 'Enterprise', 'Active', 2),
('CUST-002', 'XYZ Ltd', 'Jane Smith', 'jane.smith@xyzltd.com', '+91-9876543211', 'Technology', 'SMB', 'Active', 3),
('CUST-003', 'DEF Inc', 'Mike Wilson', 'mike.wilson@definc.com', '+91-9876543212', 'Services', 'Startup', 'Inactive', 2);

INSERT INTO suppliers (supplier_code, company_name, contact_person, email, phone, industry, status) VALUES
('SUPP-001', 'ABC Suppliers Ltd', 'Supplier Contact', 'contact@abcsuppliers.com', '+91-9876543210', 'Manufacturing', 'Active'),
('SUPP-002', 'XYZ Materials Inc', 'Material Contact', 'contact@xyzmaterials.com', '+91-9876543211', 'Materials', 'Active'),
('SUPP-003', 'DEF Electronics Co', 'Electronics Contact', 'contact@defelectronics.com', '+91-9876543212', 'Electronics', 'Active');

INSERT INTO products (sku, name, description, category, unit_price, cost_price, tax_rate, unit, status) VALUES
('PROD-001', 'Laptop Computer', 'High-performance laptop', 'Electronics', 50000, 40000, 18, 'pcs', 'Active'),
('PROD-002', 'Office Chair', 'Ergonomic office chair', 'Furniture', 8000, 6000, 18, 'pcs', 'Active'),
('PROD-003', 'Printer', 'Laser printer', 'Electronics', 15000, 12000, 18, 'pcs', 'Active'),
('PROD-004', 'Monitor', 'LED monitor', 'Electronics', 25000, 20000, 18, 'pcs', 'Active');
