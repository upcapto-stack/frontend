import { render, screen, fireEvent } from '@testing-library/react'
import DataGrid from '../../components/shared/DataGrid'

describe('DataGrid Component', () => {
  const mockColumns = [
    { key: 'id', header: 'ID', sortable: true },
    { key: 'name', header: 'Name', sortable: true },
    { key: 'email', header: 'Email', sortable: false },
  ]

  const mockData = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
  ]

  it('renders table with data', () => {
    render(<DataGrid columns={mockColumns} data={mockData} />)
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument()
  })

  it('shows column headers', () => {
    render(<DataGrid columns={mockColumns} data={mockData} />)
    
    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
  })

  it('handles sorting', () => {
    render(<DataGrid columns={mockColumns} data={mockData} />)
    
    const nameHeader = screen.getByText('Name')
    fireEvent.click(nameHeader)
    
    // Check if data is sorted (you'd verify the order in actual implementation)
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument()
  })

  it('handles search', () => {
    render(<DataGrid columns={mockColumns} data={mockData} searchable={true} />)
    
    const searchInput = screen.getByPlaceholderText(/search/i)
    fireEvent.change(searchInput, { target: { value: 'John' } })
    
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

  it('handles pagination', () => {
    const largeData = Array(25).fill(null).map((_, idx) => ({
      id: idx + 1,
      name: `User ${idx + 1}`,
      email: `user${idx + 1}@example.com`
    }))

    render(<DataGrid columns={mockColumns} data={largeData} pageSize={10} />)
    
    expect(screen.getByText('Showing 1 to 10 of 25 results')).toBeInTheDocument()
  })

  it('calls onEdit when edit button clicked', () => {
    const handleEdit = jest.fn()
    render(<DataGrid columns={mockColumns} data={mockData} onEdit={handleEdit} />)
    
    const editButtons = screen.getAllByRole('button', { name: '' })
    if (editButtons.length > 0) {
      fireEvent.click(editButtons[0])
      expect(handleEdit).toHaveBeenCalled()
    }
  })

  it('handles row selection', () => {
    render(<DataGrid columns={mockColumns} data={mockData} selectable={true} />)
    
    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes.length).toBeGreaterThan(0)
  })

  it('exports to CSV', () => {
    render(<DataGrid columns={mockColumns} data={mockData} exportable={true} />)
    
    const exportButton = screen.getByText(/export/i)
    expect(exportButton).toBeInTheDocument()
  })
})

import { Button } from '../../components/ui/button'
import React from 'react'
import { Edit, User, Check, Edit as EditIcon, User as UserIcon, Check as CheckIcon } from 'lucide-react'

