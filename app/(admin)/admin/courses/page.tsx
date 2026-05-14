import { getCourses } from '@/lib/actions/courses'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, BookOpen, Settings, Layout, Globe, Lock } from 'lucide-react'
import Link from 'next/link'

export default async function CoursesPage() {
  const { courses, error } = await getCourses()

  if (error) {
    return <div className="p-8 text-red-500">Error: {error}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Course Management</h1>
          <p className="text-sm text-slate-500">Create, edit, and publish your learning curriculum.</p>
        </div>
        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Link href="/admin/courses/new">
            <Plus className="w-4 h-4 mr-2" />
            New Course
          </Link>
        </Button>
      </div>

      <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[400px]">Course Detail</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Enrollments</TableHead>
              <TableHead>Cohorts</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses?.map((course) => (
              <TableRow key={course.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                      <Layout className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-bold text-slate-900">{course.title}</div>
                        {course.isFlagship && (
                          <Badge className="bg-amber-50 text-amber-700 border-amber-200 text-[9px] uppercase tracking-wider px-2 py-0">
                            Flagship
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 font-mono tracking-tighter">/{course.slug}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {course.published ? (
                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 flex items-center w-fit gap-1 text-[10px] uppercase tracking-wider">
                      <Globe className="w-3 h-3" />
                      Published
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 flex items-center w-fit gap-1 text-[10px] uppercase tracking-wider">
                      <Lock className="w-3 h-3" />
                      Draft
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-sm font-medium text-slate-600">
                  {course._count.enrollments}
                </TableCell>
                <TableCell className="text-sm font-medium text-slate-600">
                  {course._count.cohorts}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" className="text-slate-500" asChild>
                      <Link href={`/admin/courses/${course.id}/settings`}>
                        <Settings className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="h-8 text-xs font-semibold">
                      Edit Content
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {courses?.length === 0 && (
          <div className="p-16 text-center">
            <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">No courses yet</h3>
            <p className="text-slate-500 mb-6">Start by creating your first course in the curriculum.</p>
            <Button asChild className="bg-indigo-600 text-white">
              <Link href="/admin/courses/new">
                Create First Course
              </Link>
            </Button>
          </div>
        )}
      </Card>
    </div>
  )
}
