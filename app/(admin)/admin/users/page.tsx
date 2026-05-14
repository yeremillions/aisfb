import { getUsers } from '@/lib/actions/admin'
import { getCourses } from '@/lib/actions/courses'
import { getCohorts } from '@/lib/actions/cohorts'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Search, UserPlus, Filter, GraduationCap, Users } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import EnrollmentForm from './_components/enrollment-form'

export default async function UsersPage() {
  const [
    { users, error: userError },
    { courses, error: courseError },
    { cohorts, error: cohortError }
  ] = await Promise.all([
    getUsers(),
    getCourses(),
    getCohorts()
  ])

  if (userError || courseError || cohortError) {
    return <div className="p-8 text-red-500">Error: {userError || courseError || cohortError}</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500">Manage student roles, permissions, and enrollment access.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <Card className="border-slate-200 shadow-sm bg-white overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search by name or email..." 
              className="pl-10 bg-white border-slate-200"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-white">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <div className="h-4 w-px bg-slate-200 mx-1" />
            <span className="text-xs font-medium text-slate-500">{users?.length || 0} Total Users</span>
          </div>
        </div>
        
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="w-[300px]">User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Enrollments</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users?.map((user) => (
              <TableRow key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-9 h-9 border-slate-100">
                      <AvatarFallback className="bg-indigo-50 text-indigo-700 font-bold text-xs">
                        {user.name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{user.name || 'Unnamed User'}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`
                    capitalize text-[10px] font-bold tracking-wider px-2 py-0
                    ${user.role === 'ADMIN' ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 
                      user.role === 'INSTRUCTOR' ? 'border-blue-200 bg-blue-50 text-blue-700' :
                      'border-slate-200 bg-slate-50 text-slate-600'}
                  `}>
                    {user.role.toLowerCase()}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600">{user.enrollments.length}</span>
                    <div className="h-1 w-12 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-300 w-1/3" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-slate-500">
                  {new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Dialog>
                      <DialogTrigger
                        render={
                          <Button variant="outline" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-wider">
                            <GraduationCap className="w-3 h-3 mr-1.5" />
                            Enroll
                          </Button>
                        }
                      />
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Enroll Student</DialogTitle>
                          <DialogDescription>
                            Assign this user to a course and cohort.
                          </DialogDescription>
                        </DialogHeader>
                        <EnrollmentForm 
                          userId={user.id} 
                          userName={user.name || user.email}
                          courses={courses || []}
                          cohorts={cohorts || []}
                          onSuccess={() => {/* The action handles revalidation */}}
                        />
                      </DialogContent>
                    </Dialog>

                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View profile</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">Suspend user</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {users?.length === 0 && (
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900">No users found</h3>
            <p className="text-slate-500">Try adjusting your search or filter to find who you are looking for.</p>
          </div>
        )}
      </Card>
    </div>
  )
}

