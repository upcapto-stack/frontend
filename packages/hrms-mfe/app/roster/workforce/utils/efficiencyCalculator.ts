import type { Unit, Employee, UnitEfficiency, TeamSummary, EmployeePerformance } from '../types'

// Mock performance data - in production, this would come from backend
const EMPLOYEE_PERFORMANCE: Record<string, EmployeePerformance> = {
  // Retail employees
  'Lav': { score: 86, efficiency: 88, salesTarget: 88, conversion: 62 },
  'Rita': { score: 78, efficiency: 80, salesTarget: 75, conversion: 58 },
  'Amit Dewangan': { score: 92, efficiency: 94, salesTarget: 95, conversion: 68, employeeId: 'LT00123', post: 'Sales', department: 'Shankar Nagar' },
  'Tanya': { score: 71, efficiency: 72, salesTarget: 70, conversion: 52 },
  'Kavya': { score: 84, efficiency: 85, salesTarget: 82, conversion: 60 },
  'Sumit': { score: 88, efficiency: 90, salesTarget: 88, conversion: 65 },
  'Vijay': { score: 75, efficiency: 76, salesTarget: 73, conversion: 55 },
  'Pooja': { score: 81, efficiency: 83, salesTarget: 80, conversion: 59 },
  'Irfan': { score: 89, efficiency: 91, salesTarget: 90, conversion: 66 },

  // Office employees
  'Rohit': { score: 90, efficiency: 92, tasksCompleted: 92, slaOnTime: 89 },
  'Mukesh': { score: 85, efficiency: 86, tasksCompleted: 84, slaOnTime: 87 },
  'Mahima': { score: 88, efficiency: 89, tasksCompleted: 87, slaOnTime: 90 },
  'Ananya': { score: 79, efficiency: 80, tasksCompleted: 78, slaOnTime: 81 },
  'Neha': { score: 91, efficiency: 93, tasksCompleted: 92, slaOnTime: 94 },
  'Arjun': { score: 83, efficiency: 84, tasksCompleted: 82, slaOnTime: 85 },
  'Sonia': { score: 87, efficiency: 88, tasksCompleted: 86, slaOnTime: 89 },
  'Ravi': { score: 86, efficiency: 87, tasksCompleted: 85, slaOnTime: 88 },
  'Pooja T': { score: 82, efficiency: 83, tasksCompleted: 81, slaOnTime: 84 },
  'Irfan T': { score: 80, efficiency: 81, tasksCompleted: 79, slaOnTime: 82 },
  'Dev': { score: 89, efficiency: 90, tasksCompleted: 88, slaOnTime: 91 },
  'Nidhi': { score: 84, efficiency: 85, tasksCompleted: 83, slaOnTime: 86 },

  // Warehouse employees
  'Harsh': { score: 87, efficiency: 88, ordersProcessed: 90, slaHitRate: 86 },
  'Kishore': { score: 85, efficiency: 86, ordersProcessed: 87, slaHitRate: 84 },
  'Sajal': { score: 91, efficiency: 93, ordersProcessed: 94, slaHitRate: 90 },
  'Gopal': { score: 83, efficiency: 84, ordersProcessed: 85, slaHitRate: 82 },
  'Yash': { score: 88, efficiency: 89, ordersProcessed: 90, slaHitRate: 87 },
  'Ramesh': { score: 92, efficiency: 94, ordersProcessed: 95, slaHitRate: 93 },
  'Sourabh': { score: 86, efficiency: 87, ordersProcessed: 88, slaHitRate: 85 },
  'Deepak': { score: 84, efficiency: 85, ordersProcessed: 86, slaHitRate: 83 },
  'Faizan': { score: 81, efficiency: 82, ordersProcessed: 83, slaHitRate: 80 },
  'Vikas': { score: 89, efficiency: 90, ordersProcessed: 91, slaHitRate: 88 },

  // Lab employees
  'Pradeep': { score: 86, efficiency: 87, batchesCompleted: 88, rejectionRate: 3.2 },
  'Kiran': { score: 84, efficiency: 85, batchesCompleted: 86, rejectionRate: 3.5 },
  'Amit Sharma': { score: 91, efficiency: 93, batchesCompleted: 95, rejectionRate: 2.1, employeeId: 'LT00234', post: 'Lab Assistant', department: 'Processing' },
  'Ritu': { score: 89, efficiency: 90, batchesCompleted: 92, rejectionRate: 2.5 },
  'Deva': { score: 87, efficiency: 88, batchesCompleted: 89, rejectionRate: 2.8 },
  'Sameer': { score: 83, efficiency: 84, batchesCompleted: 85, rejectionRate: 3.8 },
  'Vivek': { score: 92, efficiency: 94, batchesCompleted: 95, rejectionRate: 1.9 },
  'Poonam': { score: 88, efficiency: 89, batchesCompleted: 90, rejectionRate: 2.6 },
  'Meena': { score: 85, efficiency: 86, batchesCompleted: 87, rejectionRate: 3.1 },
  'Arif': { score: 86, efficiency: 87, batchesCompleted: 88, rejectionRate: 2.9 },
}

export function getEmployeePerformance(name: string, unitType?: string): number {
  const perf = EMPLOYEE_PERFORMANCE[name]
  if (!perf) return 75 // Default performance

  let score = typeof perf.efficiency === 'number' ? perf.efficiency : perf.score
  if (typeof score !== 'number') return 75

  // Clamp between 0 and 100
  if (score < 0) score = 0
  if (score > 100) score = 100
  return Math.round(score)
}

export function calculateUnitEfficiency(unit: Unit): UnitEfficiency {
  const required = unit.required || 0
  const presentEmployees = unit.employees.filter((e) => e.status === 'Present')
  const presentCount = presentEmployees.length

  if (presentCount === 0) {
    return { efficiency: 0, avgScore: 0, presentCount: 0, staffingRatio: 0 }
  }

  let totalScore = 0
  presentEmployees.forEach((e) => {
    totalScore += getEmployeePerformance(e.name, unit.type)
  })
  const avgScore = totalScore / presentCount

  let staffingRatioRaw: number
  if (required <= 0) {
    staffingRatioRaw = 1
  } else {
    staffingRatioRaw = presentCount / required
    if (staffingRatioRaw > 1) staffingRatioRaw = 1 // Cap at 100% even if overstaffed
  }

  let efficiency = avgScore * staffingRatioRaw
  if (efficiency > 100) efficiency = 100

  return {
    efficiency: Math.round(efficiency),
    avgScore: Math.round(avgScore),
    presentCount,
    staffingRatio: Math.round(staffingRatioRaw * 100),
  }
}

export function calculateTeamEfficiency(units: Unit[]): TeamSummary {
  let totalRequired = 0
  const presentScores: number[] = []

  units.forEach((u) => {
    totalRequired += u.required || 0
    u.employees.forEach((e) => {
      if (e.status === 'Present') {
        presentScores.push(getEmployeePerformance(e.name, u.type))
      }
    })
  })

  if (presentScores.length === 0) {
    return { efficiency: 0, avgScore: 0, staffingRatio: 0 }
  }

  const totalScore = presentScores.reduce((sum, s) => sum + s, 0)
  const avgScore = totalScore / presentScores.length

  const totalPresent = presentScores.length
  let staffingRatioRaw: number
  if (totalRequired <= 0) {
    staffingRatioRaw = 1
  } else {
    staffingRatioRaw = totalPresent / totalRequired
    if (staffingRatioRaw > 1) staffingRatioRaw = 1
  }

  let efficiency = avgScore * staffingRatioRaw
  if (efficiency > 100) efficiency = 100

  return {
    efficiency: Math.round(efficiency),
    avgScore: Math.round(avgScore),
    staffingRatio: Math.round(staffingRatioRaw * 100),
  }
}

export function getEfficiencyClasses(efficiency: number) {
  if (efficiency >= 85) {
    return {
      border: 'border-green-200 dark:border-green-800',
      bg: 'bg-green-50 dark:bg-green-900/20',
      text: 'text-green-600 dark:text-green-400',
    }
  }
  if (efficiency >= 70) {
    return {
      border: 'border-amber-200 dark:border-amber-800',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      text: 'text-amber-600 dark:text-amber-400',
    }
  }
  return {
    border: 'border-red-200 dark:border-red-800',
    bg: 'bg-red-50 dark:bg-red-900/20',
    text: 'text-red-600 dark:text-red-400',
  }
}

