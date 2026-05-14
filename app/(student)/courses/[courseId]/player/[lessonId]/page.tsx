import { getLessonContent } from '@/lib/actions/player'
import { Separator } from '@/components/ui/separator'
import { PlayCircle, FileText, Download } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import CompleteButton from './_components/complete-button'

export default async function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>
}) {
  const { courseId, lessonId } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  const { lesson, error } = await getLessonContent(lessonId)

  if (error || !lesson || !user) {
    return <div className="p-8 text-red-500">Error: {error || 'Lesson or user not found'}</div>
  }

  // Check if this lesson is completed by the user
  const isCompleted = lesson.progress.some(p => p.userId === user.id && p.completed)

  return (
    <div className="max-w-4xl mx-auto py-8 px-8 space-y-8">
      {/* Video Player Placeholder */}
      <div className="aspect-video bg-slate-900 rounded-2xl flex flex-col items-center justify-center text-white shadow-2xl overflow-hidden group relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        <PlayCircle className="w-20 h-20 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer relative z-10" />
        <div className="absolute bottom-8 left-8 relative z-10">
          <h2 className="text-2xl font-bold">{lesson.title}</h2>
          <p className="text-slate-300 text-sm mt-1">Lesson {lesson.order} • {lesson.duration || 5} minutes</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {lesson.title}
          </h1>
          <div className="flex items-center gap-3">
            <CompleteButton 
              courseId={courseId} 
              lessonId={lessonId} 
              userId={user.id}
              initialCompleted={isCompleted}
            />
          </div>
        </div>
        
        <Separator className="bg-slate-100" />

        <div className="prose prose-slate max-w-none">
          <p className="text-slate-600 leading-relaxed text-lg">
            {lesson.content || 'In this lesson, we will explore the foundational concepts of AI and how it is revolutionizing the business landscape. We will cover the history, current trends, and future possibilities of AI integration in corporate workflows.'}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
              <div className="flex items-center gap-2 text-indigo-600">
                <FileText className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Key Takeaways</span>
              </div>
              <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">
                <li>Understanding AI fundamentals</li>
                <li>Identifying business use cases</li>
                <li>Strategic integration frameworks</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
              <div className="flex items-center gap-2 text-indigo-600">
                <Download className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Downloads</span>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-slate-900 font-medium flex items-center justify-between p-2 bg-white rounded border border-slate-100">
                  <span>Lesson_Notes.pdf</span>
                  <span className="text-[10px] text-slate-400">1.2 MB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
