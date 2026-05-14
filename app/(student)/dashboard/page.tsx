import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, CheckCircle2, Clock, Zap, ArrowRight, Sparkles, TrendingUp, Calendar } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function StudentDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch enrollments to get the latest course
  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: true
    },
    orderBy: { updatedAt: 'desc' }
  })

  const stats = [
    { name: 'Active Courses', value: enrollments.length.toString(), icon: BookOpen, color: 'bg-primary/10 text-primary', label: 'In Progress' },
    { name: 'Completed', value: '0', icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-700', label: 'Certificates' },
    { name: 'Hours Learned', value: '0', icon: Clock, color: 'bg-amber-100 text-amber-700', label: 'Time Spent' },
    { name: 'Next Session', value: 'Today', icon: Zap, color: 'bg-indigo-100 text-indigo-700', label: 'Live Cohort' },
  ]

  const currentEnrollment = enrollments[0]

  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3 h-3" />
            Learning Portfolio
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground leading-none">Student Dashboard</h1>
          <p className="text-muted-foreground mt-3 text-lg">Orchestrate your AI transformation journey.</p>
        </div>
        <Button asChild className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-bold h-12 shadow-premium">
           <Link href="/courses">
              Explore Catalog
              <ArrowRight className="w-4 h-4 ml-2" />
           </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="group p-8 rounded-[2rem] bg-card border border-border/40 shadow-sm hover:shadow-glow transition-all duration-500">
            <div className="flex flex-col gap-6">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                   <p className="text-3xl font-bold text-foreground leading-none">{stat.value}</p>
                   {stat.name === 'Active Courses' && <span className="text-xs font-bold text-primary">+1 this week</span>}
                </div>
                <p className="text-sm font-semibold text-muted-foreground mt-2">{stat.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Weekly Progression - Notion Inspired */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xl font-bold text-foreground">Recent Intelligence</h3>
            <Link href="/dashboard/courses" className="text-xs font-bold text-primary uppercase tracking-widest hover:underline">View All</Link>
          </div>
          
          <div className="rounded-[2.5rem] bg-card border border-border/40 shadow-premium overflow-hidden">
             {enrollments.length === 0 ? (
                <div className="py-24 text-center">
                   <TrendingUp className="w-12 h-12 text-muted-foreground/10 mx-auto mb-4" />
                   <p className="text-muted-foreground font-medium">No activity recorded yet.</p>
                   <p className="text-xs text-muted-foreground/60 mt-1 uppercase tracking-widest">Enroll to start tracking your growth</p>
                </div>
             ) : (
                <div className="divide-y divide-border/20">
                  {enrollments.slice(0, 3).map((enrollment) => (
                    <div key={enrollment.id} className="group flex items-center justify-between p-8 hover:bg-secondary/30 transition-all duration-300">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                           <BookOpen className="w-7 h-7" />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">{enrollment.course.title}</h4>
                          <div className="flex items-center gap-4 mt-1">
                             <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-2 py-0.5 bg-secondary rounded">{enrollment.status}</span>
                             <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest flex items-center gap-1">
                               <Calendar className="w-3 h-3" />
                               Updated 2h ago
                             </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/10 hover:text-primary">
                         <ArrowRight className="w-5 h-5" />
                      </Button>
                    </div>
                  ))}
                </div>
             )}
          </div>
        </div>

        {/* Focus Card */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-foreground px-2">Next Milestone</h3>
          {currentEnrollment ? (
            <div className="group rounded-[2.5rem] bg-slate-900 overflow-hidden shadow-2xl relative">
              <div className="aspect-[4/3] relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10" />
                {/* Decorative Pattern or Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl -z-0" />
                
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest mb-4">
                    Active Program
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight leading-tight">{currentEnrollment.course.title}</h3>
                </div>
              </div>
              
              <div className="p-8 space-y-8 bg-slate-900 relative z-20">
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                    <span className="text-white/60">Module Progress</span>
                    <span className="text-white">0%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full w-[2%] glow" />
                  </div>
                </div>

                <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 text-sm font-bold shadow-xl transition-all hover:scale-[1.02] active:scale-95">
                  <Link href={`/courses/${currentEnrollment.course.id}/player`}>
                    Continue Learning
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="rounded-[2.5rem] bg-secondary/30 border border-border/40 p-10 text-center flex flex-col items-center justify-center min-h-[400px]">
               <div className="w-16 h-16 bg-background rounded-2xl shadow-sm flex items-center justify-center border border-border/60 mb-6">
                 <Zap className="w-8 h-8 text-primary/40" />
               </div>
               <h3 className="font-bold text-xl text-foreground mb-3">Begin Your Path</h3>
               <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                 You are not currently enrolled in a transformation path. Start with Level 1 Foundation.
               </p>
               <Button asChild className="rounded-full px-10 h-12 bg-primary font-bold">
                  <Link href="/courses">Browse Levels</Link>
               </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
