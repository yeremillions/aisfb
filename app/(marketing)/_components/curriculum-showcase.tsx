'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle2, 
  ChevronRight, 
  BookOpen, 
  Layers, 
  Clock,
  ArrowRight,
  Sparkles
} from 'lucide-react'

const curriculum = [
  {
    level: 1,
    title: "AI Foundations for Business Productivity",
    slug: "ai-foundations",
    description: "Master the essential building blocks of artificial intelligence. Transition from a casual user to a proficient professional by understanding the logic, privacy, and productivity frameworks of modern LLMs.",
    sections: [
      { title: "AI Literacy & Logic", lessons: ["The Generative Shift", "How Large Language Models Think", "Probabilistic vs Deterministic Outputs"] },
      { title: "LLM Proficiency", lessons: ["The Professional Prompting Framework", "Zero-Shot, Few-Shot, and Chain of Thought", "Context Window Management"] },
      { title: "AI Search & Research", lessons: ["Perplexity & Search Engines", "Verifying AI Hallucinations", "Technical Research with AI"] },
      { title: "Privacy & Data Security", lessons: ["Enterprise Security Standards", "Local vs Cloud AI Processing", "Corporate Governance for AI"] }
    ]
  },
  {
    level: 2,
    title: "AI Content Creation & Brand Storytelling",
    slug: "ai-content-creation",
    description: "Scale your creative output without losing your soul. Learn to use AI for high-fidelity writing, visual creation, and brand storytelling that sounds human and performs professionally.",
    sections: [
      { title: "Advanced Copywriting", lessons: ["Tone of Voice Extraction", "High-Conversion Sales Copy", "Long-form Content Strategy"] },
      { title: "Visual AI Fundamentals", lessons: ["Midjourney for Business", "Stable Diffusion Basics", "DALL-E 3 Implementation"] },
      { title: "Brand Voice Engineering", lessons: ["Building Brand Style Guides", "Standardizing AI Output", "Collaborative AI Writing"] }
    ]
  },
  {
    level: 3,
    title: "AI Automation & Assistant Building",
    slug: "ai-automation",
    description: "Move from manual prompts to autonomous workflows. Build custom GPTs and automate repetitive business processes using low-code AI integrations.",
    sections: [
      { title: "Building Custom GPTs", lessons: ["Knowledge Retrieval Systems", "Action Schemas & API Calls", "Assistant Personalization"] },
      { title: "Workflow Automation", lessons: ["Introduction to Zapier & Make", "Connecting LLMs to SaaS", "Automated Email & Lead Gen"] },
      { title: "AI-First Operations", lessons: ["Customer Support Bots", "Meeting Transcription & Analysis", "Data Entry Automation"] }
    ]
  },
  {
    level: 4,
    title: "AI Design, Branding & User Experience",
    slug: "ai-design-ux",
    description: "Revolutionize your design workflow. Use AI to generate professional UI/UX mockups, high-end branding assets, and maintain visual consistency at scale.",
    sections: [
      { title: "UI/UX Prototyping", lessons: ["Figma AI Integrations", "Generating Rapid Prototypes", "User Journey Simulation"] },
      { title: "High-End Branding", lessons: ["Visual Identity Systems", "Product Photography with AI", "Marketing Asset Generation"] }
    ]
  },
  {
    level: 5,
    title: "AI Marketing Mastery",
    slug: "ai-marketing",
    description: "Dominate the attention economy. Leverage AI for performance marketing, social media orchestration, and data-driven growth strategies.",
    sections: [
      { title: "Performance Marketing", lessons: ["AI-Generated Ad Creatives", "Multi-Variate Testing with AI", "Budget Optimization"] },
      { title: "Social Media Orchestration", lessons: ["Content Repurposing Systems", "AI Video Generation (Sora/Runway)", "Automated Community Engagement"] }
    ]
  },
  {
    level: 6,
    title: "AI SEO Specialist",
    slug: "ai-seo",
    description: "Win the search war. Master semantic SEO, programmatic content generation, and technical AI optimization to drive organic traffic.",
    sections: [
      { title: "Semantic SEO", lessons: ["Topic Clustering with LLMs", "Semantic Gap Analysis", "Intent-Based Content Engineering"] },
      { title: "Programmatic SEO", lessons: ["Scale Content Production", "Data-Driven Landing Pages", "Automated Internal Linking"] }
    ]
  },
  {
    level: 7,
    title: "AI Systems & Strategy",
    slug: "ai-strategy",
    description: "Lead the AI transformation at scale. Design enterprise-wide AI infrastructure, governance models, and long-term strategic roadmaps.",
    sections: [
      { title: "Enterprise AI Infrastructure", lessons: ["RAG Systems Architecture", "Vector Databases", "Local LLM Deployment"] },
      { title: "AI Governance", lessons: ["Ethics & Compliance", "Policy Development", "Risk Management"] }
    ]
  },
  {
    level: 8,
    title: "Vibe Coding for AI Applications",
    slug: "vibe-coding",
    description: "The peak of software development. Learn to build full-stack applications using natural language and 'vibe coding' principles.",
    sections: [
      { title: "Rapid Prototyping", lessons: ["Natural Language Development", "Claude Engineer & Aider", "Cursor Mastery"] },
      { title: "Full-Stack AI Apps", lessons: ["Next.js & Supabase Integration", "Deploying AI Services", "Agentic App Architectures"] }
    ]
  }
]

export default function CurriculumShowcase() {
  const [activeLevel, setActiveLevel] = useState(0)

  const current = curriculum[activeLevel]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Level Navigation */}
      <div className="lg:col-span-4 space-y-4">
        <div className="flex items-center gap-3 mb-8">
           <BookOpen className="w-5 h-5 text-primary" />
           <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Program Levels</h3>
        </div>
        
        <div className="grid grid-cols-1 gap-2">
          {curriculum.map((item, idx) => (
            <button
              key={item.level}
              onClick={() => setActiveLevel(idx)}
              className={`group flex items-center justify-between p-5 rounded-2xl transition-all border ${
                activeLevel === idx 
                  ? 'bg-slate-900 border-slate-900 shadow-xl' 
                  : 'bg-white border-slate-100 hover:border-slate-200'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                <span className={`text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  activeLevel === idx ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400'
                }`}>
                  0{item.level}
                </span>
                <span className={`text-[13px] font-bold tracking-tight leading-tight transition-colors ${
                  activeLevel === idx ? 'text-white' : 'text-slate-600'
                }`}>
                  {item.title}
                </span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${
                activeLevel === idx ? 'text-primary translate-x-1' : 'text-slate-200 group-hover:translate-x-1 group-hover:text-slate-400'
              }`} />
            </button>
          ))}
        </div>
      </div>

      {/* Syllabus Content */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLevel}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-premium"
          >
            <div className="space-y-8">
              {/* Level Header */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Level 0{current.level}
                  </span>
                  <div className="h-px w-12 bg-slate-100" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">Transformation Syllabus</span>
                </div>
                
                <div className="space-y-3">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                    {current.title}
                  </h2>
                  <p className="text-base text-slate-500 font-medium leading-relaxed max-w-2xl">
                    {current.description}
                  </p>
                </div>
              </div>

              {/* Sections & Lessons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-50">
                {current.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900">{section.title}</h4>
                    </div>
                    
                    <ul className="space-y-4">
                      {section.lessons.map((lesson, lIdx) => (
                        <li key={lIdx} className="flex items-start gap-3 group">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                            {lesson}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                 <div className="flex items-center gap-4 text-slate-400">
                    <div className="flex items-center gap-2">
                       <Clock className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider">~4.5 Hours Content</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Layers className="w-4 h-4" />
                       <span className="text-xs font-bold uppercase tracking-wider">{current.sections.length} Core Sections</span>
                    </div>
                 </div>

                 <button className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all">
                    Apply for this module
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
