"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { appointmentsApi } from "@/lib/api/appointments"
import type {
  CreateAppointmentByDateRequest,
  CreateAppointmentRequest,
  RescheduleAppointmentRequest,
  Specialty,
  AppointmentStatus,
} from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export const APPOINTMENTS_QUERY_KEY = "appointments"

// Get doctor availability
export function useDoctorAvailability(
  doctorId: string,
  date: string,
  slotMinutes = 30,
  workStart = "08:00",
  workEnd = "17:00",
  durationMinutes = 30,
) {
  return useQuery({
    queryKey: [
      APPOINTMENTS_QUERY_KEY,
      "availability",
      doctorId,
      date,
      slotMinutes,
      workStart,
      workEnd,
      durationMinutes,
    ],
    queryFn: () =>
      appointmentsApi.getDoctorAvailability(doctorId, date, slotMinutes, workStart, workEnd, durationMinutes),
    enabled: !!doctorId && !!date,
  })
}

// Get paginated appointments
export function useAppointments(
  page = 0,
  size = 10,
  filters?: {
    patientId?: string
    doctorId?: string
    specialty?: Specialty
    status?: AppointmentStatus
    date?: string
  },
) {
  return useQuery({
    queryKey: [APPOINTMENTS_QUERY_KEY, "list", page, size, filters],
    queryFn: () => appointmentsApi.getAppointments(page, size, filters),
  })
}

// Get single appointment
export function useAppointment(id: string) {
  return useQuery({
    queryKey: [APPOINTMENTS_QUERY_KEY, id],
    queryFn: () => appointmentsApi.getAppointment(id),
    enabled: !!id,
  })
}

// Get today's appointments
export function useTodayAppointments() {
  return useQuery({
    queryKey: [APPOINTMENTS_QUERY_KEY, "today"],
    queryFn: () => appointmentsApi.getTodayAppointments(),
  })
}

// Get upcoming appointments
export function useUpcomingAppointments(limit = 5) {
  return useQuery({
    queryKey: [APPOINTMENTS_QUERY_KEY, "upcoming", limit],
    queryFn: () => appointmentsApi.getUpcomingAppointments(limit),
  })
}

// Create appointment by date mutation
export function useCreateAppointmentByDate() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (appointment: CreateAppointmentByDateRequest) => appointmentsApi.createAppointmentByDate(appointment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Cita agendada correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al agendar la cita",
        variant: "destructive",
      })
    },
  })
}

// Create appointment with auto-adjustment mutation
export function useCreateAppointment() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (appointment: CreateAppointmentRequest) => appointmentsApi.createAppointment(appointment),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY] })
      if (data.autoAdjusted) {
        toast({
          title: "Cita reprogramada automáticamente",
          description: "La hora fue ajustada debido a un conflicto de horario",
        })
      } else {
        toast({
          title: "Éxito",
          description: "Cita agendada correctamente",
        })
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al agendar la cita",
        variant: "destructive",
      })
    },
  })
}

// Reschedule appointment mutation
export function useRescheduleAppointment() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: ({ id, reschedule }: { id: string; reschedule: RescheduleAppointmentRequest }) =>
      appointmentsApi.rescheduleAppointment(id, reschedule),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY] })
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY, id] })
      toast({
        title: "Éxito",
        description: "Cita reprogramada correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al reprogramar la cita",
        variant: "destructive",
      })
    },
  })
}

// Cancel appointment mutation
export function useCancelAppointment() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (id: string) => appointmentsApi.cancelAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [APPOINTMENTS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Cita cancelada correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al cancelar la cita",
        variant: "destructive",
      })
    },
  })
}
