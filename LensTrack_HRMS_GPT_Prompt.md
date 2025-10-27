# LensTrack HRMS - Complete GPT Development Prompt

## 🚀 Comprehensive HRMS System Development Prompt

You are tasked with developing a complete LensTrack HRMS (Human Resource Management System) for an optical retail business. This system must handle the entire employee lifecycle from onboarding to retirement, with advanced features including gamification, geofencing, analytics, and role-based access control.

## 📋 System Requirements

### Core Business Logic
- **Optical Retail Focus**: Specialized for lens/eyewear retail business
- **Multi-location Support**: Handle multiple stores across different cities
- **Hierarchical Organization**: NATIONAL → ZONAL → REGIONAL → AREA → STORE levels
- **Employee ID System**: LENS-{DEPT}-{NUMBER} format (e.g., LENS-SALES-001)
- **Band-based Hierarchy**: A (C-Level) to F (Entry Level) with specific permissions

### Technology Stack
- **Frontend**: React 18+ with TypeScript, Next.js 14+ with App Router
- **Styling**: Tailwind CSS with custom glass morphism effects
- **State Management**: Redux Toolkit with RTK Query
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Shadcn/ui with Lucide React icons
- **Charts**: Recharts for analytics visualization
- **Maps**: Google Maps/Mapbox for geofencing
- **Authentication**: JWT with refresh tokens
- **File Handling**: React Dropzone for document uploads
- **Notifications**: React Hot Toast
- **Date Handling**: date-fns library

## 🎯 Complete Feature Implementation

### 1. Authentication & Authorization System

#### Dual Login System
```typescript
interface LoginCredentials {
  email?: string;
  employeeId?: string;
  password: string;
  rememberMe?: boolean;
}

interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
  permissions: Permission[];
  role: UserRole;
}
```

#### Role-Based Access Control
- **SuperAdmin**: Full system access, user management, system settings
- **Admin**: Department management, payroll processing, reports
- **HR**: Employee management, onboarding, leave approval, document management
- **Manager**: Team management, performance reviews, attendance oversight
- **Employee**: Self-service, personal information, leave requests, payslips

#### Permission System
```typescript
interface Permission {
  id: string;
  name: string;
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete';
  conditions?: PermissionCondition[];
}

interface PermissionCondition {
  field: string;
  operator: 'equals' | 'in' | 'not_in' | 'contains';
  value: any;
}
```

### 2. Employee Management System

#### Complete Employee Lifecycle
```typescript
interface Employee {
  id: string;
  employeeId: string; // LENS-SALES-001
  personalInfo: PersonalInfo;
  professionalInfo: ProfessionalInfo;
  performance: PerformanceMetrics;
  assets: Asset[];
  documents: Document[];
  status: 'onboarding' | 'active' | 'inactive' | 'terminated';
  hierarchy: HierarchyLevel;
  department: Department;
  band: BandLevel;
  store: Store;
  manager: Employee;
  subordinates: Employee[];
}

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  bloodGroup: string;
  address: Address;
  emergencyContact: EmergencyContact;
  familyMembers: FamilyMember[];
  bankingInfo: BankingInfo;
}

interface ProfessionalInfo {
  department: Department;
  band: BandLevel;
  hierarchy: HierarchyLevel;
  store: Store;
  manager: Employee;
  joiningDate: Date;
  designation: string;
  target?: SalesTarget;
  geofencing: GeofencingSettings;
}
```

#### Onboarding Wizard (6 Steps)
1. **Basic Information**: Personal details, contact info
2. **Profile Photo**: Upload and crop profile picture
3. **Emergency Contacts**: Family and emergency contact details
4. **Department Assignment**: Role, band, hierarchy assignment
5. **Document Upload**: Mandatory and optional documents
6. **Review & Completion**: Final review and system access setup

#### Employee Directory
- Advanced search and filtering
- Bulk operations
- Export functionality
- Performance indicators
- Quick actions menu

### 3. Advanced Attendance System

#### Geofencing-Based Attendance
```typescript
interface GeofencingSettings {
  enabled: boolean;
  storeLocation: Coordinates;
  allowedRadius: number; // in meters
  checkInRequired: boolean;
  checkOutRequired: boolean;
  breakTracking: boolean;
}

interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: Date;
  checkIn: AttendanceEntry;
  checkOut?: AttendanceEntry;
  breaks: BreakEntry[];
  location: Coordinates;
  status: 'present' | 'absent' | 'late' | 'half-day';
  totalHours: number;
  overtime: number;
}
```

#### Multiple Attendance Modes
- **Location-based**: GPS geofencing for sales staff
- **QR Code**: QR code scanning at store entrances
- **Manual**: Admin/HR can mark attendance manually
- **Biometric**: Integration with biometric devices

#### Real-time Tracking
- Live attendance dashboard
- Location tracking for field staff
- Break time monitoring
- Overtime calculations
- Attendance analytics

### 4. Gamification & Rewards System

#### Leaderboard System
```typescript
interface Leaderboard {
  id: string;
  type: 'sales' | 'attendance' | 'performance' | 'team';
  period: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  entries: LeaderboardEntry[];
  lastUpdated: Date;
}

interface LeaderboardEntry {
  rank: number;
  employee: Employee;
  score: number;
  metrics: Record<string, number>;
  badges: Badge[];
  trend: 'up' | 'down' | 'stable';
}
```

#### Badge System
```typescript
interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'sales' | 'attendance' | 'performance' | 'teamwork';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
  requirements: BadgeRequirement[];
}

interface BadgeRequirement {
  metric: string;
  operator: 'greater_than' | 'equals' | 'less_than';
  value: number;
  period: string;
}
```

#### Rewards Center
- Point-based reward system
- Achievement gallery
- Team challenges
- Performance streaks
- Recognition system

### 5. Comprehensive Dashboard System

#### Role-Specific Dashboards
```typescript
interface Dashboard {
  id: string;
  name: string;
  role: UserRole;
  widgets: DashboardWidget[];
  layout: DashboardLayout;
  permissions: Permission[];
}

interface DashboardWidget {
  id: string;
  type: 'chart' | 'table' | 'metric' | 'calendar' | 'map';
  title: string;
  data: any;
  config: WidgetConfig;
  refreshInterval: number;
}
```

#### Real-time Analytics
- Live performance metrics
- Real-time attendance tracking
- Sales analytics
- System health monitoring
- Geographic distribution

#### Interactive Charts
- Line charts for trends
- Bar charts for comparisons
- Pie charts for distributions
- Gauge charts for KPIs
- Heat maps for patterns

### 6. Payroll Management System

#### Automated Payroll Processing
```typescript
interface PayrollRecord {
  id: string;
  employeeId: string;
  period: PayrollPeriod;
  basicSalary: number;
  allowances: Allowance[];
  deductions: Deduction[];
  incentives: Incentive[];
  overtime: number;
  netSalary: number;
  status: 'draft' | 'approved' | 'processed' | 'paid';
}

interface Incentive {
  type: 'sales' | 'performance' | 'attendance' | 'team';
  amount: number;
  calculation: IncentiveCalculation;
  approvedBy: string;
  approvedAt: Date;
}
```

#### Statutory Compliance
- TDS calculations
- PF contributions
- ESI deductions
- Professional tax
- Form 16 generation
- Compliance reports

#### Salary Breakdowns
- Detailed salary components
- Tax calculations
- Deduction explanations
- Payslip generation
- Historical data

### 7. Document Management System

#### Digital Document Vault
```typescript
interface Document {
  id: string;
  title: string;
  type: DocumentType;
  category: string;
  file: FileInfo;
  metadata: DocumentMetadata;
  permissions: DocumentPermission[];
  status: 'active' | 'archived' | 'expired';
  version: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

interface DocumentPermission {
  userId: string;
  permissions: ('read' | 'write' | 'delete' | 'share')[];
  expiresAt?: Date;
}
```

#### E-Signing Integration
- Digital signature capture
- Document approval workflows
- Contract management
- Compliance tracking
- Audit trails

#### Document Categories
- **Personal**: Aadhaar, PAN, educational certificates
- **Professional**: Experience letters, certifications
- **Legal**: Contracts, agreements, policies
- **Compliance**: Statutory documents, licenses
- **HR**: Performance reviews, disciplinary actions

### 8. Leave Management System

#### Leave Types
- **Casual Leave**: Personal time off
- **Sick Leave**: Medical emergencies
- **Annual Leave**: Vacation time
- **Maternity/Paternity Leave**: Family planning
- **Compensatory Leave**: Overtime compensation
- **Emergency Leave**: Urgent situations

#### Approval Workflows
```typescript
interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  startDate: Date;
  endDate: Date;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  approver: string;
  approvedAt?: Date;
  comments: string;
  attachments: FileInfo[];
}
```

#### Leave Calendar
- Visual calendar interface
- Team leave overview
- Conflict detection
- Leave balance tracking
- Holiday management

### 9. Performance Management

#### Goal Setting & Tracking
```typescript
interface Goal {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  type: 'sales' | 'performance' | 'development' | 'behavioral';
  target: number;
  current: number;
  unit: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'completed' | 'overdue' | 'cancelled';
  milestones: Milestone[];
}
```

#### Performance Reviews
- 360-degree feedback
- Manager reviews
- Self-assessments
- Peer feedback
- Development plans

#### Analytics & Insights
- Performance trends
- Goal achievement rates
- Skill gap analysis
- Development recommendations
- Succession planning

### 10. Asset Management

#### Asset Tracking
```typescript
interface Asset {
  id: string;
  name: string;
  type: AssetType;
  serialNumber: string;
  assignedTo: string;
  assignedDate: Date;
  status: 'active' | 'maintenance' | 'retired' | 'lost';
  location: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  warranty: WarrantyInfo;
  maintenance: MaintenanceRecord[];
}
```

#### Asset Categories
- **IT Equipment**: Laptops, desktops, phones
- **Office Equipment**: Desks, chairs, printers
- **Company Vehicles**: Cars, bikes, delivery vehicles
- **Tools & Equipment**: Specialized equipment
- **Furniture**: Office furniture and fixtures

### 11. Analytics & Reporting

#### Performance Analytics
- Individual performance metrics
- Team performance comparisons
- Department-wise analytics
- Trend analysis
- Predictive insights

#### Attendance Analytics
- Attendance patterns
- Late arrival analysis
- Overtime trends
- Geofencing compliance
- Leave pattern analysis

#### Sales Analytics
- Sales performance tracking
- Target achievement rates
- Customer satisfaction metrics
- Product performance analysis
- Regional comparisons

#### Payroll Analytics
- Salary distribution analysis
- Incentive effectiveness
- Cost per employee
- Budget vs actual
- Compliance metrics

### 12. Mobile Responsiveness

#### Progressive Web App Features
- Offline functionality
- Push notifications
- App-like experience
- Background sync
- Install prompts

#### Mobile-Specific Features
- GPS-based attendance
- Camera integration for documents
- Biometric authentication
- Touch-optimized interfaces
- Mobile-optimized forms

### 13. Security & Compliance

#### Data Security
- End-to-end encryption
- Secure file storage
- Access logging
- Data backup
- Disaster recovery

#### Compliance Features
- GDPR compliance
- Data retention policies
- Audit trails
- Privacy controls
- Consent management

### 14. Integration & APIs

#### External Integrations
- Banking APIs for salary processing
- Government portals for compliance
- Third-party HR tools
- Accounting software
- Communication platforms

#### API Endpoints
```typescript
// Authentication
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh

// Employee Management
GET /api/employees
POST /api/employees
PUT /api/employees/:id
DELETE /api/employees/:id

// Attendance
GET /api/attendance
POST /api/attendance/checkin
POST /api/attendance/checkout
GET /api/attendance/analytics

// Payroll
GET /api/payroll
POST /api/payroll/process
GET /api/payroll/reports

// Documents
GET /api/documents
POST /api/documents/upload
GET /api/documents/:id/download
```

## 🎨 UI/UX Design Requirements

### Design System
- **Color Scheme**: Orange (#FF4F00) primary, with department-specific colors
- **Typography**: Modern, readable fonts
- **Icons**: Lucide React icon set
- **Components**: Shadcn/ui with custom modifications
- **Layout**: Responsive grid system
- **Animations**: Smooth transitions and micro-interactions

### Glass Morphism Effects
- Backdrop blur effects
- Semi-transparent surfaces
- Subtle borders and shadows
- Depth and layering
- Modern aesthetic

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- High contrast mode
- Focus indicators

## 📱 Mobile-First Approach

### Responsive Breakpoints
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

### Touch Interactions
- Swipe gestures
- Touch-friendly buttons
- Mobile-optimized forms
- Gesture-based navigation

## 🚀 Performance Requirements

### Core Web Vitals
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
- FCP < 1.8s

### Optimization Strategies
- Code splitting
- Lazy loading
- Image optimization
- Bundle size optimization
- Caching strategies

## 🧪 Testing Requirements

### Testing Strategy
- Unit tests (Jest + React Testing Library)
- Integration tests
- E2E tests (Playwright)
- Performance testing
- Accessibility testing

### Test Coverage
- Minimum 80% code coverage
- Critical path testing
- Edge case handling
- Error boundary testing

## 📊 Success Metrics

### User Engagement
- Daily active users
- Feature adoption rates
- User satisfaction scores
- Performance metrics
- System reliability

### Business Impact
- Productivity improvements
- Cost savings
- Compliance achievements
- Employee satisfaction
- ROI measurements

## 🔧 Development Guidelines

### Code Quality
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Git hooks
- Code reviews

### Documentation
- API documentation
- Component documentation
- User guides
- Technical specifications
- Deployment guides

### Deployment
- CI/CD pipeline
- Environment management
- Database migrations
- Monitoring and logging
- Backup strategies

## 📋 Implementation Phases

### Phase 1: Foundation (Weeks 1-4)
- Authentication system
- Basic dashboard
- Employee management
- Attendance system
- Basic reporting

### Phase 2: Advanced Features (Weeks 5-8)
- Gamification system
- Advanced analytics
- Document management
- Payroll system
- Mobile optimization

### Phase 3: Enterprise Features (Weeks 9-12)
- Advanced security
- Compliance reporting
- Integration APIs
- Performance optimization
- Scalability features

## 🎯 Deliverables

### Frontend Application
- Complete React/Next.js application
- Responsive design
- Mobile optimization
- Accessibility compliance
- Performance optimization

### Documentation
- Technical documentation
- User manuals
- API documentation
- Deployment guides
- Maintenance procedures

### Testing
- Test suites
- Test reports
- Performance benchmarks
- Security assessments
- Accessibility audits

This comprehensive prompt provides everything needed to develop a complete, enterprise-grade HRMS system with all the features, functionality, and requirements specified in the original document.
