'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { enrollUser } from '@/lib/actions/enrollments'
import { Loader2 } from 'lucide-react'

interface EnrollmentFormProps {
  userId: string
  userName: string
  courses: { id: string; title: string }[]
  cohorts: { id: string; name: string; courseId: string }[]
  onSuccess: () => void
}

export default function EnrollmentForm({ userId, userName, courses, cohorts, onSuccess }: EnrollmentFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)

  const filteredCohorts = cohorts.filter(c => c.courseId === selectedCourseId)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    
    // Ensure the userId is in the formData
    formData.append('userId', userId)
    
    const result = await enrollUser(formData)
    
    if (result.error) {
      setError(result.error)
      setLoading(false)
    } else {
      onSuccess()
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4 py-4">
      <div className="text-sm font-medium text-slate-500 mb-4">
        Enrolling: <span className="text-slate-900 font-bold">{userName}</span>
      </div>

      {error && (
        <div className="p-3 text-sm font-medium text-red-500 bg-red-50 rounded-md border border-red-100">
          {error}
        </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor="courseId">Select Course</Label>
        <Select 
          name="courseId" 
          required 
          onValueChange={(value) => setSelectedCourseId(value as string)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Choose a course" />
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

      <div className="grid gap-2">
        <Label htmlFor="cohortId">Select Cohort (Optional)</Label>
        <Select name="cohortId">
          <SelectTrigger disabled={!selectedCourseId}>
            <SelectValue placeholder={selectedCourseId ? "Choose a cohort" : "Select a course first"} />
          </SelectTrigger>
          <SelectContent>
            {filteredCohorts.map((cohort) => (
              <SelectItem key={cohort.id} value={cohort.id}>
                {cohort.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="pt-4 flex justify-end gap-3">
        <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white w-full">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Enroll Student
        </Button>
      </div>
    </form>
  )
}
