"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"
import { useUpcomingAppointments } from "@/hooks/use-appointments"
import { dateUtils } from "@/lib/date-utils"
import { SPECIALTIES } from "@/lib/constants"
import { Calendar, ArrowRight } from "lucide-react"
import type { Specialty } from "@/lib/types"

export function UpcomingAppointments() {
  const { data: appointments = [], isLoading } = useUpcomingAppointments(5)

  const getSpecialtyLabel = (specialty: Specialty) => {
    return SPECIALTIES.find((s) => s.value === specialty)?.label || specialty
  }

  return (
    <Card className="clinical-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Próximas Citas
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/citas">
              Ver Todas
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>No hay citas próximas</p>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent" asChild>
              <Link href="/citas/nuevo">Agendar Primera Cita</Link>
            </Button>
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Médico</TableHead>
                  <TableHead>Especialidad</TableHead>
                  <TableHead>Fecha y Hora</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell className="font-medium">
                      {appointment.patient?.nombre} {appointment.patient?.apellido}
                    </TableCell>
                    <TableCell>
                      Dr. {appointment.doctor?.nombre} {appointment.doctor?.apellido}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{getSpecialtyLabel(appointment.especialidad)}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{dateUtils.formatDate(appointment.startAt)}</p>
                        <p className="text-sm text-muted-foreground">
                          {dateUtils.formatTime(appointment.startAt)} - {dateUtils.formatTime(appointment.endAt)}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={appointment.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/citas/${appointment.id}`}>Ver</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
