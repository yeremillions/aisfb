'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createCourse } from '@/lib/actions/courses'
import { Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NewCoursePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setError(null)
    const result = await createCourse(formData)
    
    if (result.error) {
      setError(result.error)
      setLoading(false)
    } else {
      router.push('/admin/courses')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/admin/courses" className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to courses
      </Link>
      
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create New Course</h1>
        <p className="text-sm text-slate-500">Define the core metadata for your new learning experience.</p>
      </div>

      <Card className="border-slate-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-lg">Basic Information</CardTitle>
          <CardDescription>This information will be displayed on the course landing page.</CardDescription>
        </CardHeader>
        <form action={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 text-sm font-medium text-red-500 bg-red-50 rounded-md border border-red-100">
                {error}
              </div>
            )}
            
            <div className="grid gap-2">
              <Label htmlFor="title">Course Title</Label>
              <Input 
                id="title" 
                name="title" 
                placeholder="e.g. AI Skills for Business Mastery" 
                required 
                className="bg-white"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="slug">URL Slug</Label>
              <div className="flex items-center">
                <span className="bg-slate-50 border border-r-0 border-slate-200 rounded-l-md px-3 py-2 text-sm text-slate-500">
                  /courses/
                </span>
                <Input 
                  id="slug" 
                  name="slug" 
                  placeholder="ai-business-mastery" 
                  required 
                  className="rounded-l-none bg-white"
                />
              </div>
              <p className="text-[10px] text-slate-400">Must be unique and URL-friendly (lowercase, hyphens).</p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Short Description</Label>
              <Textarea 
                id="description" 
                name="description" 
                placeholder="A brief overview of what students will learn..." 
                className="min-h-[120px] bg-white"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-50 mt-4">
              <Button variant="outline" asChild disabled={loading}>
                <Link href="/admin/courses">Cancel</Link>
              </Button>
              <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Create Course
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
