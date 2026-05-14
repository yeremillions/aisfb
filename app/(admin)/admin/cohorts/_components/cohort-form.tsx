'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { createCohort } from '@/lib/actions/cohorts'
import { Loader2 } from 'lucide-react'

interface CohortFormProps {
  courses: { id: string; title: string }[]
}

export default function CohortForm({ courses }: CohortFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    const result = await createCohort(formData)
    
    if (result.error) {
      setError(result.error)
      setLoading(false)
    } else {
      window.location.reload() // Simple refresh for now
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4 py-4">
      {error && (
        <div className="p-3 text-sm font-medium text-red-500 bg-red-50 rounded-md border border-red-100">
          {error}
        </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor="name">Cohort Name</Label>
        <Input id="name" name="name" placeholder="e.g. May 2026 Batch" required />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="courseId">Linked Course</Label>
        <Select name="courseId" required>
          <SelectTrigger>
            <SelectValue placeholder="Select a course" />
          </SelectTrigger>
          <SelectContent>
            {courses.map((course) => (
              <SelectItem key={course.id} value={course.id}>
                {course.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="startDate">Start Date</Label>
          <Input id="startDate" name="startDate" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endDate">End Date</Label>
          <Input id="endDate" name="endDate" type="date" />
        </div>
      </div>

      <div className="pt-4 flex justify-end gap-3">
        <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Create Cohort
        </Button>
      </div>
    </form>
  )
}
