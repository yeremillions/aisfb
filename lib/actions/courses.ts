'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getCourses() {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { enrollments: true, cohorts: true }
        }
      }
    })
    return { courses }
  } catch (error) {
    return { error: 'Failed to fetch courses' }
  }
}

export async function createCourse(formData: FormData) {
  const title = formData.get('title') as string
  const slug = formData.get('slug') as string
  const description = formData.get('description') as string

  try {
    const course = await prisma.course.create({
      data: {
        title,
        slug,
        description,
        published: false
      }
    })
    
    revalidatePath('/admin/courses')
    return { course }
  } catch (error) {
    return { error: 'Failed to create course. Ensure the slug is unique.' }
  }
}

export async function togglePublishCourse(courseId: string, currentStatus: boolean) {
  try {
    await prisma.course.update({
      where: { id: courseId },
      data: { published: !currentStatus }
    })
    revalidatePath('/admin/courses')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to update course status' }
  }
}

export async function getCourseBySlug(slug: string) {
  try {
    const course = await prisma.course.findUnique({
      where: { slug },
      include: {
        sections: {
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              orderBy: { order: 'asc' }
            }
          }
        }
      }
    })
    return { course }
  } catch (error) {
    return { error: 'Failed to fetch course' }
  }
}
export async function updateCourseSettings(courseId: string, data: { 
  isFlagship?: boolean, 
  upsellIds?: string[], 
  downsellIds?: string[] 
}) {
  try {
    await prisma.course.update({
      where: { id: courseId },
      data
    })
    revalidatePath('/admin/courses')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to update course settings' }
  }
}
