const fs = require('fs');

// Read current sidebar
let sidebarContent = fs.readFileSync('src/components/layout/Sidebar.tsx', 'utf8');

// Add new modules to the sidebar
const newModules = `
  {
    id: 'healthcare',
    label: 'Healthcare & Medical',
    icon: Heart,
    badge: '25',
    children: [
      { id: 'patients', label: 'Patient Management', icon: Users, path: '/healthcare/patients' },
      { id: 'appointments', label: 'Appointment Scheduling', icon: Calendar, path: '/healthcare/appointments' },
      { id: 'records', label: 'Medical Records', icon: FileText, path: '/healthcare/records' },
      { id: 'prescriptions', label: 'Prescription Management', icon: FileText, path: '/healthcare/prescriptions' },
      { id: 'insurance', label: 'Insurance Claims', icon: CreditCard, path: '/healthcare/insurance' },
      { id: 'billing', label: 'Medical Billing', icon: DollarSign, path: '/healthcare/billing' },
      { id: 'lab', label: 'Lab Results', icon: BarChart3, path: '/healthcare/lab' },
      { id: 'vaccinations', label: 'Vaccination Tracking', icon: Shield, path: '/healthcare/vaccinations' },
      { id: 'equipment', label: 'Medical Equipment', icon: Package, path: '/healthcare/equipment' },
      { id: 'scheduling', label: 'Staff Scheduling', icon: Calendar, path: '/healthcare/scheduling' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/healthcare/compliance' },
      { id: 'telemedicine', label: 'Telemedicine', icon: Smartphone, path: '/healthcare/telemedicine' },
      { id: 'reports', label: 'Medical Reports', icon: FileText, path: '/healthcare/reports' },
      { id: 'portal', label: 'Patient Portal', icon: Users, path: '/healthcare/portal' },
      { id: 'emergency', label: 'Emergency Contacts', icon: AlertCircle, path: '/healthcare/emergency' }
    ]
  },
  {
    id: 'retail',
    label: 'Retail & E-commerce',
    icon: ShoppingBag,
    badge: '30',
    children: [
      { id: 'stores', label: 'Store Management', icon: Building2, path: '/retail/stores' },
      { id: 'catalog', label: 'Product Catalog', icon: Package, path: '/retail/catalog' },
      { id: 'inventory', label: 'Inventory Tracking', icon: Database, path: '/retail/inventory' },
      { id: 'pos', label: 'Point of Sale', icon: ShoppingCart, path: '/retail/pos' },
      { id: 'service', label: 'Customer Service', icon: Users, path: '/retail/service' },
      { id: 'returns', label: 'Returns & Exchanges', icon: RotateCcw, path: '/retail/returns' },
      { id: 'gift-cards', label: 'Gift Cards', icon: CreditCard, path: '/retail/gift-cards' },
      { id: 'loyalty', label: 'Loyalty Programs', icon: Heart, path: '/retail/loyalty' },
      { id: 'promotions', label: 'Promotions', icon: Megaphone, path: '/retail/promotions' },
      { id: 'seasonal', label: 'Seasonal Planning', icon: Calendar, path: '/retail/seasonal' },
      { id: 'vendors', label: 'Vendor Management', icon: Truck, path: '/retail/vendors' },
      { id: 'analytics', label: 'Store Analytics', icon: BarChart3, path: '/retail/analytics' },
      { id: 'multi-channel', label: 'Multi-channel', icon: Globe, path: '/retail/multi-channel' },
      { id: 'ecommerce', label: 'E-commerce Integration', icon: Globe, path: '/retail/ecommerce' },
      { id: 'layout', label: 'Store Layout', icon: Layout, path: '/retail/layout' }
    ]
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    icon: Factory,
    badge: '25',
    children: [
      { id: 'production', label: 'Production Planning', icon: Calendar, path: '/manufacturing/production' },
      { id: 'quality', label: 'Quality Control', icon: CheckCircle, path: '/manufacturing/quality' },
      { id: 'work-orders', label: 'Work Orders', icon: FileText, path: '/manufacturing/work-orders' },
      { id: 'bom', label: 'Bill of Materials', icon: FileText, path: '/manufacturing/bom' },
      { id: 'lines', label: 'Production Lines', icon: TrendingUp, path: '/manufacturing/lines' },
      { id: 'maintenance', label: 'Equipment Maintenance', icon: Wrench, path: '/manufacturing/maintenance' },
      { id: 'safety', label: 'Safety Management', icon: Shield, path: '/manufacturing/safety' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/manufacturing/compliance' },
      { id: 'costs', label: 'Cost Tracking', icon: DollarSign, path: '/manufacturing/costs' },
      { id: 'supplier-quality', label: 'Supplier Quality', icon: CheckCircle, path: '/manufacturing/supplier-quality' },
      { id: 'reports', label: 'Production Reports', icon: FileText, path: '/manufacturing/reports' },
      { id: 'capacity', label: 'Capacity Planning', icon: BarChart3, path: '/manufacturing/capacity' },
      { id: 'lean', label: 'Lean Manufacturing', icon: TrendingUp, path: '/manufacturing/lean' },
      { id: 'six-sigma', label: 'Six Sigma', icon: BarChart3, path: '/manufacturing/six-sigma' },
      { id: 'improvement', label: 'Continuous Improvement', icon: TrendingUp, path: '/manufacturing/improvement' }
    ]
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    icon: Building2,
    badge: '20',
    children: [
      { id: 'properties', label: 'Property Management', icon: Building2, path: '/real-estate/properties' },
      { id: 'tenants', label: 'Tenant Management', icon: Users, path: '/real-estate/tenants' },
      { id: 'leases', label: 'Lease Management', icon: FileText, path: '/real-estate/leases' },
      { id: 'maintenance', label: 'Maintenance Requests', icon: Wrench, path: '/real-estate/maintenance' },
      { id: 'valuation', label: 'Property Valuation', icon: DollarSign, path: '/real-estate/valuation' },
      { id: 'rent', label: 'Rent Collection', icon: DollarSign, path: '/real-estate/rent' },
      { id: 'marketing', label: 'Property Marketing', icon: Megaphone, path: '/real-estate/marketing' },
      { id: 'documents', label: 'Document Management', icon: FileText, path: '/real-estate/documents' },
      { id: 'financial', label: 'Financial Reporting', icon: DollarSign, path: '/real-estate/financial' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/real-estate/compliance' },
      { id: 'inspections', label: 'Property Inspections', icon: Eye, path: '/real-estate/inspections' },
      { id: 'screening', label: 'Tenant Screening', icon: Users, path: '/real-estate/screening' },
      { id: 'analytics', label: 'Property Analytics', icon: BarChart3, path: '/real-estate/analytics' },
      { id: 'portfolio', label: 'Portfolio Management', icon: PieChart, path: '/real-estate/portfolio' },
      { id: 'investment', label: 'Investment Analysis', icon: TrendingUp, path: '/real-estate/investment' }
    ]
  },
  {
    id: 'logistics',
    label: 'Logistics & Transportation',
    icon: Truck,
    badge: '25',
    children: [
      { id: 'fleet', label: 'Fleet Management', icon: Truck, path: '/logistics/fleet' },
      { id: 'routes', label: 'Route Planning', icon: Map, path: '/logistics/routes' },
      { id: 'drivers', label: 'Driver Management', icon: Users, path: '/logistics/drivers' },
      { id: 'fuel', label: 'Fuel Management', icon: Fuel, path: '/logistics/fuel' },
      { id: 'maintenance', label: 'Maintenance Scheduling', icon: Wrench, path: '/logistics/maintenance' },
      { id: 'tracking', label: 'Delivery Tracking', icon: MapPin, path: '/logistics/tracking' },
      { id: 'warehouse', label: 'Warehouse Operations', icon: Building2, path: '/logistics/warehouse' },
      { id: 'inventory', label: 'Inventory Management', icon: Package, path: '/logistics/inventory' },
      { id: 'shipping', label: 'Shipping & Receiving', icon: Truck, path: '/logistics/shipping' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/logistics/compliance' },
      { id: 'costs', label: 'Cost Management', icon: DollarSign, path: '/logistics/costs' },
      { id: 'analytics', label: 'Performance Analytics', icon: BarChart3, path: '/logistics/analytics' },
      { id: 'service', label: 'Customer Service', icon: Users, path: '/logistics/service' },
      { id: 'documents', label: 'Documentation', icon: FileText, path: '/logistics/documents' },
      { id: 'insurance', label: 'Insurance Management', icon: Shield, path: '/logistics/insurance' }
    ]
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCap,
    badge: '20',
    children: [
      { id: 'students', label: 'Student Management', icon: Users, path: '/education/students' },
      { id: 'courses', label: 'Course Management', icon: BookOpen, path: '/education/courses' },
      { id: 'enrollment', label: 'Enrollment', icon: UserPlus, path: '/education/enrollment' },
      { id: 'records', label: 'Academic Records', icon: FileText, path: '/education/records' },
      { id: 'faculty', label: 'Faculty Management', icon: Users, path: '/education/faculty' },
      { id: 'scheduling', label: 'Scheduling', icon: Calendar, path: '/education/scheduling' },
      { id: 'grading', label: 'Grading System', icon: BarChart3, path: '/education/grading' },
      { id: 'financial-aid', label: 'Financial Aid', icon: DollarSign, path: '/education/financial-aid' },
      { id: 'library', label: 'Library Management', icon: BookOpen, path: '/education/library' },
      { id: 'campus', label: 'Campus Management', icon: Building2, path: '/education/campus' },
      { id: 'services', label: 'Student Services', icon: Users, path: '/education/services' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/education/compliance' },
      { id: 'reporting', label: 'Reporting', icon: FileText, path: '/education/reporting' },
      { id: 'communication', label: 'Communication', icon: MessageSquare, path: '/education/communication' },
      { id: 'assessment', label: 'Assessment', icon: CheckCircle, path: '/education/assessment' }
    ]
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Brain,
    badge: '20',
    children: [
      { id: 'dashboard', label: 'AI Dashboard', icon: BarChart3, path: '/ai/dashboard' },
      { id: 'ml', label: 'Machine Learning', icon: Brain, path: '/ai/ml' },
      { id: 'predictive', label: 'Predictive Analytics', icon: TrendingUp, path: '/ai/predictive' },
      { id: 'automation', label: 'Automation Workflows', icon: Settings, path: '/ai/automation' },
      { id: 'chatbots', label: 'Chatbots', icon: MessageSquare, path: '/ai/chatbots' },
      { id: 'nlp', label: 'Natural Language Processing', icon: MessageSquare, path: '/ai/nlp' },
      { id: 'vision', label: 'Computer Vision', icon: Eye, path: '/ai/vision' },
      { id: 'recommendations', label: 'Recommendation Engine', icon: TrendingUp, path: '/ai/recommendations' },
      { id: 'anomaly', label: 'Anomaly Detection', icon: AlertCircle, path: '/ai/anomaly' },
      { id: 'training', label: 'AI Training', icon: Brain, path: '/ai/training' },
      { id: 'deployment', label: 'AI Deployment', icon: Upload, path: '/ai/deployment' },
      { id: 'monitoring', label: 'AI Monitoring', icon: BarChart3, path: '/ai/monitoring' },
      { id: 'ethics', label: 'AI Ethics', icon: Shield, path: '/ai/ethics' },
      { id: 'compliance', label: 'AI Compliance', icon: Shield, path: '/ai/compliance' },
      { id: 'reporting', label: 'AI Reporting', icon: FileText, path: '/ai/reporting' }
    ]
  },
  {
    id: 'security',
    label: 'Security & Compliance',
    icon: Shield,
    badge: '25',
    children: [
      { id: 'dashboard', label: 'Security Dashboard', icon: BarChart3, path: '/security/dashboard' },
      { id: 'access', label: 'Access Control', icon: Shield, path: '/security/access' },
      { id: 'audit', label: 'Audit Trails', icon: FileText, path: '/security/audit' },
      { id: 'compliance', label: 'Compliance Management', icon: Shield, path: '/security/compliance' },
      { id: 'risk', label: 'Risk Assessment', icon: AlertCircle, path: '/security/risk' },
      { id: 'incidents', label: 'Incident Response', icon: AlertTriangle, path: '/security/incidents' },
      { id: 'policies', label: 'Security Policies', icon: FileText, path: '/security/policies' },
      { id: 'vulnerabilities', label: 'Vulnerability Management', icon: AlertCircle, path: '/security/vulnerabilities' },
      { id: 'penetration', label: 'Penetration Testing', icon: Shield, path: '/security/penetration' },
      { id: 'training', label: 'Security Training', icon: Users, path: '/security/training' },
      { id: 'data-protection', label: 'Data Protection', icon: Shield, path: '/security/data-protection' },
      { id: 'encryption', label: 'Encryption Management', icon: Lock, path: '/security/encryption' },
      { id: 'monitoring', label: 'Security Monitoring', icon: BarChart3, path: '/security/monitoring' },
      { id: 'threats', label: 'Threat Intelligence', icon: AlertTriangle, path: '/security/threats' },
      { id: 'reporting', label: 'Security Reporting', icon: FileText, path: '/security/reporting' }
    ]
  },
  {
    id: 'projects',
    label: 'Project Management',
    icon: FolderOpen,
    badge: '30',
    children: [
      { id: 'dashboard', label: 'Project Dashboard', icon: BarChart3, path: '/projects/dashboard' },
      { id: 'planning', label: 'Project Planning', icon: Calendar, path: '/projects/planning' },
      { id: 'tasks', label: 'Task Management', icon: CheckCircle, path: '/projects/tasks' },
      { id: 'resources', label: 'Resource Management', icon: Users, path: '/projects/resources' },
      { id: 'timeline', label: 'Timeline Management', icon: Calendar, path: '/projects/timeline' },
      { id: 'budget', label: 'Budget Management', icon: DollarSign, path: '/projects/budget' },
      { id: 'risk', label: 'Risk Management', icon: AlertCircle, path: '/projects/risk' },
      { id: 'quality', label: 'Quality Management', icon: CheckCircle, path: '/projects/quality' },
      { id: 'communication', label: 'Communication', icon: MessageSquare, path: '/projects/communication' },
      { id: 'documents', label: 'Documentation', icon: FileText, path: '/projects/documents' },
      { id: 'collaboration', label: 'Collaboration', icon: Users, path: '/projects/collaboration' },
      { id: 'reporting', label: 'Reporting', icon: FileText, path: '/projects/reporting' },
      { id: 'milestones', label: 'Milestone Tracking', icon: Flag, path: '/projects/milestones' },
      { id: 'changes', label: 'Change Management', icon: Edit, path: '/projects/changes' },
      { id: 'analytics', label: 'Project Analytics', icon: BarChart3, path: '/projects/analytics' }
    ]
  },
  {
    id: 'marketing',
    label: 'Marketing & Campaigns',
    icon: Megaphone,
    badge: '25',
    children: [
      { id: 'dashboard', label: 'Marketing Dashboard', icon: BarChart3, path: '/marketing/dashboard' },
      { id: 'campaigns', label: 'Campaign Management', icon: Megaphone, path: '/marketing/campaigns' },
      { id: 'leads', label: 'Lead Generation', icon: Users, path: '/marketing/leads' },
      { id: 'email', label: 'Email Marketing', icon: Mail, path: '/marketing/email' },
      { id: 'social', label: 'Social Media', icon: Share2, path: '/marketing/social' },
      { id: 'content', label: 'Content Management', icon: FileText, path: '/marketing/content' },
      { id: 'seo', label: 'SEO Management', icon: Search, path: '/marketing/seo' },
      { id: 'ppc', label: 'PPC Management', icon: DollarSign, path: '/marketing/ppc' },
      { id: 'automation', label: 'Marketing Automation', icon: Settings, path: '/marketing/automation' },
      { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/marketing/analytics' },
      { id: 'roi', label: 'ROI Tracking', icon: TrendingUp, path: '/marketing/roi' },
      { id: 'testing', label: 'A/B Testing', icon: TestTube, path: '/marketing/testing' },
      { id: 'journey', label: 'Customer Journey', icon: Map, path: '/marketing/journey' },
      { id: 'reports', label: 'Marketing Reports', icon: FileText, path: '/marketing/reports' },
      { id: 'budget', label: 'Budget Management', icon: DollarSign, path: '/marketing/budget' }
    ]
  },
  {
    id: 'performance',
    label: 'Performance Management',
    icon: TrendingUp,
    badge: '20',
    children: [
      { id: 'dashboard', label: 'Performance Dashboard', icon: BarChart3, path: '/performance/dashboard' },
      { id: 'goals', label: 'Goal Setting', icon: Target, path: '/performance/goals' },
      { id: 'kpis', label: 'KPI Tracking', icon: BarChart3, path: '/performance/kpis' },
      { id: 'reviews', label: 'Performance Reviews', icon: FileText, path: '/performance/reviews' },
      { id: 'feedback', label: '360 Feedback', icon: MessageSquare, path: '/performance/feedback' },
      { id: 'development', label: 'Development Plans', icon: TrendingUp, path: '/performance/development' },
      { id: 'succession', label: 'Succession Planning', icon: Users, path: '/performance/succession' },
      { id: 'analytics', label: 'Performance Analytics', icon: BarChart3, path: '/performance/analytics' },
      { id: 'coaching', label: 'Coaching', icon: Users, path: '/performance/coaching' },
      { id: 'mentoring', label: 'Mentoring', icon: Users, path: '/performance/mentoring' },
      { id: 'reports', label: 'Performance Reports', icon: FileText, path: '/performance/reports' },
      { id: 'recognition', label: 'Recognition', icon: Award, path: '/performance/recognition' },
      { id: 'improvement', label: 'Performance Improvement', icon: TrendingUp, path: '/performance/improvement' },
      { id: 'calibration', label: 'Performance Calibration', icon: Settings, path: '/performance/calibration' },
      { id: 'trends', label: 'Performance Trends', icon: TrendingUp, path: '/performance/trends' }
    ]
  },
  {
    id: 'maintenance',
    label: 'Maintenance & Support',
    icon: Wrench,
    badge: '25',
    children: [
      { id: 'dashboard', label: 'Maintenance Dashboard', icon: BarChart3, path: '/maintenance/dashboard' },
      { id: 'assets', label: 'Asset Management', icon: Package, path: '/maintenance/assets' },
      { id: 'work-orders', label: 'Work Orders', icon: FileText, path: '/maintenance/work-orders' },
      { id: 'preventive', label: 'Preventive Maintenance', icon: Shield, path: '/maintenance/preventive' },
      { id: 'scheduling', label: 'Scheduling', icon: Calendar, path: '/maintenance/scheduling' },
      { id: 'inventory', label: 'Inventory Management', icon: Package, path: '/maintenance/inventory' },
      { id: 'vendors', label: 'Vendor Management', icon: Truck, path: '/maintenance/vendors' },
      { id: 'costs', label: 'Cost Tracking', icon: DollarSign, path: '/maintenance/costs' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/maintenance/compliance' },
      { id: 'reporting', label: 'Reporting', icon: FileText, path: '/maintenance/reporting' },
      { id: 'mobile', label: 'Mobile Access', icon: Smartphone, path: '/maintenance/mobile' },
      { id: 'docs', label: 'Documentation', icon: FileText, path: '/maintenance/docs' },
      { id: 'training', label: 'Training', icon: Users, path: '/maintenance/training' },
      { id: 'analytics', label: 'Performance Analytics', icon: BarChart3, path: '/maintenance/analytics' },
      { id: 'history', label: 'Maintenance History', icon: Clock, path: '/maintenance/history' }
    ]
  },
  {
    id: 'globalization',
    label: 'Global & Localization',
    icon: Globe,
    badge: '20',
    children: [
      { id: 'languages', label: 'Multi-language', icon: Globe, path: '/globalization/languages' },
      { id: 'currency', label: 'Currency Management', icon: DollarSign, path: '/globalization/currency' },
      { id: 'timezones', label: 'Time Zone Management', icon: Clock, path: '/globalization/timezones' },
      { id: 'localization', label: 'Localization', icon: Globe, path: '/globalization/localization' },
      { id: 'compliance', label: 'Compliance', icon: Shield, path: '/globalization/compliance' },
      { id: 'tax', label: 'Tax Management', icon: DollarSign, path: '/globalization/tax' },
      { id: 'regulatory', label: 'Regulatory', icon: FileText, path: '/globalization/regulatory' },
      { id: 'culture', label: 'Cultural Adaptation', icon: Users, path: '/globalization/culture' },
      { id: 'regional', label: 'Regional Settings', icon: Map, path: '/globalization/regional' },
      { id: 'reporting', label: 'Global Reporting', icon: FileText, path: '/globalization/reporting' },
      { id: 'privacy', label: 'Data Privacy', icon: Shield, path: '/globalization/privacy' },
      { id: 'security', label: 'Security Standards', icon: Shield, path: '/globalization/security' },
      { id: 'integration', label: 'Integration', icon: Globe, path: '/globalization/integration' },
      { id: 'performance', label: 'Performance', icon: BarChart3, path: '/globalization/performance' },
      { id: 'analytics', label: 'Analytics', icon: BarChart3, path: '/globalization/analytics' }
    ]
  }`;

// Add new imports
const newImports = `
import { 
  Heart, Factory, GraduationCap, Brain, FolderOpen, Megaphone, 
  Wrench, Globe, RotateCcw, Layout, Map, Fuel, MapPin, BookOpen, 
  UserPlus, Mail, Share2, Search, TestTube, Target, Award, Clock, 
  AlertTriangle, Lock, Flag, TestTube2
} from 'lucide-react'`;

// Update sidebar content
sidebarContent = sidebarContent.replace(
  '} from \'lucide-react\'',
  `} from 'lucide-react'`
);

// Add new modules before the closing bracket
sidebarContent = sidebarContent.replace(
  '  }\n]',
  `  },${newModules}\n]`
);

// Write updated sidebar
fs.writeFileSync('src/components/layout/Sidebar.tsx', sidebarContent);

console.log('🎉 Sidebar updated with all new modules!');
console.log('📊 Total modules now available: 25+ modules');
console.log('🎯 Total pages now available: 600+ pages');










