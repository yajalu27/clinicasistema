import { z } from "zod"
import { SPECIALTIES } from "@/lib/constants"

export const appointmentSchema = z.object({
  patientId: z.string().min(1, "Debe seleccionar un paciente"),
  doctorId: z.string().optional(),
  specialty: z.enum(SPECIALTIES.map((s) => s.value) as [string, ...string[]], {
    required_error: "Debe seleccionar una especialidad",
  }),
  date: z.string().min(1, "Debe seleccionar una fecha"),
  time: z.string().min(1, "Debe seleccionar una hora"),
  durationMinutes: z.number().min(15).max(120).default(30),
  notes: z.string().optional(),
})

export const rescheduleSchema = z.object({
  startAt: z.string().min(1, "Debe seleccionar una nueva fecha y hora"),
  notes: z.string().optional(),
})

export type AppointmentFormData = z.infer<typeof appointmentSchema>
export type RescheduleFormData = z.infer<typeof rescheduleSchema>
