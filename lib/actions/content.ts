'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// Section Actions
export async function createSection(courseId: string, title: string, order: number) {
  try {
    const section = await prisma.section.create({
      data: {
        courseId,
        title,
        order
      }
    })
    revalidatePath(`/admin/courses/${courseId}/content`)
    return { section }
  } catch (error) {
    return { error: 'Failed to create section' }
  }
}

export async function updateSection(sectionId: string, title: string) {
  try {
    const section = await prisma.section.update({
      where: { id: sectionId },
      data: { title }
    })
    revalidatePath(`/admin/courses/${section.courseId}/content`)
    return { section }
  } catch (error) {
    return { error: 'Failed to update section' }
  }
}

// Lesson Actions
export async function createLesson(sectionId: string, data: { title: string; slug: string; order: number; videoUrl?: string; content?: string; duration?: number }) {
  try {
    const lesson = await prisma.lesson.create({
      data: {
        ...data,
        sectionId
      },
      include: {
        section: true
      }
    })
    revalidatePath(`/admin/courses/${lesson.section.courseId}/content`)
    return { lesson }
  } catch (error) {
    return { error: 'Failed to create lesson. Check if the slug is unique within this section.' }
  }
}

export async function deleteLesson(lessonId: string) {
  try {
    const lesson = await prisma.lesson.delete({
      where: { id: lessonId },
      include: { section: true }
    })
    revalidatePath(`/admin/courses/${lesson.section.courseId}/content`)
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete lesson' }
  }
}
