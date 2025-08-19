"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useSearchPatients } from "@/hooks/use-patients"
import { useDebounce } from "@/hooks/use-debounce"
import { dateUtils } from "@/lib/date-utils"
import { Search, User, Check } from "lucide-react"
import type { Patient } from "@/lib/types"

interface PatientSelectorProps {
  selectedPatient?: Patient
  onPatientSelect: (patient: Patient) => void
}

export function PatientSelector({ selectedPatient, onPatientSelect }: PatientSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const debouncedQuery = useDebounce(searchQuery, 300)

  const { data: patients = [], isLoading } = useSearchPatients(debouncedQuery)

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar paciente por nombre, email o DNI..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {selectedPatient && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-full">
                  <Check className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">
                    {selectedPatient.nombre} {selectedPatient.apellido}
                  </p>
                  <p className="text-sm text-muted-foreground">{selectedPatient.email}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline">{selectedPatient.dni}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {dateUtils.now().diff(dateUtils.toLocal(selectedPatient.fechaNacimiento), "year")} años
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSearchQuery("")}>
                Cambiar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {searchQuery && !selectedPatient && (
        <div className="space-y-2">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            </div>
          ) : patients.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No se encontraron pacientes</p>
              <p className="text-sm">Intente con otro término de búsqueda</p>
            </div>
          ) : (
            patients.map((patient) => (
              <Card
                key={patient.id}
                className="cursor-pointer hover:bg-accent"
                onClick={() => onPatientSelect(patient)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-secondary text-secondary-foreground rounded-full">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">
                        {patient.nombre} {patient.apellido}
                      </p>
                      <p className="text-sm text-muted-foreground">{patient.email}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline">{patient.dni}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {dateUtils.now().diff(dateUtils.toLocal(patient.fechaNacimiento), "year")} años
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {!searchQuery && !selectedPatient && (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="mx-auto h-12 w-12 mb-4 opacity-50" />
          <p>Comience escribiendo para buscar pacientes</p>
        </div>
      )}
    </div>
  )
}
