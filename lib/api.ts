import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080"

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem("auth_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem("auth_token")
      window.location.href = "/login"
    }

    // Transform error messages to Spanish
    const errorMessage = error.response?.data?.message || error.message
    const spanishErrorMessages: Record<string, string> = {
      "Patient not found": "Paciente no encontrado",
      "Doctor not found": "Médico no encontrado",
      "Appointment not found": "Cita no encontrada",
      "Time slot not available": "Horario no disponible (solapa con otra cita)",
      "No doctors available for specialty": "No hay médicos para la especialidad",
      "Invalid email format": "Formato de email inválido",
      "DNI already exists": "DNI ya existe",
    }

    error.message = spanishErrorMessages[errorMessage] || errorMessage
    return Promise.reject(error)
  },
)

export default api
