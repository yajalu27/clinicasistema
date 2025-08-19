import type { Specialty } from "@/lib/types"

export const SPECIALTIES: { value: Specialty; label: string }[] = [
  { value: "MEDICINA_GENERAL", label: "Medicina General" },
  { value: "PEDIATRIA", label: "Pediatría" },
  { value: "GINECOLOGIA", label: "Ginecología" },
  { value: "CARDIOLOGIA", label: "Cardiología" },
  { value: "DERMATOLOGIA", label: "Dermatología" },
  { value: "ODONTOLOGIA", label: "Odontología" },
  { value: "TRAUMATOLOGIA", label: "Traumatología" },
]

export const APPOINTMENT_STATUSES = [
  { value: "PROGRAMADO", label: "Programado" },
  { value: "REPROGRAMADO", label: "Reprogramado" },
  { value: "CANCELADO", label: "Cancelado" },
  { value: "COMPLETADO", label: "Completado" },
] as const

export const DEFAULT_WORK_HOURS = {
  start: "08:00",
  end: "17:00",
  slotMinutes: 30,
  durationMinutes: 30,
}
