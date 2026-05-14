import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  CreditCard,
  Plus,
  ArrowUpRight,
  MoreHorizontal,
  ChevronRight,
  Download,
  Filter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const kpis = [
  { name: 'Total Revenue', value: '₦4.2M', change: '+12.5%', icon: CreditCard, color: 'bg-indigo-500/10 text-indigo-600', trend: 'up' },
  { name: 'New Enrollments', value: '156', change: '+18.2%', icon: Users, color: 'bg-blue-500/10 text-blue-600', trend: 'up' },
  { name: 'Active Courses', value: '24', change: '+2', icon: BookOpen, color: 'bg-emerald-500/10 text-emerald-600', trend: 'up' },
  { name: 'Completion Rate', value: '78%', change: '+4.1%', icon: TrendingUp, color: 'bg-amber-500/10 text-amber-600', trend: 'up' },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground leading-none">Operations Hub</h1>
          <p className="text-muted-foreground mt-3 text-lg">Monitor growth, managing learning batches, and orchestrate curriculum.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" size="lg" className="rounded-full bg-background border-border h-12 px-6 font-bold text-sm">
            <Download className="w-4 h-4 mr-2" />
            Report
          </Button>
          <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white h-12 px-8 font-bold text-sm shadow-premium">
            <Plus className="w-4 h-4 mr-2" />
            New Cohort
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.name} className="group p-8 rounded-[2rem] bg-card border border-border/40 shadow-sm hover:shadow-glow transition-all duration-500">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${kpi.color} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                  <kpi.icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-widest border border-emerald-100">
                   <ArrowUpRight className="w-3 h-3" />
                   {kpi.change}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-1">Metric</p>
                <p className="text-3xl font-bold text-foreground leading-none">{kpi.value}</p>
                <p className="text-sm font-semibold text-muted-foreground mt-2">{kpi.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Enrollments Table */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-xl font-bold text-foreground">Recent Enrollments</h3>
              <div className="flex items-center gap-3">
                 <Button variant="ghost" size="sm" className="text-xs font-bold text-muted-foreground">
                    <Filter className="w-3 h-3 mr-2" />
                    Filter
                 </Button>
                 <Link href="/admin/users" className="text-xs font-bold text-primary uppercase tracking-widest hover:underline flex items-center">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                 </Link>
              </div>
           </div>
           
           <div className="rounded-[2.5rem] bg-card border border-border/40 shadow-premium overflow-hidden">
              <div className="divide-y divide-border/20">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="group flex items-center justify-between p-8 hover:bg-secondary/30 transition-all duration-300">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 font-bold">
                         JD
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">Student Name {i}</h4>
                        <div className="flex items-center gap-4 mt-1">
                           <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">student{i}@example.com</span>
                           <span className="text-[10px] font-bold text-primary/60 uppercase tracking-widest flex items-center gap-1">
                             AI Foundation L1
                           </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-bold text-foreground">₦750,000</p>
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter mt-1">Confirmed</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-8 bg-secondary/20 text-center border-t border-border/20">
                 <button className="text-xs font-bold text-primary hover:text-primary/80 uppercase tracking-[0.3em] transition-colors">
                    Export Admission Registry
                 </button>
              </div>
           </div>
        </div>

        {/* Quick Actions / System Health */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-foreground px-2">System Performance</h3>
          <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white space-y-8 relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[80px] -z-0" />
             
             <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-6">Server Load</p>
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">Database</span>
                      <span className="text-emerald-400">99.9% Uptime</span>
                   </div>
                   <div className="w-full bg-white/5 rounded-full h-1.5">
                      <div className="bg-emerald-500 h-1.5 rounded-full w-[99%]" />
                   </div>
                </div>
                <div className="space-y-4 mt-8">
                   <div className="flex justify-between items-center text-xs">
                      <span className="font-bold">Auth Engine</span>
                      <span className="text-emerald-400">Normal</span>
                   </div>
                   <div className="w-full bg-white/5 rounded-full h-1.5">
                      <div className="bg-indigo-500 h-1.5 rounded-full w-[45%]" />
                   </div>
                </div>
             </div>

             <div className="pt-8 border-t border-white/5">
                <p className="text-xs font-bold mb-4">Core Infrastructure</p>
                <div className="flex flex-wrap gap-2">
                   <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-slate-400">Supabase</span>
                   <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-slate-400">Prisma</span>
                   <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-slate-400">Sanity</span>
                   <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-slate-400">Resend</span>
                </div>
             </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-secondary/50 border border-border/40">
             <h4 className="font-bold text-sm mb-4">Platform Updates</h4>
             <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-background border border-border/20">
                   <p className="text-[10px] font-bold text-primary mb-1">NEW FEATURE</p>
                   <p className="text-xs font-bold text-foreground">Automated Certificate Minting</p>
                </div>
                <div className="p-4 rounded-2xl bg-background border border-border/20">
                   <p className="text-[10px] font-bold text-slate-400 mb-1">UPDATE</p>
                   <p className="text-xs font-bold text-foreground">Prisma 7 Postgres Adapter</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
