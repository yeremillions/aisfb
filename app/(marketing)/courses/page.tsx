import { getCourses } from '@/lib/actions/courses'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Star, ArrowRight, Layers, Sparkles, Clock, Globe, Zap, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export default async function PublicCoursesPage() {
  const { courses, error } = await getCourses()

  if (error) {
    return <div className="p-8 text-red-500 text-center">Error: {error}</div>
  }

  const publishedCourses = courses?.filter(c => c.published) || []

  return (
    <div className="min-h-screen bg-white selection:bg-p100/30">
      {/* Institutional Navigation */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 sticky top-0 bg-white/90 backdrop-blur-md z-[100] border-b border-slate-100">
        <Link href="/" className="flex items-center gap-3 font-bold text-2xl tracking-tighter text-slate-900 font-display">
          <div className="w-9 h-9 bg-p900 rounded-lg flex items-center justify-center text-white shadow-lg overflow-hidden">
            <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6">
              <rect x="2" y="2" width="11" height="11" rx="2" fill="var(--p100)"/>
              <rect x="15" y="2" width="11" height="11" rx="2" fill="var(--g200)"/>
              <rect x="2" y="15" width="11" height="11" rx="2" fill="rgba(255,255,255,0.2)"/>
              <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--p200)"/>
            </svg>
          </div>
          <span className="hidden sm:inline tracking-tight font-extrabold uppercase text-lg">AI Skills<span className="text-p400 italic">™</span></span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-p800 transition-colors">
            Portal
          </Link>
          <Button asChild className="rounded-full px-8 bg-p900 hover:bg-p800 text-white font-bold h-10 text-[13px] uppercase tracking-widest shadow-xl">
            <Link href="/register">Apply Now</Link>
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-24 lg:py-40">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <div className="space-y-8 max-w-2xl">
            <Badge className="bg-p50 text-p800 border-p100 px-4 py-1.5 uppercase tracking-widest">Mastery Curriculum</Badge>
            <h1 className="text-6xl lg:text-8xl font-black tracking-tight text-slate-900 leading-[0.9] font-display">
               Professional <br />
               <span className="text-gradient-premium">Learning Paths.</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed font-medium">
               Architected for high-impact professionals ready to move from technical literacy to agentic orchestration.
            </p>
          </div>
          
          <div className="flex items-center gap-3 text-[11px] font-bold text-p800 bg-p50 px-6 py-3 rounded-2xl border border-p100 uppercase tracking-widest">
            <Globe className="w-4 h-4" />
            <span>{publishedCourses.length} Specializations Active</span>
          </div>
        </div>

        {publishedCourses.length === 0 ? (
          <div className="py-40 text-center rounded-[3rem] bg-slate-50 border border-slate-100">
             <Layers className="w-16 h-16 text-slate-200 mx-auto mb-6" />
             <h2 className="text-2xl font-bold text-slate-900">Admissions Paused</h2>
             <p className="text-slate-500 mt-2 max-w-md mx-auto leading-relaxed font-medium">
               New cohorts for the AI Transformation Program are currently being architected. Sign up for the institutional waitlist.
             </p>
             <Button asChild className="mt-10 rounded-2xl px-12 h-16 bg-p900 font-bold shadow-xl">
                <Link href="/register">Join the Waitlist</Link>
             </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {publishedCourses.map((course) => (
              <div key={course.id} className="group flex flex-col bg-white overflow-visible transition-all duration-500">
                <div className="aspect-[4/5] bg-slate-50 rounded-[3rem] relative overflow-hidden mb-10 shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-700 border border-slate-100 group-hover:border-p200">
                  <div className="absolute inset-0 bg-gradient-to-t from-p900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-30 transition-opacity">
                    <ShieldCheck className="w-32 h-32 text-p800" />
                  </div>

                  <div className="absolute top-8 right-8">
                    <Badge className="bg-white text-p900 border-none font-bold text-[10px] uppercase tracking-[0.2em] px-5 py-2 rounded-full shadow-lg">
                      Lvl 0{course.id || 1}
                    </Badge>
                  </div>

                  <div className="absolute bottom-10 left-10 right-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                     <p className="text-white text-sm font-bold leading-relaxed line-clamp-3 uppercase tracking-widest">
                        {course.description ? course.description.substring(0, 100) : "Strategic mastery of agentic business systems."}...
                     </p>
                  </div>
                </div>

                <div className="space-y-6 flex-1 flex flex-col px-2">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 text-g200 fill-g200" />
                    ))}
                    <span className="text-[10px] font-bold text-slate-300 ml-3 uppercase tracking-[0.3em]">Verified Excellence</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold tracking-tight text-slate-900 group-hover:text-p600 transition-colors duration-500 font-display">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-8 pt-2">
                    <div className="flex items-center gap-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <Clock className="w-4 h-4 text-p400" />
                       12 Modules
                    </div>
                    <div className="flex items-center gap-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <Zap className="w-4 h-4 text-g400" />
                       Intensive
                    </div>
                  </div>

                  <div className="pt-10 mt-auto">
                    <Button asChild className="w-full bg-slate-50 hover:bg-p900 text-slate-900 hover:text-white rounded-2xl h-16 text-[13px] font-bold transition-all duration-500 border border-slate-100 hover:border-p900 shadow-sm">
                      <Link href={`/courses/${course.slug}`} className="flex items-center justify-between px-8 w-full uppercase tracking-widest">
                        Explore Curriculum
                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="px-6 md:px-12 py-24 border-t border-slate-100 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.5em]">
          AI Skills for Business™ Excellence Framework
        </p>
      </footer>
    </div>
  )
}
