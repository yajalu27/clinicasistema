import { PatientDetail } from "@/components/patients/patient-detail"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

interface PatientDetailPageProps {
  params: {
    id: string
  }
}

export default function PatientDetailPage({ params }: PatientDetailPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <PatientDetail patientId={params.id} />
        </main>
      </div>
    </div>
  )
}
