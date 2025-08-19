"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useDoctorAvailability } from "@/hooks/use-appointments"
import { useDoctorsBySpecialty } from "@/hooks/use-doctors"
import { dateUtils } from "@/lib/date-utils"
import { Clock, Calendar } from "lucide-react"
import type { AvailabilitySlot, Specialty } from "@/lib/types"

interface AvailabilitySelectorProps {
  date: string
  doctorId?: string
  specialty?: Specialty
  selectedSlot?: AvailabilitySlot
  onSlotSelect: (slot: AvailabilitySlot) => void
}

export function AvailabilitySelector({
  date,
  doctorId,
  specialty,
  selectedSlot,
  onSlotSelect,
}: AvailabilitySelectorProps) {
  const { data: doctors = [] } = useDoctorsBySpecialty(specialty!)

  // If no specific doctor is selected, use the first available doctor for availability check
  const targetDoctorId = doctorId || doctors[0]?.id

  const { data: availability, isLoading } = useDoctorAvailability(targetDoctorId!, date)

  if (!targetDoctorId) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
        <p>No hay médicos disponibles para esta especialidad</p>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!availability || availability.available.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Clock className="mx-auto h-12 w-12 mb-4 opacity-50" />
        <p>No hay horarios disponibles para esta fecha</p>
        <p className="text-sm">Intente con otra fecha</p>
      </div>
    )
  }

  const formatTimeSlot = (slot: AvailabilitySlot) => {
    const start = dateUtils.formatTime(slot.startAt)
    const end = dateUtils.formatTime(slot.endAt)
    return `${start} - ${end}`
  }

  return (
    <div className="space-y-4">
      <Card className="clinical-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Horarios Disponibles - {dateUtils.formatDate(date)}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {availability.available.map((slot, index) => {
              const isSelected = selectedSlot?.startAt === slot.startAt
              return (
                <Button
                  key={index}
                  variant={isSelected ? "default" : "outline"}
                  className="h-auto p-3 flex flex-col items-center"
                  onClick={() => onSlotSelect(slot)}
                >
                  <Clock className="h-4 w-4 mb-1" />
                  <span className="text-sm font-medium">{formatTimeSlot(slot)}</span>
                </Button>
              )
            })}
          </div>

          {selectedSlot && (
            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Badge variant="default">Seleccionado</Badge>
                <span className="font-medium">{formatTimeSlot(selectedSlot)}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {dateUtils.formatDate(date)} a las {dateUtils.formatTime(selectedSlot.startAt)}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
