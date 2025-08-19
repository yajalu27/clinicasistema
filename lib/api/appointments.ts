import { api } from "@/lib/api"
import type {
  Appointment,
  CreateAppointmentByDateRequest,
  CreateAppointmentRequest,
  RescheduleAppointmentRequest,
  DoctorAvailability,
  PaginatedResponse,
  Specialty,
  AppointmentStatus,
} from "@/lib/types"

export const appointmentsApi = {
  // Get doctor availability for a specific date
  getDoctorAvailability: async (
    doctorId: string,
    date: string,
    slotMinutes = 30,
    workStart = "08:00",
    workEnd = "17:00",
    durationMinutes = 30,
  ): Promise<DoctorAvailability> => {
    const params = new URLSearchParams({
      doctorId,
      date,
      slotMinutes: slotMinutes.toString(),
      workStart,
      workEnd,
      durationMinutes: durationMinutes.toString(),
    })

    const response = await api.get(`/appointments/availability?${params.toString()}`)
    return response.data
  },

  // Create appointment by specific date and time
  createAppointmentByDate: async (appointment: CreateAppointmentByDateRequest): Promise<Appointment> => {
    const response = await api.post("/appointments/by-date", appointment)
    return response.data
  },

  // Create appointment with auto-adjustment if needed
  createAppointment: async (appointment: CreateAppointmentRequest): Promise<Appointment> => {
    const response = await api.post("/appointments", appointment)
    return response.data
  },

  // Get appointment by ID
  getAppointment: async (id: string): Promise<Appointment> => {
    const response = await api.get(`/appointments/${id}`)
    return response.data
  },

  // Get paginated list of appointments
  getAppointments: async (
    page = 0,
    size = 10,
    filters?: {
      patientId?: string
      doctorId?: string
      specialty?: Specialty
      status?: AppointmentStatus
      date?: string
    },
  ): Promise<PaginatedResponse<Appointment>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    })

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          params.append(key, value)
        }
      })
    }

    const response = await api.get(`/appointments?${params.toString()}`)
    return response.data
  },

  // Reschedule appointment
  rescheduleAppointment: async (id: string, reschedule: RescheduleAppointmentRequest): Promise<Appointment> => {
    const response = await api.put(`/appointments/${id}/reschedule`, reschedule)
    return response.data
  },

  // Cancel appointment
  cancelAppointment: async (id: string): Promise<void> => {
    await api.delete(`/appointments/${id}`)
  },

  // Get today's appointments
  getTodayAppointments: async (): Promise<Appointment[]> => {
    const today = new Date().toISOString().split("T")[0]
    const response = await api.get(`/appointments/today?date=${today}`)
    return response.data
  },

  // Get upcoming appointments
  getUpcomingAppointments: async (limit = 5): Promise<Appointment[]> => {
    const response = await api.get(`/appointments/upcoming?limit=${limit}`)
    return response.data
  },
}
