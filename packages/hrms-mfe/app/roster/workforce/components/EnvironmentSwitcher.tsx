import type { Environment } from '../types'

interface EnvironmentSwitcherProps {
  environments: Environment[]
  activeEnvironment: Environment['id']
  onEnvironmentChange: (env: Environment['id']) => void
}

export function EnvironmentSwitcher({
  environments,
  activeEnvironment,
  onEnvironmentChange,
}: EnvironmentSwitcherProps) {
  return (
    <div className="flex gap-2 mb-4">
      {environments.map((env) => (
        <button
          key={env.id}
          type="button"
          onClick={() => onEnvironmentChange(env.id)}
          className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
            activeEnvironment === env.id
              ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          {env.label}
        </button>
      ))}
    </div>
  )
}

