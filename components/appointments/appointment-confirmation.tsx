"use client"

import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { dateUtils } from "@/lib/date-utils"
import { SPECIALTIES } from "@/lib/constants"
import { User, Stethoscope, Calendar, Clock, FileText } from "lucide-react"

interface WizardState {
  patient?: any
  specialty?: any
  doctor?: any
  date?: string
  selectedSlot?: any
  notes?: string
}

interface AppointmentConfirmationProps {
  wizardState: WizardState
  onNotesChange: (notes: string) => void
}

export function AppointmentConfirmation({ wizardState, onNotesChange }: AppointmentConfirmationProps) {
  const { patient, specialty, doctor, date, selectedSlot, notes } = wizardState

  const specialtyLabel = SPECIALTIES.find((s) => s.value === specialty)?.label || specialty

  const formatTimeSlot = (slot: any) => {
    const start = dateUtils.formatTime(slot.startAt)
    const end = dateUtils.formatTime(slot.endAt)
    return `${start} - ${end}`
  }

  return (
    <div className="space-y-6">
      <Card className="clinical-card">
        <CardHeader>
          <CardTitle>Resumen de la Cita</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center text-sm font-medium text-muted-foreground">
                <User className="mr-2 h-4 w-4" />
                Paciente
              </div>
              <p className="font-medium">
                {patient?.nombre} {patient?.apellido}
              </p>
              <p className="text-sm text-muted-foreground">{patient?.email}</p>
              <Badge variant="outline">{patient?.dni}</Badge>
            </div>

            <div className="space-y-2">
              <div className="flex items-center text-sm font-medium text-muted-foreground">
                <Stethoscope className="mr-2 h-4 w-4" />
                Especialidad y Médico
              </div>
              <p className="font-medium">{specialtyLabel}</p>
              {doctor ? (
                <p className="text-sm text-muted-foreground">
                  Dr. {doctor.nombre} {doctor.apellido}
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">Cualquier médico disponible</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center text-sm font-medium text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                Fecha
              </div>
              <p className="font-medium">{dateUtils.formatDate(date!)}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center text-sm font-medium text-muted-foreground">
                <Clock className="mr-2 h-4 w-4" />
                Horario
              </div>
              <p className="font-medium">{formatTimeSlot(selectedSlot)}</p>
              <Badge variant="default">30 minutos</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="clinical-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Notas Adicionales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="notes">Observaciones (Opcional)</Label>
            <Textarea
              id="notes"
              placeholder="Ingrese cualquier información adicional sobre la cita..."
              value={notes || ""}
              onChange={(e) => onNotesChange(e.target.value)}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
