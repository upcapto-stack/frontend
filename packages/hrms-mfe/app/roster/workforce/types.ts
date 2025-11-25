export interface Environment {
  id: 'retail' | 'office' | 'warehouse' | 'lab'
  label: string
}

export interface Employee {
  id: string
  employeeId?: string
  name: string
  role: string
  info: string
  status: 'Present' | 'On Leave'
  storeId?: string
  department?: string
  post?: string
}

export interface Unit {
  id: string
  unitName: string
  city: string
  type: string
  lead: string
  required: number
  employees: Employee[]
}

export interface RosterData {
  retail: Unit[]
  office: Unit[]
  warehouse: Unit[]
  lab: Unit[]
}

export interface TeamSummary {
  efficiency: number
  avgScore: number
  staffingRatio: number
}

export interface UnitEfficiency {
  efficiency: number
  avgScore: number
  presentCount: number
  staffingRatio: number
}

export interface LeaveData {
  env: Environment['id']
  name: string
  unit: string
  from: string
  to: string
  risk: 'High' | 'Medium' | 'Low'
}

export interface JobData {
  env: Environment['id']
  title: string
  owner: string
  unit: string
  sla: string
  status: 'In Progress' | 'Planned' | 'Pending' | 'Completed'
}

export interface PerformanceData {
  env: Environment['id']
  name: string
  unit: string
  score: number
  kpi1: string
  kpi2: string
}

export interface EmployeePerformance {
  score: number
  efficiency: number
  salesTarget?: number
  conversion?: number
  tasksCompleted?: number
  slaOnTime?: number
  ordersProcessed?: number
  slaHitRate?: number
  batchesCompleted?: number
  rejectionRate?: number
  employeeId?: string
  post?: string
  department?: string
}

