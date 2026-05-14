'use client'

import { motion } from 'framer-motion'
import { 
  ShieldCheck, 
  Zap, 
  Cpu, 
  ArrowRight,
  Layers,
  Sparkles,
  Trophy,
  Rocket
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const stacks = [
  {
    id: 'foundation',
    name: 'Foundation Stack',
    title: 'The AI Literate Professional',
    description: 'Master the core building blocks of AI. Transition from manual tasks to AI-assisted workflows with focus on literacy, content, and brand storytelling.',
    levels: ['Level 01', 'Level 02'],
    icon: ShieldCheck,
    color: 'bg-indigo-500',
    lightColor: 'bg-indigo-50',
    borderColor: 'border-indigo-100',
    textColor: 'text-indigo-600',
    accent: 'purple'
  },
  {
    id: 'specialization',
    name: 'Growth Specialization',
    title: 'The AI Systems Architect',
    description: 'Dominate the middle layer of business value. Scale output through automation, generative design, and high-intent marketing systems.',
    levels: ['Level 03', 'Level 04', 'Level 05', 'Level 06'],
    icon: Zap,
    color: 'bg-amber-500',
    lightColor: 'bg-amber-50',
    borderColor: 'border-amber-100',
    textColor: 'text-amber-600',
    accent: 'gold'
  },
  {
    id: 'mastery',
    name: 'Strategic Mastery',
    title: 'The Transformation Leader',
    description: 'The architectural peak. Lead enterprise transformation and build functional AI applications using agentic workflows and vibe coding.',
    levels: ['Level 07', 'Level 08'],
    icon: Cpu,
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50',
    borderColor: 'border-orange-100',
    textColor: 'text-orange-600',
    accent: 'coral'
  }
]

export default function StackSelector() {
  return (
    <section id="stacks" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -z-0" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full -z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10"
          >
            <Layers className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Curriculum Bundles</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-950 tracking-tight">
              Three Paths. <span className="text-primary italic">Unlimited Potential.</span>
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
              Our 8-level program is architected into strategic stacks designed to transform your career or business from the ground up.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stacks.map((stack, index) => (
            <motion.div
              key={stack.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="group relative flex flex-col p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:border-slate-200 shadow-premium hover:shadow-mega transition-all duration-500"
            >
              {/* Stack Icon */}
              <div className={`w-14 h-14 rounded-2xl ${stack.lightColor} ${stack.textColor} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <stack.icon className="w-7 h-7" strokeWidth={2} />
              </div>

              {/* Stack Info */}
              <div className="flex-grow space-y-6">
                <div className="space-y-2">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${stack.textColor}`}>
                    {stack.name}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                    {stack.title}
                  </h3>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {stack.description}
                </p>

                {/* Levels List */}
                <div className="flex flex-wrap gap-2 pt-4">
                  {stack.levels.map((level) => (
                    <Badge 
                      key={level} 
                      variant="outline" 
                      className="bg-slate-50/50 border-slate-100 text-[9px] font-bold uppercase tracking-widest px-3 py-1"
                    >
                      {level}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10 pt-8 border-t border-slate-50">
                <Button 
                  asChild
                  variant="ghost" 
                  className={`w-full justify-between h-12 rounded-xl font-bold text-sm ${stack.textColor} hover:${stack.lightColor} transition-colors px-4`}
                >
                  <Link href="#syllabus">
                    Explore Stack
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>

              {/* Decorative Corner Accent */}
              <div className={`absolute top-0 right-0 w-24 h-24 ${stack.color} opacity-0 blur-3xl rounded-full transition-opacity group-hover:opacity-10`} />
            </motion.div>
          ))}
        </div>

        {/* Global Program Mention */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
               <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-bold tracking-tight">The Complete Transformation Program</h4>
              <p className="text-slate-400 text-sm font-medium">Get the full 8-level experience for maximum architectural mastery.</p>
            </div>
          </div>
          <Button asChild className="rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold px-8 shadow-xl">
             <Link href="/register">Enroll in Full Program</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
