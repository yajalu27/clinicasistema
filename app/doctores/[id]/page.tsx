import { DoctorDetail } from "@/components/doctors/doctor-detail"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

interface DoctorDetailPageProps {
  params: {
    id: string
  }
}

export default function DoctorDetailPage({ params }: DoctorDetailPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <DoctorDetail doctorId={params.id} />
        </main>
      </div>
    </div>
  )
}
