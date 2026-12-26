# Impulso Digital — Sitio Web y Área de Inscripciones

Aplicación web **mobile-first** desarrollada con **React + TypeScript + Vite**, preparada para desplegarse en **Vercel** y conectarse a **Supabase (PostgreSQL)**.

---

## Arquitectura y Buenas Prácticas

```text
src/
├── config/site.ts                # Configuración centralizada (marca, WhatsApp, flags Supabase)
├── types/domain.ts               # Modelos TypeScript estrictos
├── data/courses.ts               # Catálogo de cursos, competencias, FAQs y galería oficial
├── lib/
│   ├── supabaseClient.ts         # Cliente Supabase con inicialización segura (modo demo automático)
│   └── validators.ts             # Validaciones puras (teléfono SV, menores de edad, correos)
├── services/
│   └── enrollmentService.ts      # Capa de datos desacoplada de la UI (Supabase / fallback local)
├── hooks/
│   ├── useEnrollmentForm.ts      # Lógica de inscripción en 2 pasos + validación de encargado
│   └── useInView.ts              # Animaciones suaves al hacer scroll (respeta reduced-motion)
├── styles/
│   ├── tokens.css                # Tokens de identidad visual (#325FEC, #508FFF, tipografía fluida)
│   └── global.css                # Estilos base mobile-first, botones y controles accesibles
└── components/
    ├── ui/                       # Primitivos reutilizables (BrandLogo SVG, Modal)
    ├── layout/                   # Header con menú móvil, Footer y MobileBottomBar
    └── sections/                 # Hero, Cursos, Metodología, Experiencia, Colegios, Inscripciones, FAQ

supabase/
├── schema.sql                    # Esquema PostgreSQL completo con RLS, constraints y RPC pública
└── seed.sql                      # Datos iniciales de cursos y horarios
```

### Decisiones clave de Clean Code y UX
- **Mobile-first real:** Diseño concebido primero para teléfonos (`360px–430px`) con barra inferior fija para acceso rápido a WhatsApp e Inscripciones, tabs de filtro con scroll horizontal, inputs de `16px` (evita zoom automático en iOS) y áreas táctiles mínimas de `44px`.
- **Protección de menores de edad:** Tanto en React como en PostgreSQL (`CHECK` constraint), si la edad es menor a 18 años se solicitan obligatoriamente el nombre y WhatsApp del encargado.
- **Seguridad con Supabase RLS:** Los visitantes pueden **leer** cursos publicados y **registrar** preinscripciones/solicitudes, pero **nunca** pueden leer datos personales de otros estudiantes.
- **Modo vista previa sin bloqueos:** Si aún no configuras `.env`, el formulario funciona al 100% guardando un registro demo local (`localStorage`) y mostrando claramente el estado de conexión.

---

## Modelo de Base de Datos Sugerido (Supabase)

1. `courses` — Catálogo de cursos, precios referenciales, costos unitarios (solo admin) y temario.
2. `cohorts` — Horarios, modalidad (`presencial` / `hibrida` / `institucional`), fechas y cupos.
3. `public_cohorts_view` — Vista segura de cupos disponibles sin exponer datos personales.
4. `enrollments` — Preinscripciones con código de referencia único (`ID-2026-XXXX`), validación de encargado para menores y estado (`pendiente`, `confirmada`, `en_espera`, `cancelada`, `finalizada`).
5. `school_inquiries` — Solicitudes de talleres y charlas para centros educativos.
6. `competency_evaluations` — Registro de los 6 criterios de la *Hoja de Evaluación* oficial.
7. `certificates` — Emisión de certificados con verificación pública por código/QR mediante RPC `verify_certificate(p_code)`.
8. `admin_users` — Control de acceso para que únicamente el equipo autorizado gestione inscripciones.

---

## Puesta en Marcha Local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run build
npm run preview
```

---

## Conectar con Supabase (5 minutos)

1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. Ve a **SQL Editor → New Query**, pega el contenido de `supabase/schema.sql` y ejecútalo.
3. Luego ejecuta `supabase/seed.sql` para cargar los 6 cursos y horarios iniciales.
4. En **Project Settings → API**, copia tu **Project URL** y tu **anon public key**.
5. Crea tu archivo `.env` a partir de `.env.example` y pega los valores:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-clave-anon-publica
   ```
6. (Opcional) Para acceder a los registros desde un futuro panel administrativo, crea tu usuario en **Authentication → Users** y agrégalo a `public.admin_users`:
   ```sql
   insert into public.admin_users (user_id, full_name, role)
   values ('TU_AUTH_USER_UUID', 'Roberto Alferes', 'admin');
   ```

---

## Despliegue en Vercel

1. Sube esta carpeta a un repositorio en GitHub.
2. En [vercel.com](https://vercel.com), haz clic en **Add New → Project** y selecciona tu repositorio.
3. Framework Preset: **Vite** (detectado automáticamente).
4. En **Environment Variables**, agrega:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_WHATSAPP_NUMBER` (`50375901373`)
   - `VITE_CONTACT_EMAIL`
5. Haz clic en **Deploy**. El archivo `vercel.json` ya configura rutas SPA, caché de assets y cabeceras de seguridad.
