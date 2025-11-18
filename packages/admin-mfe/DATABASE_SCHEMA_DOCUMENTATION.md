# 🗄️ **ADMIN MFE DATABASE SCHEMA DOCUMENTATION**

## 📋 **OVERVIEW**

This document provides comprehensive database schema specifications for the Admin MFE backend. The schema is designed for a multi-tenant SaaS platform with robust security, analytics, and audit capabilities.

---

## 🏗️ **DATABASE ARCHITECTURE**

### **Technology Stack**
- **Primary Database**: PostgreSQL 14+ (Recommended)
- **Cache Layer**: Redis 6+
- **Search Engine**: Elasticsearch 8+ (Optional, for audit logs)
- **File Storage**: AWS S3 or compatible

### **Multi-tenancy Strategy**
- **Shared Database, Shared Schema** with tenant isolation via `tenant_id`
- Row-level security (RLS) for data isolation
- Tenant-specific configurations in dedicated tables

---

## 🏢 **CORE TABLES**

### **1. Tenants Table**
```sql
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    domain VARCHAR(255) UNIQUE NOT NULL,
    custom_domain VARCHAR(255) UNIQUE,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended', 'deleted')),
    plan VARCHAR(50) DEFAULT 'basic' CHECK (plan IN ('basic', 'professional', 'enterprise', 'custom')),
    
    -- Billing Information
    billing_email VARCHAR(255),
    billing_address JSONB,
    
    -- Features & Limits
    enabled_features JSONB DEFAULT '[]',
    resource_limits JSONB DEFAULT '{}',
    
    -- Branding
    branding JSONB DEFAULT '{}', -- logo, colors, theme
    
    -- Metadata
    settings JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    -- Indexes
    CONSTRAINT tenants_slug_check CHECK (slug ~ '^[a-z0-9-]+$'),
    CONSTRAINT tenants_domain_check CHECK (domain ~ '^[a-z0-9.-]+$')
);

-- Indexes
CREATE INDEX idx_tenants_status ON tenants(status);
CREATE INDEX idx_tenants_plan ON tenants(plan);
CREATE INDEX idx_tenants_created_at ON tenants(created_at);
CREATE INDEX idx_tenants_deleted_at ON tenants(deleted_at) WHERE deleted_at IS NOT NULL;
```

### **2. Users Table**
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Personal Information
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar_url VARCHAR(500),
    
    -- Authentication
    password_hash VARCHAR(255) NOT NULL,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    phone_verified_at TIMESTAMP WITH TIME ZONE,
    
    -- Role & Permissions
    role VARCHAR(50) DEFAULT 'employee' CHECK (role IN ('super_admin', 'tenant_admin', 'hr_manager', 'employee', 'viewer')),
    permissions JSONB DEFAULT '[]',
    
    -- Status & Security
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended', 'deleted')),
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_login_ip INET,
    failed_login_attempts INTEGER DEFAULT 0,
    locked_until TIMESTAMP WITH TIME ZONE,
    
    -- Two-Factor Authentication
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(255),
    backup_codes JSONB,
    
    -- Preferences
    preferences JSONB DEFAULT '{}',
    timezone VARCHAR(50) DEFAULT 'UTC',
    locale VARCHAR(10) DEFAULT 'en',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    
    -- Constraints
    UNIQUE(tenant_id, email),
    CONSTRAINT users_email_check CHECK (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Indexes
CREATE INDEX idx_users_tenant_id ON users(tenant_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_last_login ON users(last_login_at);
CREATE INDEX idx_users_deleted_at ON users(deleted_at) WHERE deleted_at IS NOT NULL;

-- Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY users_tenant_isolation ON users
    FOR ALL TO authenticated_user
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID);
```

### **3. Sessions Table**
```sql
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Session Data
    token_hash VARCHAR(255) NOT NULL UNIQUE,
    refresh_token_hash VARCHAR(255) UNIQUE,
    
    -- Device & Location
    device_info JSONB,
    ip_address INET,
    user_agent TEXT,
    location JSONB,
    
    -- Status & Expiry
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'revoked')),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    last_activity_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON user_sessions(token_hash);
CREATE INDEX idx_sessions_expires_at ON user_sessions(expires_at);
CREATE INDEX idx_sessions_status ON user_sessions(status);
```

---

## 💰 **BILLING & SUBSCRIPTION TABLES**

### **4. Subscription Plans Table**
```sql
CREATE TABLE subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    
    -- Pricing
    price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    billing_cycle VARCHAR(20) DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly', 'yearly', 'one_time')),
    
    -- Features & Limits
    features JSONB DEFAULT '[]',
    limits JSONB DEFAULT '{}',
    
    -- Status
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'archived')),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sample Data
INSERT INTO subscription_plans (name, slug, price, features, limits) VALUES
('Basic', 'basic', 29.99, '["hrms", "basic_reports"]', '{"users": 10, "storage": "5GB"}'),
('Professional', 'professional', 79.99, '["hrms", "crm", "advanced_reports"]', '{"users": 50, "storage": "25GB"}'),
('Enterprise', 'enterprise', 199.99, '["hrms", "crm", "inventory", "financial", "custom_reports"]', '{"users": 500, "storage": "100GB"}');
```

### **5. Subscriptions Table**
```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    plan_id UUID REFERENCES subscription_plans(id),
    
    -- Subscription Details
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'past_due', 'unpaid', 'trialing')),
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    trial_end TIMESTAMP WITH TIME ZONE,
    
    -- Billing
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    billing_cycle VARCHAR(20) NOT NULL,
    
    -- Payment Method
    payment_method_id VARCHAR(255),
    payment_provider VARCHAR(50), -- stripe, paypal, etc.
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    cancelled_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_subscriptions_tenant_id ON subscriptions(tenant_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_current_period_end ON subscriptions(current_period_end);
```

### **6. Invoices Table**
```sql
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    subscription_id UUID REFERENCES subscriptions(id),
    
    -- Invoice Details
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled')),
    
    -- Amounts
    subtotal DECIMAL(10,2) NOT NULL,
    tax_amount DECIMAL(10,2) DEFAULT 0,
    discount_amount DECIMAL(10,2) DEFAULT 0,
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    
    -- Dates
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    paid_at TIMESTAMP WITH TIME ZONE,
    
    -- Payment
    payment_method VARCHAR(50),
    payment_reference VARCHAR(255),
    
    -- Line Items
    line_items JSONB DEFAULT '[]',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_invoices_tenant_id ON invoices(tenant_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_due_date ON invoices(due_date);
CREATE INDEX idx_invoices_invoice_number ON invoices(invoice_number);
```

---

## 🛡️ **SECURITY & AUDIT TABLES**

### **7. Audit Logs Table**
```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Actor (who performed the action)
    actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    actor_type VARCHAR(50) DEFAULT 'user', -- user, system, api
    actor_email VARCHAR(255),
    
    -- Action Details
    action VARCHAR(100) NOT NULL, -- user_created, tenant_updated, etc.
    resource_type VARCHAR(50) NOT NULL, -- user, tenant, invoice, etc.
    resource_id UUID,
    
    -- Context
    description TEXT,
    changes JSONB, -- before/after values
    metadata JSONB DEFAULT '{}',
    
    -- Request Context
    ip_address INET,
    user_agent TEXT,
    request_id UUID,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_audit_logs_tenant_id ON audit_logs(tenant_id);
CREATE INDEX idx_audit_logs_actor_id ON audit_logs(actor_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_resource_type ON audit_logs(resource_type);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);

-- Partitioning by month for better performance
CREATE TABLE audit_logs_y2024m11 PARTITION OF audit_logs
    FOR VALUES FROM ('2024-11-01') TO ('2024-12-01');
```

### **8. Security Incidents Table**
```sql
CREATE TABLE security_incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Incident Details
    type VARCHAR(50) NOT NULL, -- brute_force, unauthorized_access, data_breach
    severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'closed')),
    
    -- Description
    title VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Affected Resources
    affected_users JSONB DEFAULT '[]',
    affected_resources JSONB DEFAULT '[]',
    
    -- Detection & Response
    detected_at TIMESTAMP WITH TIME ZONE NOT NULL,
    detected_by VARCHAR(100), -- system, user, external
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    
    -- Resolution
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolution_notes TEXT,
    
    -- Actions Taken
    actions JSONB DEFAULT '[]',
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_security_incidents_tenant_id ON security_incidents(tenant_id);
CREATE INDEX idx_security_incidents_type ON security_incidents(type);
CREATE INDEX idx_security_incidents_severity ON security_incidents(severity);
CREATE INDEX idx_security_incidents_status ON security_incidents(status);
CREATE INDEX idx_security_incidents_detected_at ON security_incidents(detected_at);
```

### **9. API Keys Table**
```sql
CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    
    -- Key Details
    name VARCHAR(100) NOT NULL,
    key_hash VARCHAR(255) NOT NULL UNIQUE,
    key_prefix VARCHAR(20) NOT NULL, -- First few chars for identification
    
    -- Permissions & Limits
    permissions JSONB DEFAULT '[]',
    rate_limit INTEGER DEFAULT 1000, -- requests per hour
    allowed_ips JSONB DEFAULT '[]',
    
    -- Status
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'revoked')),
    expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Usage Stats
    last_used_at TIMESTAMP WITH TIME ZONE,
    usage_count BIGINT DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_api_keys_tenant_id ON api_keys(tenant_id);
CREATE INDEX idx_api_keys_key_hash ON api_keys(key_hash);
CREATE INDEX idx_api_keys_status ON api_keys(status);
CREATE INDEX idx_api_keys_expires_at ON api_keys(expires_at);
```

---

## 📊 **ANALYTICS & METRICS TABLES**

### **10. Platform Metrics Table**
```sql
CREATE TABLE platform_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Metric Details
    metric_type VARCHAR(50) NOT NULL, -- users, tenants, revenue, api_calls
    metric_name VARCHAR(100) NOT NULL,
    value DECIMAL(15,2) NOT NULL,
    unit VARCHAR(20), -- count, percentage, bytes, currency
    
    -- Dimensions
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    dimensions JSONB DEFAULT '{}', -- additional grouping dimensions
    
    -- Time
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    period_start TIMESTAMP WITH TIME ZONE,
    period_end TIMESTAMP WITH TIME ZONE,
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_platform_metrics_type ON platform_metrics(metric_type);
CREATE INDEX idx_platform_metrics_tenant_id ON platform_metrics(tenant_id);
CREATE INDEX idx_platform_metrics_recorded_at ON platform_metrics(recorded_at);
CREATE INDEX idx_platform_metrics_period ON platform_metrics(period_start, period_end);

-- Partitioning by month
CREATE TABLE platform_metrics_y2024m11 PARTITION OF platform_metrics
    FOR VALUES FROM ('2024-11-01') TO ('2024-12-01');
```

### **11. Usage Statistics Table**
```sql
CREATE TABLE usage_statistics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Usage Type
    resource_type VARCHAR(50) NOT NULL, -- storage, bandwidth, api_calls, users
    usage_value BIGINT NOT NULL,
    limit_value BIGINT,
    unit VARCHAR(20) NOT NULL, -- bytes, count, requests
    
    -- Time Period
    period_type VARCHAR(20) DEFAULT 'daily' CHECK (period_type IN ('hourly', 'daily', 'monthly')),
    period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    UNIQUE(tenant_id, resource_type, period_start, period_end)
);

-- Indexes
CREATE INDEX idx_usage_statistics_tenant_id ON usage_statistics(tenant_id);
CREATE INDEX idx_usage_statistics_resource_type ON usage_statistics(resource_type);
CREATE INDEX idx_usage_statistics_period ON usage_statistics(period_start, period_end);
```

---

## 🔌 **INTEGRATION TABLES**

### **12. Integrations Table**
```sql
CREATE TABLE integrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Integration Details
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL, -- webhook, api, oauth, custom
    service VARCHAR(50) NOT NULL, -- slack, zapier, custom
    
    -- Configuration
    config JSONB NOT NULL DEFAULT '{}',
    credentials JSONB DEFAULT '{}', -- encrypted
    
    -- Status
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'error', 'pending')),
    last_sync_at TIMESTAMP WITH TIME ZONE,
    last_error TEXT,
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_integrations_tenant_id ON integrations(tenant_id);
CREATE INDEX idx_integrations_type ON integrations(type);
CREATE INDEX idx_integrations_service ON integrations(service);
CREATE INDEX idx_integrations_status ON integrations(status);
```

### **13. Webhooks Table**
```sql
CREATE TABLE webhooks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Webhook Details
    name VARCHAR(100) NOT NULL,
    url VARCHAR(500) NOT NULL,
    events JSONB NOT NULL DEFAULT '[]', -- array of event types
    
    -- Security
    secret VARCHAR(255),
    headers JSONB DEFAULT '{}',
    
    -- Status & Retry
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'failed')),
    retry_count INTEGER DEFAULT 0,
    max_retries INTEGER DEFAULT 3,
    
    -- Stats
    last_triggered_at TIMESTAMP WITH TIME ZONE,
    success_count BIGINT DEFAULT 0,
    failure_count BIGINT DEFAULT 0,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_webhooks_tenant_id ON webhooks(tenant_id);
CREATE INDEX idx_webhooks_status ON webhooks(status);
```

---

## ⚙️ **SYSTEM CONFIGURATION TABLES**

### **14. System Settings Table**
```sql
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Setting Details
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    data_type VARCHAR(20) DEFAULT 'string' CHECK (data_type IN ('string', 'number', 'boolean', 'json', 'array')),
    
    -- Metadata
    description TEXT,
    category VARCHAR(50), -- security, billing, features, etc.
    is_public BOOLEAN DEFAULT FALSE, -- can be accessed by frontend
    is_encrypted BOOLEAN DEFAULT FALSE,
    
    -- Validation
    validation_rules JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sample Data
INSERT INTO system_settings (key, value, category, description) VALUES
('maintenance_mode', 'false', 'system', 'Enable/disable maintenance mode'),
('max_file_size', '10485760', 'uploads', 'Maximum file upload size in bytes'),
('password_min_length', '8', 'security', 'Minimum password length'),
('session_timeout', '3600', 'security', 'Session timeout in seconds');
```

### **15. Feature Flags Table**
```sql
CREATE TABLE feature_flags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Flag Details
    name VARCHAR(100) UNIQUE NOT NULL,
    key VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    
    -- Status
    is_enabled BOOLEAN DEFAULT FALSE,
    rollout_percentage INTEGER DEFAULT 0 CHECK (rollout_percentage >= 0 AND rollout_percentage <= 100),
    
    -- Targeting
    target_tenants JSONB DEFAULT '[]',
    target_users JSONB DEFAULT '[]',
    conditions JSONB DEFAULT '{}',
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_feature_flags_key ON feature_flags(key);
CREATE INDEX idx_feature_flags_enabled ON feature_flags(is_enabled);
```

---

## 🔍 **VIEWS & FUNCTIONS**

### **Tenant Analytics View**
```sql
CREATE VIEW tenant_analytics AS
SELECT 
    t.id as tenant_id,
    t.name as tenant_name,
    t.status as tenant_status,
    t.plan,
    COUNT(DISTINCT u.id) as total_users,
    COUNT(DISTINCT CASE WHEN u.last_login_at > NOW() - INTERVAL '30 days' THEN u.id END) as active_users,
    s.amount as subscription_amount,
    s.status as subscription_status,
    t.created_at as tenant_created_at
FROM tenants t
LEFT JOIN users u ON t.id = u.tenant_id AND u.deleted_at IS NULL
LEFT JOIN subscriptions s ON t.id = s.tenant_id AND s.status = 'active'
WHERE t.deleted_at IS NULL
GROUP BY t.id, t.name, t.status, t.plan, s.amount, s.status, t.created_at;
```

### **Platform Metrics Function**
```sql
CREATE OR REPLACE FUNCTION get_platform_metrics(period_days INTEGER DEFAULT 30)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'totalTenants', (SELECT COUNT(*) FROM tenants WHERE deleted_at IS NULL),
        'activeTenants', (SELECT COUNT(*) FROM tenants WHERE status = 'active' AND deleted_at IS NULL),
        'totalUsers', (SELECT COUNT(*) FROM users WHERE deleted_at IS NULL),
        'activeUsers', (SELECT COUNT(*) FROM users WHERE last_login_at > NOW() - INTERVAL '30 days' AND deleted_at IS NULL),
        'totalRevenue', (SELECT COALESCE(SUM(total_amount), 0) FROM invoices WHERE status = 'paid'),
        'monthlyRevenue', (SELECT COALESCE(SUM(total_amount), 0) FROM invoices WHERE status = 'paid' AND created_at > NOW() - INTERVAL '30 days'),
        'systemUptime', '99.9%',
        'lastUpdated', NOW()
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;
```

---

## 🔐 **SECURITY POLICIES**

### **Row Level Security Policies**
```sql
-- Enable RLS on all tenant-specific tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhooks ENABLE ROW LEVEL SECURITY;

-- Create policies for tenant isolation
CREATE POLICY tenant_isolation_users ON users
    FOR ALL TO authenticated_user
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

CREATE POLICY tenant_isolation_subscriptions ON subscriptions
    FOR ALL TO authenticated_user
    USING (tenant_id = current_setting('app.current_tenant_id')::UUID);

-- Super admin bypass policy
CREATE POLICY super_admin_bypass ON users
    FOR ALL TO super_admin_role
    USING (true);
```

### **Database Roles**
```sql
-- Create database roles
CREATE ROLE authenticated_user;
CREATE ROLE super_admin_role;
CREATE ROLE tenant_admin_role;
CREATE ROLE readonly_user;

-- Grant permissions
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO authenticated_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO super_admin_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly_user;
```

---

## 📈 **PERFORMANCE OPTIMIZATIONS**

### **Indexes for Performance**
```sql
-- Composite indexes for common queries
CREATE INDEX idx_users_tenant_status ON users(tenant_id, status) WHERE deleted_at IS NULL;
CREATE INDEX idx_audit_logs_tenant_action_date ON audit_logs(tenant_id, action, created_at);
CREATE INDEX idx_platform_metrics_type_date ON platform_metrics(metric_type, recorded_at);

-- Partial indexes for active records
CREATE INDEX idx_active_tenants ON tenants(id) WHERE status = 'active' AND deleted_at IS NULL;
CREATE INDEX idx_active_users ON users(tenant_id) WHERE status = 'active' AND deleted_at IS NULL;
```

### **Partitioning Strategy**
```sql
-- Partition audit_logs by month
CREATE TABLE audit_logs_default PARTITION OF audit_logs DEFAULT;

-- Create monthly partitions
DO $$
DECLARE
    start_date DATE;
    end_date DATE;
    table_name TEXT;
BEGIN
    FOR i IN 0..11 LOOP
        start_date := DATE_TRUNC('month', CURRENT_DATE) + (i || ' months')::INTERVAL;
        end_date := start_date + INTERVAL '1 month';
        table_name := 'audit_logs_y' || EXTRACT(YEAR FROM start_date) || 'm' || LPAD(EXTRACT(MONTH FROM start_date)::TEXT, 2, '0');
        
        EXECUTE format('CREATE TABLE IF NOT EXISTS %I PARTITION OF audit_logs FOR VALUES FROM (%L) TO (%L)', 
                      table_name, start_date, end_date);
    END LOOP;
END $$;
```

---

## 🔄 **TRIGGERS & AUTOMATION**

### **Updated At Trigger**
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at column
CREATE TRIGGER update_tenants_updated_at BEFORE UPDATE ON tenants
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### **Audit Log Trigger**
```sql
CREATE OR REPLACE FUNCTION create_audit_log()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        tenant_id,
        actor_id,
        action,
        resource_type,
        resource_id,
        changes,
        ip_address
    ) VALUES (
        COALESCE(NEW.tenant_id, OLD.tenant_id),
        current_setting('app.current_user_id', true)::UUID,
        TG_OP || '_' || TG_TABLE_NAME,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        CASE 
            WHEN TG_OP = 'UPDATE' THEN json_build_object('before', to_jsonb(OLD), 'after', to_jsonb(NEW))
            WHEN TG_OP = 'INSERT' THEN json_build_object('after', to_jsonb(NEW))
            WHEN TG_OP = 'DELETE' THEN json_build_object('before', to_jsonb(OLD))
        END,
        current_setting('app.current_ip', true)::INET
    );
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Apply audit trigger to important tables
CREATE TRIGGER audit_tenants AFTER INSERT OR UPDATE OR DELETE ON tenants
    FOR EACH ROW EXECUTE FUNCTION create_audit_log();

CREATE TRIGGER audit_users AFTER INSERT OR UPDATE OR DELETE ON users
    FOR EACH ROW EXECUTE FUNCTION create_audit_log();
```

---

## 🧪 **SAMPLE DATA**

### **Sample Tenants**
```sql
INSERT INTO tenants (name, slug, domain, email, status, plan) VALUES
('Acme Corporation', 'acme', 'acme.yourdomain.com', 'admin@acme.com', 'active', 'enterprise'),
('Tech Startup Inc', 'techstartup', 'techstartup.yourdomain.com', 'admin@techstartup.com', 'active', 'professional'),
('Small Business LLC', 'smallbiz', 'smallbiz.yourdomain.com', 'admin@smallbiz.com', 'active', 'basic');
```

### **Sample Users**
```sql
INSERT INTO users (tenant_id, first_name, last_name, email, role, password_hash) VALUES
((SELECT id FROM tenants WHERE slug = 'acme'), 'John', 'Doe', 'john@acme.com', 'tenant_admin', '$2b$12$...'),
((SELECT id FROM tenants WHERE slug = 'acme'), 'Jane', 'Smith', 'jane@acme.com', 'hr_manager', '$2b$12$...'),
((SELECT id FROM tenants WHERE slug = 'techstartup'), 'Bob', 'Johnson', 'bob@techstartup.com', 'tenant_admin', '$2b$12$...');
```

---

## 📚 **IMPLEMENTATION NOTES**

### **Database Configuration**
```sql
-- PostgreSQL configuration recommendations
-- postgresql.conf
shared_preload_libraries = 'pg_stat_statements'
max_connections = 200
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 4MB
maintenance_work_mem = 64MB
checkpoint_completion_target = 0.9
wal_buffers = 16MB
default_statistics_target = 100
random_page_cost = 1.1
effective_io_concurrency = 200
```

### **Backup Strategy**
- **Full Backup**: Daily at 2 AM UTC
- **Incremental Backup**: Every 6 hours
- **Point-in-time Recovery**: WAL archiving enabled
- **Retention**: 30 days for full backups, 7 days for incremental

### **Monitoring Queries**
```sql
-- Active connections by tenant
SELECT 
    current_setting('app.current_tenant_id') as tenant_id,
    COUNT(*) as active_connections
FROM pg_stat_activity 
WHERE state = 'active' 
GROUP BY current_setting('app.current_tenant_id');

-- Table sizes
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## 🔧 **MAINTENANCE PROCEDURES**

### **Regular Maintenance Tasks**
```sql
-- Weekly vacuum and analyze
VACUUM ANALYZE;

-- Monthly reindex
REINDEX DATABASE your_database_name;

-- Partition maintenance (monthly)
SELECT drop_old_partitions('audit_logs', INTERVAL '1 year');
SELECT create_monthly_partitions('audit_logs', 3); -- 3 months ahead
```

### **Data Retention Policies**
```sql
-- Clean old audit logs (older than 2 years)
DELETE FROM audit_logs WHERE created_at < NOW() - INTERVAL '2 years';

-- Clean old sessions (older than 30 days)
DELETE FROM user_sessions WHERE expires_at < NOW() - INTERVAL '30 days';

-- Archive old metrics (older than 1 year)
INSERT INTO platform_metrics_archive SELECT * FROM platform_metrics WHERE recorded_at < NOW() - INTERVAL '1 year';
DELETE FROM platform_metrics WHERE recorded_at < NOW() - INTERVAL '1 year';
```

---

**Document Version**: 1.0  
**Database Version**: PostgreSQL 14+  
**Last Updated**: November 2024  
**Total Tables**: 15 core tables + partitions  
**Estimated Size**: 10GB for 1000 tenants with 50,000 users
