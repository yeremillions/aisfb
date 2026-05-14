'use server'

import { prisma } from '@/lib/prisma'

export async function getCourseCurriculum(courseId: string) {
  try {
    const course = await prisma.course.findUnique({
      where: { id: courseId },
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
    return { error: 'Failed to fetch course curriculum' }
  }
}

export async function getLessonContent(lessonId: string) {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        section: {
          include: {
            course: true
          }
        }
      }
    })
    return { lesson }
  } catch (error) {
    return { error: 'Failed to fetch lesson content' }
  }
}

export async function updateLessonProgress(userId: string, lessonId: string, completed: boolean) {
  try {
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId }
      },
      update: {
        completed,
        completedAt: completed ? new Date() : null
      },
      create: {
        userId,
        lessonId,
        completed,
        completedAt: completed ? new Date() : null
      }
    })
    return { progress }
  } catch (error) {
    return { error: 'Failed to update progress' }
  }
}
