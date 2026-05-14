import Link from 'next/link'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Users2,
  CreditCard,
  Settings, 
  LogOut,
  ShieldCheck,
  Sparkles,
  Command,
  Bell
} from 'lucide-react'
import { signOut } from '@/lib/actions/auth'

const adminNavItems = [
  { name: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Courses', href: '/admin/courses', icon: BookOpen },
  { name: 'Cohorts', href: '/admin/cohorts', icon: Users2 },
  { name: 'Payments', href: '/admin/payments', icon: CreditCard },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Premium Admin Sidebar */}
      <aside className="w-72 border-r border-border/40 flex flex-col fixed inset-y-0 bg-slate-950 text-slate-400 z-50">
        <div className="p-10">
          <Link href="/admin/dashboard" className="flex items-center gap-3 font-bold text-2xl tracking-tighter text-white">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-premium shadow-primary/20">
               <ShieldCheck className="w-6 h-6" />
            </div>
            <span>Admin</span>
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <div className="px-4 mb-4">
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Management</p>
          </div>
          {adminNavItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-2xl hover:bg-white/5 hover:text-white transition-all duration-300"
            >
              <item.icon className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <form action={signOut}>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-sm font-bold rounded-2xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-300">
              <LogOut className="w-5 h-5 opacity-40 group-hover:opacity-100" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="flex-1 ml-72 min-h-screen relative">
        <header className="h-20 border-b border-border/40 flex items-center justify-between px-10 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
          <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground border border-border/40">
                <Command className="w-4 h-4" />
             </div>
             <div className="text-sm font-bold text-muted-foreground">
                <span className="opacity-50">Admin /</span> <span className="text-foreground text-primary">Core Operations</span>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all">
               <Bell className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/50 border border-border/40">
               <div className="text-right mr-1">
                 <p className="text-[10px] font-bold text-foreground leading-none">Admin User</p>
                 <p className="text-[8px] font-bold text-primary uppercase tracking-tighter mt-1">Super Admin</p>
               </div>
               <div className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
                  AD
               </div>
            </div>
          </div>
        </header>

        <div className="p-12 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
