"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { doctorsApi } from "@/lib/api/doctors"
import type { CreateDoctorRequest, Specialty } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export const DOCTORS_QUERY_KEY = "doctors"

// Get paginated doctors
export function useDoctors(page = 0, size = 10, specialty?: Specialty) {
  return useQuery({
    queryKey: [DOCTORS_QUERY_KEY, "list", page, size, specialty],
    queryFn: () => doctorsApi.getDoctors(page, size, specialty),
  })
}

// Get single doctor
export function useDoctor(id: string) {
  return useQuery({
    queryKey: [DOCTORS_QUERY_KEY, id],
    queryFn: () => doctorsApi.getDoctor(id),
    enabled: !!id,
  })
}

// Get doctors by specialty
export function useDoctorsBySpecialty(specialty: Specialty) {
  return useQuery({
    queryKey: [DOCTORS_QUERY_KEY, "specialty", specialty],
    queryFn: () => doctorsApi.getDoctorsBySpecialty(specialty),
    enabled: !!specialty,
  })
}

// Create doctor mutation
export function useCreateDoctor() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (doctor: CreateDoctorRequest) => doctorsApi.createDoctor(doctor),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DOCTORS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Médico creado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al crear el médico",
        variant: "destructive",
      })
    },
  })
}

// Update doctor mutation
export function useUpdateDoctor() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: ({ id, doctor }: { id: string; doctor: Partial<CreateDoctorRequest> }) =>
      doctorsApi.updateDoctor(id, doctor),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [DOCTORS_QUERY_KEY] })
      queryClient.invalidateQueries({ queryKey: [DOCTORS_QUERY_KEY, id] })
      toast({
        title: "Éxito",
        description: "Médico actualizado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al actualizar el médico",
        variant: "destructive",
      })
    },
  })
}

// Delete doctor mutation
export function useDeleteDoctor() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (id: string) => doctorsApi.deleteDoctor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [DOCTORS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Médico eliminado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al eliminar el médico",
        variant: "destructive",
      })
    },
  })
}
