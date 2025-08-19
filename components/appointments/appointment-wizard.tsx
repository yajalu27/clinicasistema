"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { PatientSelector } from "./patient-selector"
import { SpecialtyDoctorSelector } from "./specialty-doctor-selector"
import { DateSelector } from "./date-selector"
import { AvailabilitySelector } from "./availability-selector"
import { AppointmentConfirmation } from "./appointment-confirmation"
import { useCreateAppointmentByDate } from "@/hooks/use-appointments"
import { dateUtils } from "@/lib/date-utils"
import type { Patient, Doctor, Specialty, AvailabilitySlot } from "@/lib/types"

interface WizardState {
  patient?: Patient
  specialty?: Specialty
  doctor?: Doctor
  date?: string
  selectedSlot?: AvailabilitySlot
  notes?: string
}

const STEPS = [
  { id: 1, title: "Seleccionar Paciente", description: "Busque y seleccione el paciente" },
  { id: 2, title: "Especialidad y Médico", description: "Elija la especialidad y opcionalmente el médico" },
  { id: 3, title: "Fecha", description: "Seleccione la fecha de la cita" },
  { id: 4, title: "Disponibilidad", description: "Elija el horario disponible" },
  { id: 5, title: "Confirmación", description: "Revise y confirme la cita" },
]

export function AppointmentWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [wizardState, setWizardState] = useState<WizardState>({})
  const router = useRouter()
  const createAppointment = useCreateAppointmentByDate()

  const updateWizardState = (updates: Partial<WizardState>) => {
    setWizardState((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleConfirm = async () => {
    if (!wizardState.patient || !wizardState.specialty || !wizardState.date || !wizardState.selectedSlot) {
      return
    }

    const appointmentData = {
      patientId: wizardState.patient.id,
      doctorId: wizardState.doctor?.id,
      specialty: wizardState.specialty,
      date: wizardState.date,
      time: dateUtils.formatTime(wizardState.selectedSlot.startAt),
      durationMinutes: 30,
      notes: wizardState.notes,
    }

    try {
      const result = await createAppointment.mutateAsync(appointmentData)
      router.push(`/citas/${result.id}`)
    } catch (error) {
      // Error is handled by the hook
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!wizardState.patient
      case 2:
        return !!wizardState.specialty
      case 3:
        return !!wizardState.date
      case 4:
        return !!wizardState.selectedSlot
      case 5:
        return true
      default:
        return false
    }
  }

  const progress = (currentStep / STEPS.length) * 100

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="clinical-card">
        <CardHeader>
          <CardTitle>Agendar Nueva Cita</CardTitle>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                Paso {currentStep} de {STEPS.length}
              </span>
              <span>{Math.round(progress)}% completado</span>
            </div>
            <Progress
              value={progress}
              className="w-full"
              aria-label={`Progreso del asistente de citas: ${Math.round(progress)}% completado`}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <h2 className="text-xl font-semibold" id="step-title">
              {STEPS[currentStep - 1].title}
            </h2>
            <p className="text-muted-foreground" id="step-description">
              {STEPS[currentStep - 1].description}
            </p>
          </div>

          <div className="min-h-[400px]" role="main" aria-labelledby="step-title" aria-describedby="step-description">
            {currentStep === 1 && (
              <PatientSelector
                selectedPatient={wizardState.patient}
                onPatientSelect={(patient) => updateWizardState({ patient })}
              />
            )}

            {currentStep === 2 && (
              <SpecialtyDoctorSelector
                selectedSpecialty={wizardState.specialty}
                selectedDoctor={wizardState.doctor}
                onSpecialtySelect={(specialty) => updateWizardState({ specialty, doctor: undefined })}
                onDoctorSelect={(doctor) => updateWizardState({ doctor })}
              />
            )}

            {currentStep === 3 && (
              <DateSelector
                selectedDate={wizardState.date}
                onDateSelect={(date) => updateWizardState({ date, selectedSlot: undefined })}
              />
            )}

            {currentStep === 4 && wizardState.date && (
              <AvailabilitySelector
                date={wizardState.date}
                doctorId={wizardState.doctor?.id}
                specialty={wizardState.specialty}
                selectedSlot={wizardState.selectedSlot}
                onSlotSelect={(selectedSlot) => updateWizardState({ selectedSlot })}
              />
            )}

            {currentStep === 5 && (
              <AppointmentConfirmation
                wizardState={wizardState}
                onNotesChange={(notes) => updateWizardState({ notes })}
              />
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between space-y-2 sm:space-y-0 pt-6 border-t">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} aria-label="Ir al paso anterior">
              Anterior
            </Button>

            {currentStep < STEPS.length ? (
              <Button onClick={nextStep} disabled={!canProceed()} aria-label="Ir al siguiente paso">
                Siguiente
              </Button>
            ) : (
              <Button
                onClick={handleConfirm}
                disabled={!canProceed() || createAppointment.isPending}
                aria-label="Confirmar y crear la cita"
                aria-describedby={createAppointment.isPending ? "confirm-loading" : undefined}
              >
                {createAppointment.isPending ? "Agendando..." : "Confirmar Cita"}
              </Button>
            )}
            {createAppointment.isPending && (
              <span id="confirm-loading" className="sr-only" aria-live="polite">
                Creando la cita, por favor espere
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
