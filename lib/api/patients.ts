import { api } from "@/lib/api"
import type { Patient, CreatePatientRequest, PaginatedResponse } from "@/lib/types"

export const patientsApi = {
  // Get paginated list of patients
  getPatients: async (page = 0, size = 10, search?: string): Promise<PaginatedResponse<Patient>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    })

    if (search) {
      params.append("search", search)
    }

    const response = await api.get(`/pacientes?${params.toString()}`)
    return response.data
  },

  // Get patient by ID
  getPatient: async (id: string): Promise<Patient> => {
    const response = await api.get(`/pacientes/${id}`)
    return response.data
  },

  // Create new patient
  createPatient: async (patient: CreatePatientRequest): Promise<Patient> => {
    const response = await api.post("/pacientes", patient)
    return response.data
  },

  // Update patient
  updatePatient: async (id: string, patient: Partial<CreatePatientRequest>): Promise<Patient> => {
    const response = await api.put(`/pacientes/${id}`, patient)
    return response.data
  },

  // Delete patient
  deletePatient: async (id: string): Promise<void> => {
    await api.delete(`/pacientes/${id}`)
  },

  // Search patients by name, email, or DNI
  searchPatients: async (query: string): Promise<Patient[]> => {
    const response = await api.get(`/pacientes/search?q=${encodeURIComponent(query)}`)
    return response.data
  },
}
