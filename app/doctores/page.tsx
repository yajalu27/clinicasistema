import { DoctorList } from "@/components/doctors/doctor-list"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="p-4 md:p-6">
          <DoctorList />
        </main>
      </div>
    </div>
  )
}
