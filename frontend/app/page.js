"use client";

import { useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const TOPICS = [
  "Presupuesto familiar",
  "Manejo de deudas y créditos",
  "Ahorro con ingresos limitados",
  "Intereses, cuotas y costo del crédito",
  "Planificación de gastos del hogar",
  "Otro tema",
];

const PARTICIPANT_OPTIONS = [
  "Menos de 15",
  "15 a 30",
  "31 a 50",
  "Más de 50",
  "Aún no sabemos",
];

const empty = {
  community: "",
  sector: "",
  organization: "",
  participants: "",
  needs: [],
  other_needs: "",
  contact_name: "",
  contact_email: "",
};

export default function Home() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const toggle = (topic) =>
    setForm((old) => ({
      ...old,
      needs: old.needs.includes(topic)
        ? old.needs.filter((x) => x !== topic)
        : [...old.needs, topic],
    }));

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    setResult("");

    if (form.needs.length === 0) {
      setError("Selecciona al menos un tema de interés para tu comunidad.");
      setSending(false);
      return;
    }

    if (!API) {
      setError(
        "El formulario todavía no está conectado al servicio de recepción de CODIM. Por ahora, la solicitud en línea no está habilitada."
      );
      setSending(false);
      return;
    }

    try {
      const res = await fetch(`${API}/api/community-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "No se pudo enviar la solicitud.");
      setResult(`¡Solicitud recibida! Tu número de registro es CODIM-${data.id}.`);
      setForm(empty);
    } catch (err) {
      setError(err.message || "No fue posible conectar con CODIM.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="CODIM, ir al inicio">
          <b>
            CODIM<span>.</span>
          </b>
          <small>DÁNDOLE LA VUELTA A LAS DEUDAS</small>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav
          id="main-navigation"
          className={menuOpen ? "navigation is-open" : "navigation"}
        >
          <a href="#quienes" onClick={() => setMenuOpen(false)}>
            Quiénes somos
          </a>
          <a href="#programa" onClick={() => setMenuOpen(false)}>
            Programa
          </a>
          <a href="#comunidades" onClick={() => setMenuOpen(false)}>
            Comunidades
          </a>
          <a
            className="mobile-nav-cta"
            href="#solicitar"
            onClick={() => setMenuOpen(false)}
          >
            Solicitar jornada <span>↗</span>
          </a>
        </nav>
        <a className="navbutton" href="#solicitar">
          Solicitar jornada <span>↗</span>
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">EDUCACIÓN FINANCIERA COMUNITARIA</span>
            <h1>Dándole la vuelta a las deudas, juntos y sin letra chica.</h1>
            <p className="hero-lead">
              Llevamos cursos gratuitos, herramientas prácticas y un año de
              acompañamiento directo a barrios y organizaciones comunitarias para
              que las familias recuperen tranquilidad financiera.
            </p>
            <div className="hero-actions">
              <a className="button yellow-button" href="#solicitar">
                Solicitar una jornada <span>↗</span>
              </a>
              <a className="button ghost-button" href="#programa">
                Conocer el programa
              </a>
            </div>
          </div>

          <div className="hero-graphic" aria-hidden="true">
            <div className="orb orb-one"></div>
            <div className="orb orb-two"></div>
            <div className="hero-card">
              <span className="hero-card-tag">PROGRAMA EN TERRITORIO</span>
              <p className="hero-card-quote">
                “Aprender a ordenar las cuentas en comunidad quita el peso y abre
                decisiones posibles.”
              </p>
              <div className="hero-stats">
                <div>
                  <strong>100%</strong>
                  <span>Gratuito para comunidades</span>
                </div>
                <div>
                  <strong>1 año</strong>
                  <span>De acompañamiento continuo</span>
                </div>
                <div>
                  <strong>4 etapas</strong>
                  <span>Desde diagnóstico hasta hábitos</span>
                </div>
              </div>
              <div className="hero-bubble">
                <span>✓</span> Sin juicios ni lenguaje técnico
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="quienes">
        <div className="container about-grid">
          <div>
            <span className="eyebrow purple">QUIÉNES SOMOS</span>
            <h2>
              Acercamos educación financiera práctica donde realmente se necesita.
            </h2>
          </div>
          <div className="about-body">
            <p>
              <strong>CODIM</strong> nace para acompañar a familias y
              organizaciones territoriales a comprender sus deudas, planificar su
              presupuesto mensual y tomar decisiones informadas frente al crédito,
              sin tecnicismos ni barreras de acceso.
            </p>
            <p>
              Creemos que la salud financiera no se resuelve con una charla
              aislada: trabajamos en comunidad, escuchando la realidad local y
              construyendo hábitos sostenibles a lo largo del tiempo.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="comunidades">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow purple">SÚMATE A CODIM</span>
            <h2>¿Cómo puedes participar?</h2>
            <p className="muted">
              Distintas personas y organizaciones hacen posible llevar educación
              financiera gratuita a más barrios.
            </p>
          </div>

          <div className="cards-grid">
            <article className="card card-yellow">
              <span className="card-kicker">Participación directa</span>
              <h3>Familias</h3>
              <p>
                Asiste a jornadas gratuitas y prácticas para ordenar ingresos y
                gastos, entender tasas y cuotas, y definir metas de ahorro reales.
              </p>
            </article>

            <article className="card card-lavender">
              <span className="card-kicker">Red formativa</span>
              <h3>Voluntarios</h3>
              <p>
                Comparte tus conocimientos en lenguaje cercano y acompaña el
                proceso de aprendizaje junto a las comunidades participantes.
              </p>
            </article>

            <article className="card card-peach">
              <span className="card-kicker">En tu barrio</span>
              <h3>Comunidades</h3>
              <p>
                Postula tu junta de vecinos, centro comunitario o agrupación para
                realizar una jornada gratuita adaptada a sus necesidades.
              </p>
              <a className="card-link" href="#solicitar">
                Solicitar jornada <span>↗</span>
              </a>
            </article>

            <article className="card card-white">
              <span className="card-kicker">Alianzas territoriales</span>
              <h3>Instituciones</h3>
              <p>
                Colabora facilitando espacios, difusión o recursos para ampliar el
                alcance del programa y fortalecer el seguimiento comunitario.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="programa">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow purple">NUESTRO PROGRAMA</span>
            <h2>Un proceso que va más allá de una charla</h2>
            <p className="muted">
              Cuatro etapas diseñadas para transformar dudas cotidianas en
              herramientas concretas para el hogar.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-num">01</span>
              <h3>Conocemos</h3>
              <p>
                Identificamos las prioridades, inquietudes y contextos reales de
                cada comunidad antes de diseñar la jornada.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">02</span>
              <h3>Enseñamos</h3>
              <p>
                Realizamos talleres presenciales cercanos con contenidos claros
                sobre presupuesto, deudas, créditos y ahorro.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">03</span>
              <h3>Aplicamos</h3>
              <p>
                Las familias ejercitan herramientas simples con casos reales de su
                día a día para tomar mejores decisiones.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">04</span>
              <h3>Acompañamos</h3>
              <p>
                Durante <strong>un año</strong> reforzamos aprendizajes y hacemos
                seguimiento para consolidar hábitos financieros duraderos.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-request" id="solicitar">
        <div className="container request-grid">
          <div className="request-intro">
            <span className="eyebrow">QUEREMOS ESCUCHARTE</span>
            <h2>Tu comunidad tiene una realidad única. Queremos conocerla.</h2>
            <p>
              Completa este breve diagnóstico para coordinar una jornada gratuita
              en tu sector. Tus respuestas nos ayudan a preparar contenidos útiles
              y pertinentes para las familias participantes.
            </p>
            <ul className="request-list-bullets">
              <li>Cuéntanos dónde está ubicada tu comunidad y quién convoca.</li>
              <li>Indícanos qué temas financieros generan más dudas o interés.</li>
              <li>Estima cuántas personas podrían participar en la jornada.</li>
            </ul>
          </div>

          <form className="request-form" onSubmit={submit}>
            <span className="eyebrow purple">SOLICITUD DE JORNADA</span>
            <h3>Solicita una jornada para tu comunidad</h3>
            <p className="muted tiny">Los campos con * son obligatorios.</p>

            <label className="field">
              <span>¿En qué comuna está tu comunidad? *</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={form.community}
                onChange={(e) => update("community", e.target.value)}
                placeholder="Ej. Puente Alto"
              />
            </label>

            <label className="field">
              <span>¿En qué barrio, población o sector? *</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={150}
                value={form.sector}
                onChange={(e) => update("sector", e.target.value)}
                placeholder="Nombre del sector"
              />
            </label>

            <label className="field">
              <span>¿Qué organización convoca? *</span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={150}
                value={form.organization}
                onChange={(e) => update("organization", e.target.value)}
                placeholder="Junta de vecinos, club, centro comunitario..."
              />
            </label>

            <fieldset className="fieldset">
              <legend>¿Cuántas personas podrían participar? *</legend>
              <div className="choice-grid">
                {PARTICIPANT_OPTIONS.map((option) => (
                  <label
                    key={option}
                    className={
                      form.participants === option
                        ? "choice-pill is-selected"
                        : "choice-pill"
                    }
                  >
                    <input
                      type="radio"
                      name="participants"
                      required
                      checked={form.participants === option}
                      onChange={() => update("participants", option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="fieldset">
              <legend>
                ¿Qué temas les gustaría abordar? *{" "}
                <small>Puedes elegir varios</small>
              </legend>
              <div className="choice-grid">
                {TOPICS.map((topic) => (
                  <label
                    key={topic}
                    className={
                      form.needs.includes(topic)
                        ? "choice-pill is-selected"
                        : "choice-pill"
                    }
                  >
                    <input
                      type="checkbox"
                      checked={form.needs.includes(topic)}
                      onChange={() => toggle(topic)}
                    />
                    <span>{topic}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="field">
              <span>¿Hay algo más que debamos saber?</span>
              <textarea
                rows={3}
                maxLength={1500}
                value={form.other_needs}
                onChange={(e) => update("other_needs", e.target.value)}
                placeholder="Cuéntanos qué temas, horarios o necesidades tiene tu comunidad."
              />
            </label>

            <hr className="divider" />
            <h4 className="form-subheading">Datos de contacto</h4>

            <div className="two-col-fields">
              <label className="field">
                <span>Nombre de contacto *</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={form.contact_name}
                  onChange={(e) => update("contact_name", e.target.value)}
                  placeholder="Nombre y apellido"
                />
              </label>

              <label className="field">
                <span>Correo electrónico *</span>
                <input
                  type="email"
                  required
                  value={form.contact_email}
                  onChange={(e) => update("contact_email", e.target.value)}
                  placeholder="nombre@correo.cl"
                />
              </label>
            </div>

            <p className="muted tiny privacy-note">
              Usamos estos datos únicamente para coordinar tu solicitud de jornada
              con tu comunidad. No solicitamos RUT ni información bancaria.
            </p>

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            {result && (
              <p className="success" role="status">
                {result}
              </p>
            )}

            <button
              className="button purple-button submit-button"
              type="submit"
              disabled={sending}
            >
              {sending ? "Enviando solicitud..." : "Enviar solicitud →"}
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a className="brand" href="#inicio" aria-label="CODIM, ir al inicio">
              <b>
                CODIM<span>.</span>
              </b>
              <small>DÁNDOLE LA VUELTA A LAS DEUDAS</small>
            </a>
            <p className="muted">
              Educación financiera cercana, práctica y comunitaria.
            </p>
          </div>

          <div className="footer-links">
            <a href="#inicio">Volver arriba ↑</a>
            <a href={BASE_PATH ? `${BASE_PATH}/admin/` : "/admin/"}>
              Acceso equipo CODIM
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
