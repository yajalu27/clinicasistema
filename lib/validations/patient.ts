import { z } from "zod"

export const patientSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50, "El nombre es muy largo"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres").max(50, "El apellido es muy largo"),
  email: z.string().email("Email inválido"),
  dni: z
    .string()
    .min(8, "El DNI debe tener al menos 8 caracteres")
    .max(13, "El DNI es muy largo")
    .regex(/^[0-9]+$/, "El DNI solo debe contener números"),
  fechaNacimiento: z.string().refine((date) => {
    const birthDate = new Date(date)
    const today = new Date()
    const age = today.getFullYear() - birthDate.getFullYear()
    return age >= 0 && age <= 120
  }, "Fecha de nacimiento inválida"),
  telefono: z
    .string()
    .min(7, "El teléfono debe tener al menos 7 dígitos")
    .max(15, "El teléfono es muy largo")
    .regex(/^[0-9+\-\s()]+$/, "Formato de teléfono inválido"),
})

export type PatientFormData = z.infer<typeof patientSchema>
