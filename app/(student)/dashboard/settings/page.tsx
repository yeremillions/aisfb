import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { User, Bell, Shield, Wallet } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-2">Manage your profile, account preferences, and security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-1">
          <Button variant="ghost" className="w-full justify-start font-semibold text-slate-900 bg-slate-100">
            <User className="w-4 h-4 mr-3" />
            Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-slate-900">
            <Bell className="w-4 h-4 mr-3" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-slate-900">
            <Shield className="w-4 h-4 mr-3" />
            Security
          </Button>
          <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-slate-900">
            <Wallet className="w-4 h-4 mr-3" />
            Billing
          </Button>
        </aside>

        <div className="md:col-span-3 space-y-6">
          <Card className="border-slate-100 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg">Personal Information</CardTitle>
              <CardDescription>Update your public profile and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="Student User" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" defaultValue="student@example.com" disabled className="bg-slate-50 text-slate-400" />
                </div>
              </div>
              <div className="space-y-2 pt-4">
                <Button className="bg-slate-900 text-white">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-100 shadow-sm border-red-50">
            <CardHeader>
              <CardTitle className="text-lg text-red-600">Danger Zone</CardTitle>
              <CardDescription>Permanently delete your account and all associated data.</CardDescription>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <Button variant="destructive" className="bg-red-50 text-red-600 hover:bg-red-100 border-none">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
