"use client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { patientSchema, type PatientFormData } from "@/lib/validations/patient"
import type { Patient } from "@/lib/types"

interface PatientFormProps {
  patient?: Patient
  onSubmit: (data: PatientFormData) => void
  isLoading?: boolean
  title: string
}

export function PatientForm({ patient, onSubmit, isLoading, title }: PatientFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: patient
      ? {
          nombre: patient.nombre,
          apellido: patient.apellido,
          email: patient.email,
          dni: patient.dni,
          fechaNacimiento: patient.fechaNacimiento,
          telefono: patient.telefono,
        }
      : undefined,
  })

  return (
    <Card className="clinical-card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                {...register("nombre")}
                className="clinical-input"
                placeholder="Ingrese el nombre"
                aria-invalid={errors.nombre ? "true" : "false"}
                aria-describedby={errors.nombre ? "nombre-error" : undefined}
              />
              {errors.nombre && (
                <p id="nombre-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.nombre.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="apellido">Apellido *</Label>
              <Input
                id="apellido"
                {...register("apellido")}
                className="clinical-input"
                placeholder="Ingrese el apellido"
                aria-invalid={errors.apellido ? "true" : "false"}
                aria-describedby={errors.apellido ? "apellido-error" : undefined}
              />
              {errors.apellido && (
                <p id="apellido-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.apellido.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                className="clinical-input"
                placeholder="ejemplo@correo.com"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="dni">DNI *</Label>
              <Input
                id="dni"
                {...register("dni")}
                className="clinical-input"
                placeholder="12345678"
                maxLength={13}
                aria-invalid={errors.dni ? "true" : "false"}
                aria-describedby={errors.dni ? "dni-error" : undefined}
              />
              {errors.dni && (
                <p id="dni-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.dni.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
              <Input
                id="fechaNacimiento"
                type="date"
                {...register("fechaNacimiento")}
                className="clinical-input"
                aria-invalid={errors.fechaNacimiento ? "true" : "false"}
                aria-describedby={errors.fechaNacimiento ? "fecha-error" : undefined}
              />
              {errors.fechaNacimiento && (
                <p id="fecha-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.fechaNacimiento.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono *</Label>
              <Input
                id="telefono"
                {...register("telefono")}
                className="clinical-input"
                placeholder="+593 99 123 4567"
                aria-invalid={errors.telefono ? "true" : "false"}
                aria-describedby={errors.telefono ? "telefono-error" : undefined}
              />
              {errors.telefono && (
                <p id="telefono-error" className="text-sm text-destructive" role="alert" aria-live="polite">
                  {errors.telefono.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading} aria-describedby={isLoading ? "loading-status" : undefined}>
              {isLoading ? "Guardando..." : patient ? "Actualizar" : "Crear"} Paciente
            </Button>
            {isLoading && (
              <span id="loading-status" className="sr-only" aria-live="polite">
                Guardando información del paciente, por favor espere
              </span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
