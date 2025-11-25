/**
 * Workforce Mock Provider
 * In-memory API + WebSocket emulator for local development
 * Enable with NEXT_PUBLIC_WORKFORCE_MOCK=true
 * 
 * Features:
 * - Simulates all workforce API endpoints
 * - Emulates WebSocket events
 * - Feature flags to simulate different scenarios
 */

'use client'

import { useState, useEffect, useCallback } from 'react'

interface MockData {
  attendance: Map<string, any>
  timeEntries: Map<string, any[]>
  tasks: Map<string, any[]>
  leaveBalance: Map<string, any>
  payroll: Map<string, any>
}

class WorkforceMockProvider {
  private data: MockData
  private eventListeners: Map<string, Set<(data: any) => void>>

  constructor() {
    this.data = {
      attendance: new Map(),
      timeEntries: new Map(),
      tasks: new Map(),
      leaveBalance: new Map(),
      payroll: new Map()
    }
    this.eventListeners = new Map()
  }

  // Attendance
  async getAttendance(employeeId: string, date: string) {
    const key = `${employeeId}_${date}`
    let record = this.data.attendance.get(key)
    
    if (!record) {
      // Generate mock historical data for past dates
      const recordDate = new Date(date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      recordDate.setHours(0, 0, 0, 0)
      
      const daysDiff = Math.floor((today.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24))
      
      // Only generate mock data for past dates (not future)
      if (daysDiff > 0 && daysDiff <= 30) {
        // Randomly generate attendance for past dates (80% present rate)
        const isPresent = Math.random() > 0.2
        const isWeekend = recordDate.getDay() === 0 || recordDate.getDay() === 6
        
        if (isPresent && !isWeekend) {
          // Generate check-in/out times
          const checkInHour = 8 + Math.floor(Math.random() * 2) // 8-9 AM
          const checkInMin = Math.floor(Math.random() * 60)
          const checkOutHour = 17 + Math.floor(Math.random() * 2) // 5-6 PM
          const checkOutMin = Math.floor(Math.random() * 60)
          
          const checkIn = `${String(checkInHour).padStart(2, '0')}:${String(checkInMin).padStart(2, '0')}`
          const checkOut = `${String(checkOutHour).padStart(2, '0')}:${String(checkOutMin).padStart(2, '0')}`
          
          // Calculate working hours
          const checkInTime = new Date(`${date}T${checkIn}`)
          const checkOutTime = new Date(`${date}T${checkOut}`)
          const workingHours = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60)
          
          // Random break time (30-60 minutes)
          const breakTime = 30 + Math.floor(Math.random() * 30)
          const netWorkingHours = workingHours - (breakTime / 60)
          
          record = {
            id: `att_${date}_${employeeId}`,
            employeeId,
            date,
            checkIn,
            checkOut,
            status: checkInHour > 9 ? 'Late' : 'Present',
            workingHours: workingHours.toFixed(2),
            breaks: [{
              id: `break_${date}`,
              startTime: new Date(`${date}T12:00:00`).toISOString(),
              endTime: new Date(`${date}T12:${breakTime}:00`).toISOString(),
              duration: breakTime,
              type: 'lunch'
            }],
            totalBreakTime: breakTime,
            netWorkingHours: netWorkingHours.toFixed(2)
          }
        } else {
          // Absent or weekend
          record = {
            id: `att_${date}_${employeeId}`,
            employeeId,
            date,
            checkIn: null,
            checkOut: null,
            status: isWeekend ? 'On Leave' : 'Absent'
          }
        }
      } else {
        // Today or future date - return empty record
        record = {
          id: `att_${Date.now()}`,
          employeeId,
          date,
          checkIn: null,
          checkOut: null,
          status: 'Absent'
        }
      }
    }
    
    return { success: true, data: [record] }
  }

  async checkIn(employeeId: string, location: { lat: number; lng: number }, photo?: string) {
    const today = new Date().toISOString().split('T')[0]
    const key = `${employeeId}_${today}`
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    
    const record = {
      id: `att_${Date.now()}`,
      employeeId,
      date: today,
      checkIn: now,
      checkOut: null,
      status: 'Present' as const,
      location,
      photo: photo || null
    }
    
    this.data.attendance.set(key, record)
    this.emit('attendance.checked_in', record)
    
    return { success: true, data: record }
  }

  async checkOut(attendanceId: string) {
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    // Find and update attendance record
    for (const [key, record] of this.data.attendance.entries()) {
      if (record.id === attendanceId) {
        record.checkOut = now
        this.data.attendance.set(key, record)
        this.emit('attendance.checked_out', record)
        return { success: true, data: record }
      }
    }
    return { success: false, error: 'Attendance record not found' }
  }

  async getAttendanceStats(employeeId: string) {
    return {
      success: true,
      data: {
        thisMonthPresent: 20,
        totalPresent: 150,
        averageHours: 8.5
      }
    }
  }

  // Time Tracking
  async getTimeEntries(employeeId: string, date: string) {
    const key = `${employeeId}_${date}`
    const entries = this.data.timeEntries.get(key) || []
    return { success: true, data: entries }
  }

  async startTimer(employeeId: string, taskId?: string, projectName?: string) {
    const entry = {
      id: `timer_${Date.now()}`,
      employeeId,
      startTime: new Date().toISOString(),
      endTime: null,
      duration: 0,
      status: 'running' as const,
      taskId,
      projectName: projectName || 'General Work'
    }
    
    const today = new Date().toISOString().split('T')[0]
    const key = `${employeeId}_${today}`
    const entries = this.data.timeEntries.get(key) || []
    entries.push(entry)
    this.data.timeEntries.set(key, entries)
    
    this.emit('time_tracking.started', entry)
    return { success: true, data: entry }
  }

  async stopTimer(timerId: string) {
    // Find and update timer
    for (const [key, entries] of this.data.timeEntries.entries()) {
      const entry = entries.find(e => e.id === timerId)
      if (entry) {
        entry.endTime = new Date().toISOString()
        entry.status = 'completed'
        entry.duration = Math.floor((new Date(entry.endTime).getTime() - new Date(entry.startTime).getTime()) / 60000)
        this.data.timeEntries.set(key, entries)
        this.emit('time_tracking.stopped', entry)
        return { success: true, data: entry }
      }
    }
    return { success: false, error: 'Timer not found' }
  }

  async pauseTimer(timerId: string) {
    // Similar to stopTimer but set status to 'paused'
    return { success: true, data: { id: timerId, status: 'paused' } }
  }

  // Roster
  async getRoster(employeeId: string, date: string) {
    return {
      success: true,
      data: [{
        id: `roster_${Date.now()}`,
        employeeId,
        date,
        shiftStart: '09:00',
        shiftEnd: '18:00',
        storeName: 'Main Store',
        location: {
          lat: 28.6139, // Default location (Delhi)
          lng: 77.2090,
          radius: 100 // 100 meters radius
        }
      }]
    }
  }

  // Tasks
  async getTasks(employeeId: string, status?: string) {
    const key = employeeId
    const tasks = this.data.tasks.get(key) || [
      {
        id: 'task_1',
        title: 'Complete project documentation',
        description: 'Update project documentation with latest changes',
        status: 'assigned',
        priority: 'high',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        projectName: 'HRMS Dashboard'
      },
      {
        id: 'task_2',
        title: 'Review code changes',
        description: 'Review and approve pull requests',
        status: 'in_progress',
        priority: 'medium',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        projectName: 'Frontend Updates'
      },
      {
        id: 'task_3',
        title: 'Fix bug in attendance module',
        description: 'Resolve time calculation issue',
        status: 'assigned',
        priority: 'critical',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        projectName: 'Bug Fixes'
      }
    ]
    
    const filtered = status ? tasks.filter(t => t.status === status) : tasks
    return { success: true, data: filtered }
  }

  async acceptTask(taskId: string) {
    return { success: true, data: { id: taskId, status: 'in_progress' } }
  }

  // Leaves
  async getLeaveBalance(employeeId: string) {
    const key = employeeId
    const balance = this.data.leaveBalance.get(key) || {
      earnedLeave: { total: 20, used: 5, available: 15 },
      casualLeave: { total: 10, used: 2, available: 8 },
      sickLeave: { total: 10, used: 1, available: 9 }
    }
    return { success: true, data: balance }
  }

  async getLeaveApplications(employeeId: string) {
    const today = new Date()
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
    const twoWeeks = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000)
    const lastMonth = new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000)
    
    return {
      success: true,
      data: [
        {
          id: 'leave_1',
          leaveType: 'Earned Leave',
          startDate: nextWeek.toISOString().split('T')[0],
          endDate: new Date(nextWeek.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'pending',
          days: 3,
          reason: 'Personal work',
          appliedAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'leave_2',
          leaveType: 'Casual Leave',
          startDate: twoWeeks.toISOString().split('T')[0],
          endDate: twoWeeks.toISOString().split('T')[0],
          status: 'pending',
          days: 1,
          reason: 'Family function',
          appliedAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'leave_3',
          leaveType: 'Earned Leave',
          startDate: lastMonth.toISOString().split('T')[0],
          endDate: new Date(lastMonth.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'approved',
          days: 5,
          reason: 'Vacation',
          appliedAt: new Date(lastMonth.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          approvedAt: new Date(lastMonth.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'leave_4',
          leaveType: 'Sick Leave',
          startDate: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          endDate: new Date(today.getTime() - 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'approved',
          days: 2,
          reason: 'Medical',
          appliedAt: new Date(today.getTime() - 11 * 24 * 60 * 60 * 1000).toISOString(),
          approvedAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    }
  }

  // Performance
  async getPerformance(employeeId: string) {
    // Return score out of 100 for gamified widget
    const baseScore = 78 // Base score out of 100
    const randomVariation = Math.floor(Math.random() * 10) - 5 // -5 to +5 variation
    const currentScore = Math.max(50, Math.min(100, baseScore + randomVariation))
    
    return {
      success: true,
      data: {
        employeeId,
        currentScore, // Score out of 100
        rank: Math.floor(Math.random() * 20) + 1, // Random rank 1-20
        teamSize: 50, // Team size
        goals: [
          {
            id: 'goal_1',
            title: 'Achieve 95% customer satisfaction',
            status: 'in_progress',
            dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          {
            id: 'goal_2',
            title: 'Complete 3 training modules',
            status: 'pending',
            dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          },
          {
            id: 'goal_3',
            title: 'Maintain 30-day attendance streak',
            status: 'completed',
            dueDate: new Date().toISOString().split('T')[0]
          }
        ]
      }
    }
  }

  // Payroll
  async getPayrollPreview(employeeId: string) {
    const key = employeeId
    const preview = this.data.payroll.get(key) || {
      employeeId,
      month: new Date().toISOString().slice(0, 7),
      grossSalary: 50000,
      deductions: 8250,
      netSalary: 41750,
      deductionBreakdown: [
        { type: 'EPF', amount: 2700, description: 'Employee Provident Fund' },
        { type: 'ESIC', amount: 375, description: 'Employee State Insurance' },
        { type: 'Professional Tax', amount: 200, description: 'Professional Tax' },
        { type: 'TDS', amount: 4975, description: 'Tax Deducted at Source' }
      ],
      allowances: [
        { type: 'HRA', amount: 15000 },
        { type: 'Transport', amount: 2000 },
        { type: 'Medical', amount: 1500 }
      ]
    }
    return { success: true, data: preview }
  }

  async getDeductions(employeeId: string) {
    return {
      success: true,
      data: [
        {
          id: 'ded_1',
          type: 'EPF',
          amount: 2700,
          date: new Date().toISOString().split('T')[0],
          description: 'Employee Provident Fund'
        }
      ]
    }
  }

  // Event system
  on(event: string, handler: (data: any) => void) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set())
    }
    this.eventListeners.get(event)!.add(handler)
  }

  off(event: string, handler?: (data: any) => void) {
    if (!this.eventListeners.has(event)) return
    if (handler) {
      this.eventListeners.get(event)!.delete(handler)
    } else {
      this.eventListeners.delete(event)
    }
  }

  private emit(event: string, data: any) {
    const handlers = this.eventListeners.get(event)
    if (handlers) {
      handlers.forEach(handler => handler(data))
    }
  }

  // Simulate events (for testing)
  simulateEvent(event: string, data: any) {
    this.emit(event, data)
  }
}

// Singleton instance
export const workforceMockProvider = new WorkforceMockProvider()

// Export for use in components
export { WorkforceMockProvider }

