import { api } from "@/lib/api"
import type { Doctor, CreateDoctorRequest, PaginatedResponse, Specialty } from "@/lib/types"

export const doctorsApi = {
  // Get paginated list of doctors
  getDoctors: async (page = 0, size = 10, specialty?: Specialty): Promise<PaginatedResponse<Doctor>> => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
    })

    if (specialty) {
      params.append("specialty", specialty)
    }

    const response = await api.get(`/doctores?${params.toString()}`)
    return response.data
  },

  // Get doctor by ID
  getDoctor: async (id: string): Promise<Doctor> => {
    const response = await api.get(`/doctores/${id}`)
    return response.data
  },

  // Create new doctor
  createDoctor: async (doctor: CreateDoctorRequest): Promise<Doctor> => {
    const response = await api.post("/doctores", doctor)
    return response.data
  },

  // Update doctor
  updateDoctor: async (id: string, doctor: Partial<CreateDoctorRequest>): Promise<Doctor> => {
    const response = await api.put(`/doctores/${id}`, doctor)
    return response.data
  },

  // Delete doctor
  deleteDoctor: async (id: string): Promise<void> => {
    await api.delete(`/doctores/${id}`)
  },

  // Get doctors by specialty
  getDoctorsBySpecialty: async (specialty: Specialty): Promise<Doctor[]> => {
    const response = await api.get(`/doctores/specialty/${specialty}`)
    return response.data
  },
}
