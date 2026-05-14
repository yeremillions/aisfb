import { getCourseCurriculum } from '@/lib/actions/player'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, PlayCircle, Lock, ArrowLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export default async function PlayerLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { course, error } = await getCourseCurriculum(courseId)

  if (error || !course || !user) {
    return <div className="p-8 text-red-500">Error: {error || 'Course or user not found'}</div>
  }

  // Calculate Progress
  const allLessons = course.sections.flatMap(s => s.lessons)
  const totalLessons = allLessons.length
  const completedLessons = allLessons.filter(l => 
    l.progress.some(p => p.userId === user.id && p.completed)
  ).length
  const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Curriculum Sidebar */}
      <aside className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/50">
        <div className="p-6 border-b border-slate-100 bg-white">
          <Link 
            href="/dashboard" 
            className="flex items-center text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors mb-4"
          >
            <ArrowLeft className="w-3 h-3 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-sm font-bold text-slate-900 line-clamp-2 leading-tight">
            {course.title}
          </h1>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tight">
              <span>Course Progress</span>
              <span>{progressPercentage}%</span>
            </div>
            <Progress value={progressPercentage} className="h-1 bg-slate-200" />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4">
            <Accordion type="multiple" defaultValue={course.sections.map(s => s.id)} className="space-y-4">
              {course.sections.map((section, idx) => (
                <AccordionItem key={section.id} value={section.id} className="border-none">
                  <AccordionTrigger className="hover:no-underline py-2 group">
                    <div className="flex flex-col items-start text-left">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                        Section {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {section.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 pb-0">
                    <div className="space-y-1">
                      {section.lessons.map((lesson) => {
                        const isLessonCompleted = lesson.progress.some(p => p.userId === user.id && p.completed)
                        
                        return (
                          <Link
                            key={lesson.id}
                            href={`/courses/${course.id}/player/${lesson.id}`}
                            className="flex items-center gap-3 p-2 rounded-md hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100 transition-all group"
                          >
                            <div className="flex-shrink-0">
                              {isLessonCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              ) : (
                                <PlayCircle className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-medium truncate ${isLessonCompleted ? 'text-slate-400 line-through' : 'text-slate-600 group-hover:text-slate-900'}`}>
                                {lesson.title}
                              </p>
                              <span className="text-[10px] text-slate-400">{lesson.duration || 5} min</span>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollArea>
      </aside>

      {/* Main Player Area */}
      <main className="flex-1 flex flex-col bg-white">
        <header className="h-14 border-b border-slate-50 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Course Player</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-900 font-bold">{course.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-wider">
              Resources
            </Button>
            <Button size="sm" className="h-8 text-[10px] font-bold uppercase tracking-wider bg-slate-900">
              Next Lesson
            </Button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
