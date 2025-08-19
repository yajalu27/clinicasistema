"use client"

import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent } from "@/components/ui/card"
import { dateUtils } from "@/lib/date-utils"

interface DateSelectorProps {
  selectedDate?: string
  onDateSelect: (date: string) => void
}

export function DateSelector({ selectedDate, onDateSelect }: DateSelectorProps) {
  const today = dateUtils.now().toDate()
  const maxDate = dateUtils.now().add(3, "month").toDate()

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      const formattedDate = dateUtils.toLocal(date.toISOString()).format("YYYY-MM-DD")
      onDateSelect(formattedDate)
    }
  }

  const selectedDateObj = selectedDate ? dateUtils.toLocal(selectedDate).toDate() : undefined

  return (
    <div className="flex justify-center">
      <Card className="clinical-card">
        <CardContent className="p-6">
          <Calendar
            mode="single"
            selected={selectedDateObj}
            onSelect={handleDateSelect}
            disabled={(date) => date < today || date > maxDate}
            className="rounded-md border"
          />
          <div className="mt-4 text-sm text-muted-foreground text-center">
            <p>Seleccione una fecha para la cita</p>
            <p>Disponible hasta {dateUtils.formatDate(maxDate)}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
