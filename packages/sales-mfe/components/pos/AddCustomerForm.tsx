'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface AddCustomerFormProps {
  isOpen: boolean
  onClose: () => void
  onSave: (customer: { name: string; phone: string; email?: string }) => void
}

export function AddCustomerForm({
  isOpen,
  onClose,
  onSave,
}: AddCustomerFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const handleSave = () => {
    if (name && phone) {
      onSave({ name, phone, email })
      setName('')
      setPhone('')
      setEmail('')
      onClose()
    }
  }

  const handleSkip = () => {
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="➕ Add New Customer"
      size="md"
    >
      <div className="space-y-4">
        {/* Required Fields */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="name">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">
              Phone Number <span className="text-red-500">*</span>
            </Label>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-gray-600 dark:text-gray-400 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-gray-50 dark:bg-gray-800">
                +91
              </span>
              <Input
                id="phone"
                type="tel"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address (Optional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="customer@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        {/* Quick Options */}
        <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="outline" className="flex-1" onClick={handleSkip}>
            Skip and Continue
          </Button>
          <Button
            className="flex-1"
            onClick={handleSave}
            disabled={!name || !phone}
          >
            Save & Add to Cart
          </Button>
        </div>
      </div>
    </Modal>
  )
}









