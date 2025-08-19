"use client"

import { useRouter } from "next/navigation"
import { DoctorForm } from "@/components/doctors/doctor-form"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { useDoctor, useUpdateDoctor } from "@/hooks/use-doctors"
import type { DoctorFormData } from "@/lib/validations/doctor"

interface EditDoctorPageProps {
  params: {
    id: string
  }
}

export default function EditDoctorPage({ params }: EditDoctorPageProps) {
  const router = useRouter()
  const { data: doctor, isLoading } = useDoctor(params.id)
  const updateDoctor = useUpdateDoctor()

  const handleSubmit = async (data: DoctorFormData) => {
    try {
      await updateDoctor.mutateAsync({ id: params.id, doctor: data })
      router.push(`/doctores/${params.id}`)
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

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Sidebar />
        <div className="md:ml-64">
          <Header />
          <main className="p-4 md:p-6">
            <div className="text-center py-8">
              <p className="text-muted-foreground">Médico no encontrado</p>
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
            <DoctorForm
              doctor={doctor}
              title="Editar Médico"
              onSubmit={handleSubmit}
              isLoading={updateDoctor.isPending}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
