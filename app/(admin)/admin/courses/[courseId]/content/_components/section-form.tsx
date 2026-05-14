'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createSection } from '@/lib/actions/content'
import { Loader2 } from 'lucide-react'

interface SectionFormProps {
  courseId: string
  nextOrder: number
  onSuccess: () => void
}

export default function SectionForm({ courseId, nextOrder, onSuccess }: SectionFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    const title = formData.get('title') as string
    const result = await createSection(courseId, title, nextOrder)
    
    if (result.error) {
      setError(result.error)
      setLoading(false)
    } else {
      onSuccess()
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
        <Label htmlFor="title">Section Title</Label>
        <Input id="title" name="title" placeholder="e.g. Introduction to AI" required />
      </div>
      <div className="pt-4 flex justify-end">
        <Button type="submit" disabled={loading} className="bg-indigo-600 text-white w-full">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Create Section
        </Button>
      </div>
    </form>
  )
}
