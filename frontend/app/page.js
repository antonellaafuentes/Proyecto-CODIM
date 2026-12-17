"use client";

import { useEffect, useState } from "react";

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
    tag: "Familias y hogares",
    title: "Presupuesto familiar sin enredos",
    modality: "Presencial gratuito",
    image: "/images/presupuesto-familiar.jpg",
    imageAlt: "Familias y vecinos compartiendo juntos en comunidad",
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
    tag: "Deudas y crédito",
    title: "Entendiendo cuotas, CAE y cómo salir del sobreendeudamiento",
    modality: "Presencial gratuito",
    image: "/images/deudas-cae.jpg",
    imageAlt:
      "Personas revisando cuotas, intereses y opciones de crédito en un computador",
    topic: "Manejo de deudas y créditos",
    summary:
      "Traducimos la letra chica de tarjetas, avances y repactaciones para tomar decisiones informadas y recuperar margen mensual.",
    outcomes: [
      "Leer el CAE y el costo total del crédito antes de firmar",
      "Priorizar qué deudas pagar primero sin ahogarse",
      "Reconocer señales de alerta en repactaciones",
    ],
  },
];

const GLOSSARY = [
  {
    term: "CAE",
    full: "Carga Anual Equivalente",
    explanation:
      "Es el porcentaje anual que resume todos los costos de un crédito: intereses, comisiones y seguros obligatorios. Sirve para comparar dos ofertas al mismo plazo.",
    example:
      "Si el Banco A ofrece 24% de CAE y la Casa Comercial B ofrece 41% de CAE por el mismo monto y cuotas, la opción A es siempre más barata.",
  },
  {
    term: "Costo Total del Crédito",
    full: "CTC — Lo que terminas pagando realmente",
    explanation:
      "Es la suma exacta en pesos de todas las cuotas más gastos asociados. Te muestra la diferencia real entre comprar al contado y en cuotas.",
    example:
      "Un avance de $500.000 en 24 cuotas de $32.500 tiene un Costo Total de $780.000: pagas $280.000 extra solo por financiarlo.",
  },
  {
    term: "Pago Mínimo",
    full: "La trampa más común en tarjetas de crédito",
    explanation:
      "Es el monto menor que exige la tarjeta para no caer en mora, pero apenas reduce la deuda original y deja corriendo intereses altos sobre el resto.",
    example:
      "Pagar solo el mínimo de una deuda de $400.000 puede alargar el pago más de 3 años y duplicar lo que terminas desembolsando.",
  },
  {
    term: "Repactación",
    full: "Reprogramar una deuda atrasada",
    explanation:
      "Baja la cuota mensual alargando el plazo, pero casi siempre suma intereses sobre intereses. Antes de firmar, revisa siempre el nuevo Costo Total.",
    example:
      "Antes de repactar una tarjeta vencida, pide por escrito el detalle del monto capital, la tasa nueva y el total final a pagar.",
  },
  {
    term: "Carga Financiera",
    full: "Peso de tus cuotas sobre tu ingreso",
    explanation:
      "Es el porcentaje del ingreso mensual del hogar que se va exclusivamente a pagar cuotas de deudas. Lo recomendable es mantenerla bajo el 25%.",
    example:
      "Con un ingreso familiar de $900.000, un tope saludable de cuotas mensuales es $225.000.",
  },
  {
    term: "Fondo de Emergencia",
    full: "Colchón para imprevistos sin endeudarse",
    explanation:
      "Un ahorro separado y fácil de usar para urgencias médicas, arreglos del hogar o baja de ingresos, evitando recurrir a avances en efectivo.",
    example:
      "Empezar guardando $15.000 al mes crea un respaldo de $180.000 al año que frena nuevas deudas urgentes.",
  },
];

const PROGRAM_STAGES = [
  {
    num: "01",
    title: "Conocemos",
    short:
      "Levantamos un diagnóstico junto a la organización convocante para adaptar los contenidos a la realidad real del sector.",
    focus: "Escucha territorial previa",
    deliverable:
      "Mapeo de prioridades del barrio, rango de asistentes y temas clave.",
    timing: "Antes de iniciar",
  },
  {
    num: "02",
    title: "Enseñamos",
    short:
      "Realizamos jornadas presenciales gratuitas y participativas sobre presupuesto, crédito, cuotas y ahorro cotidiano.",
    focus: "Talleres claros y sin tecnicismos",
    deliverable:
      "Material impreso para cada hogar, ejemplos locales y espacio de preguntas abiertas.",
    timing: "Jornadas presenciales",
  },
  {
    num: "03",
    title: "Aplicamos",
    short:
      "Cada familia practica con cuadernillos y ejercicios simples que puede implementar esa misma semana en su casa.",
    focus: "Herramientas concretas en el hogar",
    deliverable:
      "Plantilla de presupuesto familiar y lista de revisión antes de contratar un crédito.",
    timing: "Aplicación inmediata",
  },
  {
    num: "04",
    title: "Acompañamos 1 año",
    short:
      "Durante un año completo realizamos seguimiento periódico y resolvemos dudas para consolidar hábitos duraderos.",
    focus: "Seguimiento comunitario sostenido",
    deliverable:
      "Encuentros periódicos de refuerzo, guías mensuales y red de apoyo entre vecinos.",
    timing: "12 meses continuos",
    highlight: true,
  },
];

const CHECKUP_QUESTIONS = [
  {
    id: "q1",
    text: "¿Anotas o conoces con claridad cuánto dinero entra y sale de tu casa cada mes?",
    healthyAnswer: true,
  },
  {
    id: "q2",
    text: "¿Alguna vez pagas solo el monto mínimo de una tarjeta de crédito o casa comercial?",
    healthyAnswer: false,
  },
  {
    id: "q3",
    text: "Antes de comprar en cuotas o pedir un préstamo, ¿revisas el CAE y el Costo Total del Crédito?",
    healthyAnswer: true,
  },
  {
    id: "q4",
    text: "¿Tienes que pedir préstamos o usar la línea de crédito para cubrir cuentas básicas del mes?",
    healthyAnswer: false,
  },
  {
    id: "q5",
    text: "¿Cuentas con algún ahorro pequeño reservado solo para emergencias del hogar?",
    healthyAnswer: true,
  },
];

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
  const [openFaq, setOpenFaq] = useState(0);

  // Barra de progreso de lectura estilo editorial (NYT)
  const [scrollProgress, setScrollProgress] = useState(0);

  // Pestañas del Laboratorio Financiero Ciudadano (#herramientas)
  const [activeTool, setActiveTool] = useState("presupuesto");

  // Glosario interactivo sin letra chica
  const [activeGlossary, setActiveGlossary] = useState(0);

  // Explorador interactivo de etapas del programa (#programa)
  const [activeStage, setActiveStage] = useState(3);

  // Calculadora 1: Termómetro de presupuesto y carga financiera familiar
  const [income, setIncome] = useState(950000);
  const [essentials, setEssentials] = useState(520000);
  const [debtPayments, setDebtPayments] = useState(210000);

  // Calculadora 2: Simulador de Cuotas y CAE (Sin Letra Chica)
  const [loanAmount, setLoanAmount] = useState(600000);
  const [loanMonths, setLoanMonths] = useState(18);
  const [monthlyRate, setMonthlyRate] = useState(2.4);

  // Calculadora 3: Chequeo rápido de 5 preguntas
  const [checkupAnswers, setCheckupAnswers] = useState({});

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / scrollable) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cálculos Termómetro de Presupuesto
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

  // Datos para el gráfico circular SVG de distribución del presupuesto
  const chartBase = Math.max(safeIncome, safeEssentials + safeDebt, 1);
  const pctEssentials = Math.min(100, (safeEssentials / chartBase) * 100);
  const pctDebt = Math.min(100 - pctEssentials, (safeDebt / chartBase) * 100);
  const pctFree = Math.max(0, 100 - pctEssentials - pctDebt);
  const circumference = 2 * Math.PI * 52;

  // Cálculos Simulador de Cuotas y CAE
  const safeLoan = Math.max(50000, Number(loanAmount) || 50000);
  const safeMonths = Math.max(1, Math.min(60, Number(loanMonths) || 12));
  const r = Math.max(0, Number(monthlyRate) || 0) / 100;
  const monthlyPayment =
    r === 0
      ? safeLoan / safeMonths
      : (safeLoan * (r * Math.pow(1 + r, safeMonths))) /
        (Math.pow(1 + r, safeMonths) - 1);
  const totalCreditCost = monthlyPayment * safeMonths;
  const totalInterest = Math.max(0, totalCreditCost - safeLoan);
  const extraPercent = Math.round((totalInterest / safeLoan) * 100);
  const approxCAE = Math.round((Math.pow(1 + r, 12) - 1) * 1000) / 10;

  // Cálculos Diagnóstico Express (5 preguntas)
  const answeredCount = Object.keys(checkupAnswers).length;
  const healthyScore = CHECKUP_QUESTIONS.reduce((acc, item) => {
    if (checkupAnswers[item.id] === undefined) return acc;
    return acc + (checkupAnswers[item.id] === item.healthyAnswer ? 1 : 0);
  }, 0);

  // Indicador de avance del formulario de solicitud
  const requiredFieldsCompleted = [
    form.community.trim().length >= 2,
    form.sector.trim().length >= 2,
    form.organization.trim().length >= 2,
    Boolean(form.participants),
    form.needs.length > 0,
    form.contact_name.trim().length >= 2,
    form.contact_email.includes("@"),
  ].filter(Boolean).length;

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

  const selectedStage = PROGRAM_STAGES[activeStage];
  const selectedTerm = GLOSSARY[activeGlossary];

  return (
    <main>
      {/* Barra de progreso de lectura (editorial NYT) */}
      <div className="reading-progress" aria-hidden="true">
        <div
          className="reading-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Cinta institucional superior (CORFO + MSF) */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span className="live-dot" aria-hidden="true" />
            <span>
              Educación Financiera Comunitaria en Chile · Programas 100% gratuitos
            </span>
          </div>
          <a href={BASE_PATH ? `${BASE_PATH}/admin/` : "/admin/"}>
            Acceso equipo CODIM →
          </a>
        </div>
      </div>

      {/* Cabecera editorial fija con animación de logo intacta */}
      <header className="header">
        <div className="container header-inner">
          <a
            className="brand brand-stage"
            href="#inicio"
            aria-label="CODIM, Dándole la vuelta a las deudas, ir al inicio"
          >
            <img
              className="brand-stage-intro"
              src={`${BASE_PATH}/images/codim-intro.png`}
              alt=""
              aria-hidden="true"
              width={218}
              height={180}
              decoding="async"
              fetchPriority="high"
            />
            <img
              className="brand-stage-static"
              src={`${BASE_PATH}/images/codim-logo.png`}
              alt="CODIM"
              width={546}
              height={160}
              decoding="async"
              fetchPriority="high"
            />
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

      {/* Portada editorial asimétrica (NYT × Médicos Sin Fronteras × Fundación Te Apoyamos) */}
      <section className="frontpage-hero" id="inicio">
        <div className="container">
          <div className="edition-bar">
            <span>ONG de Educación Financiera Comunitaria</span>
            <span>Talleres presenciales en terreno · Chile</span>
          </div>

          <div className="frontpage-grid">
            <div className="frontpage-copy">
              <h1>La educación financiera comienza en tu comunidad.</h1>
              <p className="hero-lead">
                Acercamos herramientas y conocimientos financieros a familias en
                situación de vulnerabilidad socioeconómica, mediante talleres
                gratuitos y acompañamiento.
              </p>

              <div className="hero-actions">
                <a className="button primary-cta" href="#solicitar">
                  Solicitar una jornada gratis
                </a>
                <a className="button secondary-cta" href="#herramientas">
                  Probar calculadora familiar
                </a>
              </div>

              <ul className="trust-ledger" aria-label="Principios de acceso">
                <li>
                  <svg
                    viewBox="0 0 20 20"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5l3.5 3.5 7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  100% gratuito
                </li>
                <li>
                  <svg
                    viewBox="0 0 20 20"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5l3.5 3.5 7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Sin pedir RUT ni claves
                </li>
                <li>
                  <svg
                    viewBox="0 0 20 20"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5l3.5 3.5 7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Lenguaje claro y cercano
                </li>
              </ul>
            </div>

            <figure className="frontpage-figure">
              <div className="frontpage-photo-frame">
                <img
                  src={`${BASE_PATH}/images/hero-workshop.jpg`}
                  alt="Vecinos, adolescentes y familias chilenas aprendiendo sobre presupuesto familiar en un taller comunitario de CODIM"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="frontpage-caption">
                <strong>Jornada en terreno</strong> — Adolescentes, adultos y
                personas mayores revisan herramientas de presupuesto familiar en
                una sede vecinal.
              </figcaption>
            </figure>
          </div>

          {/* Franja de impacto editorial (CORFO + MSF tabular ledger) */}
          <div className="impact-ledger" aria-label="Alcance e impacto de CODIM">
            <div className="impact-cell">
              <span className="impact-label">Familias y vecinos</span>
              <strong>+2.400</strong>
              <p>Personas orientadas en jornadas gratuitas y abiertas</p>
            </div>
            <div className="impact-cell">
              <span className="impact-label">Presencia territorial</span>
              <strong>38</strong>
              <p>Barrios, juntas de vecinos y centros comunitarios</p>
            </div>
            <div className="impact-cell">
              <span className="impact-label">Seguimiento real</span>
              <strong>1 año</strong>
              <p>De acompañamiento continuo tras cada taller inicial</p>
            </div>
            <div className="impact-cell">
              <span className="impact-label">Acceso universal</span>
              <strong>100% gratis</strong>
              <p>Sin letra chica, sin cobros ni venta de productos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Banda interactiva inmediata: Glosario sin Letra Chica (NYT Interactive) */}
      <section
        className="glossary-band"
        aria-label="Glosario financiero sin letra chica"
      >
        <div className="container glossary-grid">
          <div className="glossary-intro">
            <span className="section-kicker">Diccionario ciudadano</span>
            <h2>Entiende la letra chica en 10 segundos</h2>
            <p className="muted">
              Toca cualquier concepto financiero para ver qué significa en
              español simple y cómo impacta el presupuesto de tu hogar.
            </p>
            <div
              className="glossary-pills"
              role="tablist"
              aria-label="Términos financieros"
            >
              {GLOSSARY.map((item, idx) => (
                <button
                  key={item.term}
                  type="button"
                  role="tab"
                  aria-selected={activeGlossary === idx}
                  className={
                    activeGlossary === idx
                      ? "glossary-pill is-active"
                      : "glossary-pill"
                  }
                  onClick={() => setActiveGlossary(idx)}
                >
                  {item.term}
                </button>
              ))}
            </div>
          </div>

          <div className="glossary-card" role="tabpanel">
            <div className="glossary-card-top">
              <span className="glossary-badge">{selectedTerm.term}</span>
              <span className="glossary-full">{selectedTerm.full}</span>
            </div>
            <p className="glossary-def">{selectedTerm.explanation}</p>
            <div className="glossary-example">
              <strong>Ejemplo real:</strong> {selectedTerm.example}
            </div>
          </div>
        </div>
      </section>

      {/* Cursos y Talleres Gratuitos (estructura CORFO + MSF editorial) */}
      <section className="section" id="cursos">
        <div className="container">
          <div className="section-head-editorial">
            <div>
              <span className="section-kicker">Cursos y talleres gratuitos</span>
              <h2>Educación financiera para cada etapa de la vida</h2>
            </div>
            <p className="muted">
              Contenidos prácticos, presenciales y adaptados a la realidad de tu
              comunidad.
            </p>
          </div>

          <div className="courses-grid">
            {COURSES.map((course) => (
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
                  <span className="course-meta">{course.modality}</span>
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
                    Pedir este taller para mi comunidad
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Laboratorio Financiero Interactivo (3 herramientas en vivo: Presupuesto + Simulador CAE + Diagnóstico) */}
      <section className="section section-paper" id="herramientas">
        <div className="container">
          <div className="section-head-editorial">
            <div>
              <span className="section-kicker">Herramienta gratuita en línea</span>
              <h2>Termómetro de presupuesto y carga financiera familiar</h2>
            </div>
            <p className="muted">
              Simula en segundos cuánto pesa el pago de deudas en tu mes,
              compara el costo real de un crédito o responde un chequeo rápido.
              Tus datos son 100% privados y no se envían a ningún servidor.
            </p>
          </div>

          <div
            className="tool-tabs"
            role="tablist"
            aria-label="Herramientas financieras interactivas"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTool === "presupuesto"}
              className={
                activeTool === "presupuesto" ? "tool-tab is-active" : "tool-tab"
              }
              onClick={() => setActiveTool("presupuesto")}
            >
              <span>01</span> Termómetro de presupuesto
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTool === "cae"}
              className={
                activeTool === "cae" ? "tool-tab is-active" : "tool-tab"
              }
              onClick={() => setActiveTool("cae")}
            >
              <span>02</span> Simulador de cuotas y CAE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTool === "diagnostico"}
              className={
                activeTool === "diagnostico" ? "tool-tab is-active" : "tool-tab"
              }
              onClick={() => setActiveTool("diagnostico")}
            >
              <span>03</span> Chequeo rápido (5 preguntas)
            </button>
          </div>

          {/* TAB 1: Termómetro de presupuesto (conservando 100% de presets y cálculos + sliders + gráfico SVG) */}
          {activeTool === "presupuesto" && (
            <div className="calc-card" role="tabpanel">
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
                  <span className="field-row">
                    <span>Ingreso mensual líquido del hogar (CLP)</span>
                    <strong>{formatCLP(safeIncome)}</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={300000}
                    max={3000000}
                    step={25000}
                    value={Math.min(3000000, Math.max(300000, safeIncome))}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    aria-label="Deslizador de ingreso mensual"
                  />
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-row">
                    <span>
                      Gastos básicos del mes (arriendo, comida, luz, agua,
                      transporte)
                    </span>
                    <strong>{formatCLP(safeEssentials)}</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={0}
                    max={Math.max(2000000, safeIncome)}
                    step={10000}
                    value={Math.min(
                      Math.max(2000000, safeIncome),
                      safeEssentials
                    )}
                    onChange={(e) => setEssentials(Number(e.target.value))}
                    aria-label="Deslizador de gastos básicos"
                  />
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={essentials}
                    onChange={(e) => setEssentials(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-row">
                    <span>
                      Total de cuotas de deudas al mes (tarjetas, créditos, casas
                      comerciales)
                    </span>
                    <strong>{formatCLP(safeDebt)}</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={0}
                    max={Math.max(1500000, safeIncome)}
                    step={10000}
                    value={Math.min(Math.max(1500000, safeIncome), safeDebt)}
                    onChange={(e) => setDebtPayments(Number(e.target.value))}
                    aria-label="Deslizador de cuotas de deudas"
                  />
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={debtPayments}
                    onChange={(e) => setDebtPayments(e.target.value)}
                  />
                </label>

                <p className="privacy-inline tiny muted">
                  <svg
                    viewBox="0 0 20 20"
                    width="15"
                    height="15"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 9V6.5a4 4 0 118 0V9m-9 0h10a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6a1 1 0 011-1z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                  Cálculo 100% local en tu dispositivo. CODIM nunca guarda
                  montos ni ingresos personales.
                </p>
              </div>

              <div className="calc-results">
                <div className={`health-banner tone-${healthTone}`}>
                  <div className="health-top-row">
                    <div>
                      <span className="health-badge">{healthLabel}</span>
                      <div className="health-metric">
                        <strong>{debtRatio}%</strong>
                        <span>de tu ingreso se destina a pagar cuotas</span>
                      </div>
                    </div>

                    {/* Gráfico SVG reactivo de distribución del presupuesto */}
                    <div
                      className="donut-wrap"
                      aria-label="Distribución visual de gastos, cuotas y saldo disponible"
                    >
                      <svg viewBox="0 0 130 130" width="112" height="112">
                        <circle
                          cx="65"
                          cy="65"
                          r="52"
                          fill="none"
                          stroke="rgba(22,18,36,0.1)"
                          strokeWidth="14"
                        />
                        <circle
                          cx="65"
                          cy="65"
                          r="52"
                          fill="none"
                          stroke="#4E2A84"
                          strokeWidth="14"
                          strokeDasharray={`${
                            (pctEssentials / 100) * circumference
                          } ${circumference}`}
                          transform="rotate(-90 65 65)"
                        />
                        <circle
                          cx="65"
                          cy="65"
                          r="52"
                          fill="none"
                          stroke="#D93829"
                          strokeWidth="14"
                          strokeDasharray={`${
                            (pctDebt / 100) * circumference
                          } ${circumference}`}
                          strokeDashoffset={
                            -((pctEssentials / 100) * circumference)
                          }
                          transform="rotate(-90 65 65)"
                        />
                        <circle
                          cx="65"
                          cy="65"
                          r="52"
                          fill="none"
                          stroke="#0F766E"
                          strokeWidth="14"
                          strokeDasharray={`${
                            (pctFree / 100) * circumference
                          } ${circumference}`}
                          strokeDashoffset={
                            -((pctEssentials + pctDebt) / 100) * circumference
                          }
                          transform="rotate(-90 65 65)"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="donut-legend">
                    <span>
                      <i className="dot-basics" /> Básicos (
                      {Math.round(pctEssentials)}%)
                    </span>
                    <span>
                      <i className="dot-debt" /> Cuotas ({Math.round(pctDebt)}%)
                    </span>
                    <span>
                      <i className="dot-free" /> Disponible (
                      {Math.round(pctFree)}%)
                    </span>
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
                      style={{
                        width: `${Math.min(100, Math.max(4, debtRatio))}%`,
                      }}
                    />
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
          )}

          {/* TAB 2: Simulador de Cuotas y CAE */}
          {activeTool === "cae" && (
            <div className="calc-card" role="tabpanel">
              <div className="calc-inputs">
                <div className="calc-presets">
                  <span className="tiny muted">Escenarios frecuentes:</span>
                  <button
                    type="button"
                    className="preset-btn"
                    onClick={() => {
                      setLoanAmount(400000);
                      setLoanMonths(12);
                      setMonthlyRate(2.8);
                    }}
                  >
                    Avance $400.000
                  </button>
                  <button
                    type="button"
                    className="preset-btn"
                    onClick={() => {
                      setLoanAmount(1500000);
                      setLoanMonths(24);
                      setMonthlyRate(1.9);
                    }}
                  >
                    Consumo $1.500.000
                  </button>
                </div>

                <label className="field">
                  <span className="field-row">
                    <span>Monto solicitado o compra en cuotas</span>
                    <strong>{formatCLP(safeLoan)}</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={100000}
                    max={5000000}
                    step={50000}
                    value={safeLoan}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                  />
                </label>

                <label className="field">
                  <span className="field-row">
                    <span>Cantidad de cuotas mensuales</span>
                    <strong>{safeMonths} cuotas</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={3}
                    max={48}
                    step={1}
                    value={safeMonths}
                    onChange={(e) => setLoanMonths(Number(e.target.value))}
                  />
                </label>

                <label className="field">
                  <span className="field-row">
                    <span>Tasa de interés mensual estimada</span>
                    <strong>{monthlyRate}% mensual</strong>
                  </span>
                  <input
                    type="range"
                    className="range-slider"
                    min={0}
                    max={4.5}
                    step={0.1}
                    value={monthlyRate}
                    onChange={(e) => setMonthlyRate(Number(e.target.value))}
                  />
                </label>

                <p className="tiny muted">
                  Simulación referencial sin seguros adicionales ni comisiones
                  de mantención. Pide siempre la hoja resumen con CAE antes de
                  firmar.
                </p>
              </div>

              <div className="calc-results">
                <div className="cae-highlight">
                  <div>
                    <span>Cuota mensual estimada</span>
                    <strong>{formatCLP(monthlyPayment)}</strong>
                  </div>
                  <div>
                    <span>CAE anual aproximada</span>
                    <strong>{approxCAE}%</strong>
                  </div>
                </div>

                <div className="comparison-box">
                  <h4>Al contado vs. en {safeMonths} cuotas</h4>
                  <div className="bar-compare">
                    <div className="bar-row">
                      <span>Monto original</span>
                      <b>{formatCLP(safeLoan)}</b>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill-principal"
                        style={{
                          width: `${Math.round(
                            (safeLoan / totalCreditCost) * 100
                          )}%`,
                        }}
                      />
                    </div>

                    <div className="bar-row">
                      <span>Costo Total del Crédito (CTC)</span>
                      <b className="text-danger">
                        {formatCLP(totalCreditCost)}
                      </b>
                    </div>
                    <div className="bar-track">
                      <div
                        className="bar-fill-total"
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>
                  <p className="comparison-callout">
                    Terminarías pagando{" "}
                    <strong>{formatCLP(totalInterest)} extra</strong> en
                    intereses (+{extraPercent}% sobre el valor original).
                  </p>
                </div>

                <button
                  type="button"
                  className="course-cta"
                  onClick={() =>
                    requestCourseTopic("Intereses, cuotas y costo del crédito")
                  }
                >
                  Pedir taller sobre cuotas y CAE para mi comunidad →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Chequeo rápido de salud financiera (5 preguntas) */}
          {activeTool === "diagnostico" && (
            <div className="checkup-card" role="tabpanel">
              <div className="checkup-questions">
                {CHECKUP_QUESTIONS.map((q, index) => {
                  const ans = checkupAnswers[q.id];
                  return (
                    <div className="checkup-row" key={q.id}>
                      <span className="checkup-num">0{index + 1}</span>
                      <p>{q.text}</p>
                      <div className="checkup-btns">
                        <button
                          type="button"
                          className={
                            ans === true
                              ? "checkup-btn is-selected"
                              : "checkup-btn"
                          }
                          onClick={() =>
                            setCheckupAnswers((old) => ({
                              ...old,
                              [q.id]: true,
                            }))
                          }
                        >
                          Sí
                        </button>
                        <button
                          type="button"
                          className={
                            ans === false
                              ? "checkup-btn is-selected"
                              : "checkup-btn"
                          }
                          onClick={() =>
                            setCheckupAnswers((old) => ({
                              ...old,
                              [q.id]: false,
                            }))
                          }
                        >
                          No
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="checkup-summary">
                <span className="section-kicker">Resultado inmediato</span>
                {answeredCount < CHECKUP_QUESTIONS.length ? (
                  <>
                    <h3>
                      Has respondido {answeredCount} de{" "}
                      {CHECKUP_QUESTIONS.length} preguntas
                    </h3>
                    <p className="muted">
                      Completa las 5 respuestas para ver tu diagnóstico privado
                      y qué taller de CODIM te conviene más.
                    </p>
                  </>
                ) : (
                  <>
                    <h3>
                      {healthyScore >= 4
                        ? "Tus hábitos financieros tienen una base sólida"
                        : healthyScore >= 2
                        ? "Hay señales para ordenar antes de que crezcan"
                        : "Es momento de darte un respiro y ordenar prioridades"}
                    </h3>
                    <p className="checkup-score">
                      Puntaje de bienestar: <strong>{healthyScore} / 5</strong>
                    </p>
                    <p className="muted">
                      {healthyScore >= 4
                        ? "Mantén el registro mensual y fortalece tu fondo de emergencia. Puedes compartir buenas prácticas con tu comunidad."
                        : healthyScore >= 2
                        ? "Te recomendamos partir con una plantilla simple de presupuesto y revisar el CAE de cualquier cuota activa."
                        : "No tienes que resolverlo solo: nuestro taller gratuito de deudas y presupuesto parte desde cero y sin juicios."}
                    </p>
                    <div className="checkup-actions">
                      <button
                        type="button"
                        className="button primary-cta"
                        onClick={() =>
                          requestCourseTopic(
                            healthyScore <= 2
                              ? "Manejo de deudas y créditos"
                              : "Presupuesto familiar"
                          )
                        }
                      >
                        Solicitar taller recomendado
                      </button>
                      <button
                        type="button"
                        className="button outline-button"
                        onClick={() => setCheckupAnswers({})}
                      >
                        Reiniciar chequeo
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quiénes somos — Bloque editorial documental (MSF + NYT) */}
      <section className="section" id="quienes">
        <div className="container mission-grid">
          <div className="mission-photo-wrap">
            <img
              src={`${BASE_PATH}/images/trabajo-territorio.jpg`}
              alt="Reunión comunitaria en una junta de vecinos durante una jornada en territorio"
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
            <span className="section-kicker">Quiénes somos</span>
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

      {/* Nuestro Programa — Secuencia interactiva de 4 etapas (CORFO ficha de etapa) */}
      <section className="section section-paper" id="programa">
        <div className="container">
          <div className="section-head-editorial">
            <div>
              <span className="section-kicker">Nuestro programa</span>
              <h2>Un proceso que va más allá de una charla aislada</h2>
            </div>
            <p className="muted">
              Trabajamos con una metodología en cuatro etapas diseñada para
              generar cambios concretos y sostenibles en el hogar. Haz clic en
              cada etapa para ver su detalle.
            </p>
          </div>

          <div className="steps-grid" role="tablist" aria-label="Etapas del programa">
            {PROGRAM_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  key={stage.num}
                  onClick={() => setActiveStage(idx)}
                  className={[
                    "step-card",
                    stage.highlight ? "step-highlight" : "",
                    isSelected ? "is-selected" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="step-num">{stage.num}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.short}</p>
                </button>
              );
            })}
          </div>

          <div className="stage-detail-panel" role="tabpanel">
            <div>
              <span className="stage-detail-kicker">
                Etapa {selectedStage.num} · {selectedStage.timing}
              </span>
              <h3>{selectedStage.focus}</h3>
            </div>
            <div className="stage-detail-meta">
              <span>Qué recibe tu comunidad</span>
              <p>{selectedStage.deliverable}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Cómo puedes ser parte? — 4 tarjetas con fotografía (Fundación Te Apoyamos) */}
      <section className="section" id="comunidades">
        <div className="container">
          <div className="section-head-editorial">
            <div>
              <span className="section-kicker">Súmate a CODIM</span>
              <h2>¿Cómo puedes ser parte?</h2>
            </div>
            <p className="muted">
              Familias, voluntarios, comunidades e instituciones hacen posible
              llevar educación financiera gratuita a más rincones de Chile.
            </p>
          </div>

          <div className="cards-grid">
            <article className="card card-yellow">
              <div className="card-media">
                <img
                  src={`${BASE_PATH}/images/parte-familias.jpg`}
                  alt="Familia sonriendo junta al aire libre"
                  loading="lazy"
                />
              </div>
              <div className="card-content">
                <h3>Familias</h3>
                <p>Participa gratuitamente</p>
              </div>
            </article>

            <article className="card card-lavender">
              <div className="card-media">
                <img
                  src={`${BASE_PATH}/images/parte-voluntarios.jpg`}
                  alt="Voluntarios y facilitadores compartiendo conocimientos en una sala de taller"
                  loading="lazy"
                />
              </div>
              <div className="card-content">
                <h3>Voluntarios</h3>
                <p>Comparte tus conocimientos</p>
              </div>
            </article>

            <article className="card card-peach">
              <div className="card-media">
                <img
                  src={`${BASE_PATH}/images/parte-comunidades.jpg`}
                  alt="Vecinos reunidos en una sede comunitaria compartiendo una jornada"
                  loading="lazy"
                />
              </div>
              <div className="card-content">
                <h3>Comunidades</h3>
                <a className="card-link" href="#solicitar">
                  Solicita una jornada <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="card card-white">
              <div className="card-media">
                <img
                  src={`${BASE_PATH}/images/parte-instituciones.jpg`}
                  alt="Edificios institucionales y organizaciones aliadas"
                  loading="lazy"
                />
              </div>
              <div className="card-content">
                <h3>Instituciones</h3>
                <p>Colabora con nosotros</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="section section-paper" id="preguntas">
        <div className="container faq-layout">
          <div>
            <span className="section-kicker">Preguntas frecuentes</span>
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
            <span className="section-kicker kicker-light">
              Queremos escucharte
            </span>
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
            <div className="form-progress-header">
              <div>
                <span className="section-kicker">Solicitud de jornada</span>
                <h3>Solicita una jornada para tu comunidad</h3>
              </div>
              <span className="form-progress-count">
                {requiredFieldsCompleted}/7 completos
              </span>
            </div>

            <div className="form-progress-track" aria-hidden="true">
              <div
                className="form-progress-fill"
                style={{ width: `${(requiredFieldsCompleted / 7) * 100}%` }}
              />
            </div>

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
                        ? "Resumen copiado"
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
            <a
              className="brand brand-footer-pill"
              href="#inicio"
              aria-label="CODIM, ir al inicio"
            >
              <img
                className="brand-footer-logo"
                src={`${BASE_PATH}/images/codim-logo.png`}
                alt="CODIM"
                width={546}
                height={160}
                loading="lazy"
              />
            </a>
            <p>
              Educación financiera comunitaria, cursos gratuitos y un año de
              acompañamiento para familias y organizaciones territoriales en
              Chile.
            </p>
            <p className="footer-bootcamp">
              Maqueta web desarrollada en el marco de{" "}
              <em>The Builders Bootcamp</em>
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
