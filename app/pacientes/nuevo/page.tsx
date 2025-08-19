"use client"

import { useRouter } from "next/navigation"
import { PatientForm } from "@/components/patients/patient-form"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { useCreatePatient } from "@/hooks/use-patients"
import type { PatientFormData } from "@/lib/validations/patient"

export default function NewPatientPage() {
  const router = useRouter()
  const createPatient = useCreatePatient()

  const handleSubmit = async (data: PatientFormData) => {
    try {
      await createPatient.mutateAsync(data)
      router.push("/pacientes")
    } catch (error) {
      // Error is handled by the hook
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <div className="max-w-2xl mx-auto">
            <PatientForm title="Crear Nuevo Paciente" onSubmit={handleSubmit} isLoading={createPatient.isPending} />
          </div>
        </main>
      </div>
    </div>
  )
}
