import { getCourseCurriculum } from '@/lib/actions/player'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Plus, 
  GripVertical, 
  PlayCircle, 
  FileText, 
  Edit, 
  Trash2, 
  ArrowLeft,
  Layout
} from 'lucide-react'
import Link from 'next/link'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import SectionForm from './_components/section-form'
import LessonForm from './_components/lesson-form'

export default async function CourseContentPage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const { course, error } = await getCourseCurriculum(courseId)

  if (error || !course) {
    return <div className="p-8 text-red-500">Error: {error || 'Course not found'}</div>
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-col gap-4">
        <Link 
          href="/admin/courses" 
          className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Courses
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">{course.title}</h1>
            <p className="text-slate-500 mt-1">Manage sections, lessons, and curriculum order.</p>
          </div>
          <Dialog>
            <DialogTrigger
              render={
                <Button className="bg-indigo-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Section
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Section</DialogTitle>
                <DialogDescription>Create a new module for this course.</DialogDescription>
              </DialogHeader>
              <SectionForm 
                courseId={course.id} 
                nextOrder={course.sections.length + 1}
                onSuccess={() => {/* Page revalidates */}}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-6">
        {course.sections.map((section, sIdx) => (
          <Card key={section.id} className="border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 flex flex-row items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-slate-300 cursor-grab" />
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section {sIdx + 1}</span>
                  <CardTitle className="text-base">{section.title}</CardTitle>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Dialog>
                  <DialogTrigger
                    render={
                      <Button variant="ghost" size="sm" className="h-8 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                        <Plus className="w-4 h-4 mr-1.5" />
                        Add Lesson
                      </Button>
                    }
                  />
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Lesson to {section.title}</DialogTitle>
                      <DialogDescription>Define the lesson details and content.</DialogDescription>
                    </DialogHeader>
                    <LessonForm 
                      sectionId={section.id} 
                      nextOrder={section.lessons.length + 1}
                      onSuccess={() => {/* Page revalidates */}}
                    />
                  </DialogContent>
                </Dialog>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-50">
                {section.lessons.map((lesson, lIdx) => (
                  <div key={lesson.id} className="flex items-center justify-between p-4 hover:bg-slate-50/30 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="text-[10px] font-bold text-slate-300 w-4">{lIdx + 1}</div>
                      <div className="p-2 rounded bg-white border border-slate-100 text-slate-400 group-hover:text-indigo-500 group-hover:border-indigo-100 transition-all">
                        {lesson.videoUrl ? <PlayCircle className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-700">{lesson.title}</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-tight">{lesson.duration || 5} min</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-slate-400 hover:text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
                {section.lessons.length === 0 && (
                  <div className="p-8 text-center text-sm text-slate-400 italic">
                    No lessons in this section yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {course.sections.length === 0 && (
          <div className="p-20 text-center border-2 border-dashed border-slate-100 rounded-2xl">
            <Layout className="w-12 h-12 text-slate-100 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">Curriculum is empty</h3>
            <p className="text-slate-500">Start by adding your first section to organize your lessons.</p>
          </div>
        )}
      </div>
    </div>
  )
}
