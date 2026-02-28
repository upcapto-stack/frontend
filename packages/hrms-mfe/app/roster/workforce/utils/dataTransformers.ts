import type { RosterData, Unit, Employee, Environment } from '../types'

interface BackendEmployee {
  id: string
  employeeId?: string
  fullName?: string
  name?: string
  post?: string
  department?: string
  storeId?: string
  branchId?: string
  status?: string
}

interface BackendStore {
  id: string
  name?: string
  storeName?: string
  city?: string
  state?: string
  type?: string
  manager?: { name?: string }
  managerName?: string
}

interface BackendRosterEntry {
  id: string
  employeeId: string
  employeeName?: string
  storeId: string
  storeName?: string
  date: string
  shift?: 'MORNING' | 'EVENING' | 'NIGHT'
  shiftStart?: string
  shiftEnd?: string
  status?: 'ASSIGNED' | 'CONFIRMED' | 'CANCELLED'
}

// Map store types to environments
function getEnvironmentFromStoreType(storeType?: string, storeName?: string): Environment['id'] {
  if (!storeType && !storeName) return 'retail'
  
  const type = (storeType || '').toLowerCase()
  const name = (storeName || '').toLowerCase()
  
  if (type.includes('warehouse') || type.includes('wh') || name.includes('warehouse')) {
    return 'warehouse'
  }
  if (type.includes('lab') || type.includes('plant') || name.includes('lab')) {
    return 'lab'
  }
  if (type.includes('office') || type.includes('dept') || name.includes('office') || name.includes('department')) {
    return 'office'
  }
  return 'retail'
}

// Map store types to unit types
function getUnitType(storeType?: string, storeName?: string): string {
  if (!storeType && !storeName) return 'Retail Store'
  
  const type = (storeType || '').toLowerCase()
  const name = (storeName || '').toLowerCase()
  
  if (type.includes('warehouse') || name.includes('warehouse')) {
    if (name.includes('inbound')) return 'WH Dept'
    if (name.includes('outbound') || name.includes('packing')) return 'WH Dept'
    if (name.includes('storage') || name.includes('bin')) return 'WH Dept'
    if (name.includes('returns') || name.includes('qc')) return 'WH Dept'
    return 'WH Dept'
  }
  if (type.includes('lab') || name.includes('lab')) {
    if (name.includes('procurement')) return 'Lab Dept'
    if (name.includes('processing') || name.includes('manufacturing')) return 'Lab Dept'
    if (name.includes('qc')) return 'Lab Dept'
    if (name.includes('packaging') || name.includes('dispatch')) return 'Lab Dept'
    return 'Lab Dept'
  }
  if (type.includes('office') || name.includes('office') || name.includes('department')) {
    if (name.includes('account')) return 'Office Dept'
    if (name.includes('crm') || name.includes('telecall')) return 'Office Dept'
    if (name.includes('ecom') || name.includes('logistics')) return 'Office Dept'
    return 'Office Dept'
  }
  return 'Retail Store'
}

export function transformBackendDataToRoster(
  employees: BackendEmployee[],
  stores: BackendStore[],
  rosterEntries: BackendRosterEntry[]
): RosterData {
  const safeEmployees = Array.isArray(employees) ? employees : []
  const safeStores = Array.isArray(stores) ? stores : []
  const safeRosterEntries = Array.isArray(rosterEntries) ? rosterEntries : []

  const roster: RosterData = {
    retail: [],
    office: [],
    warehouse: [],
    lab: [],
  }

  // Group stores by environment
  const storesByEnv: Record<Environment['id'], BackendStore[]> = {
    retail: [],
    office: [],
    warehouse: [],
    lab: [],
  }

  safeStores.forEach((store) => {
    const env = getEnvironmentFromStoreType(store.type, store.name || store.storeName)
    storesByEnv[env].push(store)
  })

  // Process each environment
  Object.entries(storesByEnv).forEach(([env, envStores]) => {
    envStores.forEach((store) => {
      const storeId = store.id
      const storeName = store.name || store.storeName || 'Unknown Store'
      const city = store.city || 'Unknown City'
      const unitType = getUnitType(store.type, storeName)
      const managerName = store.manager?.name || store.managerName || 'Manager'

      // Get employees for this store from roster entries
      const storeRosterEntries = safeRosterEntries.filter((r) => r.storeId === storeId)
      
      // Get employees assigned to this store
      const storeEmployees: Employee[] = storeRosterEntries.map((entry) => {
        // Find employee details
        const employee = safeEmployees.find(
          (e) => e.id === entry.employeeId || e.employeeId === entry.employeeId
        )

        const employeeName = entry.employeeName || employee?.fullName || employee?.name || 'Unknown'
        const employeeId = entry.employeeId || employee?.id || ''
        
        // Determine status
        const status: 'Present' | 'On Leave' = 
          entry.status === 'CANCELLED' ? 'On Leave' : 'Present'

        // Build shift info
        let info = ''
        if (entry.shiftStart && entry.shiftEnd) {
          info = `Shift ${entry.shiftStart}–${entry.shiftEnd}`
        } else if (entry.shift) {
          const shiftTimes: Record<string, { start: string; end: string }> = {
            MORNING: { start: '09:00', end: '18:00' },
            EVENING: { start: '14:00', end: '23:00' },
            NIGHT: { start: '22:00', end: '06:00' },
          }
          const times = shiftTimes[entry.shift] || shiftTimes.MORNING
          info = `Shift ${times.start}–${times.end}`
        } else {
          info = env === 'office' ? 'Mode: Office' : 'Shift TBD'
        }

        // Get role from employee data or default
        const role = employee?.post || 'Employee'

        return {
          id: employeeId,
          employeeId: employeeId,
          name: employeeName,
          role: role,
          info: info,
          status: status,
          storeId: storeId,
          department: employee?.department,
          post: employee?.post,
        }
      })

      // If no roster entries, try to get employees directly assigned to store
      if (storeEmployees.length === 0) {
        const directEmployees = safeEmployees.filter(
          (e) => e.storeId === storeId || e.branchId === storeId
        )
        
        directEmployees.forEach((employee) => {
          storeEmployees.push({
            id: employee.id,
            employeeId: employee.employeeId || employee.id,
            name: employee.fullName || employee.name || 'Unknown',
            role: employee.post || 'Employee',
            info: env === 'office' ? 'Mode: Office' : 'Shift TBD',
            status: employee.status === 'ON_LEAVE' || employee.status === 'INACTIVE' ? 'On Leave' : 'Present',
            storeId: storeId,
            department: employee.department,
            post: employee.post,
          })
        })
      }

      // Create unit
      const unit: Unit = {
        id: storeId,
        unitName: storeName,
        city: city,
        type: unitType,
        lead: `${unitType.includes('Store') ? 'Store Manager' : unitType.includes('Dept') ? 'Head' : 'Supervisor'}: ${managerName}`,
        required: Math.max(3, Math.ceil(storeEmployees.length * 0.8)), // Default to 80% of current staff
        employees: storeEmployees,
      }

      roster[env as Environment['id']].push(unit)
    })
  })

  return roster
}

