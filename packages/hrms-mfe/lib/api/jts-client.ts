// JTS API Client
import type {
  Task,
  TaskListResponse,
  CreateTaskDto,
  UpdateTaskDto,
  TaskFilters,
  TaskApproval,
  TaskTimer,
  TaskQualityRating,
  SLAStatus,
} from '../types/task.types'

const JTS_API_URL = process.env.NEXT_PUBLIC_JTS_API_URL || 'http://localhost:3007/api'

// Helper to get auth token
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('access_token') || sessionStorage.getItem('access_token')
}

// Helper for API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken()
  
  const response = await fetch(`${JTS_API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }
  
  return response.json()
}

export const jtsClient = {
  // Task CRUD
  async getTasks(filters?: TaskFilters): Promise<TaskListResponse> {
    const params = new URLSearchParams()
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => params.append(key, v))
          } else {
            params.append(key, String(value))
          }
        }
      })
    }
    
    return apiRequest<TaskListResponse>(`/jts/tasks?${params}`)
  },
  
  async getTask(id: string): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}`)
  },
  
  async createTask(data: CreateTaskDto): Promise<Task> {
    return apiRequest<Task>('/jts/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
  
  async updateTask(id: string, data: UpdateTaskDto): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },
  
  async deleteTask(id: string): Promise<void> {
    return apiRequest<void>(`/jts/tasks/${id}`, {
      method: 'DELETE',
    })
  },
  
  // Task Actions
  async startTask(id: string): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}/start`, {
      method: 'POST',
    })
  },
  
  async completeTask(id: string, notes?: string): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}/complete`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    })
  },
  
  async acceptTask(id: string): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}/accept`, {
      method: 'POST',
    })
  },
  
  async rejectTask(id: string, reason: string): Promise<Task> {
    return apiRequest<Task>(`/jts/tasks/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
  },
  
  // Timer Management
  async startTimer(taskId: string): Promise<TaskTimer> {
    return apiRequest<TaskTimer>(`/jts/tasks/${taskId}/timer/start`, {
      method: 'POST',
    })
  },
  
  async stopTimer(taskId: string): Promise<TaskTimer> {
    return apiRequest<TaskTimer>(`/jts/tasks/${taskId}/timer/stop`, {
      method: 'POST',
    })
  },
  
  async pauseTimer(taskId: string): Promise<TaskTimer> {
    return apiRequest<TaskTimer>(`/jts/tasks/${taskId}/timer/pause`, {
      method: 'POST',
    })
  },
  
  async getActiveTimer(employeeId: string): Promise<TaskTimer | null> {
    return apiRequest<TaskTimer | null>(`/jts/timer/active?employeeId=${employeeId}`)
  },
  
  // Approval Management
  async approveTask(approvalId: string, notes?: string): Promise<TaskApproval> {
    return apiRequest<TaskApproval>(`/jts/approvals/${approvalId}/approve`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    })
  },
  
  async rejectTaskApproval(approvalId: string, reason: string): Promise<TaskApproval> {
    return apiRequest<TaskApproval>(`/jts/approvals/${approvalId}/reject`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    })
  },
  
  async getPendingApprovals(approverId: string): Promise<TaskApproval[]> {
    return apiRequest<TaskApproval[]>(`/jts/approvals/pending?approverId=${approverId}`)
  },
  
  // Quality Rating
  async rateTask(taskId: string, rating: Omit<TaskQualityRating, 'id' | 'taskId' | 'createdAt'>): Promise<TaskQualityRating> {
    return apiRequest<TaskQualityRating>(`/jts/tasks/${taskId}/rate`, {
      method: 'POST',
      body: JSON.stringify(rating),
    })
  },
  
  // SLA Tracking
  async getSLAStatus(taskId: string): Promise<SLAStatus> {
    return apiRequest<SLAStatus>(`/jts/tasks/${taskId}/sla`)
  },
  
  async getSLAAlerts(employeeId?: string, teamId?: string): Promise<Task[]> {
    const params = new URLSearchParams()
    if (employeeId) params.append('employeeId', employeeId)
    if (teamId) params.append('teamId', teamId)
    
    return apiRequest<Task[]>(`/jts/sla/alerts?${params}`)
  },
  
  // Workday Integration
  async getWorkdayTasks(workdayId: string): Promise<Task[]> {
    return apiRequest<Task[]>(`/jts/workday/${workdayId}/tasks`)
  },
  
  // Task Summary
  async getTaskSummary(employeeId: string, date?: string): Promise<{
    total: number
    completed: number
    inProgress: number
    pending: number
    slaBreached: number
  }> {
    const params = new URLSearchParams({ employeeId })
    if (date) params.append('date', date)
    
    return apiRequest(`/jts/tasks/summary?${params}`)
  },
}

