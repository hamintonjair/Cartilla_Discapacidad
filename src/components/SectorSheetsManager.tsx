import React, { useState } from 'react';
import {
  Volume2,
  Edit3,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  History,
  Save,
  X,
  RotateCcw
} from 'lucide-react';
import {
  FichaSector,
  RegistroActualizacion,
  EntidadRuta
} from '../data/cartillaData';

interface SectorSheetsManagerProps {
  fichas: FichaSector[];
  entidades: EntidadRuta[];
  registros: RegistroActualizacion[];
  lecturaFacil: boolean;
  onUpdateFicha: (id: string, queHayHoy: string, aDondeAcudir: string, motivo: string) => void;
  onUpdateEntidad: (
    id: string,
    contacto: string,
    direccion: string,
    horario: string,
    motivo: string
  ) => void;
  onResetDatos: () => void;
  onSpeak: (text: string, id: string) => void;
  speakingId: string | null;
}

export const SectorSheetsManager: React.FC<SectorSheetsManagerProps> = ({
  fichas,
  entidades,
  registros,
  lecturaFacil,
  onUpdateFicha,
  onUpdateEntidad,
  onResetDatos,
  onSpeak,
  speakingId
}) => {
  const [editingFichaId, setEditingFichaId] = useState<string | null>(null);
  const [fichaQueHay, setFichaQueHay] = useState<string>('');
  const [fichaDondeAcudir, setFichaDondeAcudir] = useState<string>('');
  const [fichaMotivo, setFichaMotivo] = useState<string>('');

  const [editingEntidadId, setEditingEntidadId] = useState<string | null>(null);
  const [entidadContacto, setEntidadContacto] = useState<string>('');
  const [entidadDireccion, setEntidadDireccion] = useState<string>('');
  const [entidadHorario, setEntidadHorario] = useState<string>('');
  const [entidadMotivo, setEntidadMotivo] = useState<string>('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const startEditFicha = (ficha: FichaSector) => {
    setEditingFichaId(ficha.id);
    setFichaQueHay(ficha.queHayHoy === '[Completar]' ? '' : ficha.queHayHoy);
    setFichaDondeAcudir(ficha.aDondeAcudir === '[Completar]' ? '' : ficha.aDondeAcudir);
    setFichaMotivo('');
    setErrorMsg(null);
  };

  const handleSaveFicha = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFichaId) return;
    if (!fichaMotivo.trim()) {
      setErrorMsg('Por favor escribe el motivo o fuente de validación para dejar constancia en el registro.');
      return;
    }
    onUpdateFicha(
      editingFichaId,
      fichaQueHay.trim() || '[Completar]',
      fichaDondeAcudir.trim() || '[Completar]',
      fichaMotivo.trim()
    );
    setEditingFichaId(null);
    setErrorMsg(null);
  };

  const startEditEntidad = (ent: EntidadRuta) => {
    setEditingEntidadId(ent.id);
    setEntidadContacto(
      ent.contacto === 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL' ? '' : ent.contacto
    );
    setEntidadDireccion(ent.direccion);
    setEntidadHorario(ent.horario);
    setEntidadMotivo('');
    setErrorMsg(null);
  };

  const handleSaveEntidad = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEntidadId) return;
    if (!entidadMotivo.trim()) {
      setErrorMsg('Por favor anota el motivo o dependencia que valida los datos de contacto.');
      return;
    }
    onUpdateEntidad(
      editingEntidadId,
      entidadContacto.trim() || 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
      entidadDireccion.trim(),
      entidadHorario.trim(),
      entidadMotivo.trim()
    );
    setEditingEntidadId(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-12">
      {/* Tabla de Fichas por Sector (Página 13 de la Cartilla) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
              Módulo de Oferta Sectorial · Página 14 de la Cartilla
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Fichas por Sector en Quibdó
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
              Los datos que aún no han sido confirmados por las dependencias se muestran como{' '}
              <span className="font-semibold text-amber-800 dark:text-amber-300">
                [Completar] / PENDIENTE DE VALIDACIÓN INSTITUCIONAL
              </span>
              . La Alcaldía puede actualizar cada ficha dejando constancia en el registro de actualizaciones.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onSpeak(
                  `Fichas por sector en Quibdó. ${fichas
                    .map(
                      (f) =>
                        `Sector ${f.sector}: ${
                          lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir
                        }. Qué hay hoy: ${
                          f.queHayHoy === '[Completar]'
                            ? 'Pendiente de validación institucional'
                            : f.queHayHoy
                        }. A dónde acudir: ${
                          f.aDondeAcudir === '[Completar]'
                            ? 'Pendiente de validación institucional'
                            : f.aDondeAcudir
                        }.`
                    )
                    .join(' ')}`,
                  'tabla-fichas-sector'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>
                {speakingId === 'tabla-fichas-sector' ? 'Detener voz' : 'Escuchar todas las fichas'}
              </span>
            </button>
          </div>
        </div>

        {/* Vista en Tabla Responsiva / Tarjetas */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60">
                <th className="py-3.5 px-4">Sector</th>
                <th className="py-3.5 px-4">Derecho y lo que debería existir</th>
                <th className="py-3.5 px-4">Qué hay hoy (completar)</th>
                <th className="py-3.5 px-4">A dónde acudir (completar)</th>
                <th className="py-3.5 px-4 text-right">Validación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {fichas.map((ficha) => {
                const isEditing = editingFichaId === ficha.id;
                const pendiente =
                  ficha.queHayHoy === '[Completar]' || ficha.aDondeAcudir === '[Completar]';

                return (
                  <React.Fragment key={ficha.id}>
                    <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white align-top whitespace-nowrap">
                        {ficha.sector}
                      </td>
                      <td className="py-4 px-4 text-slate-700 dark:text-slate-200 align-top max-w-md leading-relaxed">
                        {lecturaFacil ? ficha.lecturaFacil : ficha.derechoYDeberiaExistir}
                      </td>
                      <td className="py-4 px-4 align-top">
                        {ficha.queHayHoy === '[Completar]' ? (
                          <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
                            [Completar] · Pendiente de validación
                          </span>
                        ) : (
                          <span className="font-semibold text-slate-900 dark:text-emerald-200">
                            {ficha.queHayHoy}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top">
                        {ficha.aDondeAcudir === '[Completar]' ? (
                          <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
                            [Completar] · Pendiente de validación
                          </span>
                        ) : (
                          <span className="font-semibold text-slate-900 dark:text-emerald-200">
                            {ficha.aDondeAcudir}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            {pendiente ? (
                              <>
                                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                <span>Pendiente</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span>Confirmado</span>
                              </>
                            )}
                          </span>
                          <button
                            type="button"
                            disabled
                            title="Opción de actualización deshabilitada"
                            className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[38px] text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 bg-slate-100/70 dark:bg-slate-800/40 opacity-60 cursor-not-allowed"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Actualizar</span>
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isEditing && (
                      <tr className="bg-emerald-50/50 dark:bg-emerald-950/30">
                        <td colSpan={5} className="p-4">
                          <form onSubmit={handleSaveFicha} className="space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <FileSpreadsheet className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                                <span>
                                  Actualizar ficha del sector: {ficha.sector}
                                </span>
                              </h4>
                              <button
                                type="button"
                                onClick={() => setEditingFichaId(null)}
                                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                                <span>Cancelar</span>
                              </button>
                            </div>

                            {errorMsg && (
                              <div className="text-xs font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 p-3 rounded-lg border border-red-200 dark:border-red-800">
                                {errorMsg}
                              </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                  ¿Qué hay hoy en Quibdó?
                                </label>
                                <input
                                  type="text"
                                  value={fichaQueHay}
                                  onChange={(e) => setFichaQueHay(e.target.value)}
                                  placeholder="Ej. Programa municipal activo / IPS..."
                                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                  ¿A dónde acudir?
                                </label>
                                <input
                                  type="text"
                                  value={fichaDondeAcudir}
                                  onChange={(e) => setFichaDondeAcudir(e.target.value)}
                                  placeholder="Ej. Secretaría de Educación / SENA..."
                                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                  Motivo / Dependencia que valida (Obligatorio)
                                </label>
                                <input
                                  type="text"
                                  value={fichaMotivo}
                                  onChange={(e) => setFichaMotivo(e.target.value)}
                                  placeholder="Ej. Validado por Secretaría de Salud en mesa técnica"
                                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                />
                              </div>
                            </div>

                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingFichaId(null)}
                                className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                              >
                                Cancelar
                              </button>
                              <button
                                type="submit"
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 cursor-pointer"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>Guardar y anotar en el registro</span>
                              </button>
                            </div>
                          </form>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Directorio editable de Entidades del Módulo 3 (Página 10 de la Cartilla) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
        <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1">
            Módulo 3 · Páginas 10 y 11 de la Cartilla
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Validación de Datos de Contacto y Horarios (Casa de Justicia, Secretaría de Inclusión, Personería y Salud)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            En la página 11 de la cartilla los campos de Contacto, Dirección y Horarios de atención aparecen listos para diligenciar por cada dependencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {entidades.map((ent) => {
            const isEditing = editingEntidadId === ent.id;
            return (
              <div
                key={ent.id}
                className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {ent.nombre}
                    </h4>
                    <button
                      type="button"
                      disabled
                      title="Opción de completar datos deshabilitada"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 bg-slate-100/70 dark:bg-slate-800/40 opacity-60 cursor-not-allowed shrink-0"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Completar datos</span>
                    </button>
                  </div>

                  <dl className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 mt-3">
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">Dependencia: </dt>
                      <dd className="inline">{ent.dependencia}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">Contacto: </dt>
                      <dd className="inline font-medium text-amber-800 dark:text-amber-300">{ent.contacto}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">Dirección: </dt>
                      <dd className="inline">{ent.direccion}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">Horarios de atención: </dt>
                      <dd className="inline">{ent.horario}</dd>
                    </div>
                  </dl>
                </div>

                {isEditing && (
                  <form
                    onSubmit={handleSaveEntidad}
                    className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Contacto (Teléfono / Correo oficial)
                      </label>
                      <input
                        type="text"
                        value={entidadContacto}
                        onChange={(e) => setEntidadContacto(e.target.value)}
                        placeholder="Ej. inclusion@quibdo-choco.gov.co"
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Dirección física en Quibdó
                      </label>
                      <input
                        type="text"
                        value={entidadDireccion}
                        onChange={(e) => setEntidadDireccion(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Horarios de atención
                      </label>
                      <input
                        type="text"
                        value={entidadHorario}
                        onChange={(e) => setEntidadHorario(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Motivo de la actualización (Obligatorio)
                      </label>
                      <input
                        type="text"
                        value={entidadMotivo}
                        onChange={(e) => setEntidadMotivo(e.target.value)}
                        placeholder="Ej. Confirmación oficial de horarios de atención"
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingEntidadId(null)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-600"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800"
                      >
                        Guardar cambio
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Registro de Actualizaciones (Página 2 de la Cartilla) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
              <History className="w-4 h-4" />
              <span>Trazabilidad Institucional · Página 2 de la Cartilla</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Registro de actualizaciones
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              “Cada cambio se anota aquí con su fecha, el módulo afectado y el motivo. Ninguna información válida se reemplaza sin dejar constancia.”
            </p>
          </div>

          <button
            type="button"
            onClick={onResetDatos}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar estado original de la cartilla</span>
          </button>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50">
                <th className="py-3 px-4 font-bold">Fecha</th>
                <th className="py-3 px-4 font-bold">Módulo afectado</th>
                <th className="py-3 px-4 font-bold">Detalle del cambio</th>
                <th className="py-3 px-4 font-bold">Motivo de la actualización</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {registros.map((reg) => (
                <tr key={reg.id}>
                  <td className="py-3 px-4 font-mono-tabular text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {reg.fecha}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                    {reg.moduloAfectado}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                    <span className="font-medium">{reg.campoModificado}:</span>{' '}
                    <span className="line-through text-slate-400 dark:text-slate-500 mr-1">
                      {reg.valorAnterior}
                    </span>{' '}
                    → <span className="font-semibold text-emerald-800 dark:text-emerald-300">{reg.valorNuevo}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                    {reg.motivo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
