"use client";

import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "";
const STATUSES = ["Nueva", "En revisión", "Contactada", "Jornada coordinada", "Cerrada"];

export default function Admin() {
  const [token, setToken] = useState("");
  const [savedToken, setSavedToken] = useState("");
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("Todas");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadRequests(key = savedToken, selected = filter) {
    setLoading(true); setError("");
    try {
      const url = selected === "Todas" ? `${API}/api/admin/requests` : `${API}/api/admin/requests?status=${encodeURIComponent(selected)}`;
      const res = await fetch(url, { headers: { "X-Admin-Token": key } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudieron cargar las solicitudes.");
      setRequests(data);
      setSavedToken(key);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  async function changeStatus(id, status) {
    setError("");
    try {
      const res = await fetch(`${API}/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "X-Admin-Token": savedToken },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudo actualizar.");
      await loadRequests(savedToken, filter);
    } catch (e) { setError(e.message); }
  }

  return (
    <main className="admin-page">
      <header className="admin-header">
        <a
          className="brand brand-animated"
          href={Boolean(process.env.NEXT_PUBLIC_BASE_PATH) ? `${process.env.NEXT_PUBLIC_BASE_PATH}/` : "/"}
          aria-label="CODIM, volver a la web"
        >
          <img
            className="brand-logo-icon"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/logo-codim.png`}
            alt=""
            width={95}
            height={180}
          />
          <img
            className="brand-logo-wordmark"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/letras-codim.png`}
            alt="CODIM"
            width={565}
            height={160}
          />
        </a>
        <a href={Boolean(process.env.NEXT_PUBLIC_BASE_PATH) ? `${process.env.NEXT_PUBLIC_BASE_PATH}/` : "/"}>← Volver a la web</a>
      </header>
      <section className="admin-main">
        {!API ? (
          <div className="login-card">
            <span className="eyebrow purple">GESTIÓN DE COMUNIDADES</span>
            <h1>Panel administrativo</h1>
            <p className="muted">El panel no está disponible en la versión estática de GitHub Pages. Para gestionar solicitudes, ejecuta el frontend y la API FastAPI en un entorno privado.</p>
          </div>
        ) : <>
        <span className="eyebrow purple">GESTIÓN DE COMUNIDADES</span>
        <h1>Solicitudes recibidas</h1>
        <p className="muted">Panel demostrativo privado para revisar y gestionar las solicitudes de jornadas.</p>

        {!savedToken ? (
          <form className="login-card" onSubmit={e=>{e.preventDefault();loadRequests(token,"Todas");}}>
            <h2>Acceso equipo CODIM</h2>
            <label>Clave de administrador<input type="password" value={token} onChange={e=>setToken(e.target.value)} placeholder="Ingresa la clave configurada en el backend"/></label>
            <button className="button purple-button" disabled={!token || loading}>{loading?"Ingresando...":"Ingresar"}</button>
          </form>
        ) : (
          <>
            <div className="admin-tools">
              <label>Filtrar por estado
                <select value={filter} onChange={e=>{setFilter(e.target.value);loadRequests(savedToken,e.target.value);}}>
                  <option>Todas</option>{STATUSES.map(s=><option key={s}>{s}</option>)}
                </select>
              </label>
              <button className="button purple-button" onClick={()=>loadRequests()}>Actualizar</button>
              <button className="button outline-button" onClick={()=>{setSavedToken("");setToken("");setRequests([]);}}>Cerrar sesión</button>
            </div>
            <p className="muted">{requests.length} solicitud(es) encontradas.</p>
            {requests.length===0 ? <div className="empty">Todavía no hay solicitudes para mostrar.</div> :
              <div className="request-list">{requests.map(r=><article className="request-item" key={r.id}>
                <div className="request-item-top"><div><span className="request-id">CODIM-{r.id}</span><h2>{r.community} · {r.sector}</h2></div><span className="status">{r.status}</span></div>
                <p><b>Organización:</b> {r.organization}</p>
                <p><b>Participantes:</b> {r.participants}</p>
                <p><b>Temas:</b> {r.needs}</p>
                {r.other_needs && <p><b>Otras necesidades:</b> {r.other_needs}</p>}
                <p><b>Contacto:</b> {r.contact_name} · {r.contact_email}</p>
                <p className="muted tiny">Recibida: {new Date(r.created_at).toLocaleString("es-CL")}</p>
                <label className="status-control">Actualizar estado
                  <select value={r.status} onChange={e=>changeStatus(r.id,e.target.value)}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
                </label>
              </article>)}</div>
            }
          </>
        )}
        {error && <p className="error" role="alert">{error}</p>}
        </>}
      </section>
    </main>
  );
}
