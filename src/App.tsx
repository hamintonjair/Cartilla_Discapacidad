import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  BookOpen,
  Sun,
  Moon,
  Type,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Search,
  Download,
  ShieldCheck,
  Users,
  MapPin,
  Scale,
  HeartHandshake
} from 'lucide-react';
import {
  GRUPOS_SECRETARIA,
  CONCEPTOS_MODULO_1,
  TIPOS_BARRERAS,
  NORMATIVIDAD_COLOMBIANA,
  LEY_1996_DESTACADA,
  TIPOS_DISCAPACIDAD,
  ENTIDADES_RUTA_MODULO_3,
  FICHAS_POR_SECTOR_INICIALES,
  DERECHOS_MOVILIDAD,
  ACCIONES_CIUDADANAS_MOVILIDAD,
  INDICE_COMPLETO_19_TEMAS,
  FichaSector,
  EntidadRuta,
  RegistroActualizacion
} from './data/cartillaData';
import { speakText, stopSpeaking } from './utils/speech';
import { ChocoGeometricBorder } from './components/DidacticIllustrations';
import { InteractiveSimulators } from './components/InteractiveSimulators';
import { SectorSheetsManager } from './components/SectorSheetsManager';
import { CanvaPresentationViewer } from './components/CanvaPresentationViewer';
import { downloadCartillaPresentationPdf } from './utils/canvaPdfGenerator';
import {
  CARTILLA_IMAGES,
  CONCEPTO_IMAGE_MAP,
  DISCAPACIDAD_IMAGE_MAP,
  ENTIDAD_IMAGE_MAP
} from './data/cartillaImages';

const STORAGE_KEY_FICHAS = 'quibdo_cartilla_fichas_v1';
const STORAGE_KEY_ENTIDADES = 'quibdo_cartilla_entidades_v1';
const STORAGE_KEY_REGISTROS = 'quibdo_cartilla_registros_v2';

const REGISTRO_INICIAL: RegistroActualizacion[] = [
  {
    id: 'reg-01',
    fecha: '2026-11-19',
    moduloAfectado: 'Módulo 1 · Normatividad colombiana aplicable',
    campoModificado: 'Tabla normativa (Ley 361/1997, Ley 762/2002, Ley 1145/2007, Ley 1618/2013, Ley 1752/2015, Dec. 1421/2017, Dec. 2011/2017, Ley 1996/2019)',
    valorAnterior: 'Revisión normativa previa',
    valorNuevo: 'Tabla revisada en fuentes oficiales y normogramas públicos',
    motivo: 'Revisión oficial en normogramas públicos (19 de noviembre de 2026)'
  },
  {
    id: 'reg-02',
    fecha: '2026-11-19',
    moduloAfectado: 'Módulo 5 · Fichas por sector (Empleo y emprendimiento)',
    campoModificado: 'Qué hay hoy / A dónde acudir',
    valorAnterior: '[Completar]',
    valorNuevo: 'SENA',
    motivo: 'Oferta confirmada de formación para el trabajo y emprendimiento en Quibdó'
  }
];

export default function App() {
  // Estados de accesibilidad
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [lecturaFacil, setLecturaFacil] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Estados interactivos de módulos
  const [grupoSeleccionado, setGrupoSeleccionado] = useState<string>('discapacidad');
  const [tipoDiscapacidadId, setTipoDiscapacidadId] = useState<string>(TIPOS_DISCAPACIDAD[0].id);
  const [filtroNormas, setFiltroNormas] = useState<'todas' | 'vigentes' | 'alerta'>('todas');
  const [busquedaIndice, setBusquedaIndice] = useState<string>('');
  const [compromisosMarcados, setCompromisosMarcados] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true
  });
  const [mostrarVisorPdf, setMostrarVisorPdf] = useState<boolean>(false);

  // Estado persistente de Fichas por Sector, Entidades y Registro de Actualizaciones
  const [fichas, setFichas] = useState<FichaSector[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FICHAS);
      return saved ? JSON.parse(saved) : FICHAS_POR_SECTOR_INICIALES;
    } catch {
      return FICHAS_POR_SECTOR_INICIALES;
    }
  });

  const [entidades, setEntidades] = useState<EntidadRuta[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ENTIDADES);
      return saved ? JSON.parse(saved) : ENTIDADES_RUTA_MODULO_3;
    } catch {
      return ENTIDADES_RUTA_MODULO_3;
    }
  });

  const [registros, setRegistros] = useState<RegistroActualizacion[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REGISTROS);
      return saved ? JSON.parse(saved) : REGISTRO_INICIAL;
    } catch {
      return REGISTRO_INICIAL;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FICHAS, JSON.stringify(fichas));
      localStorage.setItem(STORAGE_KEY_ENTIDADES, JSON.stringify(entidades));
      localStorage.setItem(STORAGE_KEY_REGISTROS, JSON.stringify(registros));
    } catch {
      // Ignore storage quota errors
    }
  }, [fichas, entidades, registros]);

  const handleSpeak = (text: string, id: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    speakText(text, speechRate, () => {
      setSpeakingId(null);
    });
  };

  const handleUpdateFicha = (
    id: string,
    queHayHoy: string,
    aDondeAcudir: string,
    motivo: string
  ) => {
    const fichaActual = fichas.find((f) => f.id === id);
    if (!fichaActual) return;

    const fechaHoy = new Date().toISOString().slice(0, 10);
    const nuevosRegistros: RegistroActualizacion[] = [];

    if (fichaActual.queHayHoy !== queHayHoy) {
      nuevosRegistros.push({
        id: `reg-${Date.now()}-1`,
        fecha: fechaHoy,
        moduloAfectado: `Fichas por sector · ${fichaActual.sector}`,
        campoModificado: 'Qué hay hoy',
        valorAnterior: fichaActual.queHayHoy,
        valorNuevo: queHayHoy,
        motivo
      });
    }

    if (fichaActual.aDondeAcudir !== aDondeAcudir) {
      nuevosRegistros.push({
        id: `reg-${Date.now()}-2`,
        fecha: fechaHoy,
        moduloAfectado: `Fichas por sector · ${fichaActual.sector}`,
        campoModificado: 'A dónde acudir',
        valorAnterior: fichaActual.aDondeAcudir,
        valorNuevo: aDondeAcudir,
        motivo
      });
    }

    setFichas((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              queHayHoy,
              aDondeAcudir,
              validado: queHayHoy !== '[Completar]' && aDondeAcudir !== '[Completar]'
            }
          : f
      )
    );

    if (nuevosRegistros.length > 0) {
      setRegistros((prev) => [...nuevosRegistros, ...prev]);
    }
  };

  const handleUpdateEntidad = (
    id: string,
    contacto: string,
    direccion: string,
    horario: string,
    motivo: string
  ) => {
    const entidadActual = entidades.find((e) => e.id === id);
    if (!entidadActual) return;

    const fechaHoy = new Date().toISOString().slice(0, 10);
    const nuevoRegistro: RegistroActualizacion = {
      id: `reg-${Date.now()}`,
      fecha: fechaHoy,
      moduloAfectado: `Módulo 3 · ${entidadActual.nombre}`,
      campoModificado: 'Contacto y horarios',
      valorAnterior: `${entidadActual.contacto} | ${entidadActual.horario}`,
      valorNuevo: `${contacto} | ${horario}`,
      motivo
    };

    setEntidades((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              contacto,
              direccion,
              horario,
              estadoValidacion:
                contacto !== 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL'
                  ? 'Confirmado'
                  : 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL'
            }
          : e
      )
    );

    setRegistros((prev) => [nuevoRegistro, ...prev]);
  };

  const handleResetDatos = () => {
    setFichas(FICHAS_POR_SECTOR_INICIALES);
    setEntidades(ENTIDADES_RUTA_MODULO_3);
    setRegistros(REGISTRO_INICIAL);
  };

  const tipoDiscapacidadActivo =
    TIPOS_DISCAPACIDAD.find((t) => t.id === tipoDiscapacidadId) || TIPOS_DISCAPACIDAD[0];

  const normasFiltradas = NORMATIVIDAD_COLOMBIANA.filter((n) => {
    if (filtroNormas === 'vigentes') return n.esVigente;
    if (filtroNormas === 'alerta') return !n.esVigente;
    return true;
  });

  const temasFiltrados = INDICE_COMPLETO_19_TEMAS.filter(
    (t) =>
      t.titulo.toLowerCase().includes(busquedaIndice.toLowerCase()) ||
      t.resumen.toLowerCase().includes(busquedaIndice.toLowerCase()) ||
      t.lecturaFacil.toLowerCase().includes(busquedaIndice.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Enlace de salto directo al contenido para lectores de pantalla y teclado */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-emerald-800 focus:text-white focus:rounded-lg focus:font-bold"
      >
        Saltar al contenido principal
      </a>

      {/* Top Bar Contract: 3 zonas estrictas con gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-3.5">
          {/* Zona 1: Título de marca en una sola línea */}
          <a
            href="#inicio"
            className="text-base sm:text-lg font-bold tracking-tight text-emerald-900 dark:text-emerald-300 whitespace-nowrap shrink-0"
          >
            Alcaldía de Quibdó · Inclusión Social
          </a>

          {/* Zona 2: 5 enlaces de navegación concisos en una línea */}
          <nav
            aria-label="Navegación principal de la cartilla"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            <a
              href="#modulo-1"
              className="hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              1. Derechos
            </a>
            <a
              href="#modulo-2"
              className="hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              2. Tipos
            </a>
            <a
              href="#modulo-3"
              className="hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              3. ¿A dónde acudir?
            </a>
            <a
              href="#modulo-4"
              className="hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              4. Movilidad
            </a>
            <a
              href="#modulo-5"
              className="hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              5. Fichas por Sector
            </a>
          </nav>

          {/* Zona 3: 1 acción principal */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMostrarVisorPdf((prev) => !prev)}
              className="px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {mostrarVisorPdf ? 'Ocultar Presentación' : 'Ver Presentación y PDF'}
            </button>
          </div>
        </div>
      </header>

      {/* Barra de Herramientas de Accesibilidad Universal (Debajo del header) */}
      <section
        aria-label="Herramientas de accesibilidad cognitiva, visual y auditiva"
        className="bg-emerald-900 dark:bg-slate-900 text-white border-b border-emerald-800 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-100">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>Accesibilidad activa: adapta la cartilla a tus necesidades</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Conmutador Lectura Fácil */}
            <button
              type="button"
              aria-pressed={lecturaFacil}
              onClick={() => setLecturaFacil((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lecturaFacil
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-emerald-950/60 text-white border-emerald-700 hover:bg-emerald-800'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{lecturaFacil ? 'Modo Lectura Fácil: ACTIVO' : 'Activar Lectura Fácil'}</span>
            </button>

            {/* Control de Tamaño de Letra */}
            <div
              className="inline-flex items-center bg-emerald-950/60 border border-emerald-700 rounded-lg p-0.5"
              role="group"
              aria-label="Tamaño de letra"
            >
              <span className="px-2 text-xs text-emerald-200 flex items-center gap-1">
                <Type className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Letra:</span>
              </span>
              {(['normal', 'large', 'xlarge'] as const).map((scale, i) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => setFontScale(scale)}
                  className={`px-2.5 py-1.5 min-h-[34px] text-xs font-bold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    fontScale === scale
                      ? 'bg-white text-emerald-950'
                      : 'text-emerald-100 hover:bg-emerald-800'
                  }`}
                >
                  {i === 0 ? 'A (100%)' : i === 1 ? 'A+ (120%)' : 'A++ (140%)'}
                </button>
              ))}
            </div>

            {/* Velocidad de lectura de voz */}
            <button
              type="button"
              onClick={() => setSpeechRate((prev) => (prev === 0.95 ? 0.78 : 0.95))}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-emerald-950/60 border border-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Voz: {speechRate === 0.95 ? 'Normal' : 'Pausada'}</span>
            </button>

            {/* Si hay voz activa, botón rápido para silenciar */}
            {speakingId && (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSpeakingId(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-bold rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <VolumeX className="w-4 h-4" />
                <span>Detener voz</span>
              </button>
            )}

            {/* Conmutador de Alto Contraste / Tema Oscuro */}
            <button
              type="button"
              aria-pressed={darkMode}
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-emerald-950/60 border border-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300" />
                  <span>Fondo Claro</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-emerald-200" />
                  <span>Alto Contraste Oscuro</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Visor Interactivo de Presentación Estilo Canva (15 Diapositivas 16:9 + Descarga PDF) */}
      {mostrarVisorPdf && (
        <CanvaPresentationViewer
          fichas={fichas}
          entidades={entidades}
          registros={registros}
          lecturaFacil={lecturaFacil}
          onSpeak={handleSpeak}
          speakingId={speakingId}
          onClose={() => setMostrarVisorPdf(false)}
        />
      )}

      <main id="contenido-principal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {/* HERO Y PRESENTACIÓN DE LA CARTILLA (Páginas 1 y 2 del PDF) */}
        <section id="inicio" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Columna Principal Hero */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-2 border border-slate-200 max-w-xl">
                  <img
                    src={CARTILLA_IMAGES.bannerAlcaldiaQuibdo}
                    alt="Encabezado oficial Alcaldía de Quibdó, Secretaría de Inclusión y Cohesión Social, Código 170"
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                  Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad – Quibdó
                </h1>

                <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lecturaFacil
                    ? 'Esta guía interactiva te enseña cuáles son tus derechos como persona con discapacidad o cuidador, y a qué oficinas acudir en Quibdó para recibir atención respetuosa y sin barreras.'
                    : 'Esta cartilla ayuda a las personas con discapacidad, sus familias y cuidadores a conocer sus derechos y a saber a dónde acudir en Quibdó. También orienta a los funcionarios públicos para que atiendan con respeto, sin barreras y con enfoque diferencial.'}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      'Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad, Quibdó. Elaborada por la Alcaldía de Quibdó desde la Secretaría de Inclusión y Cohesión Social, Código 170, con el acompañamiento técnico del Programa de las Naciones Unidas para el Desarrollo, PNUD. Esta cartilla ayuda a las personas con discapacidad, sus familias y cuidadores a conocer sus derechos y a saber a dónde acudir en Quibdó. También orienta a los funcionarios públicos para que atiendan con respeto, sin barreras y con enfoque diferencial.',
                      'hero-intro'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm font-semibold rounded-xl bg-emerald-800 text-white hover:bg-emerald-900 dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>
                    {speakingId === 'hero-intro'
                      ? 'Detener lectura de presentación'
                      : 'Escuchar presentación en voz alta'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    void downloadCartillaPresentationPdf({
                      fichas,
                      entidades,
                      registros,
                      lecturaFacil
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Descargar PDF (Presentación 16:9)</span>
                </button>
              </div>
            </div>

            {/* Columna Derecha: Ilustración de Portada + Cómo está organizada (Páginas 1 y 2) */}
            <div className="lg:col-span-5 bg-emerald-900 dark:bg-slate-900 text-white border border-emerald-800 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5">
              <div className="bg-white rounded-xl p-2 border border-emerald-200 overflow-hidden">
                <img
                  src={CARTILLA_IMAGES.portadaInclusion}
                  alt="Ilustración de portada de la Cartilla: comunidad diversa con y sin discapacidad en Quibdó"
                  className="w-full h-52 sm:h-56 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <div className="text-xs font-medium text-emerald-200 mb-1.5">
                  Presentación · Página 2 de la Cartilla
                </div>
                <h2 className="text-lg font-bold text-white mb-3">
                  ¿Cómo está organizada esta cartilla?
                </h2>

                <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-50 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Módulos independientes:</strong> cada uno se puede leer, escuchar o actualizar sin alterar los demás.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Fichas y tablas actualizables:</strong> los módulos 3, 5 y 8 se actualizan con facilidad por la Alcaldía.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Transparencia institucional:</strong> datos sin confirmar se marcan como{' '}
                      <span className="underline decoration-amber-300 font-semibold">
                        PENDIENTE DE VALIDACIÓN INSTITUCIONAL
                      </span>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>
                      <strong>Registro de actualizaciones:</strong> cada cambio queda anotado con fecha, módulo y motivo.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Portada Página 1: Los 5 Grupos Poblacionales de la Secretaría de Inclusión y Cohesión Social */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Poblaciones atendidas por la Secretaría de Inclusión y Cohesión Social (Portada Pág. 1)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Haz clic en cada grupo poblacional para ver su articulación con el enfoque diferencial en Quibdó.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {GRUPOS_SECRETARIA.map((grupo) => {
                const isSelected = grupoSeleccionado === grupo.id;
                return (
                  <button
                    key={grupo.id}
                    type="button"
                    onClick={() => setGrupoSeleccionado(grupo.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between min-h-[96px] ${
                      isSelected
                        ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-emerald-700'
                        : 'bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:border-emerald-600'
                    }`}
                  >
                    <div className="text-sm font-bold flex items-center justify-between gap-2">
                      <span>{grupo.nombre}</span>
                      {grupo.activoEnCartilla && (
                        <span className="text-[11px] font-medium opacity-90">
                          Cartilla actual
                        </span>
                      )}
                    </div>
                    <div
                      className={`text-xs mt-2 leading-snug ${
                        isSelected ? 'text-emerald-100' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {grupo.descripcion}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <ChocoGeometricBorder />

        {/* MÓDULO 1: CONOZCAMOS NUESTROS DERECHOS (Páginas 4, 5 y 6 del PDF) */}
        <section id="modulo-1" className="space-y-10 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                Módulo 01 · Páginas 4 a 7 de la Cartilla
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                01. Conozcamos nuestros derechos
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                Todas las personas con discapacidad tienen los mismos derechos que cualquier otra persona. Este módulo explica qué significan las palabras clave y cuáles son las normas que protegen esos derechos.
              </p>
            </div>
          </div>

          {/* 4 Conceptos Clave del Módulo 1 con sus ilustraciones originales de Páginas 4, 5 y 6 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONCEPTOS_MODULO_1.map((concepto) => {
              const img = CONCEPTO_IMAGE_MAP[concepto.id];
              return (
                <article
                  key={concepto.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {concepto.pregunta}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            `${concepto.pregunta}. ${
                              lecturaFacil ? concepto.lecturaFacil : concepto.respuestaCartilla
                            }. ${concepto.notaImportante}`,
                            `concepto-${concepto.id}`
                          )
                        }
                        aria-label={`Escuchar ${concepto.pregunta}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-emerald-700 hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>
                          {speakingId === `concepto-${concepto.id}` ? 'Detener' : 'Escuchar'}
                        </span>
                      </button>
                    </div>

                    {img && (
                      <div className="mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white flex items-center justify-center">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-52 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lecturaFacil ? concepto.lecturaFacil : concepto.respuestaCartilla}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 leading-relaxed">
                    {concepto.notaImportante}
                  </div>
                </article>
              );
            })}
          </div>

          {/* ¿Qué es la accesibilidad? y los 3 tipos de barreras (Página 5 del PDF con ilustración de aula inclusiva) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-6">
              <div className="lg:col-span-7">
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                  Página 5 de la Cartilla · Eliminar obstáculos
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  ¿Qué es la accesibilidad y qué barreras debemos eliminar?
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
                  Es la posibilidad real de usar espacios, objetos y servicios, públicos y privados, en igualdad de condiciones. La ley identifica tres tipos de barreras que la accesibilidad debe eliminar:
                </p>
              </div>
              <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                <img
                  src={CARTILLA_IMAGES.m1AccesibilidadAula}
                  alt="Ilustración de un aula escolar accesible e inclusiva con estudiante en silla de ruedas"
                  className="w-full h-52 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TIPOS_BARRERAS.map((barrera, idx) => (
                <div
                  key={barrera.id}
                  className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300">
                        0{idx + 1}. Tipo de barrera
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            `${barrera.titulo}. ${
                              lecturaFacil ? barrera.lecturaFacil : barrera.definicionCartilla
                            }. Cómo eliminarla: ${barrera.comoEliminarla}`,
                            `barrera-${barrera.id}`
                          )
                        }
                        className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {speakingId === `barrera-${barrera.id}` ? 'Detener' : 'Escuchar'}
                        </span>
                      </button>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {barrera.titulo}
                    </h4>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-4">
                      {lecturaFacil ? barrera.lecturaFacil : barrera.definicionCartilla}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Cómo se elimina: </strong>
                    {barrera.comoEliminarla}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Normatividad Colombiana Aplicable (Página 6 del PDF) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                  <Scale className="w-4 h-4" />
                  <span>Página 6 de la Cartilla · Marco Legal</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Normatividad colombiana aplicable
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Revisada el 19 de noviembre de 2026 en fuentes oficiales y normogramas públicos.
                </p>
              </div>

              {/* Filtro interactivo de normas */}
              <div
                className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start"
                role="group"
                aria-label="Filtrar normas por estado"
              >
                <button
                  type="button"
                  onClick={() => setFiltroNormas('todas')}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filtroNormas === 'todas'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Todas ({NORMATIVIDAD_COLOMBIANA.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFiltroNormas('vigentes')}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filtroNormas === 'vigentes'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Vigentes ({NORMATIVIDAD_COLOMBIANA.filter((n) => n.esVigente).length})
                </button>
                <button
                  type="button"
                  onClick={() => setFiltroNormas('alerta')}
                  className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filtroNormas === 'alerta'
                      ? 'bg-white dark:bg-slate-900 text-amber-800 dark:text-amber-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Derogadas / No usar ({NORMATIVIDAD_COLOMBIANA.filter((n) => !n.esVigente).length})
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60">
                    <th className="py-3.5 px-4">Norma</th>
                    <th className="py-3.5 px-4">Qué dice, en sencillo</th>
                    <th className="py-3.5 px-4">Estado</th>
                    <th className="py-3.5 px-4 text-right">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {normasFiltradas.map((item) => (
                    <tr
                      key={item.id}
                      className={
                        !item.esVigente
                          ? 'bg-amber-50/70 dark:bg-amber-950/30'
                          : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                      }
                    >
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white align-top whitespace-nowrap">
                        {item.norma}
                      </td>
                      <td className="py-4 px-4 text-slate-700 dark:text-slate-200 align-top leading-relaxed">
                        {lecturaFacil ? item.lecturaFacil : item.queDice}
                        {item.alertaNoUsar && (
                          <div className="mt-2 p-2.5 rounded-lg bg-amber-100/80 dark:bg-amber-900/40 border border-amber-300 dark:border-amber-700 text-xs font-semibold text-amber-950 dark:text-amber-200 flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" />
                            <span>{item.alertaNoUsar}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <span
                          className={`text-xs font-semibold flex items-center gap-1.5 ${
                            item.esVigente
                              ? 'text-emerald-800 dark:text-emerald-300'
                              : 'text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {item.esVigente ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                          )}
                          <span>{item.estado}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 align-top text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(
                              `${item.norma}. ${
                                lecturaFacil ? item.lecturaFacil : item.queDice
                              }. Estado: ${item.estado}`,
                              `norma-${item.id}`
                            )
                          }
                          aria-label={`Escuchar ${item.norma}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{speakingId === `norma-${item.id}` ? 'Detener' : 'Oír'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

          {/* Ley 1996 de 2019: Capacidad legal plena (Página 7 del PDF con infografía oficial) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
                      <HeartHandshake className="w-4 h-4" />
                      <span>{LEY_1996_DESTACADA.subtitulo}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {LEY_1996_DESTACADA.titulo}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `${LEY_1996_DESTACADA.titulo}. ${
                          lecturaFacil
                            ? LEY_1996_DESTACADA.lecturaFacil
                            : LEY_1996_DESTACADA.textoCartilla
                        } ${LEY_1996_DESTACADA.lema}`,
                        'ley-1996-destacada'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-emerald-700 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>
                      {speakingId === 'ley-1996-destacada' ? 'Detener' : 'Escuchar'}
                    </span>
                  </button>
                </div>

                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lecturaFacil ? LEY_1996_DESTACADA.lecturaFacil : LEY_1996_DESTACADA.textoCartilla}
                </p>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    ¿Qué busca la Ley 1996 de 2019?
                  </div>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                    {LEY_1996_DESTACADA.objetivosInfografia.map((obj, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs sm:text-sm font-semibold text-emerald-950 dark:text-emerald-200">
                  {LEY_1996_DESTACADA.lema}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                <img
                  src={CARTILLA_IMAGES.m1Ley1996}
                  alt="Infografía oficial Ley 1996 de 2019: la discapacidad no limita tus derechos, tus derechos te incluyen"
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        <ChocoGeometricBorder />

        {/* MÓDULO 2: RECONOZCAMOS LOS DIFERENTES TIPOS DE DISCAPACIDAD (Páginas 8 y 9 del PDF) */}
        <section id="modulo-2" className="space-y-8 scroll-mt-20">
          <div>
            <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
              Módulo 02 · Páginas 8 y 9 de la Cartilla
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              02. Reconozcamos los diferentes tipos de discapacidad
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
              Conocer las características de cada tipo de discapacidad nos permite aplicar el enfoque diferencial y brindar los apoyos y ajustes razonables adecuados.
            </p>
          </div>

          {/* Selector de los 7 tipos de discapacidad + Panel Didáctico */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Tarjetas selectoras de los 7 tipos con miniatura original de la Cartilla */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {TIPOS_DISCAPACIDAD.map((tipo, index) => {
                const activo = tipo.id === tipoDiscapacidadId;
                const img = DISCAPACIDAD_IMAGE_MAP[tipo.id];
                return (
                  <button
                    key={tipo.id}
                    type="button"
                    onClick={() => setTipoDiscapacidadId(tipo.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3.5 min-h-[66px] ${
                      activo
                        ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-emerald-700'
                        : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-800 hover:border-emerald-600'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-lg bg-white border border-emerald-600/40 overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                      <img
                        src={img.src}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`font-mono-tabular text-[11px] font-bold ${
                          activo ? 'text-emerald-200' : 'text-emerald-800 dark:text-emerald-400'
                        }`}
                      >
                        Tipo 0{index + 1}
                      </div>
                      <div className="text-sm font-bold truncate">{tipo.nombre}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Ficha didáctica del tipo de discapacidad seleccionado con ilustración original */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                      Categoría oficial reconocida en la Cartilla
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {tipoDiscapacidadActivo.nombre}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleSpeak(
                        `${tipoDiscapacidadActivo.nombre}. ${
                          lecturaFacil
                            ? tipoDiscapacidadActivo.lecturaFacil
                            : tipoDiscapacidadActivo.descripcionCartilla
                        }. Apoyos recomendados: ${tipoDiscapacidadActivo.ejemplosApoyo.join(
                          ', '
                        )}. Ajuste razonable: ${tipoDiscapacidadActivo.ajusteRazonableEjemplo}`,
                        `tipo-${tipoDiscapacidadActivo.id}`
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>
                      {speakingId === `tipo-${tipoDiscapacidadActivo.id}`
                        ? 'Detener voz'
                        : 'Escuchar explicación'}
                    </span>
                  </button>
                </div>

                <div className="mt-5 rounded-xl border-2 border-emerald-700/70 bg-white overflow-hidden flex items-center justify-center p-3">
                  <img
                    src={DISCAPACIDAD_IMAGE_MAP[tipoDiscapacidadActivo.id].src}
                    alt={DISCAPACIDAD_IMAGE_MAP[tipoDiscapacidadActivo.id].alt}
                    className="max-h-60 w-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Definición de la Cartilla {lecturaFacil ? '(Modo Lectura Fácil)' : ''}
                    </h4>
                    <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 leading-relaxed">
                      {lecturaFacil
                        ? tipoDiscapacidadActivo.lecturaFacil
                        : tipoDiscapacidadActivo.descripcionCartilla}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 mb-1.5">
                        Barrera frecuente en el entorno
                      </h4>
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {tipoDiscapacidadActivo.barreraFrecuente}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                      <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300 mb-1.5">
                        Ejemplo de ajuste razonable
                      </h4>
                      <p className="text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                        {tipoDiscapacidadActivo.ajusteRazonableEjemplo}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2.5">
                      Apoyos y medidas de accesibilidad para una atención incluyente:
                    </h4>
                    <ul className="space-y-2">
                      {tipoDiscapacidadActivo.ejemplosApoyo.map((apoyo, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                          <span>{apoyo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ChocoGeometricBorder />

        {/* MÓDULO 3: ¿A DÓNDE PUEDO ACUDIR SI MIS DERECHOS SON VULNERADOS? (Páginas 10 y 11 del PDF) */}
        <section id="modulo-3" className="space-y-10 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
            <div className="lg:col-span-7">
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                Módulo 03 · Páginas 10 y 11 de la Cartilla
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                03. ¿A dónde puedo acudir si mis derechos son vulnerados?
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Si eres una persona con discapacidad, familiar o cuidador y consideras que tus derechos no están siendo respetados, puedes buscar orientación y acompañamiento en estas instituciones en Quibdó.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
              <img
                src={CARTILLA_IMAGES.m3OrientacionIntro}
                alt="Ilustración de orientación y acompañamiento a una persona en silla de ruedas"
                className="w-full h-52 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Tarjetas de las 4 instituciones de las páginas 9 y 10 con sus imágenes oficiales */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entidades.map((ent) => {
              const img = ENTIDAD_IMAGE_MAP[ent.id];
              return (
                <article
                  key={ent.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                          Ruta institucional en Quibdó
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                          {ent.nombre}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(
                            `${ent.nombre}. ${
                              lecturaFacil ? ent.lecturaFacil : ent.cuandAcudir
                            }. ${ent.descripcionDetallada}`,
                            `entidad-${ent.id}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-emerald-700 hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{speakingId === `entidad-${ent.id}` ? 'Detener' : 'Escuchar'}</span>
                      </button>
                    </div>

                    {img && (
                      <div className="mb-4 rounded-xl border-2 border-emerald-700/60 bg-white p-2 overflow-hidden flex items-center justify-center">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="h-44 w-auto object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}

                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">
                      {lecturaFacil ? ent.lecturaFacil : ent.cuandAcudir}
                    </p>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {ent.descripcionDetallada}
                    </p>

                    <div className="space-y-1.5 mb-4">
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        ¿En qué casos acudir?
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                        {ent.casosQueAtiende.map((caso, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{caso}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <div>
                      <strong className="text-slate-900 dark:text-white">Contacto: </strong>
                      <span className="text-amber-800 dark:text-amber-300 font-medium">
                        {ent.contacto}
                      </span>
                    </div>
                    <div>
                      <strong className="text-slate-900 dark:text-white">Dirección: </strong>
                      {ent.direccion}
                    </div>
                    <div>
                      <strong className="text-slate-900 dark:text-white">Horarios de atención: </strong>
                      {ent.horario}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Orientador Interactivo y Taller Práctico */}
          <InteractiveSimulators
            lecturaFacil={lecturaFacil}
            onSpeak={handleSpeak}
            speakingId={speakingId}
          />
        </section>

        <ChocoGeometricBorder />

        {/* MÓDULO 4: MOVILIDAD Y ESPACIO PÚBLICO (Páginas 12 y 13 del PDF) */}
        <section id="modulo-4" className="space-y-8 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                Módulo 04 · Páginas 12 y 13 de la Cartilla
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                04. Movilidad y espacio público
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
                MI DERECHO: Moverme por mi ciudad con seguridad: andenes, rampas, transporte y señales que yo pueda usar.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                handleSpeak(
                  `Movilidad y espacio público. Mi derecho: Moverme por mi ciudad con seguridad: andenes, rampas, transporte y señales que yo pueda usar. ¿Sabías que las personas con discapacidad tienen derecho a movilizarse libremente, acceder al transporte y disfrutar de parques, calles, edificios y demás espacios públicos en condiciones de igualdad? Derechos: ${DERECHOS_MOVILIDAD.join(
                    ' '
                  )}. Qué podemos hacer como ciudadanos: ${ACCIONES_CIUDADANAS_MOVILIDAD.join(
                    ' '
                  )}`,
                  'modulo-movilidad'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
            >
              <Volume2 className="w-4 h-4" />
              <span>
                {speakingId === 'modulo-movilidad'
                  ? 'Detener voz'
                  : 'Escuchar módulo de movilidad'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* ¿Sabías que...? y ¿Qué significa tener movilidad y accesibilidad? (Pág. 12 con ilustración original) */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                  <img
                    src={CARTILLA_IMAGES.m4MovilidadCiudad}
                    alt="Ilustración de movilidad accesible en ciudad con paso peatonal, piso podotáctil, bastón y silla de ruedas"
                    className="w-full h-56 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Página 12 de la Cartilla
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    ¿Sabías que...?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mt-2">
                    Las personas con discapacidad tienen derecho a movilizarse libremente, acceder al transporte y disfrutar de parques, calles, edificios y demás espacios públicos en condiciones de igualdad.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    ¿Qué significa tener movilidad y accesibilidad?
                  </h4>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed mt-2">
                    Significa que los entornos, las vías, el transporte y los espacios públicos deben contar con condiciones que permitan que todas las personas puedan desplazarse, ingresar, permanecer y participar sin obstáculos ni discriminación.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200">
                <strong>Respaldo normativo (Pág. 6):</strong> La accesibilidad física, el transporte y la eliminación de barreras están respaldadas por la <strong>Ley 361 de 1997</strong> y la <strong>Ley Estatutaria 1618 de 2013</strong>.
              </div>
            </div>

            {/* ¿Cuáles son nuestros derechos? y ¿Qué podemos hacer como ciudadanos? (Pág. 13 con sus 3 ilustraciones) */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Página 13 · Garantías</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                    ¿Cuáles son nuestros derechos?
                  </h3>
                  <ul className="space-y-3">
                    {DERECHOS_MOVILIDAD.map((der, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{der}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                    <img
                      src={CARTILLA_IMAGES.m4TransporteAccesible}
                      alt="Transporte público accesible con rampa para silla de ruedas"
                      className="w-full h-28 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                    <img
                      src={CARTILLA_IMAGES.m4CrucePeatonalBaston}
                      alt="Persona con discapacidad visual cruzando paso peatonal con bastón blanco y señalización"
                      className="w-full h-28 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                    <img
                      src={CARTILLA_IMAGES.m4CiudadanosComunidad}
                      alt="Ciudadanía diversa comprometida con espacios públicos accesibles e incluyentes"
                      className="w-full h-40 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-1.5">
                    <Users className="w-4 h-4" />
                    <span>Página 13 · Compromiso activo</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    ¿Qué podemos hacer como ciudadanos?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    Marca tus compromisos ciudadanos por un Quibdó sin barreras:
                  </p>
                  <div className="space-y-2.5">
                    {ACCIONES_CIUDADANAS_MOVILIDAD.map((accion, idx) => {
                      const checked = !!compromisosMarcados[idx];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setCompromisosMarcados((prev) => ({
                              ...prev,
                              [idx]: !prev[idx]
                            }))
                          }
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
                            checked
                              ? 'bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-medium'
                              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {}}
                            className="mt-0.5 h-4 w-4 accent-emerald-700 rounded cursor-pointer"
                            aria-label={accion}
                          />
                          <span>{accion}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ChocoGeometricBorder />

        {/* MÓDULO 5: FICHAS POR SECTOR Y REGISTRO DE ACTUALIZACIONES (Página 14 y Página 2 del PDF) */}
        <section id="modulo-5" className="space-y-10 scroll-mt-20">
          <div>
            <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
              Módulo 05 · Página 14 y Página 2 de la Cartilla
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              05. Fichas por Sector y Registro de Actualizaciones
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
              Consulta el derecho que debe garantizarse en cada sector en Quibdó, la oferta actual confirmada (como el SENA en Empleo y Emprendimiento) y actualiza los campos pendientes de validación institucional.
            </p>
          </div>

          <SectorSheetsManager
            fichas={fichas}
            entidades={entidades}
            registros={registros}
            lecturaFacil={lecturaFacil}
            onUpdateFicha={handleUpdateFicha}
            onUpdateEntidad={handleUpdateEntidad}
            onResetDatos={handleResetDatos}
            onSpeak={handleSpeak}
            speakingId={speakingId}
          />
        </section>

        <ChocoGeometricBorder />

        {/* ÍNDICE GENERAL DE LOS 19 MÓDULOS DE LA CARTILLA (Página 3 del PDF) */}
        <section id="indice-19" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                Índice General · Página 3 de la Cartilla
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Mapa Completo de los 19 Temas de la Cartilla Pedagógica
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Explora o busca cualquiera de los 19 temas listados en el índice oficial de la cartilla de Quibdó.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={busquedaIndice}
                onChange={(e) => setBusquedaIndice(e.target.value)}
                placeholder="Buscar tema (ej. PIAR, SENA, cuidadores)..."
                aria-label="Buscar en los 19 módulos de la cartilla"
                className="w-full pl-10 pr-4 py-2.5 min-h-[42px] text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {temasFiltrados.map((tema) => (
              <div
                key={tema.numero}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      Tema {tema.numero < 10 ? `0${tema.numero}` : tema.numero}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleSpeak(
                          `Tema ${tema.numero}: ${tema.titulo}. ${
                            lecturaFacil ? tema.lecturaFacil : tema.resumen
                          }`,
                          `tema-${tema.numero}`
                        )
                      }
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{speakingId === `tema-${tema.numero}` ? 'Detener' : 'Oír'}</span>
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {tema.titulo}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {lecturaFacil ? tema.lecturaFacil : tema.resumen}
                  </p>
                </div>

                <ul className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                  {tema.puntosClave.map((pt, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span aria-hidden="true">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Pie de página institucional limpio */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="space-y-1">
            <div className="font-bold text-slate-900 dark:text-white">
              Alcaldía de Quibdó · Secretaría de Inclusión y Cohesión Social (Código: 170)
            </div>
            <div>
              Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad – Con el acompañamiento técnico del PNUD.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setMostrarVisorPdf(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-semibold text-emerald-800 dark:text-emerald-300 hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Abrir Visor de Presentación</span>
            </button>
            <button
              type="button"
              onClick={() =>
                downloadCartillaPresentationPdf({
                  fichas,
                  entidades,
                  registros,
                  lecturaFacil
                })
              }
              className="font-semibold text-emerald-800 dark:text-emerald-300 hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Presentación PDF (16:9)</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
