'use server'

import { prisma } from '@/lib/prisma'
import { Role } from '@prisma/client'

export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        enrollments: true
      }
    })
    return { users }
  } catch (error) {
    return { error: 'Failed to fetch users' }
  }
}

export async function updateUserRole(userId: string, role: Role) {
  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { role }
    })
    return { user }
  } catch (error) {
    return { error: 'Failed to update user role' }
  }
}

export async function deleteUser(userId: string) {
  try {
    await prisma.user.delete({
      where: { id: userId }
    })
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete user' }
  }
}
