from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
import os
import secrets
import sqlite3

from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field, field_validator

DB_PATH = Path(__file__).resolve().parent / "codim.db"
ADMIN_TOKEN = os.getenv("CODIM_ADMIN_TOKEN")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

ALLOWED_NEEDS = {
    "Presupuesto familiar",
    "Manejo de deudas y créditos",
    "Ahorro con ingresos limitados",
    "Intereses, cuotas y costo del crédito",
    "Planificación de gastos del hogar",
    "Otro tema",
}
ALLOWED_STATUSES = {
    "Nueva", "En revisión", "Contactada", "Jornada coordinada", "Cerrada"
}

def db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with db() as conn:
        conn.execute("""
        CREATE TABLE IF NOT EXISTS requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            community TEXT NOT NULL,
            sector TEXT NOT NULL,
            organization TEXT NOT NULL,
            participants TEXT NOT NULL,
            needs TEXT NOT NULL,
            other_needs TEXT DEFAULT '',
            contact_name TEXT NOT NULL,
            contact_email TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'Nueva',
            created_at TEXT NOT NULL
        )
        """)
        conn.commit()

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(title="CODIM API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[x.strip() for x in ALLOWED_ORIGINS if x.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)

class CommunityRequest(BaseModel):
    community: str = Field(min_length=2, max_length=100)
    sector: str = Field(min_length=2, max_length=150)
    organization: str = Field(min_length=2, max_length=150)
    participants: str = Field(min_length=1, max_length=40)
    needs: list[str] = Field(min_length=1, max_length=6)
    other_needs: str = Field(default="", max_length=1500)
    contact_name: str = Field(min_length=2, max_length=120)
    contact_email: EmailStr

    @field_validator("needs")
    @classmethod
    def valid_needs(cls, values):
        if any(v not in ALLOWED_NEEDS for v in values):
            raise ValueError("Tema de interés no válido.")
        return values

class StatusUpdate(BaseModel):
    status: str

    @field_validator("status")
    @classmethod
    def valid_status(cls, value):
        if value not in ALLOWED_STATUSES:
            raise ValueError("Estado no válido.")
        return value

def require_admin(x_admin_token: str | None = Header(default=None)):
    if not ADMIN_TOKEN or not x_admin_token or not secrets.compare_digest(x_admin_token, ADMIN_TOKEN):
        raise HTTPException(status_code=401, detail="Clave de administrador incorrecta.")
    return True

@app.get("/api/health")
def health():
    return {"status": "ok", "service": "CODIM API"}

@app.post("/api/community-requests", status_code=201)
def create_request(payload: CommunityRequest):
    now = datetime.now(timezone.utc).isoformat()
    with db() as conn:
        cur = conn.execute("""
            INSERT INTO requests
            (community, sector, organization, participants, needs, other_needs,
             contact_name, contact_email, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Nueva', ?)
        """, (
            payload.community.strip(), payload.sector.strip(),
            payload.organization.strip(), payload.participants,
            " | ".join(payload.needs), payload.other_needs.strip(),
            payload.contact_name.strip(), str(payload.contact_email), now
        ))
        conn.commit()
        request_id = cur.lastrowid
    return {"message": "Solicitud recibida correctamente.", "id": request_id}

@app.get("/api/admin/requests", dependencies=[Depends(require_admin)])
def list_requests(status: str | None = None):
    query = "SELECT * FROM requests"
    params = ()
    if status and status in ALLOWED_STATUSES:
        query += " WHERE status = ?"
        params = (status,)
    query += " ORDER BY created_at DESC"
    with db() as conn:
        rows = conn.execute(query, params).fetchall()
    return [dict(row) for row in rows]

@app.patch("/api/admin/requests/{request_id}", dependencies=[Depends(require_admin)])
def update_request_status(request_id: int, payload: StatusUpdate):
    with db() as conn:
        cur = conn.execute(
            "UPDATE requests SET status = ? WHERE id = ?",
            (payload.status, request_id)
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Solicitud no encontrada.")
    return {"message": "Estado actualizado.", "id": request_id, "status": payload.status}
