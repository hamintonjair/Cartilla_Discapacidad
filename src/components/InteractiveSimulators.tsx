import React, { useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  HelpCircle,
  Compass,
  BookOpenCheck
} from 'lucide-react';
import {
  CASOS_DIDACTICOS,
  ENTIDADES_RUTA_MODULO_3
} from '../data/cartillaData';

interface SimulatorsProps {
  lecturaFacil: boolean;
  onSpeak: (text: string, id: string) => void;
  speakingId: string | null;
}

const SITUACIONES_RAPIDAS = [
  {
    id: 'sit-salud',
    pregunta: 'Necesito mi Certificado de Discapacidad, terapias, citas médicas o ayudas técnicas',
    lecturaFacil: 'Quiero sacar el Certificado de Discapacidad o tengo problemas con citas y medicinas en mi EPS.',
    entidadId: 'eps-salud',
    pasos: [
      'Solicita en tu IPS o médico tratante la valoración por equipo multidisciplinario según la Resolución 1239 de 2022.',
      'Acude a tu EPS o a la Secretaría de Salud de Quibdó para la orden de valoración e inscripción en el Registro de Localización y Caracterización (RLCPD).',
      'Si te niegan o demoran injustificadamente un tratamiento, medicamento o ayuda técnica, acude a la Personería Municipal para exigir tu derecho.'
    ]
  },
  {
    id: 'sit-defensa',
    pregunta: 'Una entidad vulneró mis derechos y necesito hacer un Derecho de Petición o una Tutela',
    lecturaFacil: 'No respetaron mis derechos y necesito ayuda gratuita para presentar una queja, petición o tutela.',
    entidadId: 'personeria',
    pasos: [
      'Acércate a la Personería Municipal de Quibdó con los documentos o soportes de tu caso (historia clínica, respuesta negada o radicado).',
      'Solicita orientación y acompañamiento gratuito para redactar un Derecho de Petición o una Acción de Tutela.',
      'Recuerda que como persona con discapacidad o cuidador tienes derecho a atención prioritaria y con ajustes razonables.'
    ]
  },
  {
    id: 'sit-juridica',
    pregunta: 'Necesito asesoría jurídica gratuita, resolver un conflicto o un acuerdo de apoyo (Ley 1996 de 2019)',
    lecturaFacil: 'Necesito un abogado o conciliador gratis para resolver un problema familiar o firmar un acuerdo de apoyo.',
    entidadId: 'casa-justicia',
    pasos: [
      'Acude a la Casa de Justicia de Quibdó o a los Consultorios Jurídicos, donde se centraliza la oferta de justicia formal y no formal de manera gratuita.',
      'Si eres mayor de edad y requieres apoyo para tomar decisiones legales o financieras, solicita orientación sobre los Acuerdos de Apoyo de la Ley 1996 de 2019 (ninguna entidad puede pedirte interdicción).',
      'En caso de violencia o discriminación, solicita la activación inmediata de la ruta de protección.'
    ]
  },
  {
    id: 'sit-programas',
    pregunta: 'Quiero conocer los programas sociales de la Alcaldía de Quibdó para personas con discapacidad y cuidadores',
    lecturaFacil: 'Quiero inscribirme o pedir información sobre programas sociales y apoyos de la Alcaldía de Quibdó.',
    entidadId: 'secretaria-inclusion',
    pasos: [
      'Dirígete a la Secretaría de Inclusión y Cohesión Social (Código: 170) de la Alcaldía de Quibdó.',
      'Consulta la oferta institucional vigente para personas con discapacidad, familias y cuidadores, así como los espacios del Comité Municipal de Discapacidad.',
      'Solicita los ajustes razonables que requieras durante la atención (Lengua de Señas, lectura fácil o accesibilidad física).'
    ]
  }
];

export const InteractiveSimulators: React.FC<SimulatorsProps> = ({
  lecturaFacil,
  onSpeak,
  speakingId
}) => {
  const [situacionActivaId, setSituacionActivaId] = useState<string>(SITUACIONES_RAPIDAS[0].id);
  const [casoIndex, setCasoIndex] = useState<number>(0);
  const [barreraElegida, setBarreraElegida] = useState<'Física' | 'Comunicativa' | 'Actitudinal' | null>(null);
  const [opcionElegidaId, setOpcionElegidaId] = useState<string | null>(null);

  const situacionActiva =
    SITUACIONES_RAPIDAS.find((s) => s.id === situacionActivaId) || SITUACIONES_RAPIDAS[0];
  const entidadRecomendada =
    ENTIDADES_RUTA_MODULO_3.find((e) => e.id === situacionActiva.entidadId) ||
    ENTIDADES_RUTA_MODULO_3[0];

  const casoActual = CASOS_DIDACTICOS[casoIndex];
  const opcionElegida = casoActual.opcionesAjuste.find((o) => o.id === opcionElegidaId);

  const handleCambiarCaso = (nuevoIndex: number) => {
    setCasoIndex(nuevoIndex);
    setBarreraElegida(null);
    setOpcionElegidaId(null);
  };

  return (
    <div className="space-y-12">
      {/* 1. Orientador interactivo de rutas */}
      <section
        aria-labelledby="orientador-rutas-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
              Herramienta interactiva · Módulo 3
            </div>
            <h3
              id="orientador-rutas-heading"
              className="text-2xl font-bold text-slate-900 dark:text-slate-100"
            >
              Orientador paso a paso: ¿Qué necesitas resolver hoy en Quibdó?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Selecciona tu situación para conocer de inmediato a qué entidad acudir y qué pasos seguir.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSpeak(
                `Situación seleccionada: ${
                  lecturaFacil ? situacionActiva.lecturaFacil : situacionActiva.pregunta
                }. Debes acudir a: ${entidadRecomendada.nombre}. ${
                  lecturaFacil
                    ? entidadRecomendada.lecturaFacil
                    : entidadRecomendada.descripcionDetallada
                }. Pasos recomendados: ${situacionActiva.pasos.join(' ')}`,
                `orientador-${situacionActiva.id}`
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>
              {speakingId === `orientador-${situacionActiva.id}`
                ? 'Detener lectura'
                : 'Escuchar esta ruta'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
          {/* Columna izquierda: selector de situaciones */}
          <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Situaciones frecuentes">
            {SITUACIONES_RAPIDAS.map((sit, idx) => {
              const isSelected = sit.id === situacionActivaId;
              return (
                <button
                  key={sit.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSituacionActivaId(sit.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors min-h-[56px] cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-emerald-700 dark:border-emerald-500'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-600'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs font-bold px-2 py-1 rounded ${
                      isSelected
                        ? 'bg-emerald-950/50 text-emerald-200'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold leading-snug">
                    {lecturaFacil ? sit.lecturaFacil : sit.pregunta}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Columna derecha: resultado y pasos */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  Entidad a la que debes acudir en Quibdó
                </span>
                <span className="text-xs text-amber-800 dark:text-amber-300 font-medium">
                  Contacto: {entidadRecomendada.estadoValidacion}
                </span>
              </div>

              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {entidadRecomendada.nombre}
              </h4>

              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mb-5">
                {lecturaFacil
                  ? entidadRecomendada.lecturaFacil
                  : entidadRecomendada.descripcionDetallada}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Pasos recomendados:
                </div>
                {situacionActiva.pasos.map((paso, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300 pt-0.5">
                      Paso {index + 1}.
                    </span>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {paso}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Dependencia: </span>
                {entidadRecomendada.dependencia}
              </div>
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Ubicación: </span>
                {entidadRecomendada.direccion}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Laboratorio Didáctico de Casos Reales */}
      <section
        aria-labelledby="simulador-barreras-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
              Actividad pedagógica interactiva · Aprende practicando
            </div>
            <h3
              id="simulador-barreras-heading"
              className="text-2xl font-bold text-slate-900 dark:text-slate-100"
            >
              Taller Práctico: Identifica la Barrera y el Ajuste Razonable
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Analiza estos 4 casos cotidianos en Quibdó basados en la Cartilla y pon a prueba cómo eliminar las barreras.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {CASOS_DIDACTICOS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleCambiarCaso(idx)}
                className={`px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === casoIndex
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-500'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
                }`}
              >
                Caso {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Descripción del caso */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span>Caso 0{casoIndex + 1} de 0{CASOS_DIDACTICOS.length}</span>
                <span aria-hidden="true">·</span>
                <span>{casoActual.contextoQuibdo}</span>
              </div>

              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                {casoActual.titulo}
              </h4>

              <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed mb-4">
                {lecturaFacil ? casoActual.lecturaFacil : casoActual.situacion}
              </p>

              <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Norma aplicable en la cartilla:{' '}
                </span>
                {casoActual.normaRelacionada}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  onSpeak(
                    `${casoActual.titulo}. ${
                      lecturaFacil ? casoActual.lecturaFacil : casoActual.situacion
                    }`,
                    `caso-${casoActual.id}`
                  )
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>
                  {speakingId === `caso-${casoActual.id}` ? 'Detener voz' : 'Escuchar caso'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setBarreraElegida(null);
                  setOpcionElegidaId(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar caso</span>
              </button>
            </div>
          </div>

          {/* Preguntas interactivas del caso */}
          <div className="lg:col-span-7 space-y-6">
            {/* Paso 1: Identificar tipo de barrera */}
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>
                  1. Según el Módulo 1 de la Cartilla, ¿qué tipo de barrera enfrenta la persona en este caso?
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['Actitudinal', 'Comunicativa', 'Física'] as const).map((tipo) => {
                  const seleccionada = barreraElegida === tipo;
                  const esCorrecta = tipo === casoActual.tipoBarreraCorrecta;
                  return (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => setBarreraElegida(tipo)}
                      className={`p-3.5 min-h-[48px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                        !seleccionada
                          ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-600'
                          : esCorrecta
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-600 text-emerald-900 dark:text-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950/70 border-amber-600 text-amber-900 dark:text-amber-200'
                      }`}
                    >
                      <span>Barrera {tipo}</span>
                      {seleccionada &&
                        (esCorrecta ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
                        ))}
                    </button>
                  );
                })}
              </div>

              {barreraElegida && (
                <div
                  role="status"
                  className={`mt-3 p-3.5 rounded-xl border text-xs leading-relaxed ${
                    barreraElegida === casoActual.tipoBarreraCorrecta
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                      : 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-200'
                  }`}
                >
                  <span className="font-bold">
                    {barreraElegida === casoActual.tipoBarreraCorrecta
                      ? `¡Exacto! Es una barrera ${casoActual.tipoBarreraCorrecta.toLowerCase()}. `
                      : `Observa con atención: en realidad la barrera principal es ${casoActual.tipoBarreraCorrecta.toLowerCase()}. `}
                  </span>
                  {casoActual.explicacionBarrera}
                </div>
              )}
            </div>

            {/* Paso 2: Elegir el ajuste razonable */}
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <BookOpenCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>
                  2. ¿Cuál es el ajuste razonable o acción correcta que se debe aplicar?
                </span>
              </div>

              <div className="space-y-2.5">
                {casoActual.opcionesAjuste.map((op) => {
                  const seleccionada = opcionElegidaId === op.id;
                  return (
                    <button
                      key={op.id}
                      type="button"
                      onClick={() => setOpcionElegidaId(op.id)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        !seleccionada
                          ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-600'
                          : op.esCorrecta
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-semibold'
                          : 'bg-amber-50 dark:bg-amber-950/70 border-amber-600 text-amber-950 dark:text-amber-100 font-semibold'
                      }`}
                    >
                      <span>{op.texto}</span>
                      {seleccionada &&
                        (op.esCorrecta ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                        ))}
                    </button>
                  );
                })}
              </div>

              {opcionElegida && (
                <div
                  role="status"
                  className={`mt-3 p-4 rounded-xl border text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    opcionElegida.esCorrecta
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                      : 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                  }`}
                >
                  <p className="leading-relaxed">{opcionElegida.retroalimentacion}</p>
                  {opcionElegida.esCorrecta && (
                    <button
                      type="button"
                      onClick={() =>
                        handleCambiarCaso((casoIndex + 1) % CASOS_DIDACTICOS.length)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Siguiente caso</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
