"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Users, UserCheck, Calendar } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Nuevo Paciente",
      description: "Registrar un nuevo paciente",
      href: "/pacientes/nuevo",
      icon: Users,
      color: "bg-blue-500 hover:bg-blue-600",
    },
    {
      title: "Nuevo Médico",
      description: "Registrar un nuevo médico",
      href: "/doctores/nuevo",
      icon: UserCheck,
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      title: "Agendar Cita",
      description: "Programar una nueva cita",
      href: "/citas/nuevo",
      icon: Calendar,
      color: "bg-purple-500 hover:bg-purple-600",
    },
  ]

  return (
    <Card className="clinical-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Plus className="mr-2 h-5 w-5" />
          Acciones Rápidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {actions.map((action) => (
            <Button key={action.title} asChild className={`h-auto p-4 ${action.color} text-white`}>
              <Link href={action.href}>
                <div className="flex flex-col items-center space-y-2">
                  <action.icon className="h-6 w-6" />
                  <div className="text-center">
                    <p className="font-medium">{action.title}</p>
                    <p className="text-xs opacity-90">{action.description}</p>
                  </div>
                </div>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
