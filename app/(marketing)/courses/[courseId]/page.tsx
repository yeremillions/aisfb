import { getCourseBySlug } from '@/lib/actions/courses'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Clock, 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  PlayCircle,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Trophy,
  Activity,
  Cpu,
  Lock,
  Globe
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion'

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params
  const { course, error } = await getCourseBySlug(courseId)

  if (error || !course) {
    notFound()
  }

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
          <span className="hidden sm:inline tracking-tight font-extrabold uppercase text-sm">AI Skills<span className="text-p400 italic">™</span></span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/login" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-p800 transition-colors">
            Portal
          </Link>
          <Button asChild className="rounded-full px-8 bg-p900 hover:bg-p800 text-white font-bold h-10 text-[13px] uppercase tracking-widest shadow-xl">
            <Link href="/register">Enroll Now</Link>
          </Button>
        </div>
      </nav>

      {/* Strategic Hero Section */}
      <section className="relative px-6 py-24 lg:py-40 overflow-hidden bg-slate-50/30">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-p100/10 blur-[150px] rounded-full -z-0" />
         
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-20 items-start">
               <div className="lg:col-span-8 space-y-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-p600 uppercase tracking-[0.2em] shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Mastery Module
                  </div>
                  <h1 className="text-5xl lg:text-8xl font-black tracking-tight text-slate-900 leading-[0.95] font-display">
                    {course.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl font-medium">
                    {course.description || "Master the essential building blocks of artificial intelligence. Transition from a casual user to a proficient professional."}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-12 pt-6">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-p600">
                           <Clock className="w-6 h-6" />
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Duration</p>
                           <p className="text-sm font-bold text-slate-900">4-6 Weeks</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-p600">
                           <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Modules</p>
                           <p className="text-sm font-bold text-slate-900">{course.sections.length} Core Sections</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-g200">
                           <Trophy className="w-6 h-6" />
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accreditation</p>
                           <p className="text-sm font-bold text-slate-900">Module Certificate</p>
                        </div>
                     </div>
                  </div>

                  <div className="pt-10 flex flex-col sm:flex-row gap-6">
                     <Button asChild size="lg" className="rounded-2xl px-12 h-20 text-2xl font-bold bg-p900 hover:bg-p800 text-white shadow-2xl transition-all">
                        <Link href={`/register?course=${course.slug}`}>
                           Enroll in this Level
                           <ArrowRight className="w-6 h-6 ml-4" />
                        </Link>
                     </Button>
                  </div>
               </div>

               <div className="lg:col-span-4 w-full sticky top-32">
                  <div className="p-10 rounded-[3rem] bg-white border border-slate-100 shadow-2xl relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Cpu className="w-32 h-32" />
                     </div>
                     <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400 mb-10 pb-4 border-b border-slate-100">Learning Objectives</h3>
                     <ul className="space-y-6">
                        {[
                          "Industry-standard AI workflows",
                          "Hands-on technical implementation",
                          "Strategic leadership frameworks",
                          "Elite professional network access",
                          "Official AI Skills™ Credential"
                        ].map((item, i) => (
                           <li key={i} className="flex items-start gap-4">
                              <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                              <span className="text-sm text-slate-600 font-bold uppercase tracking-widest leading-relaxed">{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Technical Syllabus Section */}
      <section className="px-6 py-32 lg:py-48 bg-white">
         <div className="max-w-4xl mx-auto space-y-20">
            <div className="text-center space-y-6">
               <Badge className="bg-p50 text-p800 border-p100 px-5 py-2 uppercase tracking-widest">The Syllabus</Badge>
               <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 font-display">Program Architecture</h2>
               <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">A modular deep dive into the systemic logic and manifestations of this level.</p>
            </div>

            <div className="space-y-6">
               <Accordion type="single" collapsible className="w-full space-y-6">
                  {course.sections.map((section, idx) => (
                     <AccordionItem 
                        key={section.id} 
                        value={section.id}
                        className="border border-slate-100 bg-slate-50/50 rounded-[2.5rem] px-10 overflow-hidden transition-all duration-500 data-[state=open]:bg-white data-[state=open]:shadow-2xl data-[state=open]:border-p100"
                     >
                        <AccordionTrigger className="py-10 hover:no-underline">
                           <div className="flex items-center gap-8 text-left">
                              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-p900 font-black text-lg border border-slate-100">
                                 {idx + 1}
                              </div>
                              <div className="space-y-1">
                                 <h4 className="text-2xl font-bold text-slate-900 font-display">{section.title}</h4>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{section.lessons.length} Specialized Sessions</p>
                              </div>
                           </div>
                        </AccordionTrigger>
                        <AccordionContent className="pb-10 pt-4">
                           <div className="space-y-4 pl-0 md:pl-[88px]">
                              {section.lessons.map((lesson) => (
                                 <div key={lesson.id} className="flex items-center justify-between p-6 rounded-2xl bg-white border border-slate-100 group hover:border-p400 transition-all">
                                    <div className="flex items-center gap-5">
                                       <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-p600 group-hover:bg-p50 transition-colors">
                                          <PlayCircle className="w-4 h-4" />
                                       </div>
                                       <span className="text-sm font-bold text-slate-700 uppercase tracking-widest group-hover:text-p900">{lesson.title}</span>
                                    </div>
                                    <Badge variant="outline" className="text-[8px] uppercase tracking-widest text-slate-300 border-slate-100">Module.Core</Badge>
                                 </div>
                              ))}
                           </div>
                        </AccordionContent>
                     </AccordionItem>
                  ))}
               </Accordion>
            </div>
         </div>
      </section>

      {/* Institutional Support/Trust */}
      <section className="py-32 bg-slate-50/50 border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: Activity, title: "Live Feedback", desc: "Weekly project audits with industry veterans." },
              { icon: Layers, title: "Blueprint Access", desc: "Download full systemic architecture for your firm." },
              { icon: Globe, title: "Alumni Network", desc: "Join 500+ leaders in our private transformation hub." }
            ].map((item, i) => (
               <div key={i} className="flex flex-col items-center text-center space-y-6">
                  <div className="w-16 h-16 rounded-[2rem] bg-white shadow-xl flex items-center justify-center text-p900">
                     <item.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-display text-slate-900">{item.title}</h4>
                  <p className="text-sm text-slate-500 max-w-[240px] font-medium leading-relaxed">{item.desc}</p>
               </div>
            ))}
         </div>
      </section>

      {/* Strategic Call to Action */}
      <section className="px-6 py-40 text-center bg-white">
         <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-8xl font-black tracking-tight text-slate-900 font-display leading-[0.9]">
               Secure Your <br />
               <span className="text-p400 italic">Institutional Edge.</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
               Join the next cohort and start your journey to AI transformation leadership today.
            </p>
            <div className="pt-8">
               <Button asChild size="lg" className="rounded-2xl px-16 h-20 text-2xl font-bold bg-p900 shadow-2xl hover:bg-p800 text-white transition-all">
                  <Link href="/register">
                     Apply for Admission
                     <ArrowRight className="w-6 h-6 ml-4" />
                  </Link>
               </Button>
            </div>
         </div>
      </section>

      <footer className="px-6 py-24 border-t border-slate-100 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.5em]">© 2026 AI SKILLS FOR BUSINESS™</p>
      </footer>
    </div>
  )
}
