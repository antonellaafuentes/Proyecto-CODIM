# CODIM — Dándole la vuelta a las deudas 💜

> **Educación financiera comunitaria, cursos gratuitos y acompañamiento.**  
> Plataforma web desarrollada en **Next.js 15 + React 19** (frontend) y **FastAPI + SQLite** (backend) para difundir el programa de CODIM, entregar herramientas prácticas de presupuesto familiar y gestionar solicitudes de jornadas comunitarias en Chile.  
> Maqueta web desarrollada en el marco de *"The Builders Bootcamp"*.

🌐 **Sitio publicado:** [https://antonellaafuentes.github.io/Proyecto-CODIM/](https://antonellaafuentes.github.io/Proyecto-CODIM/)  
🔐 **Vista del panel administrativo (demo estática):** [https://antonellaafuentes.github.io/Proyecto-CODIM/admin/](https://antonellaafuentes.github.io/Proyecto-CODIM/admin/)

---

## 🏛️ Arquitectura del Proyecto

```text
Proyecto-CODIM/
│
├── .github/
│   └── workflows/
│       └── deploy.yml                      # Build y despliegue automático a la rama gh-pages
│
├── backend/                                # API REST (FastAPI + SQLite)
│   ├── main.py                             # Endpoints públicos y de administración con Pydantic
│   └── requirements.txt                    # Dependencias de Python
│
├── frontend/                               # Aplicación Web (Next.js 15 + React 19)
│   ├── public/
│   │   ├── .nojekyll                       # Permite servir _next/ correctamente en GitHub Pages
│   │   ├── favicon.png                     # Ícono oficial de CODIM
│   │   └── images/
│   │       ├── codim-intro.png             # Emblema animado de entrada de CODIM
│   │       ├── codim-logo.png              # Logotipo estático oficial CÓDIM con fondo transparente
│   │       ├── hero-workshop.jpg           # Jornadas en terreno en sede vecinal
│   │       ├── presupuesto-familiar.jpg    # Presupuesto familiar sin enredos
│   │       ├── deudas-cae.jpg              # Entendiendo cuotas, CAE y sobreendeudamiento
│   │       ├── trabajo-territorio.jpg      # Trabajo directo en territorio (juntas de vecinos)
│   │       ├── parte-familias.jpg          # ¿Cómo puedes ser parte? — Familias
│   │       ├── parte-voluntarios.jpg       # ¿Cómo puedes ser parte? — Voluntarios
│   │       ├── parte-comunidades.jpg       # ¿Cómo puedes ser parte? — Comunidades
│   │       ├── parte-instituciones.jpg     # ¿Cómo puedes ser parte? — Instituciones
│   │       ├── wallet-tools.png            # Ilustración 3D en la sección de herramientas en línea
│   │       └── piggy-request.png           # Ilustración 3D junto al formulario de solicitud de jornada
│   ├── app/
│   │   ├── layout.js                       # Layout maestro, tipografías (Newsreader + Public Sans), SEO y favicon
│   │   ├── globals.css                     # Sistema de diseño editorial e institucional
│   │   ├── page.js                         # Portal público, talleres, diccionario, laboratorio financiero y formulario
│   │   └── admin/
│   │       └── page.js                     # Panel administrativo protegido por token (aviso centrado en modo estático)
│   ├── next.config.mjs                     # Exportación estática (output: "export") y basePath para Pages
│   ├── package.json                        # Scripts y dependencias de Node.js
│   ├── package-lock.json                   # Lockfile para builds reproducibles en CI
│   └── .env.example                        # Ejemplo de variable NEXT_PUBLIC_API_URL
│
├── vercel.json                             # Configuración multiservicio opcional para Vercel
├── .gitignore                              # Protección contra secretos, bases de datos y archivos temporales
└── README.md                               # Documentación del proyecto
```

---

## 🚀 Funcionalidades Principales

1. **Portal comunitario editorial (inspirado en *The New York Times*, *Médicos Sin Fronteras*, *CORFO* y *Fundación Te Apoyamos*):**
   - Barra institucional superior, **barra de progreso de lectura** al hacer scroll y cabecera fija responsive con logotipo animado (`codim-intro.png` → `codim-logo.png`, sin saltos de layout).
   - **Portada editorial asimétrica** con fotografía de jornadas en terreno y **franja de compromisos clave** (2 columnas: *Seguimiento real · 1 año* y *Acceso universal · 100% gratis*).
   - **Diccionario ciudadano sin letra chica:** selector interactivo con explicaciones y ejemplos cotidianos de 6 conceptos financieros clave (*CAE*, *Costo Total del Crédito*, *Pago Mínimo*, *Repactación*, *Carga Financiera* y *Fondo de Emergencia*).
   - Secciones de **Quiénes somos**, **Nuestro programa** (explorador interactivo de 4 etapas con **1 año de acompañamiento**), **¿Cómo puedes ser parte?** (Familias, Voluntarios, Comunidades e Instituciones con fotografía) y acordeón de **Preguntas frecuentes**.
   - Diseño accesible con estados `:focus-visible` y soporte para `prefers-reduced-motion`.

2. **Cursos y talleres gratuitos:**
   - Talleres presenciales gratuitos (*Presupuesto familiar sin enredos* y *Entendiendo cuotas, CAE y cómo salir del sobreendeudamiento*) con resultados de aprendizaje y botón *"Pedir este taller para mi comunidad"* que preselecciona el tema directamente en el formulario de solicitud.

3. **Laboratorio Financiero Ciudadano (3 herramientas interactivas 100% en el navegador):**
   - Funciona localmente sin enviar datos personales a ningún servidor (incluso en GitHub Pages).
   - **Termómetro de presupuesto y carga financiera:** controles deslizantes, presets de ejemplo, gráfico de dona SVG en vivo, diagnóstico de carga financiera (*Saludable*, *Zona de atención*, *Alerta de sobreendeudamiento*), saldo mensual disponible y guía orientativa **50 / 30 / 20** en pesos chilenos (CLP).
   - **Simulador de cuotas y CAE sin letra chica:** calcula cuota mensual estimada, costo total del crédito, intereses acumulados y CAE referencial al ajustar monto, plazo y tasa mensual.
   - **Chequeo rápido de 5 preguntas:** autoevaluación interactiva de hábitos financieros con diagnóstico y recomendaciones prácticas.

4. **Formulario de solicitud de jornada comunitaria:**
   - Incluye **barra de progreso en vivo**, selección de comuna, sector, organización convocante, rango de participantes, temas de interés y datos de contacto (sin pedir RUT ni información bancaria).
   - En modo conectado envía la solicitud a FastAPI; en modo estático (GitHub Pages) informa *"Esta publicación es demostrativa"*.

5. **API FastAPI + SQLite y Panel Administrativo (`/admin`):**
   - Persistencia en `backend/codim.db`, validación con Pydantic y CORS configurable.
   - En modo conectado, el panel interno protegido por token (`CODIM_ADMIN_TOKEN`) permite listar solicitudes, filtrar por estado (`Nueva`, `En revisión`, `Contactada`, `Jornada coordinada`, `Cerrada`) y actualizar su avance; en el despliegue estático de GitHub Pages muestra el aviso centrado *"El panel administrativo aún no está disponible"*.

---

## 🔌 Endpoints de la API (`backend/main.py`)

| Método | Ruta | Acceso | Descripción |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Público | Verifica el estado del servicio |
| `POST` | `/api/community-requests` | Público | Registra una nueva solicitud de jornada |
| `GET` | `/api/admin/requests` | `X-Admin-Token` | Lista solicitudes (filtro opcional `?status=`) |
| `PATCH` | `/api/admin/requests/{id}` | `X-Admin-Token` | Actualiza el estado de una solicitud |

---

## 🛠️ Instalación y Ejecución Local

### Requisitos previos
- **Node.js 20+**
- **Python 3.10+**

### 1. Iniciar el backend (FastAPI)

```bash
cd backend
python -m venv .venv
```

Activa el entorno virtual:
- **Windows (PowerShell):** `.venv\Scripts\Activate.ps1`
- **macOS / Linux:** `source .venv/bin/activate`

Instala dependencias, configura la clave de administrador e inicia el servidor:

```bash
pip install -r requirements.txt
export CODIM_ADMIN_TOKEN="cambia-esta-clave"   # En PowerShell: $env:CODIM_ADMIN_TOKEN="cambia-esta-clave"
uvicorn main:app --reload
```

- API local: `http://localhost:8000`
- Documentación interactiva (Swagger): `http://localhost:8000/docs`

### 2. Iniciar el frontend (Next.js)

En otra terminal:

```bash
cd frontend
npm install
cp .env.example .env.local   # En Windows: copy .env.example .env.local
npm run dev
```

- Sitio web local: `http://localhost:3000`
- Panel administrativo local: `http://localhost:3000/admin`

### 3. Compilar la versión estática (GitHub Pages)

```bash
cd frontend
GITHUB_PAGES=true NEXT_PUBLIC_API_URL="" npm run build
```

La compilación queda lista en `frontend/out/`.

---

## 🌐 Publicación en GitHub Pages

El despliegue sigue la misma arquitectura de dos ramas (`main` + `gh-pages`) que `Sistema-LIRA`:

- Cada push a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), instala dependencias con `npm ci`, compila el sitio estático (`frontend/out`) con `.nojekyll` y publica automáticamente en la rama **`gh-pages`**.
- GitHub Pages sirve directamente la rama **`gh-pages`** (`/ (root)`) en:  
  👉 **[https://antonellaafuentes.github.io/Proyecto-CODIM/](https://antonellaafuentes.github.io/Proyecto-CODIM/)**

### Nota sobre demostración vs. producción
GitHub Pages aloja únicamente archivos estáticos (no ejecuta FastAPI ni SQLite). En la versión publicada, el portal completo, el diccionario ciudadano, el laboratorio financiero (termómetro de presupuesto, simulador de CAE y chequeo rápido) y el explorador del programa funcionan al 100%, mientras que el formulario informa *"Esta publicación es demostrativa"* y `/admin/` muestra el aviso de que el panel administrativo aún no está disponible.

Antes de usar el backend con datos reales en producción:
- Despliega `backend/` con HTTPS y configura `NEXT_PUBLIC_API_URL` y `ALLOWED_ORIGINS`.
- Sustituye el token de demostración por autenticación de usuarios y roles.
- Migra SQLite a PostgreSQL u otra base de datos administrada con respaldos.
- Incorpora rate limiting, política de privacidad y plazos de retención de datos.
