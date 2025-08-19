# Sistema Clínico - Frontend

Un sistema completo de gestión clínica desarrollado con Next.js, TypeScript, y Tailwind CSS.

## Características

- **Gestión de Pacientes**: CRUD completo con validaciones
- **Gestión de Médicos**: Administración por especialidades
- **Sistema de Citas**: Asistente de agendamiento con verificación de disponibilidad
- **Dashboard**: Métricas en tiempo real y accesos rápidos
- **Responsive**: Optimizado para escritorio, tablet y móvil
- **Accesible**: Cumple con estándares WCAG AA
- **Modo Oscuro**: Soporte completo para tema claro/oscuro

## Tecnologías

- **Frontend**: Next.js 14, React 18, TypeScript
- **Estilos**: Tailwind CSS v4, shadcn/ui
- **Estado**: TanStack Query (React Query)
- **HTTP**: Axios con interceptores
- **Fechas**: Day.js con timezone (America/Guayaquil)
- **Validación**: Zod + React Hook Form
- **Iconos**: Lucide React

## Instalación

1. **Clonar el repositorio**
\`\`\`bash
git clone <repository-url>
cd sistema-clinico
\`\`\`

2. **Instalar dependencias**
\`\`\`bash
npm install
\`\`\`

3. **Configurar variables de entorno**
\`\`\`bash
cp .env.example .env.local
\`\`\`

Editar `.env.local`:
\`\`\`env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
\`\`\`

4. **Ejecutar en desarrollo**
\`\`\`bash
npm run dev
\`\`\`

La aplicación estará disponible en `http://localhost:3000`

## Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linter de código

## Estructura del Proyecto

\`\`\`
├── app/                    # App Router de Next.js
│   ├── pacientes/         # Páginas de pacientes
│   ├── doctores/          # Páginas de médicos
│   ├── citas/             # Páginas de citas
│   └── page.tsx           # Dashboard principal
├── components/            # Componentes reutilizables
│   ├── ui/                # Componentes base (shadcn/ui)
│   ├── layout/            # Componentes de layout
│   ├── patients/          # Componentes de pacientes
│   ├── doctors/           # Componentes de médicos
│   ├── appointments/      # Componentes de citas
│   └── dashboard/         # Componentes del dashboard
├── hooks/                 # Custom hooks (React Query)
├── lib/                   # Utilidades y configuración
│   ├── api/               # Servicios de API
│   ├── validations/       # Esquemas de validación
│   └── utils.ts           # Utilidades generales
└── types/                 # Definiciones de TypeScript
\`\`\`

## API Gateway

El frontend consume un API Gateway que expone los siguientes endpoints:

### Pacientes
- `GET /pacientes` - Lista paginada
- `GET /pacientes/{id}` - Detalle
- `POST /pacientes` - Crear
- `PUT /pacientes/{id}` - Actualizar
- `DELETE /pacientes/{id}` - Eliminar

### Médicos
- `GET /doctores` - Lista paginada
- `GET /doctores/{id}` - Detalle
- `POST /doctores` - Crear
- `PUT /doctores/{id}` - Actualizar
- `DELETE /doctores/{id}` - Eliminar

### Citas
- `GET /appointments/availability` - Disponibilidad del médico
- `POST /appointments/by-date` - Crear cita por fecha/hora
- `POST /appointments` - Crear cita con auto-ajuste
- `GET /appointments/{id}` - Detalle
- `PUT /appointments/{id}/reschedule` - Reprogramar
- `DELETE /appointments/{id}` - Cancelar

## Características de Accesibilidad

- **Navegación por teclado**: Todos los elementos interactivos son accesibles
- **Screen readers**: Etiquetas ARIA y contenido semántico
- **Alto contraste**: Soporte para modo de alto contraste
- **Movimiento reducido**: Respeta preferencias de animación
- **Tamaños de toque**: Botones optimizados para dispositivos táctiles
- **Anuncios en vivo**: Feedback en tiempo real para acciones

## Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Navegación adaptativa**: Sidebar colapsable en móviles
- **Grids flexibles**: Layouts que se adaptan al tamaño de pantalla
- **Tipografía escalable**: Tamaños de fuente responsivos

## Configuración de Timezone

El sistema está configurado para la zona horaria de Ecuador (America/Guayaquil):

- Todas las fechas se muestran en hora local
- Las fechas se envían al servidor en formato ISO
- Soporte completo para horario de verano

## Validaciones

### Pacientes
- Nombre y apellido: 2-50 caracteres
- Email: Formato válido
- DNI: 8-13 dígitos numéricos
- Fecha de nacimiento: Edad entre 0-120 años
- Teléfono: 7-15 caracteres, formato internacional

### Médicos
- Nombre y apellido: 2-50 caracteres
- Email: Formato válido
- Número de licencia: 5-20 caracteres alfanuméricos
- Especialidad: Enum predefinido
- Teléfono: 7-15 caracteres

### Citas
- Paciente: Obligatorio
- Especialidad: Obligatoria
- Fecha: No puede ser en el pasado
- Hora: Debe estar en horarios disponibles
- Duración: 15-120 minutos

## Deployment

### Vercel (Recomendado)
\`\`\`bash
npm run build
vercel --prod
\`\`\`

### Docker
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Contribución

1. Fork el proyecto
2. Crear una rama para la feature (`git checkout -b feature/nueva-feature`)
3. Commit los cambios (`git commit -am 'Agregar nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Crear un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.
