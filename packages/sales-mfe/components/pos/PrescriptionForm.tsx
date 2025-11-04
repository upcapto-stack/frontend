'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { User, Phone, Calendar, Plus, Minus } from 'lucide-react'

interface PrescriptionFormProps {
  isOpen: boolean
  onClose: () => void
  onSave: (prescription: any) => void
  customer?: { name: string; phone: string }
}

export function PrescriptionForm({
  isOpen,
  onClose,
  onSave,
  customer,
}: PrescriptionFormProps) {
  const [prescriptionDate, setPrescriptionDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [rightEye, setRightEye] = useState({
    sph: '-2.00',
    cyl: '-0.50',
    axis: '180',
  })
  const [leftEye, setLeftEye] = useState({
    sph: '-2.50',
    cyl: '-0.75',
    axis: '90',
  })
  const [addPower, setAddPower] = useState('')
  const [pdRight, setPdRight] = useState('')
  const [pdLeft, setPdLeft] = useState('')
  const [segmentHeightRight, setSegmentHeightRight] = useState('')
  const [segmentHeightLeft, setSegmentHeightLeft] = useState('')
  const [notes, setNotes] = useState('')

  const updateValue = (
    eye: 'right' | 'left',
    field: 'sph' | 'cyl' | 'axis',
    delta: number
  ) => {
    const setter = eye === 'right' ? setRightEye : setLeftEye
    const current = eye === 'right' ? rightEye : leftEye
    const currentValue = parseFloat(current[field])
    const newValue = (currentValue + delta).toFixed(2)
    
    if (field === 'axis') {
      let axisValue = parseInt(current[field]) + delta
      if (axisValue < 0) axisValue = 180
      if (axisValue > 180) axisValue = 0
      setter({ ...current, axis: axisValue.toString() })
    } else {
      setter({ ...current, [field]: newValue })
    }
  }

  const handleSave = () => {
    const prescription = {
      date: prescriptionDate,
      rightEye,
      leftEye,
      addPower,
      pd: { right: pdRight, left: pdLeft },
      segmentHeight: { right: segmentHeightRight, left: segmentHeightLeft },
      notes,
    }
    onSave(prescription)
    onClose()
  }

  const PrescriptionField = ({
    label,
    value,
    onDecrease,
    onIncrease,
    onChange,
  }: {
    label: string
    value: string
    onDecrease: () => void
    onIncrease: () => void
    onChange: (value: string) => void
  }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onDecrease}
          className="w-9 h-9"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="text-center font-semibold w-28"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onIncrease}
          className="w-9 h-9"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="👓 Enter Prescription"
      size="xl"
    >
      <div className="space-y-6 max-h-[85vh] overflow-y-auto">
        {/* Customer Info */}
        {customer && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" />
              <span className="font-semibold">{customer.name}</span>
              <span className="text-gray-500">|</span>
              <Phone className="h-4 w-4" />
              <span>{customer.phone}</span>
            </div>
          </div>
        )}

        {/* Prescription Date */}
        <div>
          <Label>Prescription Date</Label>
          <div className="flex items-center gap-2 mt-1">
            <Input
              type="date"
              value={prescriptionDate}
              onChange={(e) => setPrescriptionDate(e.target.value)}
              className="w-48"
            />
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Right Eye and Left Eye - Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Right Eye (OD) */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              RIGHT EYE (OD)
            </h3>
            <div className="space-y-4">
              <PrescriptionField
                label="SPH (Sphere)"
                value={rightEye.sph}
                onDecrease={() => updateValue('right', 'sph', -0.25)}
                onIncrease={() => updateValue('right', 'sph', 0.25)}
                onChange={(val) => setRightEye({ ...rightEye, sph: val })}
              />
              <PrescriptionField
                label="CYL (Cylinder)"
                value={rightEye.cyl}
                onDecrease={() => updateValue('right', 'cyl', -0.25)}
                onIncrease={() => updateValue('right', 'cyl', 0.25)}
                onChange={(val) => setRightEye({ ...rightEye, cyl: val })}
              />
              <PrescriptionField
                label="AXIS"
                value={rightEye.axis + '°'}
                onDecrease={() => updateValue('right', 'axis', -1)}
                onIncrease={() => updateValue('right', 'axis', 1)}
                onChange={(val) =>
                  setRightEye({ ...rightEye, axis: val.replace('°', '') })
                }
              />
            </div>
          </div>

          {/* Left Eye (OS) */}
          <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-4">
            <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">
              LEFT EYE (OS)
            </h3>
            <div className="space-y-4">
              <PrescriptionField
                label="SPH (Sphere)"
                value={leftEye.sph}
                onDecrease={() => updateValue('left', 'sph', -0.25)}
                onIncrease={() => updateValue('left', 'sph', 0.25)}
                onChange={(val) => setLeftEye({ ...leftEye, sph: val })}
              />
              <PrescriptionField
                label="CYL (Cylinder)"
                value={leftEye.cyl}
                onDecrease={() => updateValue('left', 'cyl', -0.25)}
                onIncrease={() => updateValue('left', 'cyl', 0.25)}
                onChange={(val) => setLeftEye({ ...leftEye, cyl: val })}
              />
              <PrescriptionField
                label="AXIS"
                value={leftEye.axis + '°'}
                onDecrease={() => updateValue('left', 'axis', -1)}
                onIncrease={() => updateValue('left', 'axis', 1)}
                onChange={(val) =>
                  setLeftEye({ ...leftEye, axis: val.replace('°', '') })
                }
              />
            </div>
          </div>
        </div>

        {/* Additional Measurements */}
        <div className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 space-y-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Additional Measurements
          </h3>
          <div>
            <Label>ADD Power</Label>
            <Input
              type="text"
              value={addPower}
              onChange={(e) => setAddPower(e.target.value)}
              placeholder="Enter ADD power"
              className="mt-1"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>PD (Pupillary Distance) - Right</Label>
              <Input
                type="text"
                value={pdRight}
                onChange={(e) => setPdRight(e.target.value)}
                placeholder="mm"
                className="mt-1"
              />
            </div>
            <div>
              <Label>PD (Pupillary Distance) - Left</Label>
              <Input
                type="text"
                value={pdLeft}
                onChange={(e) => setPdLeft(e.target.value)}
                placeholder="mm"
                className="mt-1"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Segment Height - Right</Label>
              <Input
                type="text"
                value={segmentHeightRight}
                onChange={(e) => setSegmentHeightRight(e.target.value)}
                placeholder="mm"
                className="mt-1"
              />
            </div>
            <div>
              <Label>Segment Height - Left</Label>
              <Input
                type="text"
                value={segmentHeightLeft}
                onChange={(e) => setSegmentHeightLeft(e.target.value)}
                placeholder="mm"
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Previous Prescriptions */}
        <div>
          <Label>Previous Prescriptions</Label>
          <Button variant="outline" className="w-full mt-1" onClick={() => {}}>
            Load Previous Prescription ▼
          </Button>
        </div>

        {/* Notes */}
        <div>
          <Label>Notes</Label>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes or special instructions..."
            className="mt-1"
            rows={3}
          />
        </div>

        {/* Footer */}
        <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSave}>
            Save Prescription
          </Button>
        </div>
      </div>
    </Modal>
  )
}









