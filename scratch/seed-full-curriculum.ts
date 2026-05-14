import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const connectionString = process.env.DATABASE_URL
const pool = new pg.Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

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
    description: "The future of software development. Learn to build full-stack applications using natural language and 'vibe coding' principles.",
    sections: [
      { title: "Rapid Prototyping", lessons: ["Natural Language Development", "Claude Engineer & Aider", "Cursor Mastery"] },
      { title: "Full-Stack AI Apps", lessons: ["Next.js & Supabase Integration", "Deploying AI Services", "Agentic App Architectures"] }
    ]
  }
]

async function main() {
  console.log("Starting curriculum seed...")

  for (const item of curriculum) {
    console.log(`Creating Course: ${item.title}`)
    
    const course = await prisma.course.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        description: item.description,
        published: true
      },
      create: {
        title: item.title,
        slug: item.slug,
        description: item.description,
        published: true
      }
    })

    for (let i = 0; i < item.sections.length; i++) {
      const secData = item.sections[i]
      
      let section = await prisma.section.findFirst({
        where: {
          courseId: course.id,
          title: secData.title
        }
      })

      if (section) {
        section = await prisma.section.update({
          where: { id: section.id },
          data: { order: i + 1 }
        })
      } else {
        section = await prisma.section.create({
          data: {
            courseId: course.id,
            title: secData.title,
            order: i + 1
          }
        })
      }

      for (let j = 0; j < secData.lessons.length; j++) {
        const lessonTitle = secData.lessons[j]
        const lessonSlug = slugify(lessonTitle)
        
        await prisma.lesson.upsert({
          where: {
            sectionId_slug: {
              sectionId: section.id,
              slug: lessonSlug
            }
          },
          update: { 
            title: lessonTitle,
            order: j + 1 
          },
          create: {
            sectionId: section.id,
            title: lessonTitle,
            slug: lessonSlug,
            order: j + 1
          }
        })
      }
    }
  }

  console.log("Seed complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
