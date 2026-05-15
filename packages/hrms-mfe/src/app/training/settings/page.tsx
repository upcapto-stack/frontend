'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6 max-w-4xl mx-auto w-full overflow-x-hidden">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage training preferences and configurations
        </p>
      </div>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="passMark">Default Pass Mark (%)</Label>
            <Input id="passMark" type="number" defaultValue="75" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="watchThreshold">Video Watch Threshold (%)</Label>
            <Input id="watchThreshold" type="number" defaultValue="75" className="mt-1" />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="autoCertify" />
            <Label htmlFor="autoCertify">Automatically issue certificates on completion</Label>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="emailNotifications" defaultChecked />
            <Label htmlFor="emailNotifications">Email notifications</Label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="whatsappNotifications" defaultChecked />
            <Label htmlFor="whatsappNotifications">WhatsApp notifications</Label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="inAppNotifications" defaultChecked />
            <Label htmlFor="inAppNotifications">In-app notifications</Label>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-[#0062FF] hover:bg-[#0052E6]">
          Save Changes
        </Button>
      </div>
    </div>
  )
}
