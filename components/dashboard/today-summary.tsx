"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"
import { useTodayAppointments } from "@/hooks/use-appointments"
import { dateUtils } from "@/lib/date-utils"
import { SPECIALTIES } from "@/lib/constants"
import { CalendarDays } from "lucide-react"
import type { Specialty } from "@/lib/types"

export function TodaySummary() {
  const { data: appointments = [], isLoading } = useTodayAppointments()

  const getSpecialtyLabel = (specialty: Specialty) => {
    return SPECIALTIES.find((s) => s.value === specialty)?.label || specialty
  }

  const sortedAppointments = appointments.sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())

  return (
    <Card className="clinical-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <CalendarDays className="mr-2 h-5 w-5" />
          Citas de Hoy - {dateUtils.formatDate(dateUtils.now().toISOString())}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CalendarDays className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>No hay citas programadas para hoy</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <p className="font-medium">
                      {appointment.patient?.nombre} {appointment.patient?.apellido}
                    </p>
                    <Badge variant="secondary">{getSpecialtyLabel(appointment.especialidad)}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Dr. {appointment.doctor?.nombre} {appointment.doctor?.apellido}
                  </p>
                  <p className="text-sm font-medium">
                    {dateUtils.formatTime(appointment.startAt)} - {dateUtils.formatTime(appointment.endAt)}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
