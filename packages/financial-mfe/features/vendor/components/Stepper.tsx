type StepperProps = {
  steps: string[]
  currentStep: number
}

export default function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="mb-5 grid grid-cols-2 gap-2 md:grid-cols-6">
      {steps.map((step, index) => {
        const active = index === currentStep
        const done = index < currentStep
        return (
          <div
            key={step}
            className={`rounded border px-2 py-2 text-xs ${
              active
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : done
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 bg-white text-gray-500'
            }`}
          >
            <div className="font-semibold">Step {index + 1}</div>
            <div className="truncate">{step}</div>
          </div>
        )
      })}
    </div>
  )
}
