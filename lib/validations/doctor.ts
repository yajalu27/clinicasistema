import { z } from "zod"
import { SPECIALTIES } from "@/lib/constants"

export const doctorSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50, "El nombre es muy largo"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres").max(50, "El apellido es muy largo"),
  email: z.string().email("Email inválido"),
  numeroLicencia: z
    .string()
    .min(5, "El número de licencia debe tener al menos 5 caracteres")
    .max(20, "El número de licencia es muy largo")
    .regex(/^[A-Z0-9-]+$/, "El número de licencia debe contener solo letras mayúsculas, números y guiones"),
  especialidad: z.enum(SPECIALTIES.map((s) => s.value) as [string, ...string[]], {
    required_error: "Debe seleccionar una especialidad",
  }),
  telefono: z
    .string()
    .min(7, "El teléfono debe tener al menos 7 dígitos")
    .max(15, "El teléfono es muy largo")
    .regex(/^[0-9+\-\s()]+$/, "Formato de teléfono inválido"),
})

export type DoctorFormData = z.infer<typeof doctorSchema>
