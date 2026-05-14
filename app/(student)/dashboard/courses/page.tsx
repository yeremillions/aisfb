import { prisma } from '@/lib/prisma'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, ArrowRight, PlayCircle } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function MyCoursesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          sections: {
            include: {
              lessons: true
            }
          }
        }
      }
    }
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Courses</h1>
        <p className="text-slate-500 mt-2">Access all the programs you are currently enrolled in.</p>
      </div>

      {enrollments.length === 0 ? (
        <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50">
          <CardContent className="py-20 text-center">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">No active enrollments</h3>
            <p className="text-slate-500 max-w-sm mx-auto mt-2">
              You haven't enrolled in any courses yet. Explore our curriculum to get started.
            </p>
            <Button asChild className="mt-8 bg-slate-900 text-white px-8">
              <Link href="/courses">Browse Courses</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enrollment) => (
            <Card key={enrollment.id} className="border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
              <div className="aspect-video bg-slate-100 relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                 <div className="absolute bottom-3 left-3">
                   <span className="text-[10px] font-bold text-white bg-slate-900/50 backdrop-blur-sm px-2 py-0.5 rounded uppercase tracking-wider">
                     {enrollment.status}
                   </span>
                 </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg leading-tight">{enrollment.course.title}</CardTitle>
                <CardDescription className="line-clamp-1">{enrollment.course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-500">Curriculum Progress</span>
                    <span className="text-slate-900">0%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-slate-900 h-1.5 rounded-full w-0" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t border-slate-50">
                <Button asChild className="w-full bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 hover:text-indigo-600 font-bold transition-all h-10">
                  <Link href={`/courses/${enrollment.course.id}/player`}>
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Enter Course
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
