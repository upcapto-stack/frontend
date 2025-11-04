'use client'

import { useState } from 'react'
import AdminLayout from '../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Eye, Check, ChevronRight, ChevronLeft, Sparkles, Shield, Sun, Droplets, Filter, Eye as EyeIcon, Filter as FilterIcon, Shield as ShieldIcon, ChevronRight as ChevronRightIcon, ChevronLeft as ChevronLeftIcon, Check as CheckIcon } from 'lucide-react'

export default function LensWizardPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selections, setSelections] = useState<{
    material: string
    coating: string[]
    tint: string
    type: string
  }>({
    material: '',
    coating: [],
    tint: '',
    type: ''
  })

  const steps = [
    { number: 1, title: 'Lens Type', subtitle: 'Choose your lens type' },
    { number: 2, title: 'Material', subtitle: 'Select lens material' },
    { number: 3, title: 'Coatings', subtitle: 'Add protective coatings' },
    { number: 4, title: 'Tint', subtitle: 'Optional tinting' },
    { number: 5, title: 'Review', subtitle: 'Confirm your selection' }
  ]

  const lensTypes = [
    { id: 'single', name: 'Single Vision', description: 'For distance or reading', price: 0, icon: Eye, popular: true },
    { id: 'bifocal', name: 'Bifocal', description: 'Two focal points', price: 500, icon: Eye },
    { id: 'progressive', name: 'Progressive', description: 'Gradual transition', price: 1500, icon: Eye, recommended: true },
    { id: 'computer', name: 'Computer Lens', description: 'Blue light blocking', price: 800, icon: Eye }
  ]

  const materials = [
    { id: 'standard', name: 'Standard Plastic', description: 'CR-39, good clarity', price: 0, index: 1.5, icon: Droplets },
    { id: 'polycarbonate', name: 'Polycarbonate', description: 'Impact resistant, lightweight', price: 400, index: 1.59, icon: Shield, popular: true },
    { id: 'trivex', name: 'Trivex', description: 'Superior clarity & lightweight', price: 600, index: 1.53, icon: Sparkles },
    { id: 'high-index', name: 'High-Index 1.67', description: 'Thinnest for high powers', price: 1200, index: 1.67, icon: Sparkles, recommended: true }
  ]

  const coatings = [
    { id: 'anti-reflective', name: 'Anti-Reflective', description: 'Reduces glare', price: 300, essential: true },
    { id: 'scratch-resistant', name: 'Scratch Resistant', description: 'Durable protection', price: 200, essential: true },
    { id: 'uv-protection', name: 'UV Protection', description: '100% UV blocking', price: 250, essential: true },
    { id: 'blue-light', name: 'Blue Light Filter', description: 'Reduces eye strain', price: 400, popular: true },
    { id: 'anti-fog', name: 'Anti-Fog', description: 'Prevents fogging', price: 300 },
    { id: 'hydrophobic', name: 'Hydrophobic', description: 'Water repellent', price: 350 }
  ]

  const tints = [
    { id: 'none', name: 'No Tint', description: 'Clear lenses', price: 0 },
    { id: 'light', name: 'Light Tint', description: '15-30% tint', price: 200 },
    { id: 'medium', name: 'Medium Tint', description: '30-50% tint', price: 300 },
    { id: 'dark', name: 'Dark Tint', description: '50-85% tint', price: 400 },
    { id: 'photochromic', name: 'Photochromic', description: 'Auto-adjusting tint', price: 1500, popular: true },
    { id: 'polarized', name: 'Polarized', description: 'Reduces glare', price: 1800, recommended: true }
  ]

  const calculateTotal = () => {
    let total = 0
    
    const selectedType = lensTypes.find(t => t.id === selections.type)
    const selectedMaterial = materials.find(m => m.id === selections.material)
    const selectedTint = tints.find(t => t.id === selections.tint)
    const selectedCoatings = coatings.filter(c => selections.coating.includes(c.id))

    if (selectedType) total += selectedType.price
    if (selectedMaterial) total += selectedMaterial.price
    if (selectedTint) total += selectedTint.price
    selectedCoatings.forEach(c => total += c.price)

    return total
  }

  return (
    <AdminLayout>
      <div className="p-6 bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 min-h-screen">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center">
            <Sparkles className="w-8 h-8 mr-3 text-blue-400" />
            Lens Configuration Wizard
          </h1>
          <p className="text-gray-200 mt-2">Build your perfect lenses step by step</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center h-10 w-10 rounded-full font-bold ${
                  currentStep === step.number 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : currentStep > step.number
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-600 text-gray-200'
                }`}>
                  {currentStep > step.number ? <Check className="h-5 w-5" /> : step.number}
                </div>
                {step.number < steps.length && (
                  <div className={`hidden md:block h-1 w-24 mx-2 ${
                    currentStep > step.number ? 'bg-green-600' : 'bg-gray-600'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">{steps[currentStep - 1].title}</h2>
            <p className="text-gray-200">{steps[currentStep - 1].subtitle}</p>
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lensTypes.map((type) => (
              <Card 
                key={type.id}
                className={`cursor-pointer transition-all duration-300 ${
                  selections.type === type.id 
                    ? 'ring-2 ring-blue-600 shadow-xl' 
                    : 'hover:shadow-lg'
                }`}
                onClick={() => setSelections({ ...selections, type: type.id })}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <type.icon className="h-12 w-12 text-blue-400" />
                    <div className="flex gap-2">
                      {type.popular && <Badge className="bg-blue-100 text-blue-700">Popular</Badge>}
                      {type.recommended && <Badge className="bg-purple-100 text-purple-700">Recommended</Badge>}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{type.name}</h3>
                  <p className="text-gray-200 mb-4">{type.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-400">
                      {type.price === 0 ? 'Included' : `+₹${type.price}`}
                    </span>
                    {selections.type === type.id && (
                      <Check className="h-6 w-6 text-blue-400" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {currentStep === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {materials.map((material) => (
              <Card 
                key={material.id}
                className={`cursor-pointer transition-all ${
                  selections.material === material.id ? 'ring-2 ring-blue-600 shadow-xl' : 'hover:shadow-lg'
                }`}
                onClick={() => setSelections({ ...selections, material: material.id })}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <material.icon className="h-12 w-12 text-blue-400" />
                    <div className="flex gap-2">
                      {material.popular && <Badge className="bg-blue-100 text-blue-700">Popular</Badge>}
                      {material.recommended && <Badge className="bg-purple-100 text-purple-700">Recommended</Badge>}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{material.name}</h3>
                  <p className="text-gray-200 mb-2">{material.description}</p>
                  <p className="text-sm text-gray-300 mb-4">Refractive Index: {material.index}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-400">
                      {material.price === 0 ? 'Included' : `+₹${material.price}`}
                    </span>
                    {selections.material === material.id && (
                      <Check className="h-6 w-6 text-blue-400" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {currentStep === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coatings.map((coating) => (
              <Card 
                key={coating.id}
                className={`cursor-pointer transition-all ${
                  selections.coating.includes(coating.id) ? 'ring-2 ring-blue-600 shadow-xl' : 'hover:shadow-lg'
                }`}
                onClick={() => {
                  const newCoatings = selections.coating.includes(coating.id)
                    ? selections.coating.filter(c => c !== coating.id)
                    : [...selections.coating, coating.id]
                  setSelections({ ...selections, coating: newCoatings })
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Shield className="h-10 w-10 text-blue-400" />
                    <div className="flex gap-2">
                      {coating.essential && <Badge className="bg-red-100 text-red-700">Essential</Badge>}
                      {coating.popular && <Badge className="bg-blue-100 text-blue-700">Popular</Badge>}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{coating.name}</h3>
                  <p className="text-sm text-gray-200 mb-4">{coating.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-green-400">+₹{coating.price}</span>
                    {selections.coating.includes(coating.id) && (
                      <Check className="h-6 w-6 text-blue-400" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="text-center">
            <p className="text-2xl font-bold text-white mb-1">
              Total: ₹{calculateTotal().toLocaleString()}
            </p>
            <p className="text-sm text-gray-200">
              Step {currentStep} of {steps.length}
            </p>
          </div>

          <Button
            className="bg-gradient-to-r from-blue-600 to-purple-600"
            onClick={() => currentStep < steps.length && setCurrentStep(currentStep + 1)}
          >
            {currentStep === steps.length ? 'Complete' : 'Next'}
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </AdminLayout>
  )
}
