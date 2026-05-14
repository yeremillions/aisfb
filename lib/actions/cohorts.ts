'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getCohorts() {
  try {
    const cohorts = await prisma.cohort.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        course: {
          select: { title: true }
        },
        _count: {
          select: { enrollments: true }
        }
      }
    })
    return { cohorts }
  } catch (error) {
    return { error: 'Failed to fetch cohorts' }
  }
}

export async function createCohort(formData: FormData) {
  const name = formData.get('name') as string
  const courseId = formData.get('courseId') as string
  const startDate = formData.get('startDate') as string
  const endDate = formData.get('endDate') as string

  try {
    const cohort = await prisma.cohort.create({
      data: {
        name,
        courseId,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
      }
    })
    
    revalidatePath('/admin/cohorts')
    return { cohort }
  } catch (error) {
    return { error: 'Failed to create cohort' }
  }
}

export async function deleteCohort(cohortId: string) {
  try {
    await prisma.cohort.delete({
      where: { id: cohortId }
    })
    revalidatePath('/admin/cohorts')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete cohort. Check for existing enrollments.' }
  }
}
