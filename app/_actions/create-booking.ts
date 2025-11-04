"use server"

import { revalidatePath } from "next/cache"
import { db } from "../_lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "../_lib/auth"

interface CreateBookingParams {
  serviceId: string
  date: Date
}

interface SessionUser {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

export const createBooking = async (params: CreateBookingParams) => {
  const user = await getServerSession(authOptions)
  if (!user) {
    throw new Error("Usuário não autenticado")
  }
  const userId = (user.user as SessionUser).id
  await db.booking.create({
    data: {
      scheduledAt: params.date,
      user: { connect: { id: userId } },
      barbershopService: { connect: { id: params.serviceId } },
    },
  })
  revalidatePath("/barbershops/[id]")
  revalidatePath("/bookings")
}
