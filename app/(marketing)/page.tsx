'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Star, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Trophy,
  Globe,
  Rocket,
  Lock,
  Cpu,
  Layers,
  Activity,
  ChevronRight,
  Search,
  MessageCircle,
  MapPin,
  Play
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

import CurriculumShowcase from './_components/curriculum-showcase'
import StackSelector from './_components/stack-selector'

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-950 selection:bg-primary/10 selection:text-primary scroll-smooth">
      {/* Floating Navigation */}
      <header className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 flex justify-center py-4 ${scrolled ? 'px-6' : 'px-0'}`}>
        <nav className={`flex items-center justify-between max-w-7xl w-full px-6 md:px-8 py-3 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-premium' 
            : 'bg-transparent border-transparent'
        }`}>
          <div className="flex items-center gap-3 font-bold tracking-tighter text-black font-display">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg overflow-hidden">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">AI SKILLS™</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Syllabus', 'Why Us', 'Community'].map((item) => (
              <Link key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-semibold text-slate-600 hover:text-primary transition-colors px-4">
              Login
            </Link>
            <Button asChild size="sm" className="rounded-xl px-5 bg-primary hover:bg-primary/90 text-white font-semibold h-10 shadow-lg btn-glow">
              <Link href="/register">Apply Now</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO: Refined Modern Look */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-24 overflow-hidden px-6 bg-white">
          <div className="max-w-5xl mx-auto relative z-10 text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary/80">Admissions open for July 2026</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-950 leading-[1.1] tracking-tight"
            >
              Master the Next <br />
              <span className="text-primary">Era of Business.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed"
            >
              Don't just use AI. Architect it. Join the elite transformation program designed to turn professionals into certified AI leaders.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            >
              <Button asChild size="lg" className="rounded-2xl px-10 h-14 text-base font-bold bg-primary hover:bg-primary/90 text-white shadow-xl transition-all hover:scale-[1.02]">
                <Link href="/register">Start Your Journey</Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-2xl px-8 h-14 text-base font-semibold border-slate-200 bg-white/50 text-slate-700 hover:bg-white transition-all backdrop-blur-sm">
                <Link href="#syllabus" className="flex items-center gap-2">
                   Explore Syllabus
                   <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>


        </section>

        {/* WHY US: Modern Grid */}
        <section id="why-us" className="section-padding bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-950">Why AI Skills?</h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">We move beyond tools to focus on architectural transformation leadership.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Adjusted card backgrounds to pop on the section's slate-50 background */}
                {[
                  { icon: Rocket, title: "Applied Learning", desc: "Build real-world systems and agentic workflows from day one." },
                  { icon: Users, title: "Global Cohorts", desc: "Join thousands of leaders in private Slack channels and live syncs." },
                  { icon: Trophy, title: "Elite Certification", desc: "Earn a globally recognized credential in AI Transformation." }
                ].map((benefit, i) => (
                  <div key={i} className="group p-10 rounded-2xl bg-white border border-slate-100 hover:shadow-mega hover:-translate-y-1 transition-all duration-300">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                       <benefit.icon className="w-7 h-7" />
                    </div>
                    <h4 className="text-xl font-bold mb-4 text-slate-900">{benefit.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      {benefit.desc}
                    </p>
                 </div>
               ))}
            </div>
          </div>
        </section>
        
        {/* STACKS: Curriculum Bundles */}
        <StackSelector />


        {/* CURRICULUM */}
        <section id="syllabus" className="py-24 px-6 bg-slate-50 border-b border-slate-100">
          <div className="max-w-5xl mx-auto space-y-20">
            <div className="max-w-3xl space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Full Transformation <br /><span className="text-slate-400">Curriculum Breakdown</span></h2>
              <p className="text-lg text-slate-500 font-medium leading-relaxed">
                A deep dive into the 8 program levels. Every section is designed to build a specific, high-leverage skill set for the new economy.
              </p>
            </div>
            
            <CurriculumShowcase />
          </div>
        </section>

        {/* CTA: Intermediate Conversion - Full Width Stripe */}
        <section className="py-24 px-6 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to Master the Era of AI?</h2>
              <p className="text-slate-400 text-lg font-medium max-w-xl mx-auto">
                Join 5,000+ professionals who are already architecting their future. No technical background required.
              </p>
            </div>
            <div className="pt-4">
              <Button asChild size="lg" className="rounded-2xl px-12 h-16 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-xl transition-all hover:scale-[1.02]">
                <Link href="/register" className="flex items-center gap-2">
                  Start Learning Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Limited spots available for the July 2026 cohort
            </p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="reviews" className="section-padding bg-slate-950 text-white overflow-hidden relative">
           <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="flex flex-col lg:flex-row gap-20 items-center">
                 <div className="lg:w-1/2 space-y-8">
                    <h2 className="text-5xl md:text-6xl font-bold leading-tight">Trusted by <br /><span className="text-primary">Industry Leaders.</span></h2>
                    <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-md">
                       Professionals from top firms are using our program to lead digital transformation.
                    </p>
                    <div className="flex gap-4">
                       <div className="flex -space-x-3">
                          {[1,2,3,4].map(i => (
                             <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden shadow-xl">
                                <Image src={`https://i.pravatar.cc/100?u=${i}`} alt="Avatar" width={100} height={100} />
                             </div>
                          ))}
                       </div>
                       <div className="flex flex-col justify-center">
                          <p className="font-bold text-lg">40,000+ Graduates</p>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Scaling Globally</p>
                       </div>
                    </div>
                 </div>

                 <div className="lg:w-1/2 relative">
                    <div className="p-8 md:p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                       <Star className="w-10 h-10 text-orange-400 fill-orange-400 mb-8" />
                       <p className="text-2xl md:text-3xl font-medium leading-snug mb-10 text-slate-200">
                          "This program gave me the architectural vision to lead my firm's entire digital transformation. It's the gold standard."
                       </p>
                       <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full bg-primary/20 overflow-hidden border border-primary/30">
                             <Image src="https://i.pravatar.cc/100?u=marcus" alt="Marcus" width={100} height={100} />
                          </div>
                          <div>
                             <p className="font-bold text-lg">Marcus Thorne</p>
                             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">VP of Product, FinTech</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
           {/* Decorative Background */}
           <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-primary/10 blur-[150px] rounded-full -z-0" />
        </section>

        {/* FINAL CTA */}
        <section className="py-24 md:py-40 bg-white relative overflow-hidden text-center px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-950">
               Your Future <br />
               <span className="text-primary italic">Starts Today.</span>
            </h2>
            
            <p className="text-xl text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">
               Secure your spot in the July 2026 Cohort and lead the next era of business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-2xl px-12 h-16 text-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-2xl btn-glow transition-all hover:scale-[1.03]">
                <Link href="/register">Enroll Now</Link>
              </Button>
            </div>
            
            <div className="pt-8 flex flex-wrap justify-center gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
               <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Hybrid Hubs Available
               </div>
               <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  Active Learning
               </div>
               <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-orange-400" />
                  Verified Masterclass
               </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer: Clean & Modern */}
      <footer className="py-20 bg-slate-50 border-t border-slate-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-8">
              <div className="flex items-center gap-3 font-bold tracking-tighter text-black">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg overflow-hidden">
                   <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-bold text-lg tracking-tight uppercase">AI Skills™</span>
              </div>
              <p className="text-slate-500 max-w-xs text-sm font-medium leading-relaxed">
                Empowering the next generation of AI Transformation Leaders. Practical, institutional, and ahead of the curve.
              </p>
              <div className="flex gap-4">
                 {[Globe, MessageCircle].map((Icon, i) => (
                    <button key={i} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-primary transition-all">
                       <Icon className="w-4 h-4" />
                    </button>
                 ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-6">Education</h4>
              <ul className="space-y-4 text-xs font-bold text-slate-400">
                <li><Link href="#" className="hover:text-primary transition-colors">Syllabus</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Methodology</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Certification</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-xs font-bold text-slate-400">
                <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-400">
            <p className="uppercase tracking-widest">© 2026 AI SKILLS FOR BUSINESS™</p>
            <p className="uppercase tracking-widest">Architected for Transformation.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
