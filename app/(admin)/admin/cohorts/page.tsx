import { getCohorts } from '@/lib/actions/cohorts'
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
import { Users2, Calendar as CalendarIcon, MoreHorizontal, Plus } from 'lucide-react'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import CohortForm from './_components/cohort-form'

export default async function CohortsPage() {
  const [{ cohorts, error: cohortError }, { courses, error: courseError }] = await Promise.all([
    getCohorts(),
    getCourses()
  ])

  if (cohortError || courseError) {
    return <div className="p-8 text-red-500">Error: {cohortError || courseError}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cohort Management</h1>
          <p className="text-sm text-slate-500">Group students into batches and manage their learning schedule.</p>
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                New Cohort
              </Button>
            }
          />
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Cohort</DialogTitle>
              <DialogDescription>
                Define a new student batch and link it to a specific course.
              </DialogDescription>
            </DialogHeader>
            <CohortForm courses={courses || []} />
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[300px]">Cohort Name</TableHead>
              <TableHead>Linked Course</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cohorts?.map((cohort) => (
              <TableRow key={cohort.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell className="font-semibold text-slate-900">
                  {cohort.name}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-slate-50 text-slate-600 border-slate-200">
                    {cohort.course.title}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users2 className="w-4 h-4 text-slate-400" />
                    {cohort._count.enrollments}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <CalendarIcon className="w-3 h-3" />
                      {cohort.startDate ? new Date(cohort.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A'}
                    </div>
                    <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-400 h-full w-1/4" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4 text-slate-400" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {cohorts?.length === 0 && (
          <div className="p-16 text-center">
            <Users2 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">No cohorts found</h3>
            <p className="text-slate-500">Group your students into batches to manage their progress together.</p>
          </div>
        )}
      </Card>
    </div>
  )
}
