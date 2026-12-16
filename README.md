# CODIM — Dándole la vuelta a las deudas 💜
> **Educación financiera comunitaria, cursos gratuitos y acompañamiento.**  
> Plataforma web desarrollada en **Next.js 15 + React 19** (frontend) y **FastAPI + SQLite** (backend) para difundir el programa de CODIM y recibir solicitudes de jornadas comunitarias, creada en el marco del Bootcamp *"The Builders Bootcamp"* por HIVEYOUNG.

🌐 **Sitio publicado en GitHub Pages:** [https://antonellaafuentes.github.io/Proyecto-CODIM/](https://antonellaafuentes.github.io/Proyecto-CODIM/)

---

## 🏛️ Arquitectura del Proyecto

```text
Proyecto-CODIM/
│
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Despliegue automatizado en GitHub Pages
│
├── backend/                            # API REST (FastAPI + SQLite)
│   ├── main.py                         # Endpoints públicos y panel admin con validación Pydantic
│   └── requirements.txt                # Dependencias de Python
│
├── frontend/                           # Aplicación Web (Next.js 15 + React 19)
│   ├── public/
│   │   ├── .nojekyll                   # Permite servir _next/ en GitHub Pages
│   │   ├── favicon.svg                 # Ícono SVG de marca CODIM
│   │   └── images/                     # Fotografía editorial comunitaria
│   ├── app/
│   │   ├── layout.js                   # Layout base, metadatos SEO y tipografía
│   │   ├── globals.css                 # Sistema de diseño institucional y comunitario
│   │   ├── page.js                     # Portal público, cursos, calculadora y formulario
│   │   └── admin/
│   │       └── page.js                 # Panel administrativo protegido por token
│   ├── next.config.mjs                 # Exportación estática y basePath para GitHub Pages
│   ├── package.json                    # Scripts y dependencias de Node.js
│   └── .env.example                    # Ejemplo de configuración de URL del backend
│
├── .gitignore                          # Protección contra secretos, bases de datos y temporales
└── README.md                           # Documentación del proyecto
```

---

## 🚀 Funcionalidades Principales

1. **Portal comunitario responsive (inspirado en UNICEF y Mi Barrio Financiero):**
   - Hero fotográfico editorial, franja de impacto por públicos, **catálogo filtrable de cursos gratuitos**, sección **Quiénes somos**, **Nuestro programa** (4 etapas con acompañamiento de **un año**), **Súmate a CODIM** y **Preguntas frecuentes**.
   - Navegación desplegable en móvil, estados accesibles y soporte para `prefers-reduced-motion`.
2. **Termómetro interactivo de presupuesto y carga financiera familiar:**
   - Funciona 100% en el navegador (incluso en GitHub Pages), calcula carga financiera, saldo mensual y referencia 50/30/20 en CLP sin enviar datos personales a servidores.
3. **Formulario de diagnóstico comunitario:**
   - Recoge comuna, sector, organización convocante, rango de participantes, temas de interés y datos de contacto (sin pedir RUT ni datos bancarios), con resumen copiable en modo estático.
3. **API FastAPI + SQLite:**
   - Validación con Pydantic, CORS configurable y almacenamiento persistente en `backend/codim.db`.
4. **Panel administrativo (`/admin`):**
   - Acceso por token (`CODIM_ADMIN_TOKEN`), listado y filtro de solicitudes por estado (`Nueva`, `En revisión`, `Contactada`, `Jornada coordinada`, `Cerrada`) y actualización directa de estados.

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
- **Windows:** `.venv\Scripts\activate`
- **macOS / Linux:** `source .venv/bin/activate`

Instala dependencias, configura la clave de administrador e inicia el servidor:

```bash
pip install -r requirements.txt
export CODIM_ADMIN_TOKEN="cambia-esta-clave"   # En PowerShell: $env:CODIM_ADMIN_TOKEN="cambia-esta-clave"
uvicorn main:app --reload
```

- API local: `http://localhost:8000`
- Documentación interactiva: `http://localhost:8000/docs`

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

---

## 🌐 Publicación en GitHub Pages

Cada actualización en la rama `main` ejecuta el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), compila el frontend como sitio estático (`frontend/out`) y actualiza automáticamente la rama `gh-pages` (al igual que en `Sistema-LIRA`), publicando el sitio en:

👉 **[https://antonellaafuentes.github.io/Proyecto-CODIM/](https://antonellaafuentes.github.io/Proyecto-CODIM/)**

En **Settings → Pages**, la fuente debe apuntar a la rama **`gh-pages`** (carpeta **`/ (root)`**).

### Importante: demostración vs. producción
GitHub Pages aloja únicamente archivos estáticos, por lo que en la versión publicada no corre FastAPI ni SQLite: el sitio público es completamente navegable, mientras que el formulario y el panel `/admin` informan que requieren el backend conectado.

Antes de recibir datos reales en producción:
- Despliega `backend/` en un servidor con HTTPS y configura `NEXT_PUBLIC_API_URL` y `ALLOWED_ORIGINS`.
- Reemplaza el token de demostración por autenticación de usuarios y roles.
- Migra SQLite a PostgreSQL u otra base de datos administrada con respaldos.
- Añade rate limiting, política de privacidad y plazos de retención de datos.
