export interface Patient {
  id: string
  nombre: string
  apellido: string
  email: string
  dni: string
  fechaNacimiento: string
  telefono: string
  createdAt?: string
  updatedAt?: string
}

export interface Doctor {
  id: string
  nombre: string
  apellido: string
  email: string
  numeroLicencia: string
  especialidad: Specialty
  telefono: string
  createdAt?: string
  updatedAt?: string
}

export type Specialty =
  | "MEDICINA_GENERAL"
  | "PEDIATRIA"
  | "GINECOLOGIA"
  | "CARDIOLOGIA"
  | "DERMATOLOGIA"
  | "ODONTOLOGIA"
  | "TRAUMATOLOGIA"

export type AppointmentStatus = "PROGRAMADO" | "REPROGRAMADO" | "CANCELADO" | "COMPLETADO"

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  especialidad: Specialty
  startAt: string
  endAt: string
  status: AppointmentStatus
  notes?: string
  autoAdjusted?: boolean
  patient?: Patient
  doctor?: Doctor
}

export interface AvailabilitySlot {
  startAt: string
  endAt: string
}

export interface DoctorAvailability {
  doctorId: string
  date: string
  slotMinutes: number
  workStart: string
  workEnd: string
  reserved: AvailabilitySlot[]
  available: AvailabilitySlot[]
}

export interface CreatePatientRequest {
  nombre: string
  apellido: string
  email: string
  dni: string
  fechaNacimiento: string
  telefono: string
}

export interface CreateDoctorRequest {
  nombre: string
  apellido: string
  email: string
  numeroLicencia: string
  especialidad: Specialty
  telefono: string
}

export interface CreateAppointmentByDateRequest {
  patientId: string
  doctorId?: string
  specialty: Specialty
  date: string
  time: string
  durationMinutes: number
  notes?: string
}

export interface CreateAppointmentRequest {
  patientId: string
  doctorId: string
  specialty: Specialty
  startAt: string
  durationMinutes: number
  notes?: string
}

export interface RescheduleAppointmentRequest {
  startAt: string
  notes?: string
}

export interface PaginatedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}
