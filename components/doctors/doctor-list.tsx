"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
import { Badge } from "@/components/ui/badge"
import { useDoctors, useDeleteDoctor } from "@/hooks/use-doctors"
import { SPECIALTIES } from "@/lib/constants"
import { Plus, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Stethoscope } from "lucide-react"
import type { Specialty } from "@/lib/types"

export function DoctorList() {
  const [page, setPage] = useState(0)
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | undefined>()

  const { data: doctorsData, isLoading } = useDoctors(page, 10, selectedSpecialty)
  const deleteDoctor = useDeleteDoctor()

  const handleDelete = async (id: string) => {
    await deleteDoctor.mutateAsync(id)
  }

  const handleSpecialtyChange = (value: string) => {
    setSelectedSpecialty(value === "all" ? undefined : (value as Specialty))
    setPage(0) // Reset to first page when filtering
  }

  const totalPages = doctorsData?.totalPages || 0
  const doctors = doctorsData?.content || []

  const getSpecialtyLabel = (specialty: Specialty) => {
    return SPECIALTIES.find((s) => s.value === specialty)?.label || specialty
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Médicos</h1>
          <p className="text-muted-foreground">Gestiona la información de los médicos</p>
        </div>
        <Button asChild>
          <Link href="/doctores/nuevo">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Médico
          </Link>
        </Button>
      </div>

      <Card className="clinical-card">
        <CardHeader>
          <CardTitle>Lista de Médicos</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <Stethoscope className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedSpecialty || "all"} onValueChange={handleSpecialtyChange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrar por especialidad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las especialidades</SelectItem>
                  {SPECIALTIES.map((specialty) => (
                    <SelectItem key={specialty.value} value={specialty.value}>
                      {specialty.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Especialidad</TableHead>
                      <TableHead>Licencia</TableHead>
                      <TableHead>Teléfono</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {doctors.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No se encontraron médicos
                        </TableCell>
                      </TableRow>
                    ) : (
                      doctors.map((doctor) => (
                        <TableRow key={doctor.id}>
                          <TableCell className="font-medium">
                            Dr. {doctor.nombre} {doctor.apellido}
                          </TableCell>
                          <TableCell>{doctor.email}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{getSpecialtyLabel(doctor.especialidad)}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{doctor.numeroLicencia}</Badge>
                          </TableCell>
                          <TableCell>{doctor.telefono}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/doctores/${doctor.id}`}>
                                  <Eye className="h-4 w-4" />
                                </Link>
                              </Button>
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/doctores/${doctor.id}/edit`}>
                                  <Edit className="h-4 w-4" />
                                </Link>
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>¿Eliminar médico?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Esta acción no se puede deshacer. Se eliminará permanentemente la información del
                                      Dr. {doctor.nombre} {doctor.apellido}.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDelete(doctor.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Eliminar
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between space-x-2 py-4">
                  <div className="text-sm text-muted-foreground">
                    Página {page + 1} de {totalPages}
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page === 0}>
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page + 1)}
                      disabled={page >= totalPages - 1}
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
