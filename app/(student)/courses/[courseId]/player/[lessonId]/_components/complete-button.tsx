'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { updateLessonProgress } from '@/lib/actions/player'

interface CompleteButtonProps {
  courseId: string
  lessonId: string
  userId: string
  initialCompleted: boolean
}

export default function CompleteButton({ 
  courseId, 
  lessonId, 
  userId, 
  initialCompleted 
}: CompleteButtonProps) {
  const [completed, setCompleted] = useState(initialCompleted)
  const [loading, setLoading] = useState(false)

  async function handleToggle() {
    setLoading(true)
    const newStatus = !completed
    const result = await updateLessonProgress(userId, lessonId, newStatus)
    
    if (!result.error) {
      setCompleted(newStatus)
      // We could use revalidatePath in the action, but local state is faster for UX
    }
    setLoading(false)
  }

  return (
    <Button
      onClick={handleToggle}
      disabled={loading}
      variant={completed ? "outline" : "default"}
      className={`h-10 text-[11px] font-bold uppercase tracking-widest transition-all ${
        completed 
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100" 
          : "bg-slate-900 hover:bg-slate-800 text-white"
      }`}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin mr-2" />
      ) : (
        <CheckCircle2 className={`w-4 h-4 mr-2 ${completed ? "text-emerald-500" : "text-white/40"}`} />
      )}
      {completed ? "Completed" : "Mark as Complete"}
    </Button>
  )
}
