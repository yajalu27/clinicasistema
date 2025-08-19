"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAppointment, useRescheduleAppointment, useCancelAppointment } from "@/hooks/use-appointments"
import { dateUtils } from "@/lib/date-utils"
import { SPECIALTIES } from "@/lib/constants"
import { Calendar, Clock, User, Stethoscope, Phone, Mail, Edit, Trash2 } from "lucide-react"

interface AppointmentDetailProps {
  appointmentId: string
}

export function AppointmentDetail({ appointmentId }: AppointmentDetailProps) {
  const [rescheduleNotes, setRescheduleNotes] = useState("")
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false)

  const { data: appointment, isLoading } = useAppointment(appointmentId)
  const rescheduleAppointment = useRescheduleAppointment()
  const cancelAppointment = useCancelAppointment()

  const handleReschedule = async () => {
    // This is a simplified reschedule - in a real app, you'd want a full date/time picker
    const newDateTime = prompt("Ingrese nueva fecha y hora (YYYY-MM-DD HH:mm):")
    if (newDateTime) {
      try {
        const startAt = dateUtils.toISO(newDateTime)
        await rescheduleAppointment.mutateAsync({
          id: appointmentId,
          reschedule: { startAt, notes: rescheduleNotes },
        })
        setIsRescheduleOpen(false)
        setRescheduleNotes("")
      } catch (error) {
        // Error handled by hook
      }
    }
  }

  const handleCancel = async () => {
    try {
      await cancelAppointment.mutateAsync(appointmentId)
    } catch (error) {
      // Error handled by hook
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!appointment) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Cita no encontrada</p>
      </div>
    )
  }

  const specialtyLabel =
    SPECIALTIES.find((s) => s.value === appointment.especialidad)?.label || appointment.especialidad
  const canModify = appointment.status === "PROGRAMADO" || appointment.status === "REPROGRAMADO"

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Detalle de Cita</h1>
          <p className="text-muted-foreground">Información completa de la cita médica</p>
        </div>
        <div className="flex space-x-2">
          {canModify && (
            <>
              <Dialog open={isRescheduleOpen} onOpenChange={setIsRescheduleOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Edit className="mr-2 h-4 w-4" />
                    Reprogramar
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reprogramar Cita</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="reschedule-notes">Notas (Opcional)</Label>
                      <Textarea
                        id="reschedule-notes"
                        placeholder="Motivo de la reprogramación..."
                        value={rescheduleNotes}
                        onChange={(e) => setRescheduleNotes(e.target.value)}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsRescheduleOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleReschedule} disabled={rescheduleAppointment.isPending}>
                        {rescheduleAppointment.isPending ? "Reprogramando..." : "Reprogramar"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Cancelar
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Cancelar cita?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta acción no se puede deshacer. La cita será cancelada permanentemente.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>No, mantener cita</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCancel} className="bg-destructive text-destructive-foreground">
                      Sí, cancelar cita
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="clinical-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Información de la Cita
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Fecha</p>
                  <p className="text-lg font-medium">{dateUtils.formatDate(appointment.startAt)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Horario</p>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p className="text-lg font-medium">
                      {dateUtils.formatTime(appointment.startAt)} - {dateUtils.formatTime(appointment.endAt)}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Especialidad</p>
                  <Badge variant="secondary" className="text-sm">
                    <Stethoscope className="mr-1 h-3 w-3" />
                    {specialtyLabel}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Estado</p>
                  <StatusBadge status={appointment.status} />
                </div>
              </div>

              {appointment.notes && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Notas</p>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm">{appointment.notes}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="clinical-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Información del Paciente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-medium">
                    {appointment.patient?.nombre} {appointment.patient?.apellido}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center">
                      <Mail className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{appointment.patient?.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{appointment.patient?.telefono}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="mt-2">
                    {appointment.patient?.dni}
                  </Badge>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/pacientes/${appointment.patient?.id}`}>Ver Perfil</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="clinical-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Stethoscope className="mr-2 h-5 w-5" />
                Información del Médico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-lg font-medium">
                    Dr. {appointment.doctor?.nombre} {appointment.doctor?.apellido}
                  </p>
                  <p className="text-sm text-muted-foreground">{specialtyLabel}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{appointment.doctor?.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{appointment.doctor?.telefono}</span>
                  </div>
                </div>

                <Badge variant="outline">{appointment.doctor?.numeroLicencia}</Badge>

                <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                  <Link href={`/doctores/${appointment.doctor?.id}`}>Ver Perfil</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
