// Performance Types - JTS v3

export type PerformancePeriod = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual'

export type PerformanceGrade = 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F'

export type PerformanceTier = 'EXCELLENT' | 'GOOD' | 'AVERAGE' | 'BELOW_AVERAGE' | 'POOR'

export interface PerformanceMetrics {
  id: string
  employeeId: string
  employee?: {
    id: string
    name: string
    employeeId: string
  }
  period: PerformancePeriod
  periodStart: Date | string
  periodEnd: Date | string
  
  // Task Metrics
  totalTasksAssigned: number
  totalTasksCompleted: number
  completionRate: number // percentage
  
  // SLA Metrics
  tasksWithinSLA: number
  tasksBreachedSLA: number
  tasksExtraDelay: number
  slaComplianceRate: number // percentage
  avgCompletionTimeMinutes: number
  
  // Time Metrics
  totalHoursLogged: number
  
  // Self-Task Metrics
  selfTaskApprovalRate?: number // percentage
  
  // Timer Usage
  timerUsageRate?: number // percentage
  avgAcceptanceSpeedMinutes?: number
  
  // Performance Scores (weighted)
  completionScore: number // out of 25
  slaScore: number // out of 30
  qualityScore: number // out of 25
  efficiencyScore: number // out of 15
  reliabilityScore: number // out of 5
  totalScore: number // out of 100
  
  // Grade & Ranking
  grade: PerformanceGrade
  tier: PerformanceTier
  teamRank?: number
  teamSize?: number
  slaCompliancePercentile?: number
  
  // Timestamps
  createdAt: Date | string
  updatedAt: Date | string
}

export interface PerformanceScoreBreakdown {
  category: string
  score: number
  maxScore: number
  percentage: number
  weight: number
}

export interface PerformanceTrend {
  period: string
  totalScore: number
  grade: PerformanceGrade
  completionRate: number
  slaComplianceRate: number
  tasksCompleted: number
}

export interface PerformanceAlert {
  id: string
  employeeId: string
  alertType: 
    | 'UNDERPERFORMANCE'
    | 'CONSISTENT_DELAYS'
    | 'LOW_SLA'
    | 'HIGH_PERFORMER'
    | 'IMPROVEMENT'
  severity: 'INFO' | 'WARNING' | 'CRITICAL'
  description: string
  metricName: string
  metricValue: number
  thresholdValue: number
  createdAt: Date | string
  resolvedAt?: Date | string
}

export interface TeamPerformanceMetrics {
  teamId: string
  teamName: string
  period: PerformancePeriod
  periodStart: Date | string
  periodEnd: Date | string
  
  // Team Stats
  totalMembers: number
  avgPerformanceScore: number
  avgSLACompliance: number
  totalTasksCompleted: number
  totalTasksAssigned: number
  
  // Distribution
  gradeDistribution: {
    [key in PerformanceGrade]?: number
  }
  
  // Top & Bottom Performers
  topPerformers: PerformanceMetrics[]
  needsAttention: PerformanceMetrics[]
  
  // Trends
  trends?: PerformanceTrend[]
}

export interface PerformanceComparison {
  employeeId: string
  currentPeriod: PerformanceMetrics
  previousPeriod?: PerformanceMetrics
  change: {
    totalScore: number
    completionRate: number
    slaCompliance: number
    grade: string
  }
  insights: string[]
}

// API Request Types
export interface PerformanceFilters {
  employeeId?: string
  period?: PerformancePeriod
  startDate?: string
  endDate?: string
  minScore?: number
  maxScore?: number
  grade?: PerformanceGrade
  teamId?: string
}

export interface PerformanceReportRequest {
  employeeIds?: string[]
  teamId?: string
  orgNodeId?: string
  period: PerformancePeriod
  startDate: string
  endDate: string
  includeCharts?: boolean
  format?: 'pdf' | 'excel' | 'json'
}

