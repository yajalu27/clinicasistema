import { AppointmentDetail } from "@/components/appointments/appointment-detail"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

interface AppointmentDetailPageProps {
  params: {
    id: string
  }
}

export default function AppointmentDetailPage({ params }: AppointmentDetailPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <AppointmentDetail appointmentId={params.id} />
        </main>
      </div>
    </div>
  )
}
