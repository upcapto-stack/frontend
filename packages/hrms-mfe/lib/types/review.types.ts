// Review Types - JTS v3

export type ReviewType = 'QUARTERLY' | 'ANNUAL' | 'PROBATION' | 'PROMOTION' | 'PIP'

export type ReviewStatus = 'DRAFT' | 'IN_PROGRESS' | 'PENDING_EMPLOYEE' | 'COMPLETED' | 'ARCHIVED'

export type RecommendedAction = 
  | 'PROMOTE'
  | 'BONUS'
  | 'TRAINING'
  | 'PIP'
  | 'MAINTAIN'
  | 'TERMINATE'

export interface PerformanceReview {
  id: string
  tenantId: string
  employeeId: string
  employee?: {
    id: string
    name: string
    employeeId: string
    designation?: string
  }
  
  // Review Period
  reviewPeriodStart: Date | string
  reviewPeriodEnd: Date | string
  reviewType: ReviewType
  status: ReviewStatus
  
  // Reviewer
  reviewerEmployeeId: string
  reviewer?: {
    id: string
    name: string
    employeeId: string
  }
  
  // Auto-Generated Performance Data
  performanceMetricsId?: string
  avgPerformanceScore: number
  avgSLACompliance: number
  totalTasksCompleted: number
  
  // Manager Evaluation
  managerRating: number // 1-5
  strengths: string
  areasForImprovement: string
  keyAchievements?: string
  
  // Action Items
  recommendedAction: RecommendedAction
  bonusPercentage?: number
  promotionDetails?: string
  trainingRequired?: string
  
  // Goals for Next Period
  goalsNextPeriod: string
  
  // Employee Acknowledgment
  employeeAcknowledged: boolean
  employeeAcknowledgedAt?: Date | string
  employeeComments?: string
  
  // HR Sign-off
  hrApproved: boolean
  hrApprovedBy?: string
  hrApprovedAt?: Date | string
  
  // Timestamps
  createdAt: Date | string
  updatedAt: Date | string
  completedAt?: Date | string
}

export interface ReviewCycle {
  id: string
  tenantId: string
  name: string
  reviewType: ReviewType
  
  // Period
  reviewPeriodStart: Date | string
  reviewPeriodEnd: Date | string
  
  // Review Window
  reviewWindowStart: Date | string
  reviewWindowEnd: Date | string
  
  // Scope
  orgNodeIds?: string[]
  roleIds?: string[]
  employeeIds?: string[]
  
  // Status
  status: 'SCHEDULED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED'
  
  // Progress
  totalEmployees: number
  reviewsCompleted: number
  reviewsPending: number
  completionPercentage: number
  
  // Timestamps
  createdAt: Date | string
  updatedAt: Date | string
}

export interface ReviewGoal {
  id: string
  reviewId: string
  goal: string
  targetDate?: Date | string
  achieved: boolean
  achievedAt?: Date | string
  notes?: string
}

export interface ReviewTemplate {
  id: string
  name: string
  reviewType: ReviewType
  sections: ReviewSection[]
}

export interface ReviewSection {
  id: string
  name: string
  questions: ReviewQuestion[]
  weight?: number
}

export interface ReviewQuestion {
  id: string
  question: string
  type: 'TEXT' | 'RATING' | 'CHECKBOX' | 'MULTIPLE_CHOICE'
  required: boolean
  options?: string[]
}

// API Request Types
export interface CreateReviewDto {
  employeeId: string
  reviewPeriodStart: string
  reviewPeriodEnd: string
  reviewType: ReviewType
  performanceMetricsId?: string
}

export interface UpdateReviewDto {
  managerRating?: number
  strengths?: string
  areasForImprovement?: string
  keyAchievements?: string
  recommendedAction?: RecommendedAction
  bonusPercentage?: number
  promotionDetails?: string
  trainingRequired?: string
  goalsNextPeriod?: string
  status?: ReviewStatus
}

export interface EmployeeAcknowledgmentDto {
  acknowledged: boolean
  comments?: string
}

export interface ReviewFilters {
  employeeId?: string
  reviewerId?: string
  reviewType?: ReviewType
  status?: ReviewStatus
  startDate?: string
  endDate?: string
  cycleId?: string
}

export interface ReviewAnalytics {
  period: string
  totalReviews: number
  avgManagerRating: number
  avgPerformanceScore: number
  actionDistribution: {
    [key in RecommendedAction]?: number
  }
  completionRate: number
}

