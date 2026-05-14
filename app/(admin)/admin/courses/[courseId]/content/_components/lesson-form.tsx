'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createLesson } from '@/lib/actions/content'
import { Loader2 } from 'lucide-react'

interface LessonFormProps {
  sectionId: string
  nextOrder: number
  onSuccess: () => void
}

export default function LessonForm({ sectionId, nextOrder, onSuccess }: LessonFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    
    const data = {
      title: formData.get('title') as string,
      slug: formData.get('slug') as string,
      order: nextOrder,
      videoUrl: formData.get('videoUrl') as string,
      content: formData.get('content') as string,
      duration: parseInt(formData.get('duration') as string) || 0
    }

    const result = await createLesson(sectionId, data)
    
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
        <Label htmlFor="title">Lesson Title</Label>
        <Input id="title" name="title" placeholder="e.g. History of AI" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="slug">Slug</Label>
        <Input id="slug" name="slug" placeholder="history-of-ai" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="duration">Duration (minutes)</Label>
        <Input id="duration" name="duration" type="number" defaultValue={5} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="videoUrl">Video URL (optional)</Label>
        <Input id="videoUrl" name="videoUrl" placeholder="https://..." />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="content">Lesson Content (Markdown)</Label>
        <Textarea id="content" name="content" placeholder="Content for this lesson..." className="min-h-[100px]" />
      </div>
      <div className="pt-4 flex justify-end">
        <Button type="submit" disabled={loading} className="bg-indigo-600 text-white w-full">
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Create Lesson
        </Button>
      </div>
    </form>
  )
}
