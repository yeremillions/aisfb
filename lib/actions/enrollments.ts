'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function enrollUser(formData: FormData) {
  const userId = formData.get('userId') as string
  const courseId = formData.get('courseId') as string
  const cohortId = formData.get('cohortId') as string || null

  try {
    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId,
        cohortId,
        status: 'active'
      }
    })

    revalidatePath('/admin/users')
    revalidatePath('/admin/cohorts')
    revalidatePath('/dashboard')
    
    return { enrollment }
  } catch (error) {
    console.error('Enrollment error:', error)
    return { error: 'Failed to enroll user. They might already be enrolled in this course.' }
  }
}

export async function unenrollUser(enrollmentId: string) {
  try {
    await prisma.enrollment.delete({
      where: { id: enrollmentId }
    })

    revalidatePath('/admin/users')
    revalidatePath('/dashboard')
    
    return { success: true }
  } catch (error) {
    return { error: 'Failed to unenroll user.' }
  }
}

export async function getUserEnrollments(userId: string) {
  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: true,
        cohort: true
      }
    })
    return { enrollments }
  } catch (error) {
    return { error: 'Failed to fetch enrollments.' }
  }
}
