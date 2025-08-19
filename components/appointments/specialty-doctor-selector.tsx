"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useDoctorsBySpecialty } from "@/hooks/use-doctors"
import { SPECIALTIES } from "@/lib/constants"
import { Stethoscope, User, Check } from "lucide-react"
import type { Doctor, Specialty } from "@/lib/types"

interface SpecialtyDoctorSelectorProps {
  selectedSpecialty?: Specialty
  selectedDoctor?: Doctor
  onSpecialtySelect: (specialty: Specialty) => void
  onDoctorSelect: (doctor?: Doctor) => void
}

export function SpecialtyDoctorSelector({
  selectedSpecialty,
  selectedDoctor,
  onSpecialtySelect,
  onDoctorSelect,
}: SpecialtyDoctorSelectorProps) {
  const { data: doctors = [], isLoading } = useDoctorsBySpecialty(selectedSpecialty!)

  const getSpecialtyLabel = (specialty: Specialty) => {
    return SPECIALTIES.find((s) => s.value === specialty)?.label || specialty
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Especialidad *</label>
        <Select value={selectedSpecialty} onValueChange={(value) => onSpecialtySelect(value as Specialty)}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccione una especialidad" />
          </SelectTrigger>
          <SelectContent>
            {SPECIALTIES.map((specialty) => (
              <SelectItem key={specialty.value} value={specialty.value}>
                <div className="flex items-center">
                  <Stethoscope className="mr-2 h-4 w-4" />
                  {specialty.label}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedSpecialty && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Médico (Opcional)</label>
            <Button variant="outline" size="sm" onClick={() => onDoctorSelect(undefined)}>
              Cualquier médico
            </Button>
          </div>

          {selectedDoctor && (
            <Card className="border-primary bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-full">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">
                        Dr. {selectedDoctor.nombre} {selectedDoctor.apellido}
                      </p>
                      <p className="text-sm text-muted-foreground">{selectedDoctor.email}</p>
                      <Badge variant="outline" className="mt-1">
                        {selectedDoctor.numeroLicencia}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => onDoctorSelect(undefined)}>
                    Cambiar
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!selectedDoctor && (
            <div className="space-y-2">
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                </div>
              ) : doctors.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Stethoscope className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No hay médicos disponibles para {getSpecialtyLabel(selectedSpecialty)}</p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground mb-4">
                    Médicos disponibles para {getSpecialtyLabel(selectedSpecialty)}:
                  </p>
                  {doctors.map((doctor) => (
                    <Card
                      key={doctor.id}
                      className="cursor-pointer hover:bg-accent"
                      onClick={() => onDoctorSelect(doctor)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-10 h-10 bg-secondary text-secondary-foreground rounded-full">
                            <User className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">
                              Dr. {doctor.nombre} {doctor.apellido}
                            </p>
                            <p className="text-sm text-muted-foreground">{doctor.email}</p>
                            <Badge variant="outline" className="mt-1">
                              {doctor.numeroLicencia}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
