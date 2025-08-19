"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { usePatient } from "@/hooks/use-patients"
import { useAppointments } from "@/hooks/use-appointments"
import { StatusBadge } from "@/components/ui/status-badge"
import { dateUtils } from "@/lib/date-utils"
import { Edit, Calendar, Phone, Mail, User, CreditCard } from "lucide-react"

interface PatientDetailProps {
  patientId: string
}

export function PatientDetail({ patientId }: PatientDetailProps) {
  const { data: patient, isLoading: patientLoading } = usePatient(patientId)
  const { data: appointmentsData, isLoading: appointmentsLoading } = useAppointments(0, 5, {
    patientId,
  })

  if (patientLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Paciente no encontrado</p>
      </div>
    )
  }

  const age = dateUtils.now().diff(dateUtils.toLocal(patient.fechaNacimiento), "year")
  const appointments = appointmentsData?.content || []

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {patient.nombre} {patient.apellido}
          </h1>
          <p className="text-muted-foreground">Información del paciente</p>
        </div>
        <Button asChild>
          <Link href={`/pacientes/${patient.id}/edit`}>
            <Edit className="mr-2 h-4 w-4" />
            Editar Paciente
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="clinical-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Información Personal
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Nombre Completo</p>
                  <p className="text-lg">
                    {patient.nombre} {patient.apellido}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Edad</p>
                  <p className="text-lg">{age} años</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">DNI</p>
                  <Badge variant="outline" className="text-sm">
                    <CreditCard className="mr-1 h-3 w-3" />
                    {patient.dni}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Fecha de Nacimiento</p>
                  <p className="text-lg">{dateUtils.formatDate(patient.fechaNacimiento)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <div className="flex items-center">
                    <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                    <a href={`mailto:${patient.email}`} className="text-primary hover:underline">
                      {patient.email}
                    </a>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Teléfono</p>
                  <div className="flex items-center">
                    <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${patient.telefono}`} className="text-primary hover:underline">
                      {patient.telefono}
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="clinical-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  Últimas Citas
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/citas/nuevo?patientId=${patient.id}`}>Nueva Cita</Link>
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {appointmentsLoading ? (
                <div className="flex justify-center py-4">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              ) : appointments.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">No hay citas registradas</p>
              ) : (
                <div className="space-y-3">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">{appointment.especialidad.replace("_", " ")}</p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.doctor?.nombre} {appointment.doctor?.apellido}
                          </p>
                        </div>
                        <StatusBadge status={appointment.status} />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <p>{dateUtils.formatDateTime(appointment.startAt)}</p>
                      </div>
                      <div className="mt-2">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/citas/${appointment.id}`}>Ver Detalle</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
