"use client"

import { useRouter } from "next/navigation"
import { DoctorForm } from "@/components/doctors/doctor-form"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { useCreateDoctor } from "@/hooks/use-doctors"
import type { DoctorFormData } from "@/lib/validations/doctor"

export default function NewDoctorPage() {
  const router = useRouter()
  const createDoctor = useCreateDoctor()

  const handleSubmit = async (data: DoctorFormData) => {
    try {
      await createDoctor.mutateAsync(data)
      router.push("/doctores")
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
            <DoctorForm title="Crear Nuevo Médico" onSubmit={handleSubmit} isLoading={createDoctor.isPending} />
          </div>
        </main>
      </div>
    </div>
  )
}
