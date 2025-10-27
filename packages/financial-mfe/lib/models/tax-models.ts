// Tax Management Database Models
// Comprehensive data models for GST rates, HSN codes, and state management

export interface GSTRateModel {
  id: string;
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description?: string;
  applicableFrom: Date;
  applicableTo?: Date;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}

export interface HSNCodeModel {
  id: string;
  hsnCode: string;
  description: string;
  chapter: string;
  category: string;
  gstRate: number;
  cessRate: number;
  applicableFrom: Date;
  applicableTo?: Date;
  keywords: string[];
  isActive: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}

export interface StateModel {
  id: string;
  stateCode: string;
  stateName: string;
  fullName: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  country: string;
  gstStateCode: string;
  isUnionTerritory: boolean;
  specialCategory: boolean;
  capital: string;
  language: string[];
  applicableFrom: Date;
  isActive: boolean;
  notes?: string;
  taxConfiguration?: TaxConfigurationModel;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}

export interface TaxConfigurationModel {
  standardRate: {
    cgst: number;
    sgst: number;
    igst: number;
    cess: number;
  };
  reducedRates: Array<{
    name: string;
    cgst: number;
    sgst: number;
    igst: number;
    cess: number;
  }>;
  specialProvisions: {
    reverseCharge: boolean;
    compositionScheme: boolean;
    eWayBill: boolean;
    tcs: boolean;
  };
}

export interface TaxCalculationModel {
  id: string;
  productId: string;
  hsnCodeId: string;
  stateId: string;
  baseAmount: number;
  quantity: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
  totalAmount: number;
  taxType: 'intrastate' | 'interstate';
  calculatedAt: Date;
  calculatedBy?: string;
}

export interface TaxReportModel {
  id: string;
  title: string;
  type: 'gst' | 'hsn' | 'state' | 'compliance';
  period: string;
  parameters: Record<string, any>;
  totalAmount: number;
  taxCollected: number;
  status: 'completed' | 'pending' | 'error';
  generatedAt: Date;
  generatedBy?: string;
  filePath?: string;
  fileSize?: number;
}

export interface TaxComplianceModel {
  id: string;
  gstRegistrationNumber: string;
  registrationDate: Date;
  status: 'active' | 'inactive' | 'suspended' | 'cancelled';
  businessType: string;
  constitution: string;
  lastFilingDate?: Date;
  nextFilingDate?: Date;
  returnsFiled: number;
  pendingReturns: number;
  overdueReturns: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TaxAlertModel {
  id: string;
  type: 'filing_due' | 'payment_due' | 'compliance_issue' | 'rate_change' | 'system_update';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  dueDate?: Date;
  isRead: boolean;
  isResolved: boolean;
  createdAt: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}

// Database Schema Definitions (for reference)
export const GSTRateSchema = {
  rateName: { type: String, required: true, unique: true },
  ratePercentage: { type: Number, required: true, min: 0, max: 100 },
  rateType: { 
    type: String, 
    enum: ['CGST', 'SGST', 'IGST', 'CESS'], 
    required: true 
  },
  description: String,
  applicableFrom: { type: Date, required: true },
  applicableTo: Date,
  isActive: { type: Boolean, default: true },
  isDefault: { type: Boolean, default: false },
  roundingMethod: { 
    type: String, 
    enum: ['round', 'floor', 'ceil'], 
    default: 'round' 
  },
  calculationMethod: { 
    type: String, 
    enum: ['percentage', 'fixed'], 
    default: 'percentage' 
  },
  reverseCharge: { type: Boolean, default: false },
  createdBy: { type: String, ref: 'User' },
  updatedBy: { type: String, ref: 'User' }
};

export const HSNCodeSchema = {
  hsnCode: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  chapter: { type: String, required: true },
  category: { type: String, required: true },
  gstRate: { type: Number, required: true, min: 0, max: 100 },
  cessRate: { type: Number, default: 0, min: 0, max: 100 },
  applicableFrom: { type: Date, required: true },
  applicableTo: Date,
  keywords: [String],
  isActive: { type: Boolean, default: true },
  notes: String,
  createdBy: { type: String, ref: 'User' },
  updatedBy: { type: String, ref: 'User' }
};

export const StateSchema = {
  stateCode: { type: String, required: true, unique: true },
  stateName: { type: String, required: true },
  fullName: String,
  region: { 
    type: String, 
    enum: ['North', 'South', 'East', 'West', 'Central', 'Northeast'], 
    required: true 
  },
  country: { type: String, default: 'India' },
  gstStateCode: { type: String, required: true, unique: true },
  isUnionTerritory: { type: Boolean, default: false },
  specialCategory: { type: Boolean, default: false },
  capital: String,
  language: [String],
  applicableFrom: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  notes: String,
  taxConfiguration: {
    standardRate: {
      cgst: Number,
      sgst: Number,
      igst: Number,
      cess: Number
    },
    reducedRates: [{
      name: String,
      cgst: Number,
      sgst: Number,
      igst: Number,
      cess: Number
    }],
    specialProvisions: {
      reverseCharge: Boolean,
      compositionScheme: Boolean,
      eWayBill: Boolean,
      tcs: Boolean
    }
  },
  createdBy: { type: String, ref: 'User' },
  updatedBy: { type: String, ref: 'User' }
};

export const TaxCalculationSchema = {
  productId: { type: String, ref: 'Product', required: true },
  hsnCodeId: { type: String, ref: 'HSNCode', required: true },
  stateId: { type: String, ref: 'State', required: true },
  baseAmount: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1 },
  cgst: { type: Number, required: true, min: 0 },
  sgst: { type: Number, required: true, min: 0 },
  igst: { type: Number, required: true, min: 0 },
  cess: { type: Number, default: 0, min: 0 },
  totalTax: { type: Number, required: true, min: 0 },
  totalAmount: { type: Number, required: true, min: 0 },
  taxType: { 
    type: String, 
    enum: ['intrastate', 'interstate'], 
    required: true 
  },
  calculatedBy: { type: String, ref: 'User' }
};

export const TaxReportSchema = {
  title: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['gst', 'hsn', 'state', 'compliance'], 
    required: true 
  },
  period: { type: String, required: true },
  parameters: { type: Object, default: {} },
  totalAmount: { type: Number, default: 0 },
  taxCollected: { type: Number, default: 0 },
  status: { 
    type: String, 
    enum: ['completed', 'pending', 'error'], 
    default: 'pending' 
  },
  generatedBy: { type: String, ref: 'User' },
  filePath: String,
  fileSize: Number
};

export const TaxComplianceSchema = {
  gstRegistrationNumber: { type: String, required: true, unique: true },
  registrationDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['active', 'inactive', 'suspended', 'cancelled'], 
    default: 'active' 
  },
  businessType: { type: String, required: true },
  constitution: { type: String, required: true },
  lastFilingDate: Date,
  nextFilingDate: Date,
  returnsFiled: { type: Number, default: 0 },
  pendingReturns: { type: Number, default: 0 },
  overdueReturns: { type: Number, default: 0 }
};

export const TaxAlertSchema = {
  type: { 
    type: String, 
    enum: ['filing_due', 'payment_due', 'compliance_issue', 'rate_change', 'system_update'], 
    required: true 
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  priority: { 
    type: String, 
    enum: ['high', 'medium', 'low'], 
    default: 'medium' 
  },
  dueDate: Date,
  isRead: { type: Boolean, default: false },
  isResolved: { type: Boolean, default: false },
  resolvedBy: { type: String, ref: 'User' },
  resolvedAt: Date
};

// Validation functions
export const validateGSTRate = (data: Partial<GSTRateModel>): string[] => {
  const errors: string[] = [];

  if (!data.rateName || data.rateName.trim() === '') {
    errors.push('Rate name is required');
  }

  if (data.ratePercentage === undefined || data.ratePercentage < 0 || data.ratePercentage > 100) {
    errors.push('Rate percentage must be between 0 and 100');
  }

  if (!data.rateType || !['CGST', 'SGST', 'IGST', 'CESS'].includes(data.rateType)) {
    errors.push('Rate type must be one of: CGST, SGST, IGST, CESS');
  }

  if (!data.applicableFrom) {
    errors.push('Applicable from date is required');
  }

  if (data.applicableTo && data.applicableFrom && data.applicableTo < data.applicableFrom) {
    errors.push('Applicable to date must be after applicable from date');
  }

  return errors;
};

export const validateHSNCode = (data: Partial<HSNCodeModel>): string[] => {
  const errors: string[] = [];

  if (!data.hsnCode || data.hsnCode.trim() === '') {
    errors.push('HSN code is required');
  }

  if (!/^\d{4,8}$/.test(data.hsnCode || '')) {
    errors.push('HSN code must be 4-8 digits');
  }

  if (!data.description || data.description.trim() === '') {
    errors.push('Description is required');
  }

  if (!data.chapter || data.chapter.trim() === '') {
    errors.push('Chapter is required');
  }

  if (!data.category || data.category.trim() === '') {
    errors.push('Category is required');
  }

  if (data.gstRate === undefined || data.gstRate < 0 || data.gstRate > 100) {
    errors.push('GST rate must be between 0 and 100');
  }

  if (data.cessRate === undefined || data.cessRate < 0 || data.cessRate > 100) {
    errors.push('CESS rate must be between 0 and 100');
  }

  return errors;
};

export const validateState = (data: Partial<StateModel>): string[] => {
  const errors: string[] = [];

  if (!data.stateCode || data.stateCode.trim() === '') {
    errors.push('State code is required');
  }

  if (!/^[A-Z]{2}$/.test(data.stateCode || '')) {
    errors.push('State code must be 2 uppercase letters');
  }

  if (!data.stateName || data.stateName.trim() === '') {
    errors.push('State name is required');
  }

  if (!data.region || !['North', 'South', 'East', 'West', 'Central', 'Northeast'].includes(data.region)) {
    errors.push('Region must be one of: North, South, East, West, Central, Northeast');
  }

  if (!data.gstStateCode || data.gstStateCode.trim() === '') {
    errors.push('GST state code is required');
  }

  if (!/^\d{2}$/.test(data.gstStateCode || '')) {
    errors.push('GST state code must be 2 digits');
  }

  return errors;
};

// Utility functions for data transformation
export const transformGSTRateToModel = (data: any): GSTRateModel => ({
  id: data.id || '',
  rateName: data.rateName || '',
  ratePercentage: data.ratePercentage || 0,
  rateType: data.rateType || 'CGST',
  description: data.description,
  applicableFrom: new Date(data.applicableFrom),
  applicableTo: data.applicableTo ? new Date(data.applicableTo) : undefined,
  isActive: data.isActive ?? true,
  isDefault: data.isDefault ?? false,
  roundingMethod: data.roundingMethod || 'round',
  calculationMethod: data.calculationMethod || 'percentage',
  reverseCharge: data.reverseCharge ?? false,
  createdAt: new Date(data.createdAt),
  updatedAt: new Date(data.updatedAt),
  createdBy: data.createdBy,
  updatedBy: data.updatedBy
});

export const transformHSNCodeToModel = (data: any): HSNCodeModel => ({
  id: data.id || '',
  hsnCode: data.hsnCode || '',
  description: data.description || '',
  chapter: data.chapter || '',
  category: data.category || '',
  gstRate: data.gstRate || 0,
  cessRate: data.cessRate || 0,
  applicableFrom: new Date(data.applicableFrom),
  applicableTo: data.applicableTo ? new Date(data.applicableTo) : undefined,
  keywords: data.keywords || [],
  isActive: data.isActive ?? true,
  notes: data.notes,
  createdAt: new Date(data.createdAt),
  updatedAt: new Date(data.updatedAt),
  createdBy: data.createdBy,
  updatedBy: data.updatedBy
});

export const transformStateToModel = (data: any): StateModel => ({
  id: data.id || '',
  stateCode: data.stateCode || '',
  stateName: data.stateName || '',
  fullName: data.fullName || '',
  region: data.region || 'North',
  country: data.country || 'India',
  gstStateCode: data.gstStateCode || '',
  isUnionTerritory: data.isUnionTerritory ?? false,
  specialCategory: data.specialCategory ?? false,
  capital: data.capital || '',
  language: data.language || [],
  applicableFrom: new Date(data.applicableFrom),
  isActive: data.isActive ?? true,
  notes: data.notes,
  taxConfiguration: data.taxConfiguration,
  createdAt: new Date(data.createdAt),
  updatedAt: new Date(data.updatedAt),
  createdBy: data.createdBy,
  updatedBy: data.updatedBy
});

// Export all types and schemas
export type {
  GSTRateModel,
  HSNCodeModel,
  StateModel,
  TaxConfigurationModel,
  TaxCalculationModel,
  TaxReportModel,
  TaxComplianceModel,
  TaxAlertModel,
};
