"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { patientsApi } from "@/lib/api/patients"
import type { CreatePatientRequest } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

export const PATIENTS_QUERY_KEY = "patients"

// Get paginated patients
export function usePatients(page = 0, size = 10, search?: string) {
  return useQuery({
    queryKey: [PATIENTS_QUERY_KEY, "list", page, size, search],
    queryFn: () => patientsApi.getPatients(page, size, search),
  })
}

// Get single patient
export function usePatient(id: string) {
  return useQuery({
    queryKey: [PATIENTS_QUERY_KEY, id],
    queryFn: () => patientsApi.getPatient(id),
    enabled: !!id,
  })
}

// Search patients
export function useSearchPatients(query: string) {
  return useQuery({
    queryKey: [PATIENTS_QUERY_KEY, "search", query],
    queryFn: () => patientsApi.searchPatients(query),
    enabled: query.length >= 2,
  })
}

// Create patient mutation
export function useCreatePatient() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (patient: CreatePatientRequest) => patientsApi.createPatient(patient),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PATIENTS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Paciente creado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al crear el paciente",
        variant: "destructive",
      })
    },
  })
}

// Update patient mutation
export function useUpdatePatient() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: ({ id, patient }: { id: string; patient: Partial<CreatePatientRequest> }) =>
      patientsApi.updatePatient(id, patient),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: [PATIENTS_QUERY_KEY] })
      queryClient.invalidateQueries({ queryKey: [PATIENTS_QUERY_KEY, id] })
      toast({
        title: "Éxito",
        description: "Paciente actualizado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al actualizar el paciente",
        variant: "destructive",
      })
    },
  })
}

// Delete patient mutation
export function useDeletePatient() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: (id: string) => patientsApi.deletePatient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [PATIENTS_QUERY_KEY] })
      toast({
        title: "Éxito",
        description: "Paciente eliminado correctamente",
      })
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Error al eliminar el paciente",
        variant: "destructive",
      })
    },
  })
}
