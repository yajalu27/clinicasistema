"use client"

import { useRouter } from "next/navigation"
import { PatientForm } from "@/components/patients/patient-form"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { usePatient, useUpdatePatient } from "@/hooks/use-patients"
import type { PatientFormData } from "@/lib/validations/patient"

interface EditPatientPageProps {
  params: {
    id: string
  }
}

export default function EditPatientPage({ params }: EditPatientPageProps) {
  const router = useRouter()
  const { data: patient, isLoading } = usePatient(params.id)
  const updatePatient = useUpdatePatient()

  const handleSubmit = async (data: PatientFormData) => {
    try {
      await updatePatient.mutateAsync({ id: params.id, patient: data })
      router.push(`/pacientes/${params.id}`)
    } catch (error) {
      // Error is handled by the hook
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Sidebar />
        <div className="md:ml-64">
          <Header />
          <main className="p-4 md:p-6">
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-background">
        <Sidebar />
        <div className="md:ml-64">
          <Header />
          <main className="p-4 md:p-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Paciente no encontrado</p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <div className="max-w-2xl mx-auto">
            <PatientForm
              patient={patient}
              title="Editar Paciente"
              onSubmit={handleSubmit}
              isLoading={updatePatient.isPending}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
