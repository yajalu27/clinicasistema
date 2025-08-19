"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { doctorSchema, type DoctorFormData } from "@/lib/validations/doctor"
import { SPECIALTIES } from "@/lib/constants"
import type { Doctor } from "@/lib/types"

interface DoctorFormProps {
  doctor?: Doctor
  onSubmit: (data: DoctorFormData) => void
  isLoading?: boolean
  title: string
}

export function DoctorForm({ doctor, onSubmit, isLoading, title }: DoctorFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: doctor
      ? {
          nombre: doctor.nombre,
          apellido: doctor.apellido,
          email: doctor.email,
          numeroLicencia: doctor.numeroLicencia,
          especialidad: doctor.especialidad,
          telefono: doctor.telefono,
        }
      : undefined,
  })

  const selectedSpecialty = watch("especialidad")

  return (
    <Card className="clinical-card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input id="nombre" {...register("nombre")} className="clinical-input" placeholder="Ingrese el nombre" />
              {errors.nombre && <p className="text-sm text-destructive">{errors.nombre.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="apellido">Apellido *</Label>
              <Input
                id="apellido"
                {...register("apellido")}
                className="clinical-input"
                placeholder="Ingrese el apellido"
              />
              {errors.apellido && <p className="text-sm text-destructive">{errors.apellido.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                className="clinical-input"
                placeholder="doctor@hospital.com"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="numeroLicencia">Número de Licencia *</Label>
              <Input
                id="numeroLicencia"
                {...register("numeroLicencia")}
                className="clinical-input"
                placeholder="LIC-12345"
                style={{ textTransform: "uppercase" }}
              />
              {errors.numeroLicencia && <p className="text-sm text-destructive">{errors.numeroLicencia.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="especialidad">Especialidad *</Label>
              <Select value={selectedSpecialty} onValueChange={(value) => setValue("especialidad", value as any)}>
                <SelectTrigger className="clinical-input">
                  <SelectValue placeholder="Seleccione una especialidad" />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALTIES.map((specialty) => (
                    <SelectItem key={specialty.value} value={specialty.value}>
                      {specialty.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.especialidad && <p className="text-sm text-destructive">{errors.especialidad.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono *</Label>
              <Input
                id="telefono"
                {...register("telefono")}
                className="clinical-input"
                placeholder="+593 99 123 4567"
              />
              {errors.telefono && <p className="text-sm text-destructive">{errors.telefono.message}</p>}
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : doctor ? "Actualizar" : "Crear"} Médico
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
