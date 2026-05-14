import { getCourses, getCourseBySlug } from '@/lib/actions/courses'
import { prisma } from '@/lib/prisma'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { 
  ArrowLeft, 
  Settings, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck,
  Save
} from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { updateCourseSettings } from '@/lib/actions/courses'

export default async function CourseSettingsPage({
  params
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  
  // Actually courseId in the URL might be the ID or Slug.
  // The action uses slug usually. Let's find the course.
  const course = await prisma.course.findFirst({
    where: { 
      OR: [
        { id: courseId },
        { slug: courseId }
      ]
    }
  })

  if (!course) {
    redirect('/admin/courses')
  }

  const { courses } = await getCourses()
  const otherCourses = courses?.filter(c => c.id !== course.id) || []

  async function handleUpdate(formData: FormData) {
    'use server'
    
    const isFlagship = formData.get('isFlagship') === 'on'
    const upsells = formData.getAll('upsells') as string[]
    const downsells = formData.getAll('downsells') as string[]

    await updateCourseSettings(course.id, {
      isFlagship,
      upsellIds: upsells,
      downsellIds: downsells
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin/courses">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Program Settings</h1>
            <p className="text-sm text-slate-500">{course.title}</p>
          </div>
        </div>
      </div>

      <form action={handleUpdate} className="space-y-8">
        <Card className="p-8 border-slate-200 shadow-sm space-y-8">
          <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-50 border border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                <Label className="text-lg font-bold">Flagship Status</Label>
              </div>
              <p className="text-sm text-slate-500">Designate this as the primary program for the main landing page.</p>
            </div>
            <Switch name="isFlagship" defaultChecked={course.isFlagship} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Upsells */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-slate-900">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Upsell Strategy</h3>
              </div>
              <div className="space-y-3">
                {otherCourses.map((c) => (
                  <label key={c.id} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 transition-colors cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="upsells" 
                      value={c.id} 
                      defaultChecked={course.upsellIds.includes(c.id)}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">{c.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono tracking-tighter">/{c.slug}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Downsells */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-slate-900">
                <TrendingDown className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold uppercase tracking-widest text-xs">Downsell Strategy</h3>
              </div>
              <div className="space-y-3">
                {otherCourses.map((c) => (
                  <label key={c.id} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 transition-colors cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="downsells" 
                      value={c.id} 
                      defaultChecked={course.downsellIds.includes(c.id)}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
                    />
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">{c.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono tracking-tighter">/{c.slug}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex justify-end">
            <Button type="submit" className="bg-p900 hover:bg-p800 text-white font-bold px-8 h-12 rounded-xl">
              <Save className="w-4 h-4 mr-2" />
              Save Strategic Settings
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
