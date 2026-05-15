'use client'

import { memo } from 'react'
import { useRouter } from 'next/navigation'
import type { LucideIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export type HrDashboardModuleTile = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: string
  href: string
  stats: Record<string, number | undefined>
}

const ModuleTile = memo(function ModuleTile({ module }: { module: HrDashboardModuleTile }) {
  const router = useRouter()
  const Icon = module.icon
  return (
    <div
      onClick={() => router.push(module.href)}
      className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-600/50 cursor-pointer transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-center space-x-2 mb-2">
        <div className={`w-8 h-8 ${module.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-900 dark:text-white text-xs truncate">{module.title}</h3>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">{module.description}</p>
      <div className="flex justify-between items-center text-xs">
        <span className="text-slate-500 dark:text-slate-400">Stats</span>
        <span className="font-medium text-slate-900 dark:text-white truncate">
          {Object.values(module.stats)[0]} {Object.keys(module.stats)[0]}
        </span>
      </div>
    </div>
  )
})

export const HrManagementModulesGrid = memo(function HrManagementModulesGrid({
  modules,
}: {
  modules: HrDashboardModuleTile[]
}) {
  return (
    <Card className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/60 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-bold text-slate-900 dark:text-white">HR Management Modules</CardTitle>
        <CardDescription className="text-xs text-slate-600 dark:text-slate-300">
          Access all HR management features
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {modules.map((module) => (
            <ModuleTile key={module.id} module={module} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
})
