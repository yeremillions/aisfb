import Link from 'next/link'
import { 
  LayoutDashboard, 
  BookOpen, 
  Award, 
  Settings, 
  LogOut,
  UserCircle,
  Sparkles,
  Command
} from 'lucide-react'
import { signOut } from '@/lib/actions/auth'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Courses', href: '/dashboard/courses', icon: BookOpen },
  { name: 'Certificates', href: '/dashboard/certificates', icon: Award },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Premium Sidebar */}
      <aside className="w-72 border-r border-border/40 flex flex-col fixed inset-y-0 bg-card/50 backdrop-blur-xl z-50">
        <div className="p-10">
          <Link href="/dashboard" className="flex items-center gap-3 font-bold text-2xl tracking-tighter text-foreground">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-premium glow">
               <Sparkles className="w-6 h-6" />
            </div>
            <span>AI Skills™</span>
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <div className="px-4 mb-4">
             <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.3em]">Learning Suite</p>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group flex items-center gap-3 px-4 py-3 text-sm font-bold text-muted-foreground rounded-2xl hover:bg-primary/5 hover:text-primary transition-all duration-300"
            >
              <item.icon className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Upgrade Card or Status */}
        <div className="px-6 mb-6">
           <div className="p-6 rounded-[2rem] bg-secondary/50 border border-border/40">
              <p className="text-xs font-bold text-foreground mb-2">Mastery Progress</p>
              <div className="w-full bg-background rounded-full h-1.5 mb-3">
                 <div className="bg-primary h-1.5 rounded-full w-[12%]" />
              </div>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">Level 1: 2/14 Lessons</p>
           </div>
        </div>

        <div className="p-6 border-t border-border/40">
          <form action={signOut}>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-sm font-bold text-muted-foreground rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all duration-300">
              <LogOut className="w-5 h-5 opacity-60 group-hover:opacity-100" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-72 min-h-screen relative">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />
        
        <header className="h-20 border-b border-border/40 flex items-center justify-between px-10 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
          <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground border border-border/40">
                <Command className="w-4 h-4" />
             </div>
             <div className="text-sm font-bold text-muted-foreground">
                <span className="opacity-50">Portal /</span> <span className="text-foreground">Dashboard</span>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/50 border border-border/40">
               <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                  JD
               </div>
               <span className="text-xs font-bold text-foreground">John Doe</span>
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
