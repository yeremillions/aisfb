'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight,
  Plus,
  X,
  CheckCircle2,
  Sparkles,
  Layout,
  Zap,
  ShieldCheck,
  TrendingUp,
  Search,
  Globe,
  Code,
  Lock,
  Cpu,
  Layers,
  Activity,
  ChevronRight,
  Trophy,
  Clock,
  BookOpen,
  Play
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const levels = [
  { 
    id: 1, 
    stage: "Foundation",
    slug: "ai-foundations",
    title: "AI Foundations for Business Productivity", 
    tagline: "The Literacy Layer",
    icon: ShieldCheck,
    lessons: 12,
    duration: "4h 15m",
    badge: "Start here",
    description: "Master the essential building blocks of artificial intelligence. Transition from a casual user to a proficient professional by understanding the logic, privacy, and productivity frameworks of modern LLMs.",
    outcomes: [
      "Master the Professional Prompting Framework",
      "Secure enterprise data and privacy standards",
      "Verify hallucinations with technical research",
      "Manage context windows and token efficiency"
    ],
    activity: "Perform a 'System Audit' of your manual business tasks and map them to probabilistic AI solutions.",
  },
  { 
    id: 2, 
    stage: "Foundation",
    slug: "ai-content-creation",
    title: "AI Content Creation & Brand Storytelling", 
    tagline: "Synthetic Brand Media",
    icon: MessageSquare,
    lessons: 9,
    duration: "3h 45m",
    badge: "Popular",
    description: "Scale your creative output without losing your soul. Learn to use AI for high-fidelity writing, visual creation, and brand storytelling that sounds human and performs professionally.",
    outcomes: [
      "Engineer custom 'Brand Voice' extraction engines",
      "Master Midjourney and DALL-E 3 for commerce",
      "Build multi-channel long-form content strategies",
      "Standardize AI output for corporate consistency"
    ],
    activity: "Build a 30-day 'Synthetic Brand' content engine that maintains a consistent human-like voice.",
  },
  { 
    id: 3, 
    stage: "Specialization",
    slug: "ai-automation",
    title: "AI Automation & Assistant Building", 
    tagline: "Agentic Workflows",
    icon: Zap,
    lessons: 9,
    duration: "4h 30m",
    badge: "Most Practical",
    description: "Move from manual prompts to autonomous workflows. Build custom GPTs and automate repetitive business processes using low-code AI integrations.",
    outcomes: [
      "Build custom GPTs with Knowledge Retrieval",
      "Configure Action Schemas and API calls",
      "Connect LLMs to SaaS via Zapier & Make",
      "Automate data entry and meeting analysis"
    ],
    activity: "Deploy a custom 'Operations Assistant' that automates lead generation and internal meeting triage.",
  },
  { 
    id: 4, 
    stage: "Specialization",
    slug: "ai-design-ux",
    title: "AI Design, Branding & User Experience", 
    tagline: "Generative Experience",
    icon: Layout,
    lessons: 6,
    duration: "2h 50m",
    badge: "Visual Excellence",
    description: "Revolutionize your design workflow. Use AI to generate professional UI/UX mockups, high-end branding assets, and maintain visual consistency at scale.",
    outcomes: [
      "Integrate AI into Figma design systems",
      "Generate rapid product prototypes with prompts",
      "Simulate user journeys with agentic personas",
      "Produce high-end product photography via AI"
    ],
    activity: "Design a high-fidelity 'AI-First' mobile application mockup and brand identity system.",
  },
  { 
    id: 5, 
    stage: "Specialization",
    slug: "ai-marketing",
    title: "AI Marketing Mastery", 
    tagline: "Performance Engines",
    icon: TrendingUp,
    lessons: 6,
    duration: "3h 15m",
    badge: "Growth Focus",
    description: "Dominate the attention economy. Leverage AI for performance marketing, social media orchestration, and data-driven growth strategies.",
    outcomes: [
      "Generate high-conversion ad creatives with AI",
      "Orchestrate AI video via Sora and Runway",
      "Automate community engagement and growth",
      "Optimize marketing budgets with predictive AI"
    ],
    activity: "Launch a data-driven 'Growth Engine' that uses AI video and copy to scale organic reach.",
  },
  { 
    id: 6, 
    stage: "Specialization",
    slug: "ai-seo",
    title: "AI SEO Specialist", 
    tagline: "Semantic Authority",
    icon: Search,
    lessons: 6,
    duration: "3h 00m",
    badge: "High Intent",
    description: "Win the search war. Master semantic SEO, programmatic content generation, and technical AI optimization to drive organic traffic.",
    outcomes: [
      "Architect topic clusters using LLM logic",
      "Master programmatic SEO content at scale",
      "Perform semantic gap analysis with AI",
      "Automate internal linking and tech audits"
    ],
    activity: "Build a 100-page programmatic SEO cluster that targets high-intent semantic keywords.",
  },
  { 
    id: 7, 
    stage: "Strategic Mastery",
    slug: "ai-strategy",
    title: "AI Systems & Strategy", 
    tagline: "Enterprise Transformation",
    icon: Globe,
    lessons: 6,
    duration: "5h 10m",
    badge: "Institutional",
    description: "Lead the AI transformation at scale. Design enterprise-wide AI infrastructure, governance models, and long-term strategic roadmaps.",
    outcomes: [
      "Architect RAG systems and Vector DBs",
      "Deploy Local LLMs for privacy and security",
      "Draft Enterprise AI Governance policies",
      "Manage ethics, compliance, and AI risk"
    ],
    activity: "Draft a 12-month 'Enterprise AI Transformation Roadmap' for a mid-market organization.",
  },
  { 
    id: 8, 
    stage: "Strategic Mastery",
    slug: "vibe-coding",
    title: "Vibe Coding for AI Applications", 
    tagline: "Agentic Manifestation",
    icon: Code,
    lessons: 6,
    duration: "6h 45m",
    badge: "Elite Peak",
    description: "The future of software development. Learn to build full-stack applications using natural language and 'vibe coding' principles.",
    outcomes: [
      "Master Cursor, Claude Engineer, and Aider",
      "Integrate Next.js with Supabase AI services",
      "Architect agentic app infrastructures",
      "Deploy AI-powered apps with natural language"
    ],
    activity: "Build and deploy a functional full-stack 'AI Agent' web application using only natural language.",
  },
]

// Add missing imports for lucide
import { MessageSquare, Briefcase, BarChart3 } from 'lucide-react'

export default function TrackShowcase() {
  const [activeId, setActiveId] = useState<number | null>(null)

  return (
    <div className="relative py-20 px-6 bg-[#fcd6a4]/30 rounded-[3rem]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#6d5a41]">The Curriculum</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-tight">8 tracks. One destination.</h2>
          </div>
          <p className="text-lg md:text-xl text-[#6d5a41] max-w-xl font-medium leading-relaxed">
            Go at your own pace or join a live cohort. Every track builds on the last.
          </p>
        </div>

        {/* Horizontal Track Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level) => (
            <motion.div
              key={level.id}
              layoutId={`card-${level.id}`}
              onClick={() => !level.locked && setActiveId(level.id)}
              className={`group cursor-pointer relative p-8 rounded-[2rem] transition-all duration-300 flex flex-col justify-between min-h-[280px] ${
                level.id === 1 
                  ? 'bg-[#fcd6a4]/50 border-2 border-[#5b4a34] shadow-xl' 
                  : 'bg-[#fcd6a4]/40 border border-[#d9b891] hover:border-[#5b4a34]/30'
              } ${level.locked ? 'opacity-60 grayscale cursor-not-allowed' : ''}`}
            >
              <div className="space-y-6">
                <div className="space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d5a41]">Track 0{level.id}</span>
                  <div className="text-[#5b4a34]">
                    <level.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold tracking-tight text-[#1a1a1a] leading-tight">
                    {level.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#6d5a41]/60 uppercase tracking-wider">
                    <span>{level.lessons} lessons</span>
                    <span>•</span>
                    <span>{level.duration}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                {level.locked ? (
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#6d5a41]/50 uppercase tracking-wider">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlocks after Track {level.id - 1}</span>
                  </div>
                ) : (
                  <Badge className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border-none shadow-sm ${
                    level.id === 1 
                      ? 'bg-[#5b4a34] text-white' 
                      : 'bg-[#5b4a34]/10 text-[#5b4a34]'
                  }`}>
                    {level.badge}
                  </Badge>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Detail Overlay */}
      <AnimatePresence>
        {activeId && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveId(null)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-md z-[200]"
            />
            
            <div className="fixed inset-0 flex items-center justify-center z-[201] p-4 md:p-8 pointer-events-none">
              <motion.div
                layoutId={`card-${activeId}`}
                className="w-full max-w-5xl bg-[#fff9f2] rounded-3xl shadow-2xl overflow-hidden pointer-events-auto relative border border-[#fcd6a4]"
              >
                <button 
                  onClick={() => setActiveId(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white border border-[#fcd6a4] flex items-center justify-center text-[#5b4a34] hover:bg-[#5b4a34] hover:text-white transition-all z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[50vh]">
                  {/* Left: Content */}
                  <div className="lg:col-span-7 p-8 md:p-12 space-y-10">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <Badge className="bg-[#5b4a34]/10 text-[#5b4a34] px-3 py-1 text-[10px] uppercase tracking-widest font-bold border-none">Track 0{activeId}</Badge>
                        <span className="text-[10px] font-bold text-[#6d5a41]/50 uppercase tracking-widest">{levels.find(l => l.id === activeId)?.stage} Stage</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1a1a1a] leading-tight">
                        {levels.find(l => l.id === activeId)?.title}
                      </h2>
                      <p className="text-lg text-[#6d5a41] max-w-xl leading-relaxed font-medium">
                        {levels.find(l => l.id === activeId)?.description}
                      </p>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5b4a34]">Applied Masterclass</h4>
                      <div className="p-6 rounded-2xl bg-[#5b4a34]/5 border border-[#5b4a34]/10 flex items-start gap-4">
                         <div className="w-8 h-8 rounded-full bg-[#5b4a34] flex items-center justify-center text-white shrink-0 mt-0.5">
                            <Activity className="w-4 h-4" />
                         </div>
                         <p className="text-sm font-semibold text-[#1a1a1a] leading-relaxed italic">
                            "{levels.find(l => l.id === activeId)?.activity}"
                         </p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button asChild size="lg" className="rounded-xl bg-[#5b4a34] hover:bg-[#3d3223] text-white font-bold h-14 px-10 text-base shadow-xl transition-all">
                        <Link href={`/courses/${levels.find(l => l.id === activeId)?.slug}`}>
                          Access Curriculum
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Right: Outcomes */}
                  <div className="lg:col-span-5 bg-[#fcd6a4]/10 p-8 md:p-12 border-l border-[#fcd6a4] flex flex-col justify-between gap-8">
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d5a41] mb-6 pb-3 border-b border-[#fcd6a4]">Skills you will master</h4>
                        <div className="grid grid-cols-1 gap-5">
                          {levels.find(l => l.id === activeId)?.outcomes.map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-emerald-600 shadow-sm shrink-0 mt-0.5 border border-[#fcd6a4]">
                                <CheckCircle2 className="w-3 h-3" />
                              </div>
                              <span className="text-xs font-bold text-[#5b4a34] leading-relaxed">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-white border border-[#fcd6a4] shadow-sm space-y-4">
                        <div className="flex items-center gap-3">
                          <Trophy className="w-4 h-4 text-amber-500" />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]">Module Verified</span>
                        </div>
                        <p className="text-xs text-[#6d5a41] leading-relaxed font-medium italic opacity-80">Institutional validation for this mastery track.</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-[#6d5a41]/40">
                      <span>REF: SYS_TRACK_0{activeId}</span>
                      <span className="text-[#5b4a34] font-black tracking-[0.3em]">CERTIFIED</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
