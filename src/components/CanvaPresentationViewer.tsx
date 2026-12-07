import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Volume2,
  X,
  CheckCircle2,
  AlertTriangle,
  Presentation,
  Check,
  Loader2
} from 'lucide-react';
import {
  GRUPOS_SECRETARIA,
  CONCEPTOS_MODULO_1,
  TIPOS_BARRERAS,
  NORMATIVIDAD_COLOMBIANA,
  LEY_1996_DESTACADA,
  TIPOS_DISCAPACIDAD,
  DERECHOS_MOVILIDAD,
  ACCIONES_CIUDADANAS_MOVILIDAD,
  INDICE_COMPLETO_19_TEMAS,
  FichaSector,
  EntidadRuta,
  RegistroActualizacion
} from '../data/cartillaData';
import {
  CARTILLA_IMAGES,
  DISCAPACIDAD_IMAGE_MAP,
  ENTIDAD_IMAGE_MAP
} from '../data/cartillaImages';
import { ChocoGeometricBorder } from './DidacticIllustrations';
import { downloadCartillaPresentationPdf } from '../utils/canvaPdfGenerator';

interface CanvaPresentationViewerProps {
  fichas: FichaSector[];
  entidades: EntidadRuta[];
  registros: RegistroActualizacion[];
  lecturaFacil: boolean;
  onSpeak: (text: string, id: string) => void;
  speakingId: string | null;
  onClose: () => void;
}

const SLIDE_METADATA = [
  { num: 1, short: 'Portada' },
  { num: 2, short: 'Presentación' },
  { num: 3, short: 'Índice 19 Temas' },
  { num: 4, short: 'M1. Derechos' },
  { num: 5, short: 'M1. Barreras' },
  { num: 6, short: 'M1. Leyes' },
  { num: 7, short: 'M2. Tipos (1/2)' },
  { num: 8, short: 'M2. Tipos (2/2)' },
  { num: 9, short: 'M3. Rutas (1/2)' },
  { num: 10, short: 'M3. Rutas (2/2)' },
  { num: 11, short: 'M4. Movilidad' },
  { num: 12, short: 'M5. Fichas (1/2)' },
  { num: 13, short: 'M5. Fichas (2/2)' },
  { num: 14, short: 'Temas 6 al 19' },
  { num: 15, short: 'Registro y Cierre' }
];

export const CanvaPresentationViewer: React.FC<CanvaPresentationViewerProps> = ({
  fichas,
  entidades,
  registros,
  lecturaFacil,
  onSpeak,
  speakingId,
  onClose
}) => {
  const [slide, setSlide] = useState<number>(1);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloadedFeedback, setDownloadedFeedback] = useState<boolean>(false);

  const totalSlides = SLIDE_METADATA.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSlide((prev) => Math.min(totalSlides, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlide((prev) => Math.max(1, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCartillaPresentationPdf({
        fichas,
        entidades,
        registros,
        lecturaFacil
      });
      setDownloadedFeedback(true);
      setTimeout(() => setDownloadedFeedback(false), 3500);
    } finally {
      setDownloading(false);
    }
  };

  const getSlideSpeechText = (): string => {
    switch (slide) {
      case 1:
        return 'Diapositiva 1, Portada. Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad, Quibdó. Alcaldía de Quibdó, Secretaría de Inclusión y Cohesión Social, Código 170, con acompañamiento técnico del PNUD.';
      case 2:
        return 'Diapositiva 2, Presentación y cómo usar esta cartilla. Esta cartilla ayuda a las personas con discapacidad, sus familias y cuidadores a conocer sus derechos y a saber a dónde acudir en Quibdó. Tiene módulos independientes, fichas actualizables y registro de actualizaciones.';
      case 3:
        return `Diapositiva 3, Índice general de los 19 temas de la cartilla: ${INDICE_COMPLETO_19_TEMAS.map(
          (t) => `${t.numero}, ${t.titulo}`
        ).join('. ')}`;
      case 4:
        return `Diapositiva 4, Módulo 1. ${CONCEPTOS_MODULO_1[0].pregunta} ${
          lecturaFacil
            ? CONCEPTOS_MODULO_1[0].lecturaFacil
            : CONCEPTOS_MODULO_1[0].respuestaCartilla
        } ${CONCEPTOS_MODULO_1[1].pregunta} ${
          lecturaFacil
            ? CONCEPTOS_MODULO_1[1].lecturaFacil
            : CONCEPTOS_MODULO_1[1].respuestaCartilla
        }`;
      case 5:
        return `Diapositiva 5, Enfoque diferencial y tres tipos de barreras. ${
          lecturaFacil
            ? CONCEPTOS_MODULO_1[2].lecturaFacil
            : CONCEPTOS_MODULO_1[2].respuestaCartilla
        } ${TIPOS_BARRERAS.map(
          (b) => `${b.titulo}: ${lecturaFacil ? b.lecturaFacil : b.definicionCartilla}`
        ).join(' ')}`;
      case 6:
        return `Diapositiva 6, Normatividad colombiana aplicable, Ley 1996 de 2019 y Cuidadores. ${NORMATIVIDAD_COLOMBIANA.map(
          (n) => `${n.norma}: ${lecturaFacil ? n.lecturaFacil : n.queDice}`
        ).join(' ')} ${LEY_1996_DESTACADA.textoCartilla}`;
      case 7:
        return `Diapositiva 7, Tipos de discapacidad, parte 1. ${TIPOS_DISCAPACIDAD.slice(0, 4)
          .map((t) => `${t.nombre}: ${lecturaFacil ? t.lecturaFacil : t.descripcionCartilla}`)
          .join(' ')}`;
      case 8:
        return `Diapositiva 8, Tipos de discapacidad, parte 2. ${TIPOS_DISCAPACIDAD.slice(4, 7)
          .map((t) => `${t.nombre}: ${lecturaFacil ? t.lecturaFacil : t.descripcionCartilla}`)
          .join(' ')}`;
      case 9:
        return `Diapositiva 9, A dónde acudir, parte 1. ${entidades
          .slice(0, 2)
          .map((e) => `${e.nombre}: ${lecturaFacil ? e.lecturaFacil : e.cuandAcudir}`)
          .join(' ')}`;
      case 10:
        return `Diapositiva 10, A dónde acudir, parte 2. ${entidades
          .slice(2, 4)
          .map((e) => `${e.nombre}: ${lecturaFacil ? e.lecturaFacil : e.cuandAcudir}`)
          .join(' ')}`;
      case 11:
        return `Diapositiva 11, Movilidad y espacio público. Mi derecho: Moverme por mi ciudad con seguridad: andenes, rampas, transporte y señales que yo pueda usar. ${DERECHOS_MOVILIDAD.join(
          ' '
        )}`;
      case 12:
        return `Diapositiva 12, Fichas por sector en Quibdó, parte 1: ${fichas
          .slice(0, 4)
          .map(
            (f) =>
              `${f.sector}: ${lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir}`
          )
          .join(' ')}`;
      case 13:
        return `Diapositiva 13, Fichas por sector en Quibdó, parte 2: ${fichas
          .slice(4, 7)
          .map(
            (f) =>
              `${f.sector}: ${lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir}. Oferta: ${
                f.queHayHoy
              }`
          )
          .join(' ')}`;
      case 14:
        return 'Diapositiva 14, Resumen integral de los temas 6 al 19: Certificación de discapacidad con Resolución 1239 de 2022, Rehabilitación, Educación inclusiva con Decreto 1421 de 2017 y PIAR, Violencia o discriminación, Vinculación laboral con el SENA y Decreto 2011 de 2017, Participación en el Comité Municipal de Discapacidad y Servidores públicos que incluyen.';
      case 15:
      default:
        return `Diapositiva 15, Registro de actualizaciones y cierre institucional. Alcaldía de Quibdó, Secretaría de Inclusión y Cohesión Social, Código 170, con acompañamiento técnico del PNUD. Hay ${registros.length} actualizaciones registradas.`;
    }
  };

  const renderSlideHeader = (kicker: string, title: string) => (
    <div className="shrink-0">
      <div className="bg-emerald-900 text-white px-5 sm:px-7 py-2.5 flex items-center justify-between gap-4 border-b-2 border-amber-500">
        <span className="text-[11px] sm:text-xs font-bold tracking-wide truncate">
          ALCALDÍA DE QUIBDÓ · SECRETARÍA DE INCLUSIÓN Y COHESIÓN SOCIAL
        </span>
        <span className="text-[11px] text-emerald-100 font-mono-tabular whitespace-nowrap shrink-0">
          CÓDIGO: 170 {lecturaFacil ? '· LECTURA FÁCIL' : ''}
        </span>
      </div>
      <div className="px-5 sm:px-7 pt-3.5 pb-2">
        <div className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
          {kicker}
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight mt-0.5">
          {title}
        </h3>
      </div>
    </div>
  );

  const renderSlideFooter = () => (
    <div className="shrink-0 mt-auto px-5 sm:px-7 pb-3 pt-2">
      <ChocoGeometricBorder className="mb-1.5" />
      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>Alcaldía de Quibdó · Secretaría de Inclusión y Cohesión Social · PNUD</span>
        <span className="font-mono-tabular font-bold text-emerald-800 dark:text-emerald-300">
          {slide < 10 ? `0${slide}` : slide} / {totalSlides}
        </span>
      </div>
    </div>
  );

  const renderSlideContent = () => {
    switch (slide) {
      case 1:
        return (
          <div className="h-full grid grid-cols-1 lg:grid-cols-12 bg-emerald-900 text-white">
            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="bg-white rounded-xl p-2 border border-emerald-200 max-w-xl">
                  <img
                    src={CARTILLA_IMAGES.bannerAlcaldiaQuibdo}
                    alt="Encabezado oficial Alcaldía de Quibdó, Secretaría de Inclusión y Cohesión Social, Código 170"
                    className="w-full h-auto object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl sm:text-3xl font-bold leading-tight text-white">
                  Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad – Quibdó
                </h3>
              </div>

              <div className="bg-white rounded-xl p-2 border border-emerald-200 overflow-hidden max-h-[260px] flex items-center justify-center">
                <img
                  src={CARTILLA_IMAGES.portadaInclusion}
                  alt="Ilustración de portada con personas diversas con y sin discapacidad en Quibdó"
                  className="max-h-[244px] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="text-xs text-emerald-100">
                Presentación completa estilo Canva 16:9 · 15 Diapositivas · Acompañamiento técnico PNUD
              </div>
            </div>

            <div className="lg:col-span-4 bg-emerald-950/70 border-t lg:border-t-0 lg:border-l-2 border-amber-500 p-5 flex flex-col justify-center gap-2.5">
              <div className="text-xs font-bold text-amber-300 mb-1">
                Poblaciones atendidas (Portada Pág. 1)
              </div>
              {GRUPOS_SECRETARIA.map((g) => (
                <div
                  key={g.id}
                  className={`p-3 rounded-lg border text-xs ${
                    g.activoEnCartilla
                      ? 'bg-white text-emerald-950 border-amber-400'
                      : 'bg-emerald-900/60 text-emerald-50 border-emerald-700'
                  }`}
                >
                  <div className="font-bold">
                    {g.nombre} {g.activoEnCartilla ? '· Cartilla actual' : ''}
                  </div>
                  <div className={g.activoEnCartilla ? 'text-slate-600 mt-0.5' : 'text-emerald-200 mt-0.5'}>
                    {g.descripcion}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Presentación · Página 2 de la Cartilla', 'Presentación y cómo usar esta cartilla')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 overflow-y-auto">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-base">
                    Propósito de la Cartilla
                  </h4>
                  <p>
                    Esta cartilla ayuda a las personas con discapacidad, sus familias y cuidadores a conocer sus derechos y a saber a dónde acudir en Quibdó. También orienta a los funcionarios públicos para que atiendan con respeto, sin barreras y con enfoque diferencial.
                  </p>
                  <p>
                    La Alcaldía de Quibdó la elabora desde la Secretaría de Inclusión y Cohesión Social, con el acompañamiento técnico del Programa de las Naciones Unidas para el Desarrollo (PNUD).
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-100">
                  <strong>Registro de actualizaciones:</strong> Cada cambio se anota con su fecha, el módulo afectado y el motivo. Ninguna información válida se reemplaza sin dejar constancia.
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-3">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-base">
                  ¿Cómo está organizada?
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Tiene 9 módulos independientes y 19 temas. Cada uno se puede leer, actualizar o retirar sin cambiar los demás.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Los módulos 3, 5 y 8 se presentan en fichas y tablas que la Alcaldía puede actualizar con facilidad.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Los datos aún no confirmados por las dependencias se marcan como <strong>PENDIENTE DE VALIDACIÓN INSTITUCIONAL</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>Cada cambio queda anotado en el registro de actualizaciones al final de esta presentación.</span>
                  </li>
                </ul>
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 3:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Índice General · Página 3 de la Cartilla', 'Mapa completo de los 19 temas de la Cartilla Pedagógica')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 gap-3 flex-1 overflow-y-auto">
              {[INDICE_COMPLETO_19_TEMAS.slice(0, 10), INDICE_COMPLETO_19_TEMAS.slice(10)].map((col, colIdx) => (
                <div
                  key={colIdx}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2"
                >
                  {col.map((t) => (
                    <div key={t.numero} className="text-xs border-b border-slate-100 dark:border-slate-700/70 pb-1.5 last:border-none">
                      <span className="font-mono-tabular font-bold text-emerald-800 dark:text-emerald-300 mr-1.5">
                        {t.numero < 10 ? `0${t.numero}.` : `${t.numero}.`}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">{t.titulo}</span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-6 truncate">
                        {lecturaFacil ? t.lecturaFacil : t.resumen}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 4:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 01 · Página 4 de la Cartilla', 'Conozcamos nuestros derechos: Discapacidad e Inclusión')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 overflow-y-auto">
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  <div className="sm:col-span-7">
                    <h4 className="text-base font-bold text-emerald-900 dark:text-emerald-300 mb-1.5">
                      {CONCEPTOS_MODULO_1[0].pregunta}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lecturaFacil ? CONCEPTOS_MODULO_1[0].lecturaFacil : CONCEPTOS_MODULO_1[0].respuestaCartilla}
                    </p>
                  </div>
                  <div className="sm:col-span-5 bg-white rounded-lg border border-slate-200 overflow-hidden">
                    <img
                      src={CARTILLA_IMAGES.m1DiscapacidadBarrera}
                      alt="Persona en silla de ruedas frente a escaleras sin rampa"
                      className="w-full h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-100">
                  {CONCEPTOS_MODULO_1[0].notaImportante}
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col justify-between gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                  <div className="sm:col-span-7">
                    <h4 className="text-base font-bold text-emerald-900 dark:text-emerald-300 mb-1.5">
                      {CONCEPTOS_MODULO_1[1].pregunta}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lecturaFacil ? CONCEPTOS_MODULO_1[1].lecturaFacil : CONCEPTOS_MODULO_1[1].respuestaCartilla}
                    </p>
                  </div>
                  <div className="sm:col-span-5 bg-white rounded-lg border border-slate-200 overflow-hidden">
                    <img
                      src={CARTILLA_IMAGES.m1InclusionComunidad}
                      alt="Comunidad diversa de la mano representando la inclusión"
                      className="w-full h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100">
                    <strong>Acciones afirmativas:</strong> medidas que eliminan desigualdades.
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100">
                    <strong>Ajustes razonables:</strong> adaptaciones en casos particulares.
                  </div>
                </div>
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 5:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 01 · Página 5 de la Cartilla', 'Enfoque diferencial, Accesibilidad y los 3 tipos de barreras')}
            <div className="px-5 sm:px-7 py-2 space-y-3 flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3.5">
                  <div className="flex-1">
                    <div className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
                      {CONCEPTOS_MODULO_1[2].pregunta}
                    </div>
                    <p className="text-xs text-slate-800 dark:text-slate-200 mt-1">
                      {lecturaFacil ? CONCEPTOS_MODULO_1[2].lecturaFacil : CONCEPTOS_MODULO_1[2].respuestaCartilla}
                    </p>
                  </div>
                  <img
                    src={CARTILLA_IMAGES.m1EnfoqueDiferencial}
                    alt="Cuadrícula de enfoque diferencial y apoyos"
                    className="w-24 h-24 rounded-lg object-cover border border-emerald-200 bg-white shrink-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center gap-3.5">
                  <div className="flex-1">
                    <div className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
                      ¿Qué es la accesibilidad?
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200 mt-1">
                      Es la posibilidad real de usar espacios, objetos y servicios, públicos y privados, en igualdad de condiciones eliminando tres tipos de barreras.
                    </p>
                  </div>
                  <img
                    src={CARTILLA_IMAGES.m1AccesibilidadAula}
                    alt="Aula escolar inclusiva y accesible"
                    className="w-24 h-24 rounded-lg object-cover border border-slate-200 bg-white shrink-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {TIPOS_BARRERAS.map((b, i) => (
                  <div
                    key={b.id}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="text-[11px] font-mono-tabular font-bold text-emerald-800 dark:text-emerald-300">
                        0{i + 1}. Tipo de barrera
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 mb-1">
                        {b.titulo}
                      </h4>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-snug">
                        {lecturaFacil ? b.lecturaFacil : b.definicionCartilla}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-300">
                      <strong>Cómo eliminarla: </strong>
                      {b.comoEliminarla}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 6:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 01 · Páginas 6 y 7 · Revisada 19 nov 2026', 'Normatividad colombiana, Ley 1996 de 2019 y Cuidadores')}
            <div className="px-5 sm:px-7 py-2 space-y-2.5 flex-1 overflow-y-auto">
              <div className="overflow-x-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-emerald-900 text-white">
                      <th className="py-1.5 px-3">Norma</th>
                      <th className="py-1.5 px-3">Qué dicen</th>
                      <th className="py-1.5 px-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {NORMATIVIDAD_COLOMBIANA.map((n) => (
                      <tr
                        key={n.id}
                        className={!n.esVigente ? 'bg-amber-50 dark:bg-amber-950/40' : ''}
                      >
                        <td className="py-1 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {n.norma}
                        </td>
                        <td className="py-1 px-3 text-slate-700 dark:text-slate-200">
                          {lecturaFacil ? n.lecturaFacil : n.queDice}
                        </td>
                        <td className="py-1 px-3 font-semibold whitespace-nowrap">
                          <span className={n.esVigente ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300 flex items-center gap-1'}>
                            {!n.esVigente && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
                            {n.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 flex items-center gap-3">
                  <img
                    src={CARTILLA_IMAGES.m1Ley1996}
                    alt="Infografía oficial Ley 1996 de 2019"
                    className="h-16 w-auto rounded-lg border border-emerald-200 bg-white shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[11px] text-slate-700 dark:text-slate-200 leading-snug">
                    <strong className="text-emerald-900 dark:text-emerald-300">Ley 1996 de 2019 (Pág. 7):</strong>{' '}
                    {lecturaFacil ? LEY_1996_DESTACADA.lecturaFacil : LEY_1996_DESTACADA.textoCartilla}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-emerald-950 dark:text-emerald-100 leading-snug">
                    <strong>Los Cuidadores (Pág. 7):</strong>{' '}
                    {lecturaFacil ? CONCEPTOS_MODULO_1[3].lecturaFacil : CONCEPTOS_MODULO_1[3].respuestaCartilla}
                  </div>
                  <img
                    src={CARTILLA_IMAGES.m1Cuidadores}
                    alt="Ilustración de cuidadores y personas con discapacidad"
                    className="h-16 w-auto rounded-lg border border-emerald-200 bg-white shrink-0"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 7:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 02 · Página 8 de la Cartilla', 'Reconozcamos los tipos de discapacidad (1 de 2)')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto">
              {TIPOS_DISCAPACIDAD.slice(0, 4).map((t) => {
                const img = DISCAPACIDAD_IMAGE_MAP[t.id];
                return (
                  <div
                    key={t.id}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-center gap-3.5"
                  >
                    <div className="w-24 h-24 rounded-xl border-2 border-emerald-700 bg-white p-1 shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1 text-xs">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t.nombre}</h4>
                      <p className="text-slate-700 dark:text-slate-200 leading-snug">
                        {lecturaFacil ? t.lecturaFacil : t.descripcionCartilla}
                      </p>
                      <p className="text-[11px] text-emerald-800 dark:text-emerald-300">
                        <strong>Ajuste razonable:</strong> {t.ajusteRazonableEjemplo}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 8:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 02 · Página 9 de la Cartilla', 'Reconozcamos los tipos de discapacidad (2 de 2)')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 overflow-y-auto">
              {TIPOS_DISCAPACIDAD.slice(4, 7).map((t) => {
                const img = DISCAPACIDAD_IMAGE_MAP[t.id];
                return (
                  <div
                    key={t.id}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-2">
                      <div className="w-full h-32 rounded-xl border-2 border-emerald-700 bg-white overflow-hidden flex items-center justify-center">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t.nombre}</h4>
                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-snug">
                        {lecturaFacil ? t.lecturaFacil : t.descripcionCartilla}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-950 dark:text-emerald-100">
                      <strong>Ajuste razonable:</strong> {t.ajusteRazonableEjemplo}
                    </div>
                  </div>
                );
              })}
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 9:
      case 10: {
        const subset = slide === 9 ? entidades.slice(0, 2) : entidades.slice(2, 4);
        const labelParte = slide === 9 ? '1 de 2 · Página 10' : '2 de 2 · Página 11';
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader(
              `Módulo 03 · ${labelParte}`,
              `¿A dónde puedo acudir si mis derechos son vulnerados? (${slide === 9 ? '1 de 2' : '2 de 2'})`
            )}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 gap-5 flex-1 overflow-y-auto">
              {subset.map((ent) => {
                const img = ENTIDAD_IMAGE_MAP[ent.id];
                return (
                  <div
                    key={ent.id}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="w-full h-32 rounded-xl border-2 border-emerald-700 bg-white overflow-hidden flex items-center justify-center p-1">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="max-h-full w-auto object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="text-base font-bold text-emerald-900 dark:text-emerald-300">
                        {ent.nombre}
                      </h4>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                        {lecturaFacil ? ent.lecturaFacil : ent.cuandAcudir}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                        {ent.descripcionDetallada}
                      </p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-slate-800 dark:text-amber-100 space-y-0.5">
                      <div><strong>Contacto:</strong> {ent.contacto}</div>
                      <div><strong>Dirección:</strong> {ent.direccion}</div>
                      <div><strong>Horarios:</strong> {ent.horario}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            {renderSlideFooter()}
          </div>
        );
      }

      case 11:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Módulo 04 · Páginas 12 y 13 de la Cartilla', 'Movilidad y espacio público en Quibdó')}
            <div className="px-5 sm:px-7 py-2 space-y-3 flex-1 overflow-y-auto">
              <div className="bg-emerald-900 text-white rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold">
                <span className="text-amber-300 font-bold mr-2">MI DERECHO:</span>
                Moverme por mi ciudad con seguridad: andenes, rampas, transporte y señales que yo pueda usar.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-2 text-xs">
                  <img
                    src={CARTILLA_IMAGES.m4MovilidadCiudad}
                    alt="Personas con discapacidad desplazándose en una calle accesible"
                    className="w-full h-32 object-cover rounded-lg border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm">¿Sabías que...?</h4>
                  <p className="text-slate-700 dark:text-slate-200">
                    Las personas con discapacidad tienen derecho a movilizarse libremente, acceder al transporte y disfrutar de parques, calles y edificios en igualdad.
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex flex-col justify-between gap-2 text-xs">
                  <div>
                    <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm mb-1.5">Nuestros derechos</h4>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-200">
                      {DERECHOS_MOVILIDAD.map((d, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <img
                      src={CARTILLA_IMAGES.m4TransporteAccesible}
                      alt="Bus con rampa de acceso para silla de ruedas"
                      className="w-full h-20 object-cover rounded-lg border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      src={CARTILLA_IMAGES.m4CrucePeatonalBaston}
                      alt="Persona con discapacidad visual cruzando paso peatonal con bastón"
                      className="w-full h-20 object-cover rounded-lg border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3.5 space-y-2 text-xs">
                  <img
                    src={CARTILLA_IMAGES.m4CiudadanosComunidad}
                    alt="Ciudadanía reunida promoviendo movilidad accesible"
                    className="w-full h-28 object-cover rounded-lg border border-emerald-200"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm">¿Qué hacer como ciudadanos?</h4>
                  <ul className="space-y-1 text-slate-800 dark:text-emerald-100">
                    {ACCIONES_CIUDADANAS_MOVILIDAD.map((a, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 12:
      case 13: {
        const subset = slide === 12 ? fichas.slice(0, 4) : fichas.slice(4, 7);
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader(
              'Módulo 05 · Página 14 de la Cartilla',
              `Fichas por sector en Quibdó (${slide === 12 ? '1 de 2' : '2 de 2'})`
            )}
            <div className="px-5 sm:px-7 py-2 flex-1 overflow-y-auto space-y-3">
              <div className="overflow-x-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-emerald-900 text-white">
                      <th className="py-2.5 px-3">Sector</th>
                      <th className="py-2.5 px-3">Derecho y lo que debería existir</th>
                      <th className="py-2.5 px-3">Qué hay hoy</th>
                      <th className="py-2.5 px-3">A dónde acudir</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {subset.map((f) => (
                      <tr key={f.id}>
                        <td className="py-3 px-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {f.sector}
                        </td>
                        <td className="py-3 px-3 text-slate-700 dark:text-slate-200">
                          {lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir}
                        </td>
                        <td className="py-3 px-3 font-semibold text-emerald-800 dark:text-emerald-300">
                          {f.queHayHoy}
                        </td>
                        <td className="py-3 px-3 font-semibold text-emerald-800 dark:text-emerald-300">
                          {f.aDondeAcudir}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {slide === 13 && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-100">
                  Los sectores marcados como <strong>[Completar]</strong> se actualizan desde el Módulo 5 de esta aplicación y se reflejan automáticamente al descargar el PDF.
                </div>
              )}
            </div>
            {renderSlideFooter()}
          </div>
        );
      }

      case 14:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Guía Complementaria · Temas 06 al 19', 'Certificación, Educación Inclusiva (PIAR), Trabajo y Servidores Públicos')}
            <div className="px-5 sm:px-7 py-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 overflow-y-auto">
              {[
                {
                  t: 'Certificación y Rehabilitación (Temas 6 y 7)',
                  d: 'Certificado gratuito regido por la Resolución 1239 de 2022, inscripción en el RLCPD, terapias de rehabilitación y ayudas técnicas.'
                },
                {
                  t: 'Educación Inclusiva y PIAR (Tema 8)',
                  d: 'Reglamentada por el Decreto 1421 de 2017: matrícula sin discriminación, PIAR, intérprete de Lengua de Señas y material accesible.'
                },
                {
                  t: 'Violencia y Asesoría Legal (Temas 10 y 14)',
                  d: 'Rutas en Casa de Justicia y Personería (Ley 762 de 2002). Capacidad legal plena y acuerdos de apoyo según Ley 1996 de 2019.'
                },
                {
                  t: 'Trabajo y Programas Sociales (Temas 9 y 11)',
                  d: 'Formación con el SENA, vinculación en el sector público (Decreto 2011 de 2017) y oferta social para cuidadores y familias.'
                },
                {
                  t: 'Funcionarios que Incluyen (Tema 16)',
                  d: 'Dirigirse directamente a la persona, preguntar qué apoyo requiere, aplicar enfoque diferencial y brindar trato digno.'
                },
                {
                  t: 'Participación y Glosario (Temas 12, 17 y 19)',
                  d: 'Comité Municipal de Discapacidad (Ley 1145/2007), corresponsabilidad ciudadana y glosario en lenguaje sencillo.'
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-1.5"
                >
                  <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300">{item.t}</h4>
                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
            {renderSlideFooter()}
          </div>
        );

      case 15:
      default:
        return (
          <div className="h-full flex flex-col bg-slate-50 dark:bg-slate-900">
            {renderSlideHeader('Trazabilidad · Página 2 de la Cartilla', 'Registro de actualizaciones y créditos institucionales')}
            <div className="px-5 sm:px-7 py-2 space-y-3 flex-1 overflow-y-auto">
              <div className="overflow-x-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-emerald-900 text-white">
                      <th className="py-2 px-3">Fecha</th>
                      <th className="py-2 px-3">Módulo afectado</th>
                      <th className="py-2 px-3">Cambio registrado</th>
                      <th className="py-2 px-3">Motivo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                    {registros.slice(0, 6).map((reg) => (
                      <tr key={reg.id}>
                        <td className="py-2 px-3 font-mono-tabular whitespace-nowrap">{reg.fecha}</td>
                        <td className="py-2 px-3 font-semibold text-slate-900 dark:text-white">{reg.moduloAfectado}</td>
                        <td className="py-2 px-3 text-slate-700 dark:text-slate-200">
                          {reg.campoModificado}: {reg.valorNuevo}
                        </td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-300">{reg.motivo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-white dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={CARTILLA_IMAGES.bannerAlcaldiaQuibdo}
                  alt="Logo institucional Alcaldía de Quibdó, Secretaría de Inclusión y Cohesión Social"
                  className="h-12 w-auto object-contain bg-white rounded p-1"
                  referrerPolicy="no-referrer"
                />
                <div className="text-xs text-slate-700 dark:text-slate-200">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad – Quibdó
                  </div>
                  <p className="mt-0.5">
                    Con el acompañamiento técnico del Programa de las Naciones Unidas para el Desarrollo (PNUD).
                  </p>
                </div>
              </div>
            </div>
            {renderSlideFooter()}
          </div>
        );
    }
  };

  return (
    <section
      aria-label="Visor de Presentación Estilo Canva y Descarga PDF"
      className="bg-slate-900 text-white border-b border-slate-800 py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
              <Presentation className="w-4 h-4" />
              <span>Visor Interactivo Estilo Canva (16:9) · Con las ilustraciones originales de la Cartilla</span>
            </div>
            <h2 className="text-xl font-bold mt-0.5">
              Presentación Completa: Cartilla Pedagógica de Discapacidad – Quibdó
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSpeak(getSlideSpeechText(), `visor-slide-${slide}`)}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>
                {speakingId === `visor-slide-${slide}`
                  ? 'Detener voz'
                  : 'Escuchar diapositiva'}
              </span>
            </button>

            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {downloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generando PDF con imágenes...</span>
                </>
              ) : downloadedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>PDF Presentación descargado</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Descargar PDF (Presentación 16:9)</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[42px] text-xs font-semibold rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Cerrar visor</span>
            </button>
          </div>
        </div>

        {/* Lienzo 16:9 de la Diapositiva Activa */}
        <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-white dark:bg-slate-900 min-h-[500px] lg:aspect-[16/9] flex flex-col">
          {renderSlideContent()}
        </div>

        {/* Controles de Navegación y Tira de Miniaturas */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={slide === 1}
              onClick={() => setSlide((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Diapositiva anterior</span>
            </button>

            <div className="text-xs font-mono-tabular text-slate-300">
              Diapositiva <strong className="text-white">{slide < 10 ? `0${slide}` : slide}</strong> de{' '}
              <strong>{totalSlides}</strong> · {SLIDE_METADATA[slide - 1]?.short}
            </div>

            <button
              type="button"
              disabled={slide === totalSlides}
              onClick={() => setSlide((s) => Math.min(totalSlides, s + 1))}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 cursor-pointer"
            >
              <span>Siguiente diapositiva</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Selector de diapositivas de la presentación"
          >
            {SLIDE_METADATA.map((item) => {
              const active = item.num === slide;
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSlide(item.num)}
                  className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <span className="font-mono-tabular mr-1.5 opacity-80">
                    {item.num < 10 ? `0${item.num}` : item.num}.
                  </span>
                  <span>{item.short}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
