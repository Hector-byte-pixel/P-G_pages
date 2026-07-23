# Solar Energy — Guía de Inicio

## Requisitos

- **Python** 3.9+
- **Node.js** 18+ (recomendado 20+)
- **npm** 9+

---

## Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd Empresa_Paneles_Solares
```

### Backend

```bash
cd backend

# Crear entorno virtual (opcional pero recomendado)
python3 -m venv venv
source venv/bin/activate   # Linux/Mac
# venv\Scripts\activate    # Windows

# Instalar dependencias
pip install -r requirements.txt

# Inicializar la base de datos con datos de demo
python3 seed.py
```

**Credenciales por defecto:**
| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| `admin` | `admin123` | Administrador |
| `editor` | `editor123` | Editor |

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install
```

---

## Arranque en desarrollo

### Backend (puerto 8000)

```bash
cd backend
source venv/bin/activate   # si usas venv
python3 main.py
```

La API estará en `http://localhost:8000/api/`

### Frontend (puerto 5173)

```bash
cd frontend
npm run dev
```

La web estará en `http://localhost:5173/`

### Arranque conjunto

```bash
# Terminal 1 — Backend
cd backend && source venv/bin/activate && python3 main.py

# Terminal 2 — Frontend
cd frontend && npm run dev
```

---

## Acceso al panel de administración

```

http://localhost:5173/admin


```

Usar las credenciales `admin / admin123`.

---

## Re-poblar la base de datos

Para borrar todos los datos y volver a cargar el catálogo de demo:

```bash
cd backend
python3 seed.py
```

---

## Build de producción

```bash
cd frontend
npm run build
```

Los archivos estáticos se generan en `frontend/dist/`.

---

## Estructura del proyecto

```
Empresa_Paneles_Solares/
├── backend/
│   ├── app/
│   │   ├── models/      # Modelos SQLAlchemy
│   │   ├── routers/     # Endpoints de la API REST
│   │   ├── schemas/     # Esquemas Pydantic
│   │   ├── services/    # Lógica de negocio y auth
│   │   ├── config.py    # Configuración
│   │   ├── database.py  # Conexión a BD
│   │   └── main.py      # Punto de entrada FastAPI
│   ├── uploads/          # Imágenes subidas
│   ├── seed.py           # Datos de demo
│   ├── main.py           # Entry point
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── components/   # Componentes reutilizables
    │   │   ├── layout/   # Layout público y admin
    │   │   └── ui/       # Button, Card, Input, etc.
    │   ├── context/      # Auth, Theme, Toast
    │   ├── hooks/        # Custom hooks
    │   ├── pages/
    │   │   ├── admin/    # Panel de administración
    │   │   └── public/   # Páginas públicas
    │   └── services/     # Cliente HTTP (axios)
    ├── package.json
    └── tailwind.config.js
```
