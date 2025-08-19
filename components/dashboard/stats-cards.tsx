"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { usePatients } from "@/hooks/use-patients"
import { useDoctors } from "@/hooks/use-doctors"
import { useTodayAppointments } from "@/hooks/use-appointments"
import { Users, UserCheck, Calendar, Clock } from "lucide-react"

export function StatsCards() {
  const { data: patientsData, isLoading: patientsLoading } = usePatients(0, 1)
  const { data: doctorsData, isLoading: doctorsLoading } = useDoctors(0, 1)
  const { data: todayAppointments = [], isLoading: appointmentsLoading } = useTodayAppointments()

  const totalPatients = patientsData?.totalElements || 0
  const totalDoctors = doctorsData?.totalElements || 0
  const todayAppointmentsCount = todayAppointments.length
  const completedToday = todayAppointments.filter((apt) => apt.status === "COMPLETADO").length

  const stats = [
    {
      title: "Total Pacientes",
      value: totalPatients.toLocaleString(),
      description: "Pacientes registrados",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
      isLoading: patientsLoading,
    },
    {
      title: "Total Médicos",
      value: totalDoctors.toLocaleString(),
      description: "Médicos activos",
      icon: UserCheck,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
      isLoading: doctorsLoading,
    },
    {
      title: "Citas de Hoy",
      value: todayAppointmentsCount.toLocaleString(),
      description: "Citas programadas hoy",
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
      isLoading: appointmentsLoading,
    },
    {
      title: "Completadas Hoy",
      value: completedToday.toLocaleString(),
      description: "Citas completadas",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
      isLoading: appointmentsLoading,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="clinical-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} aria-hidden="true" />
            </div>
          </CardHeader>
          <CardContent>
            {stat.isLoading ? (
              <div className="flex items-center space-x-2" role="status" aria-label="Cargando estadística">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                <span className="sr-only">Cargando...</span>
              </div>
            ) : (
              <>
                <div className="text-2xl font-bold" aria-label={`${stat.title}: ${stat.value}`}>
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
