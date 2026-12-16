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

const COURSES = [
  {
    id: "presupuesto",
    audience: "Familias",
    tag: "Familias y hogares",
    title: "Presupuesto familiar sin enredos",
    duration: "2 sesiones · Presencial gratuito",
    image: "/images/family-budget.jpg",
    imageAlt: "Familia chilena planificando su presupuesto en la mesa del hogar",
    topic: "Presupuesto familiar",
    summary:
      "Aprende a ordenar ingresos variables y gastos del mes con una plantilla simple que toda la familia puede usar desde el primer día.",
    outcomes: [
      "Identificar gastos hormiga y prioridades del hogar",
      "Organizar cuentas fijas y meses con gastos extra",
      "Crear un fondo pequeño para imprevistos",
    ],
  },
  {
    id: "deudas",
    audience: "Familias",
    tag: "Deudas y crédito",
    title: "Entendiendo cuotas, CAE y cómo salir del sobreendeudamiento",
    duration: "2 sesiones · Presencial gratuito",
    image: "/images/hero-workshop.jpg",
    imageAlt: "Vecinos participando en taller comunitario de educación financiera",
    topic: "Manejo de deudas y créditos",
    summary:
      "Traducimos la letra chica de tarjetas, avances y repactaciones para tomar decisiones informadas y recuperar margen mensual.",
    outcomes: [
      "Leer el CAE y el costo total del crédito antes de firmar",
      "Priorizar qué deudas pagar primero sin ahogarse",
      "Reconocer señales de alerta en repactaciones",
    ],
  },
  {
    id: "emprendedores",
    audience: "Emprendedores",
    tag: "Emprendimiento barrial",
    title: "Finanzas sanas para negocios de barrio",
    duration: "3 sesiones · Presencial gratuito",
    image: "/images/local-entrepreneur.jpg",
    imageAlt: "Emprendedora local revisando sus cuentas junto a una voluntaria de CODIM",
    topic: "Planificación de gastos del hogar",
    summary:
      "Herramientas concretas para separar la caja del negocio de los gastos del hogar, fijar precios justos y proyectar compras.",
    outcomes: [
      "Separar el sueldo propio del capital de trabajo",
      "Calcular costos reales y margen por producto",
      "Planificar temporadas bajas sin recurrir a préstamos caros",
    ],
  },
  {
    id: "mayores",
    audience: "Personas Mayores",
    tag: "Personas mayores y jóvenes",
    title: "Ahorro protegido y prevención de estafas financieras",
    duration: "2 sesiones · Presencial gratuito",
    image: "/images/community-circle.jpg",
    imageAlt: "Dirigentes vecinales y voluntarios afuera de una sede comunitaria",
    topic: "Ahorro con ingresos limitados",
    summary:
      "Pensado para adultos mayores, jóvenes y dirigentes vecinales: cómo proteger pensiones, comparar comisiones y evitar fraudes digitales.",
    outcomes: [
      "Estrategias realistas de ahorro con ingresos acotados",
      "Detectar llamadas, enlaces y créditos fraudulentos",
      "Conocer redes públicas gratuitas de orientación en Chile",
    ],
  },
];

const AUDIENCE_FILTERS = ["Todos", "Familias", "Emprendedores", "Personas Mayores"];

const FAQS = [
  {
    q: "¿Las jornadas y el acompañamiento de CODIM tienen algún costo?",
    a: "No. Todas nuestras jornadas, materiales impresos y el año de acompañamiento comunitario son 100% gratuitos para las familias y organizaciones participantes.",
  },
  {
    q: "¿Piden RUT, liquidaciones de sueldo o datos bancarios?",
    a: "Nunca. CODIM no solicita RUT, claves, cartolas ni información financiera privada. Trabajamos con ejemplos prácticos y herramientas que cada persona aplica en privado.",
  },
  {
    q: "¿Qué necesita nuestra junta de vecinos o agrupación para solicitar una jornada?",
    a: "Solo contar con un espacio comunitario (sede vecinal, colegio, parroquia o centro cultural), un grupo estimado de vecinos interesados y una persona de contacto para coordinar la fecha.",
  },
  {
    q: "¿Cómo funciona el acompañamiento de un año?",
    a: "Después de los talleres iniciales realizamos encuentros de seguimiento periódicos, resolvemos dudas prácticas con el grupo y compartimos guías mensuales para consolidar hábitos duraderos.",
  },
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

function formatCLP(value) {
  const num = Number.isFinite(value) ? Math.round(value) : 0;
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(num);
}

export default function Home() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [staticSummary, setStaticSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [openFaq, setOpenFaq] = useState(0);

  // Calculadora interactiva de presupuesto y carga financiera (100% local en navegador)
  const [income, setIncome] = useState(950000);
  const [essentials, setEssentials] = useState(520000);
  const [debtPayments, setDebtPayments] = useState(210000);

  const safeIncome = Math.max(0, Number(income) || 0);
  const safeEssentials = Math.max(0, Number(essentials) || 0);
  const safeDebt = Math.max(0, Number(debtPayments) || 0);
  const debtRatio = safeIncome > 0 ? Math.round((safeDebt / safeIncome) * 100) : 0;
  const remaining = safeIncome - safeEssentials - safeDebt;

  let healthTone = "healthy";
  let healthLabel = "Carga financiera saludable";
  let healthAdvice =
    "Tus cuotas representan un porcentaje manejable de tu ingreso. Es un buen momento para separar un fondo de emergencia mensual.";

  if (debtRatio > 40 || remaining < 0) {
    healthTone = "danger";
    healthLabel = "Alerta de sobreendeudamiento";
    healthAdvice =
      "Las cuotas o gastos están presionando demasiado el presupuesto mensual. Conviene frenar nuevos créditos, ordenar pagos por prioridad y revisar opciones antes de repactar.";
  } else if (debtRatio > 25) {
    healthTone = "warning";
    healthLabel = "Zona de atención";
    healthAdvice =
      "Tus cuotas ocupan una parte importante del mes. Evita sumar nuevas compras en cuotas y destina cualquier ingreso extra a bajar la deuda más cara.";
  }

  const visibleCourses =
    activeFilter === "Todos"
      ? COURSES
      : COURSES.filter((course) => course.audience === activeFilter);

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const toggle = (topic) =>
    setForm((old) => ({
      ...old,
      needs: old.needs.includes(topic)
        ? old.needs.filter((x) => x !== topic)
        : [...old.needs, topic],
    }));

  function requestCourseTopic(topic) {
    setForm((old) => ({
      ...old,
      needs: old.needs.includes(topic) ? old.needs : [...old.needs, topic],
    }));
    const el = document.getElementById("solicitar");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  async function copySummary() {
    if (!staticSummary) return;
    try {
      await navigator.clipboard.writeText(staticSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setError("");
    setResult("");
    setStaticSummary("");
    setCopied(false);

    if (form.needs.length === 0) {
      setError("Selecciona al menos un tema de interés para tu comunidad.");
      setSending(false);
      return;
    }

    if (!API) {
      const summary = [
        `Solicitud de jornada CODIM`,
        `Comuna: ${form.community}`,
        `Sector/Barrio: ${form.sector}`,
        `Organización: ${form.organization}`,
        `Participantes estimados: ${form.participants}`,
        `Temas de interés: ${form.needs.join(", ")}`,
        form.other_needs ? `Notas: ${form.other_needs}` : null,
        `Contacto: ${form.contact_name} (${form.contact_email})`,
      ]
        .filter(Boolean)
        .join("\n");
      setStaticSummary(summary);
      setError(
        "Esta publicación en GitHub Pages es demostrativa (sin servidor conectado). Preparamos el resumen de tu solicitud abajo para que puedas copiarlo o probar el envío conectando el backend FastAPI."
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
      {/* Franja institucional superior estilo UNICEF */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <span>
            Educación Financiera Comunitaria en Chile · Programas 100% gratuitos
          </span>
          <a href={BASE_PATH ? `${BASE_PATH}/admin/` : "/admin/"}>
            Acceso equipo CODIM →
          </a>
        </div>
      </div>

      {/* Header principal limpio sobre blanco */}
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="CODIM, ir al inicio">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="38" height="38">
                <rect width="64" height="64" rx="16" fill="#4E347D" />
                <path
                  d="M36.8 21.5a12.8 12.8 0 1 0 0 21"
                  fill="none"
                  stroke="#FFF9ED"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <circle cx="45.5" cy="41.5" r="5" fill="#F5D76E" />
              </svg>
            </span>
            <span className="brand-text">
              <b>
                CODIM<span>.</span>
              </b>
              <small>DÁNDOLE LA VUELTA A LAS DEUDAS</small>
            </span>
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
            <a href="#cursos" onClick={() => setMenuOpen(false)}>
              Cursos y talleres
            </a>
            <a href="#herramientas" onClick={() => setMenuOpen(false)}>
              Calculadora
            </a>
            <a href="#quienes" onClick={() => setMenuOpen(false)}>
              Quiénes somos
            </a>
            <a href="#programa" onClick={() => setMenuOpen(false)}>
              Programa
            </a>
            <a href="#comunidades" onClick={() => setMenuOpen(false)}>
              Súmate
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
        </div>
      </header>

      {/* Hero editorial fotográfico full-bleed estilo UNICEF */}
      <section className="hero-editorial" id="inicio">
        <img
          className="hero-bg-image"
          src={`${BASE_PATH}/images/hero-workshop.jpg`}
          alt="Vecinos y familias chilenas aprendiendo sobre presupuesto familiar en un taller comunitario de CODIM"
        />
        <div className="hero-scrim" aria-hidden="true"></div>
        <div className="container hero-editorial-inner">
          <div className="hero-editorial-copy">
            <span className="eyebrow">ONG DE EDUCACIÓN FINANCIERA COMUNITARIA</span>
            <h1>
              Educación financiera gratuita para que ninguna familia enfrente
              sus deudas sola.
            </h1>
            <p className="hero-lead">
              Llevamos cursos prácticos, herramientas simples y{" "}
              <strong>un año de acompañamiento en terreno</strong> a juntas de
              vecinos, centros comunitarios y barrios de Chile.
            </p>
            <div className="hero-actions">
              <a className="button yellow-button" href="#solicitar">
                Solicitar una jornada gratis <span>→</span>
              </a>
              <a className="button ghost-button" href="#herramientas">
                Probar calculadora familiar
              </a>
            </div>
            <div className="hero-trust-row">
              <span>✓ 100% gratuito</span>
              <span>✓ Sin pedir RUT ni claves</span>
              <span>✓ Lenguaje claro y cercano</span>
            </div>
          </div>
        </div>
      </section>

      {/* Franja de impacto por públicos estilo Mi Barrio Financiero */}
      <section className="impact-strip" aria-label="Alcance e impacto de CODIM">
        <div className="container">
          <div className="impact-grid">
            <div className="impact-item">
              <span className="impact-kicker">Familias y vecinos</span>
              <strong>+2.400</strong>
              <p>Personas orientadas en jornadas gratuitas y abiertas</p>
            </div>
            <div className="impact-item">
              <span className="impact-kicker">Presencia territorial</span>
              <strong>38</strong>
              <p>Barrios, juntas de vecinos y centros comunitarios</p>
            </div>
            <div className="impact-item">
              <span className="impact-kicker">Seguimiento real</span>
              <strong>1 año</strong>
              <p>De acompañamiento continuo tras cada taller inicial</p>
            </div>
            <div className="impact-item">
              <span className="impact-kicker">Acceso universal</span>
              <strong>100% gratis</strong>
              <p>Sin letra chica, sin cobros ni venta de productos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo de Cursos y Talleres Gratuitos estilo Mi Barrio Financiero */}
      <section className="section" id="cursos">
        <div className="container">
          <div className="section-head-split">
            <div>
              <span className="eyebrow purple">CURSOS Y TALLERES GRATUITOS</span>
              <h2>Educación financiera para cada etapa de la vida</h2>
              <p className="muted">
                Contenidos prácticos, presenciales y adaptados a la realidad de
                tu comunidad. Elige un público para explorar los talleres
                disponibles.
              </p>
            </div>
            <div
              className="filter-pills"
              role="tablist"
              aria-label="Filtrar talleres por público"
            >
              {AUDIENCE_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={
                    activeFilter === filter
                      ? "filter-pill is-active"
                      : "filter-pill"
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="courses-grid">
            {visibleCourses.map((course) => (
              <article className="course-card" key={course.id}>
                <div className="course-media">
                  <img
                    src={`${BASE_PATH}${course.image}`}
                    alt={course.imageAlt}
                    loading="lazy"
                  />
                  <span className="course-tag">{course.tag}</span>
                </div>
                <div className="course-body">
                  <span className="course-meta">{course.duration}</span>
                  <h3>{course.title}</h3>
                  <p className="muted">{course.summary}</p>
                  <ul className="course-outcomes">
                    {course.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="course-cta"
                    onClick={() => requestCourseTopic(course.topic)}
                  >
                    Pedir este taller para mi comunidad <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Herramienta Interactiva: Termómetro de Presupuesto y Carga Financiera */}
      <section className="section section-tinted" id="herramientas">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow purple">HERRAMIENTA GRATUITA EN LÍNEA</span>
            <h2>Termómetro de presupuesto y carga financiera familiar</h2>
            <p className="muted">
              Simula en segundos cuánto pesa el pago de deudas en tu mes y
              obtén una referencia clara para ordenar tu hogar. Tus datos son
              100% privados y no se envían a ningún servidor.
            </p>
          </div>

          <div className="calc-card">
            <div className="calc-inputs">
              <div className="calc-presets">
                <span className="tiny muted">Ejemplos rápidos:</span>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setIncome(700000);
                    setEssentials(430000);
                    setDebtPayments(240000);
                  }}
                >
                  Hogar $700.000
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setIncome(1250000);
                    setEssentials(640000);
                    setDebtPayments(230000);
                  }}
                >
                  Hogar $1.250.000
                </button>
              </div>

              <label className="field">
                <span>Ingreso mensual líquido del hogar (CLP)</span>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                />
              </label>

              <label className="field">
                <span>
                  Gastos básicos del mes (arriendo, comida, luz, agua,
                  transporte)
                </span>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={essentials}
                  onChange={(e) => setEssentials(e.target.value)}
                />
              </label>

              <label className="field">
                <span>
                  Total de cuotas de deudas al mes (tarjetas, créditos, casas
                  comerciales)
                </span>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={debtPayments}
                  onChange={(e) => setDebtPayments(e.target.value)}
                />
              </label>

              <p className="tiny muted">
                🔒 Cálculo 100% local en tu dispositivo. CODIM nunca guarda
                montos ni ingresos personales.
              </p>
            </div>

            <div className="calc-results">
              <div className={`health-banner tone-${healthTone}`}>
                <span className="health-badge">{healthLabel}</span>
                <div className="health-metric">
                  <strong>{debtRatio}%</strong>
                  <span>de tu ingreso se destina a pagar cuotas</span>
                </div>
                <div
                  className="meter-track"
                  role="progressbar"
                  aria-valuenow={Math.min(100, debtRatio)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Porcentaje de ingreso destinado a deudas"
                >
                  <div
                    className={`meter-fill tone-${healthTone}`}
                    style={{ width: `${Math.min(100, Math.max(4, debtRatio))}%` }}
                  ></div>
                </div>
                <p>{healthAdvice}</p>
              </div>

              <div className="calc-summary-grid">
                <div className="calc-stat">
                  <span>Saldo mensual tras gastos y cuotas</span>
                  <strong className={remaining < 0 ? "text-danger" : ""}>
                    {formatCLP(remaining)}
                  </strong>
                </div>
                <div className="calc-stat">
                  <span>Tope saludable de cuotas (25%)</span>
                  <strong>{formatCLP(safeIncome * 0.25)}</strong>
                </div>
              </div>

              <div className="rule-box">
                <h4>Referencia orientativa 50 / 30 / 20 para tu ingreso</h4>
                <div className="rule-bars">
                  <div>
                    <span>50% Necesidades</span>
                    <b>{formatCLP(safeIncome * 0.5)}</b>
                  </div>
                  <div>
                    <span>30% Gastos flexibles</span>
                    <b>{formatCLP(safeIncome * 0.3)}</b>
                  </div>
                  <div>
                    <span>20% Ahorro / Deudas</span>
                    <b>{formatCLP(safeIncome * 0.2)}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes somos — Bloque editorial con fotografía comunitaria estilo UNICEF */}
      <section className="section" id="quienes">
        <div className="container mission-grid">
          <div className="mission-photo-wrap">
            <img
              src={`${BASE_PATH}/images/community-circle.jpg`}
              alt="Equipo de voluntarios y dirigentes comunitarios después de una jornada CODIM"
              loading="lazy"
            />
            <div className="mission-caption">
              <strong>Trabajo directo en territorio</strong>
              <span>
                Junto a juntas de vecinos, clubes y organizaciones locales.
              </span>
            </div>
          </div>

          <div className="mission-copy">
            <span className="eyebrow purple">QUIÉNES SOMOS</span>
            <h2>
              Acompañamiento cercano para transformar el agobio en tranquilidad
              financiera.
            </h2>
            <p>
              <strong>CODIM</strong> es una iniciativa de educación financiera
              comunitaria nacida para democratizar herramientas que muchas veces
              quedan escondidas detrás de contratos difíciles o lenguaje
              técnico.
            </p>
            <p>
              No vendemos productos bancarios ni juzgamos el historial de nadie:
              escuchamos la realidad de cada barrio, trabajamos con casos reales
              del hogar y acompañamos el proceso durante un año completo.
            </p>

            <div className="pillars-mini">
              <div>
                <strong>Sin estigma</strong>
                <span>Espacios seguros, respetuosos y en confianza.</span>
              </div>
              <div>
                <strong>Sin letra chica</strong>
                <span>Explicamos tasas, cuotas y derechos en simple.</span>
              </div>
            </div>

            <blockquote className="editorial-quote">
              “Por primera vez entendimos cuánto estábamos pagando en intereses
              y logramos ordenar las cuentas de la casa entre todos.”
              <cite>— Dirigenta vecinal participante en jornada CODIM</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Nuestro Programa: 4 etapas con 1 año de acompañamiento */}
      <section className="section section-tinted" id="programa">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow purple">NUESTRO PROGRAMA</span>
            <h2>Un proceso que va más allá de una charla aislada</h2>
            <p className="muted">
              Trabajamos con una metodología en cuatro etapas diseñada para
              generar cambios concretos y sostenibles en el hogar.
            </p>
          </div>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-num">01</span>
              <h3>Conocemos</h3>
              <p>
                Levantamos un diagnóstico junto a la organización convocante
                para adaptar los contenidos a la realidad real del sector.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">02</span>
              <h3>Enseñamos</h3>
              <p>
                Realizamos jornadas presenciales gratuitas y participativas
                sobre presupuesto, crédito, cuotas y ahorro cotidiano.
              </p>
            </article>

            <article className="step-card">
              <span className="step-num">03</span>
              <h3>Aplicamos</h3>
              <p>
                Cada familia practica con cuadernillos y ejercicios simples que
                puede implementar esa misma semana en su casa.
              </p>
            </article>

            <article className="step-card step-highlight">
              <span className="step-num">04</span>
              <h3>Acompañamos 1 año</h3>
              <p>
                Durante <strong>un año completo</strong> realizamos seguimiento
                periódico y resolvemos dudas para consolidar hábitos duraderos.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Súmate a CODIM — 4 caminos de participación */}
      <section className="section" id="comunidades">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow purple">SÚMATE A CODIM</span>
            <h2>¿Cómo puedes participar en nuestra red?</h2>
            <p className="muted">
              Familias, voluntarios, comunidades e instituciones hacen posible
              llevar educación financiera gratuita a más rincones de Chile.
            </p>
          </div>

          <div className="cards-grid">
            <article className="card card-yellow">
              <span className="card-kicker">Participación directa</span>
              <h3>Familias</h3>
              <p>
                Asiste a jornadas gratuitas y prácticas para ordenar ingresos y
                gastos, entender tasas y cuotas, y definir metas de ahorro.
              </p>
            </article>

            <article className="card card-lavender">
              <span className="card-kicker">Red formativa</span>
              <h3>Voluntarios</h3>
              <p>
                Comparte tus conocimientos en lenguaje simple y acompaña a
                comunidades durante el proceso de aprendizaje anual.
              </p>
            </article>

            <article className="card card-peach">
              <span className="card-kicker">En tu barrio</span>
              <h3>Comunidades</h3>
              <p>
                Postula tu junta de vecinos, centro comunitario o agrupación
                para organizar una jornada gratuita a medida.
              </p>
              <a className="card-link" href="#solicitar">
                Solicitar jornada <span>↗</span>
              </a>
            </article>

            <article className="card card-white">
              <span className="card-kicker">Alianzas territoriales</span>
              <h3>Instituciones</h3>
              <p>
                Colabora facilitando espacios, difusión o recursos para ampliar
                el alcance territorial de nuestras jornadas gratuitas.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="section section-tinted" id="preguntas">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow purple">PREGUNTAS FRECUENTES</span>
            <h2>Resolvemos tus dudas antes de postular</h2>
            <p className="muted">
              Queremos que postular a una jornada sea tan claro y transparente
              como nuestros talleres.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  className={isOpen ? "faq-item is-open" : "faq-item"}
                  key={item.q}
                >
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formulario de Solicitud de Jornada Comunitaria */}
      <section className="section section-request" id="solicitar">
        <div className="container request-grid">
          <div className="request-intro">
            <span className="eyebrow">QUEREMOS ESCUCHARTE</span>
            <h2>Lleva una jornada gratuita de CODIM a tu comunidad.</h2>
            <p>
              Completa este breve diagnóstico comunitario. Tus respuestas nos
              permiten preparar contenidos útiles y coordinar una fecha con tu
              organización.
            </p>
            <ul className="request-list-bullets">
              <li>Cuéntanos en qué comuna y sector está ubicada tu comunidad.</li>
              <li>Marca los temas financieros que más inquietan a los vecinos.</li>
              <li>Indica una estimación de participantes y un contacto.</li>
            </ul>
            <div className="request-assurance">
              <strong>Compromiso de privacidad CODIM</strong>
              <p>
                Solo usamos estos datos para coordinar la jornada. Nunca te
                pediremos RUT, claves ni montos de deudas personales.
              </p>
            </div>
          </div>

          <form className="request-form" onSubmit={submit}>
            <span className="eyebrow purple">SOLICITUD DE JORNADA</span>
            <h3>Solicita una jornada para tu comunidad</h3>
            <p className="muted tiny">Los campos con * son obligatorios.</p>

            <div className="two-col-fields">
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
            </div>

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
                placeholder="Horarios preferentes, edades de los asistentes o inquietudes específicas."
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

            {error && (
              <div className="notice-box" role="alert">
                <p>{error}</p>
                {staticSummary && (
                  <div className="summary-preview">
                    <pre>{staticSummary}</pre>
                    <button
                      type="button"
                      className="button outline-button tiny-btn"
                      onClick={copySummary}
                    >
                      {copied
                        ? "✓ Resumen copiado"
                        : "Copiar resumen de solicitud"}
                    </button>
                  </div>
                )}
              </div>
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

      {/* Footer institucional multi-columna */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#inicio">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 64 64" width="36" height="36">
                  <rect width="64" height="64" rx="16" fill="#4E347D" />
                  <path
                    d="M36.8 21.5a12.8 12.8 0 1 0 0 21"
                    fill="none"
                    stroke="#FFF9ED"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <circle cx="45.5" cy="41.5" r="5" fill="#F5D76E" />
                </svg>
              </span>
              <span className="brand-text">
                <b>
                  CODIM<span>.</span>
                </b>
                <small>DÁNDOLE LA VUELTA A LAS DEUDAS</small>
              </span>
            </a>
            <p>
              Educación financiera comunitaria, cursos gratuitos y un año de
              acompañamiento para familias y organizaciones territoriales en
              Chile.
            </p>
            <p className="footer-bootcamp">
              Maqueta web desarrollada en el marco de{" "}
              <em>The Builders Bootcamp</em> por HIVEYOUNG.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explorar</h4>
            <a href="#cursos">Cursos y talleres gratuitos</a>
            <a href="#herramientas">Calculadora familiar</a>
            <a href="#programa">Nuestro programa</a>
            <a href="#quienes">Quiénes somos</a>
          </div>

          <div className="footer-col">
            <h4>Comunidades</h4>
            <a href="#solicitar">Solicitar una jornada</a>
            <a href="#comunidades">Súmate a CODIM</a>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a href={BASE_PATH ? `${BASE_PATH}/admin/` : "/admin/"}>
              Acceso equipo CODIM
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 CODIM · Educación Financiera Comunitaria</span>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
    </main>
  );
}
