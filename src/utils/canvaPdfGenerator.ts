import { jsPDF } from 'jspdf';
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
import { CARTILLA_IMAGES } from '../data/cartillaImages';

export interface GeneratePdfParams {
  fichas: FichaSector[];
  entidades: EntidadRuta[];
  registros: RegistroActualizacion[];
  lecturaFacil: boolean;
}

interface LoadedImg {
  dataUrl: string;
  width: number;
  height: number;
}

const SLIDE_W = 297;
const SLIDE_H = 167; // Exact 16:9 widescreen Canva presentation aspect ratio
const TOTAL_SLIDES = 15;

// Palette matching Alcaldía de Quibdó / Secretaría de Inclusión
const C_GREEN_DARK: [number, number, number] = [6, 95, 70]; // #065f46
const C_GREEN_MED: [number, number, number] = [4, 120, 87]; // #047857
const C_GREEN_LIGHT: [number, number, number] = [236, 253, 245]; // #ecfdf5
const C_GREEN_BORDER: [number, number, number] = [167, 243, 208]; // #a7f3d0
const C_AMBER_DARK: [number, number, number] = [180, 83, 9]; // #b45309
const C_AMBER_LIGHT: [number, number, number] = [255, 251, 235]; // #fffbeb
const C_AMBER_BORDER: [number, number, number] = [253, 230, 138]; // #fde68a
const C_SLATE_DARK: [number, number, number] = [15, 23, 42]; // #0f172a
const C_SLATE_TEXT: [number, number, number] = [51, 65, 85]; // #334155
const C_SLATE_MUTED: [number, number, number] = [100, 116, 139]; // #64748b
const C_SLATE_BG: [number, number, number] = [248, 250, 252]; // #f8fafc
const C_SLATE_BORDER: [number, number, number] = [226, 232, 240]; // #e2e8f0
const C_WHITE: [number, number, number] = [255, 255, 255];

/**
 * Loads an image URL onto an offscreen canvas and returns a JPEG data URL + natural dimensions.
 */
function loadImageForPdf(url: string): Promise<LoadedImg | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.88),
          width: canvas.width,
          height: canvas.height
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/**
 * Draws a loaded image inside a bounding box preserving aspect ratio (object-contain).
 */
function drawFittedImage(
  doc: jsPDF,
  img: LoadedImg | null | undefined,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
) {
  if (!img || !img.width || !img.height) return;
  const imgRatio = img.width / img.height;
  const boxRatio = boxW / boxH;
  let drawW = boxW;
  let drawH = boxH;
  if (imgRatio > boxRatio) {
    drawH = boxW / imgRatio;
  } else {
    drawW = boxH * imgRatio;
  }
  const offsetX = boxX + (boxW - drawW) / 2;
  const offsetY = boxY + (boxH - drawH) / 2;
  doc.addImage(img.dataUrl, 'JPEG', offsetX, offsetY, drawW, drawH);
}

/**
 * Sanitizes characters outside WinAnsi / Latin-1 so built-in PDF fonts
 * render Spanish accents (áéíóúñ¿¡) cleanly without garbled glyphs.
 */
function cleanText(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u2192/g, '->')
    .replace(/\u2022/g, '-')
    .replace(/\u00B7/g, '|')
    .replace(/\u2026/g, '...');
}

function drawChocoFooterRibbon(doc: jsPDF, slideNumber: number) {
  const yBase = SLIDE_H - 9;
  doc.setDrawColor(...C_GREEN_BORDER);
  doc.setLineWidth(0.3);
  doc.line(14, yBase - 2, SLIDE_W - 14, yBase - 2);

  for (let i = 0; i < 16; i++) {
    const cx = 18 + i * 11;
    const cy = yBase + 2.2;
    doc.setFillColor(...C_GREEN_LIGHT);
    doc.setDrawColor(...C_GREEN_MED);
    doc.setLineWidth(0.25);
    doc.triangle(cx, cy - 1.8, cx + 2.6, cy, cx, cy + 1.8, 'FD');
    doc.triangle(cx, cy - 1.8, cx - 2.6, cy, cx, cy + 1.8, 'FD');
    doc.setFillColor(...C_AMBER_DARK);
    doc.circle(cx, cy, 0.55, 'F');
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...C_SLATE_MUTED);
  doc.text(
    cleanText('Alcaldía de Quibdó | Secretaría de Inclusión y Cohesión Social | Código: 170 | PNUD'),
    SLIDE_W - 32,
    yBase + 3,
    { align: 'right' }
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_GREEN_DARK);
  const numLabel = `${slideNumber < 10 ? '0' : ''}${slideNumber} / ${TOTAL_SLIDES}`;
  doc.text(numLabel, SLIDE_W - 14, yBase + 3, { align: 'right' });
}

function drawSlideChrome(
  doc: jsPDF,
  slideNumber: number,
  kicker: string,
  title: string,
  lecturaFacil: boolean
) {
  doc.setFillColor(...C_SLATE_BG);
  doc.rect(0, 0, SLIDE_W, SLIDE_H, 'F');

  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(0, 0, SLIDE_W, 13, 'F');
  doc.setFillColor(...C_AMBER_DARK);
  doc.rect(0, 13, SLIDE_W, 1.2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_WHITE);
  doc.text(cleanText('ALCALDÍA DE QUIBDÓ  |  SECRETARÍA DE INCLUSIÓN Y COHESIÓN SOCIAL'), 14, 8.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(209, 250, 229);
  const rightTag = lecturaFacil
    ? 'CÓDIGO: 170  |  MODO LECTURA FÁCIL'
    : 'CÓDIGO: 170  |  CARTILLA PEDAGÓGICA';
  doc.text(cleanText(rightTag), SLIDE_W - 14, 8.2, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_GREEN_MED);
  doc.text(cleanText(kicker), 14, 22);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17.5);
  doc.setTextColor(...C_SLATE_DARK);
  doc.text(cleanText(title), 14, 29.5);

  drawChocoFooterRibbon(doc, slideNumber);
}

function drawCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  fillColor: [number, number, number] = C_WHITE,
  borderColor: [number, number, number] = C_SLATE_BORDER
) {
  doc.setFillColor(...fillColor);
  doc.setDrawColor(...borderColor);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, w, h, 3, 3, 'FD');
}

function drawWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines?: number
): number {
  const lines = doc.splitTextToSize(cleanText(text), maxWidth) as string[];
  const finalLines = maxLines ? lines.slice(0, maxLines) : lines;
  doc.text(finalLines, x, y, { lineHeightFactor: lineHeight / (doc.getFontSize() * 0.3528) });
  return y + finalLines.length * lineHeight;
}

export async function buildCartillaPresentationPdf({
  fichas,
  entidades,
  registros,
  lecturaFacil
}: GeneratePdfParams): Promise<jsPDF> {
  // Preload all extracted PDF illustrations in parallel
  const entries = Object.entries(CARTILLA_IMAGES);
  const loadedList = await Promise.all(
    entries.map(async ([key, url]) => [key, await loadImageForPdf(url)] as const)
  );
  const imgs: Record<string, LoadedImg | null> = Object.fromEntries(loadedList);

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [SLIDE_W, SLIDE_H]
  });

  // =========================================================================
  // SLIDE 1: PORTADA INSTITUCIONAL (Con ilustración original de portada)
  // =========================================================================
  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(0, 0, SLIDE_W, SLIDE_H, 'F');

  doc.setFillColor(4, 78, 59);
  doc.rect(192, 0, SLIDE_W - 192, SLIDE_H, 'F');
  doc.setFillColor(...C_AMBER_DARK);
  doc.rect(190.5, 0, 1.8, SLIDE_H, 'F');

  // Official Alcaldía banner at top-left
  drawCard(doc, 16, 12, 164, 19, C_WHITE, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.bannerAlcaldiaQuibdo, 18, 13.5, 160, 16);

  // Cover Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...C_WHITE);
  drawWrappedText(
    doc,
    'Cartilla Pedagógica de Derechos y Rutas de Atención para Personas con Discapacidad - Quibdó',
    16,
    43,
    164,
    8.5
  );

  // Portada Illustration extracted from page 1 of reference PDF
  drawCard(doc, 16, 74, 164, 74, C_WHITE, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.portadaInclusion, 19, 76, 158, 70);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(209, 250, 229);
  doc.text(
    cleanText('Secretaría de Inclusión y Cohesión Social (Código: 170)  |  Acompañamiento técnico PNUD'),
    16,
    157
  );

  // Right panel: 5 Grupos Poblacionales
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(253, 230, 138);
  doc.text(cleanText('POBLACIONES ATENDIDAS'), 203, 22);

  GRUPOS_SECRETARIA.forEach((grupo, idx) => {
    const gy = 30 + idx * 24.5;
    const isDiscapacidad = grupo.activoEnCartilla;
    doc.setFillColor(isDiscapacidad ? 255 : 6, isDiscapacidad ? 255 : 95, isDiscapacidad ? 255 : 70);
    doc.setDrawColor(isDiscapacidad ? 253 : 52, isDiscapacidad ? 230 : 211, isDiscapacidad ? 138 : 153);
    doc.setLineWidth(0.4);
    doc.roundedRect(203, gy, 80, 20.5, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...(isDiscapacidad ? C_GREEN_DARK : C_WHITE));
    doc.text(cleanText(`${grupo.nombre}${isDiscapacidad ? ' (Cartilla)' : ''}`), 207, gy + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...(isDiscapacidad ? C_SLATE_TEXT : ([209, 250, 229] as [number, number, number])));
    drawWrappedText(doc, grupo.descripcion, 207, gy + 12, 72, 3.2, 2);
  });

  // =========================================================================
  // SLIDE 2: PRESENTACIÓN Y CÓMO USAR ESTA CARTILLA (Página 2 del PDF)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    2,
    'PRESENTACIÓN  |  PÁGINA 2 DE LA CARTILLA',
    'Presentación y cómo usar esta cartilla',
    lecturaFacil
  );

  drawCard(doc, 14, 36, 128, 114, C_WHITE, C_SLATE_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Propósito de la Cartilla'), 20, 46);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Esta cartilla ayuda a las personas con discapacidad, sus familias y cuidadores a conocer sus derechos y a saber a dónde acudir en Quibdó. También orienta a los funcionarios públicos para que atiendan con respeto, sin barreras y con enfoque diferencial.',
    20,
    54,
    116,
    5.4
  );
  drawWrappedText(
    doc,
    'La Alcaldía de Quibdó la elabora desde la Secretaría de Inclusión y Cohesión Social (Código: 170), con el acompañamiento técnico del Programa de las Naciones Unidas para el Desarrollo (PNUD).',
    20,
    84,
    116,
    5.4
  );

  drawCard(doc, 20, 114, 116, 28, C_GREEN_LIGHT, C_GREEN_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Registro de actualizaciones'), 25, 122);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Cada cambio se anota con su fecha, el módulo afectado y el motivo. Ninguna información válida se reemplaza sin dejar constancia.',
    25,
    128.5,
    106,
    4.6
  );

  drawCard(doc, 148, 36, 135, 114, C_WHITE, C_SLATE_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Cómo está organizada?'), 155, 46);

  const puntosOrg = [
    {
      n: '01',
      t: 'Módulos independientes',
      d: 'Tiene 9 módulos independientes estructurados y 19 temas de consulta. Cada uno se puede leer, actualizar o retirar sin cambiar los demás.'
    },
    {
      n: '02',
      t: 'Fichas y tablas actualizables',
      d: 'Los módulos 3, 5 y 8 se presentan en fichas y tablas que la Alcaldía de Quibdó puede actualizar con facilidad.'
    },
    {
      n: '03',
      t: 'Validación institucional transparente',
      d: 'Los datos que aún no han sido confirmados por las dependencias se marcan como PENDIENTE DE VALIDACIÓN INSTITUCIONAL.'
    },
    {
      n: '04',
      t: 'Constancia de cada cambio',
      d: 'Cada actualización de teléfonos, horarios u oferta sectorial queda registrada en la tabla final de trazabilidad.'
    }
  ];

  puntosOrg.forEach((p, idx) => {
    const py = 54 + idx * 23;
    doc.setFillColor(...C_GREEN_LIGHT);
    doc.roundedRect(155, py - 3, 11, 8, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(p.n, 160.5, py + 2.5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(p.t), 170, py + 1.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, p.d, 170, py + 6.5, 108, 4.1, 3);
  });

  // =========================================================================
  // SLIDE 3: ÍNDICE COMPLETO DE LOS 19 MÓDULOS (Página 3 del PDF)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    3,
    'ÍNDICE GENERAL  |  PÁGINA 3 DE LA CARTILLA',
    'Mapa completo de los 19 temas de la Cartilla Pedagógica',
    lecturaFacil
  );

  drawCard(doc, 14, 35, 131, 116, C_WHITE, C_SLATE_BORDER);
  drawCard(doc, 152, 35, 131, 116, C_WHITE, C_SLATE_BORDER);

  INDICE_COMPLETO_19_TEMAS.forEach((tema, idx) => {
    const isLeft = idx < 10;
    const colX = isLeft ? 20 : 158;
    const rowIdx = isLeft ? idx : idx - 10;
    const ty = 44 + rowIdx * 10.6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C_GREEN_DARK);
    const num = tema.numero < 10 ? `0${tema.numero}.` : `${tema.numero}.`;
    doc.text(num, colX, ty);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(tema.titulo), colX + 8.5, ty);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...C_SLATE_MUTED);
    const desc = lecturaFacil ? tema.lecturaFacil : tema.resumen;
    drawWrappedText(doc, desc, colX + 8.5, ty + 3.8, 113, 3.1, 1);
  });

  // =========================================================================
  // SLIDE 4: MÓDULO 1 - DISCAPACIDAD E INCLUSIÓN (Con 2 imágenes de Pág. 4)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    4,
    'MÓDULO 01  |  PÁGINA 4 DE LA CARTILLA',
    'Conozcamos nuestros derechos: Discapacidad e Inclusión',
    lecturaFacil
  );

  const c1 = CONCEPTOS_MODULO_1[0];
  const c2 = CONCEPTOS_MODULO_1[1];

  // Left Card: ¿Qué es la discapacidad? + m1_discapacidad_barrera
  drawCard(doc, 14, 35, 131, 116, C_WHITE, C_SLATE_BORDER);
  drawFittedImage(doc, imgs.m1DiscapacidadBarrera, 97, 39, 44, 44);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText(c1.pregunta), 20, 45);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    lecturaFacil ? c1.lecturaFacil : c1.respuestaCartilla,
    20,
    52,
    74,
    4.2,
    13
  );

  drawCard(doc, 20, 118, 119, 27, C_AMBER_LIGHT, C_AMBER_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(...C_AMBER_DARK);
  doc.text(cleanText('Importante:'), 25, 125);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...C_SLATE_DARK);
  drawWrappedText(doc, c1.notaImportante, 25, 131, 109, 4.1, 3);

  // Right Card: ¿Qué significa inclusión? + m1_inclusion_comunidad
  drawCard(doc, 152, 35, 131, 116, C_WHITE, C_SLATE_BORDER);
  drawFittedImage(doc, imgs.m1InclusionComunidad, 224, 39, 54, 36);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText(c2.pregunta), 158, 45);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    lecturaFacil ? c2.lecturaFacil : c2.respuestaCartilla,
    158,
    52,
    63,
    4.2,
    11
  );

  drawCard(doc, 158, 100, 119, 21, C_GREEN_LIGHT, C_GREEN_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Acciones afirmativas:'), 163, 106.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Medidas que favorecen a las personas con discapacidad para eliminar las desigualdades que viven.',
    163,
    111.5,
    109,
    3.9
  );

  drawCard(doc, 158, 124, 119, 21, C_GREEN_LIGHT, C_GREEN_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.3);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Ajustes razonables:'), 163, 130.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Cambios o adaptaciones en un caso particular para ejercer derechos sin carga desproporcionada.',
    163,
    135.5,
    109,
    3.9
  );

  // =========================================================================
  // SLIDE 5: ENFOQUE DIFERENCIAL Y ACCESIBILIDAD (Con 2 imágenes de Pág. 5)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    5,
    'MÓDULO 01  |  PÁGINA 5 DE LA CARTILLA',
    'Enfoque diferencial, Accesibilidad y los 3 tipos de barreras',
    lecturaFacil
  );

  const c3 = CONCEPTOS_MODULO_1[2];
  // Top-left: Enfoque diferencial + image
  drawCard(doc, 14, 35, 131, 44, C_GREEN_LIGHT, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.m1EnfoqueDiferencial, 104, 38, 38, 38);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Qué es el enfoque diferencial?'), 20, 44);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...C_SLATE_DARK);
  drawWrappedText(doc, lecturaFacil ? c3.lecturaFacil : c3.respuestaCartilla, 20, 50.5, 81, 4.1, 6);

  // Top-right: Accesibilidad + classroom image
  drawCard(doc, 152, 35, 131, 44, C_WHITE, C_SLATE_BORDER);
  drawFittedImage(doc, imgs.m1AccesibilidadAula, 242, 38, 38, 38);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Qué es la accesibilidad?'), 158, 44);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Es la posibilidad real de usar espacios, objetos y servicios, públicos y privados, en igualdad de condiciones eliminando tres tipos de barreras:',
    158,
    50.5,
    81,
    4.1,
    6
  );

  // Bottom 3 barrier cards
  TIPOS_BARRERAS.forEach((b, idx) => {
    const bx = 14 + idx * 91.5;
    drawCard(doc, bx, 83, 86, 68, C_WHITE, C_SLATE_BORDER);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...C_GREEN_MED);
    doc.text(`0${idx + 1}. BARRERA`, bx + 6, 91);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(b.titulo), bx + 6, 97.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? b.lecturaFacil : b.definicionCartilla,
      bx + 6,
      104,
      74,
      4.0,
      5
    );

    doc.setDrawColor(...C_SLATE_BORDER);
    doc.line(bx + 6, 127, bx + 80, 127);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText('Cómo eliminarla:'), bx + 6, 132);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, b.comoEliminarla, bx + 6, 136.5, 74, 3.6, 4);
  });

  // =========================================================================
  // SLIDE 6: NORMATIVIDAD COLOMBIANA, LEY 1996 DE 2019 Y CUIDADORES (Págs. 6-7)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    6,
    'MÓDULO 01  |  PÁGINAS 6 Y 7 DE LA CARTILLA  |  REVISADA 19 NOV 2026',
    'Normatividad colombiana, Ley 1996 de 2019 y reconocimiento a Cuidadores',
    lecturaFacil
  );

  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(14, 34.5, 269, 7.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...C_WHITE);
  doc.text('Norma', 17, 39.5);
  doc.text(cleanText('Qué dicen'), 70, 39.5);
  doc.text('Estado', 214, 39.5);

  NORMATIVIDAD_COLOMBIANA.forEach((n, idx) => {
    const ry = 42 + idx * 10.7;
    if (!n.esVigente) {
      doc.setFillColor(...C_AMBER_LIGHT);
    } else if (idx % 2 === 1) {
      doc.setFillColor(241, 245, 249);
    } else {
      doc.setFillColor(...C_WHITE);
    }
    doc.setDrawColor(...C_SLATE_BORDER);
    doc.rect(14, ry, 269, 10.7, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...(n.esVigente ? C_SLATE_DARK : C_AMBER_DARK));
    drawWrappedText(doc, n.norma, 17, ry + 4.1, 50, 3.4, 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, lecturaFacil ? n.lecturaFacil : n.queDice, 70, ry + 4.1, 140, 3.4, 2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...(n.esVigente ? C_GREEN_DARK : C_AMBER_DARK));
    drawWrappedText(doc, n.estado, 214, ry + 4.1, 66, 3.4, 2);
  });

  // Left bottom card: Ley 1996 de 2019 + infographic (Pág. 7)
  drawCard(doc, 14, 120, 132, 32, C_WHITE, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.m1Ley1996, 17, 122.5, 42, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Ley 1996 de 2019 (Pág. 7):'), 62, 127.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    lecturaFacil ? LEY_1996_DESTACADA.lecturaFacil : LEY_1996_DESTACADA.textoCartilla,
    62,
    132.5,
    81,
    3.6,
    5
  );

  // Right bottom card: Los Cuidadores + illustration (Pág. 7)
  const c4 = CONCEPTOS_MODULO_1[3];
  drawCard(doc, 151, 120, 132, 32, C_GREEN_LIGHT, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.m1Cuidadores, 239, 122.5, 41, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Los Cuidadores (Pág. 7):'), 156, 127.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...C_SLATE_DARK);
  drawWrappedText(
    doc,
    lecturaFacil ? c4.lecturaFacil : c4.respuestaCartilla,
    156,
    132.5,
    80,
    3.6,
    5
  );

  // =========================================================================
  // SLIDE 7: MÓDULO 2 - TIPOS DE DISCAPACIDAD (1/2: 4 imágenes de Pág. 8)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    7,
    'MÓDULO 02  |  PÁGINA 8 DE LA CARTILLA',
    'Reconozcamos los tipos de discapacidad (1 de 2)',
    lecturaFacil
  );

  const m2ImgKeysPart1 = ['m2Fisica', 'm2Visual', 'm2Auditiva', 'm2Intelectual'];
  TIPOS_DISCAPACIDAD.slice(0, 4).forEach((tipo, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const tx = 14 + col * 138;
    const ty = 35 + row * 59;

    drawCard(doc, tx, ty, 131, 55, C_WHITE, C_SLATE_BORDER);
    drawCard(doc, tx + 5, ty + 6, 36, 36, C_WHITE, C_GREEN_BORDER);
    drawFittedImage(doc, imgs[m2ImgKeysPart1[idx]], tx + 6.5, ty + 7.5, 33, 33);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText(`0${idx + 1}. ${tipo.nombre}`), tx + 45, ty + 11.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? tipo.lecturaFacil : tipo.descripcionCartilla,
      tx + 45,
      ty + 17.5,
      81,
      4.0,
      4
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText('Ajuste razonable:'), tx + 45, ty + 35.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, tipo.ajusteRazonableEjemplo, tx + 45, ty + 39.8, 81, 3.6, 3);
  });

  // =========================================================================
  // SLIDE 8: MÓDULO 2 - TIPOS DE DISCAPACIDAD (2/2: 3 imágenes de Pág. 9)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    8,
    'MÓDULO 02  |  PÁGINA 9 DE LA CARTILLA',
    'Reconozcamos los tipos de discapacidad (2 de 2)',
    lecturaFacil
  );

  const m2ImgKeysPart2 = ['m2Psicosocial', 'm2Sordoceguera', 'm2Multiple'];
  TIPOS_DISCAPACIDAD.slice(4, 7).forEach((tipo, idx) => {
    const tx = 14 + idx * 91.5;
    drawCard(doc, tx, 35, 86, 116, C_WHITE, C_SLATE_BORDER);

    drawCard(doc, tx + 6, 40, 74, 38, C_WHITE, C_GREEN_BORDER);
    drawFittedImage(doc, imgs[m2ImgKeysPart2[idx]], tx + 7.5, 41.5, 71, 35);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText(`0${idx + 5}. ${tipo.nombre}`), tx + 6, 86);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? tipo.lecturaFacil : tipo.descripcionCartilla,
      tx + 6,
      92,
      74,
      3.9,
      6
    );

    drawCard(doc, tx + 6, 122, 74, 24, C_GREEN_LIGHT, C_GREEN_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText('Ajuste razonable:'), tx + 9, 127.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...C_SLATE_DARK);
    drawWrappedText(doc, tipo.ajusteRazonableEjemplo, tx + 9, 132, 68, 3.5, 3);
  });

  // =========================================================================
  // SLIDE 9: MÓDULO 3 - ¿A DÓNDE ACUDIR? (1/2: Con imágenes de Pág. 10)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    9,
    'MÓDULO 03  |  PÁGINA 10 DE LA CARTILLA',
    '¿A dónde puedo acudir si mis derechos son vulnerados? (1 de 2)',
    lecturaFacil
  );

  const m3ImgsPart1 = [imgs.m3EpsSalud, imgs.m3Personeria];
  entidades.slice(0, 2).forEach((ent, idx) => {
    const ex = 14 + idx * 138;
    drawCard(doc, ex, 35, 131, 116, C_WHITE, C_SLATE_BORDER);

    drawCard(doc, ex + 96, 40, 29, 29, C_WHITE, C_GREEN_BORDER);
    drawFittedImage(doc, m3ImgsPart1[idx], ex + 97.5, 41.5, 26, 26);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...C_GREEN_MED);
    doc.text(cleanText(`RUTA INSTITUCIONAL 0${idx + 1}  |  QUIBDÓ`), ex + 7, 43.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...C_SLATE_DARK);
    drawWrappedText(doc, ent.nombre, ex + 7, 50.5, 86, 5.2, 2);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C_GREEN_DARK);
    drawWrappedText(doc, lecturaFacil ? ent.lecturaFacil : ent.cuandAcudir, ex + 7, 62, 86, 4.1, 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, ent.descripcionDetallada, ex + 7, 77, 117, 3.9, 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText('Casos que atiende:'), ex + 7, 97);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...C_SLATE_TEXT);
    ent.casosQueAtiende.forEach((c, cIdx) => {
      drawWrappedText(doc, `- ${c}`, ex + 7, 102 + cIdx * 5.8, 117, 3.5, 2);
    });

    drawCard(doc, ex + 7, 129, 117, 18, C_AMBER_LIGHT, C_AMBER_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...C_AMBER_DARK);
    doc.text(cleanText(`Contacto: ${ent.contacto}`), ex + 10, 134.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(`Dirección: ${ent.direccion}`), ex + 10, 139.5);
    doc.text(cleanText(`Horarios: ${ent.horario}`), ex + 10, 144);
  });

  // =========================================================================
  // SLIDE 10: MÓDULO 3 - ¿A DÓNDE ACUDIR? (2/2: Con imágenes de Pág. 11)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    10,
    'MÓDULO 03  |  PÁGINA 11 DE LA CARTILLA',
    '¿A dónde puedo acudir si mis derechos son vulnerados? (2 de 2)',
    lecturaFacil
  );

  const m3ImgsPart2 = [imgs.m3CasaJusticia, imgs.m3SecretariaInclusion];
  entidades.slice(2, 4).forEach((ent, idx) => {
    const ex = 14 + idx * 138;
    drawCard(doc, ex, 35, 131, 116, C_WHITE, C_SLATE_BORDER);

    drawCard(doc, ex + 7, 40, 117, 40, C_WHITE, C_GREEN_BORDER);
    drawFittedImage(doc, m3ImgsPart2[idx], ex + 9, 41.5, 113, 37);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText(ent.nombre), ex + 7, 88);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? ent.lecturaFacil : ent.descripcionDetallada,
      ex + 7,
      94,
      117,
      4.0,
      7
    );

    drawCard(doc, ex + 7, 129, 117, 18, C_AMBER_LIGHT, C_AMBER_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...C_AMBER_DARK);
    doc.text(cleanText(`Contacto: ${ent.contacto}`), ex + 10, 134.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(`Dirección: ${ent.direccion}`), ex + 10, 139.5);
    doc.text(cleanText(`Horarios: ${ent.horario}`), ex + 10, 144);
  });

  // =========================================================================
  // SLIDE 11: MÓDULO 4 - MOVILIDAD Y ESPACIO PÚBLICO (Con imágenes Pág. 12 y 13)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    11,
    'MÓDULO 04  |  PÁGINAS 12 Y 13 DE LA CARTILLA',
    'Movilidad y espacio público en Quibdó',
    lecturaFacil
  );

  drawCard(doc, 14, 34.5, 269, 14, C_GREEN_DARK, C_GREEN_DARK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(253, 230, 138);
  doc.text('MI DERECHO:', 20, 43);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...C_WHITE);
  doc.text(
    cleanText('Moverme por mi ciudad con seguridad: andenes, rampas, transporte y señales que yo pueda usar.'),
    48,
    43
  );

  // Column 1: Image from Page 12 + Sabías que
  drawCard(doc, 14, 52, 86, 99, C_WHITE, C_SLATE_BORDER);
  drawFittedImage(doc, imgs.m4MovilidadCiudad, 18, 55, 78, 44);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Sabías que...?'), 19, 106);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Las personas con discapacidad tienen derecho a movilizarse libremente, acceder al transporte y disfrutar de parques, calles y edificios en igualdad.',
    19,
    111.5,
    76,
    3.9,
    5
  );
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(...C_GREEN_DARK);
  drawWrappedText(
    doc,
    'Ley 361 de 1997 y Ley Estatutaria 1618 de 2013: Garantizan integración social y accesibilidad sin barreras.',
    19,
    137,
    76,
    3.5,
    3
  );

  // Column 2: Derechos + Bus & Crosswalk images from Page 13
  drawCard(doc, 105.5, 52, 86, 99, C_WHITE, C_SLATE_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Cuáles son nuestros derechos?'), 110.5, 60);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...C_SLATE_TEXT);
  DERECHOS_MOVILIDAD.forEach((d, idx) => {
    drawWrappedText(doc, `- ${d}`, 110.5, 66.5 + idx * 8.4, 76, 3.6, 2);
  });
  drawFittedImage(doc, imgs.m4TransporteAccesible, 109.5, 118, 37, 29);
  drawFittedImage(doc, imgs.m4CrucePeatonalBaston, 150, 118, 37, 29);

  // Column 3: Qué hacer como ciudadanos + Community image from Page 13
  drawCard(doc, 197, 52, 86, 99, C_GREEN_LIGHT, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.m4CiudadanosComunidad, 201, 55, 78, 36);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('¿Qué hacer como ciudadanos?'), 202, 97.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.9);
  doc.setTextColor(...C_SLATE_DARK);
  ACCIONES_CIUDADANAS_MOVILIDAD.forEach((a, idx) => {
    drawWrappedText(doc, `- ${a}`, 202, 103.5 + idx * 9.1, 76, 3.7, 2);
  });

  // =========================================================================
  // SLIDE 12: MÓDULO 5 - FICHAS POR SECTOR (1 de 2)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    12,
    'MÓDULO 05  |  PÁGINA 14 DE LA CARTILLA',
    'Fichas por sector en Quibdó (1 de 2: Salud, Educación, Deporte, Cultura)',
    lecturaFacil
  );

  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(14, 36, 269, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_WHITE);
  doc.text('Sector', 17, 41.8);
  doc.text(cleanText('Derecho y lo que debería existir'), 62, 41.8);
  doc.text(cleanText('Qué hay hoy'), 182, 41.8);
  doc.text(cleanText('A dónde acudir'), 233, 41.8);

  fichas.slice(0, 4).forEach((f, idx) => {
    const ry = 45 + idx * 25;
    doc.setFillColor(...(idx % 2 === 0 ? C_WHITE : ([241, 245, 249] as [number, number, number])));
    doc.setDrawColor(...C_SLATE_BORDER);
    doc.rect(14, ry, 269, 25, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C_SLATE_DARK);
    drawWrappedText(doc, f.sector, 17, ry + 7, 42, 4.4, 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir,
      62,
      ry + 7,
      115,
      4.3,
      4
    );

    const pendHoy = f.queHayHoy === '[Completar]';
    doc.setFont('helvetica', pendHoy ? 'normal' : 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...(pendHoy ? C_AMBER_DARK : C_GREEN_DARK));
    drawWrappedText(
      doc,
      pendHoy ? '[Completar] Pendiente de validación' : f.queHayHoy,
      182,
      ry + 7,
      47,
      4.2,
      4
    );

    const pendAcudir = f.aDondeAcudir === '[Completar]';
    doc.setFont('helvetica', pendAcudir ? 'normal' : 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...(pendAcudir ? C_AMBER_DARK : C_GREEN_DARK));
    drawWrappedText(
      doc,
      pendAcudir ? '[Completar] Pendiente de validación' : f.aDondeAcudir,
      233,
      ry + 7,
      47,
      4.2,
      4
    );
  });

  // =========================================================================
  // SLIDE 13: MÓDULO 5 - FICHAS POR SECTOR (2 de 2)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    13,
    'MÓDULO 05  |  PÁGINA 14 DE LA CARTILLA',
    'Fichas por sector en Quibdó (2 de 2: Gastronomía, Movilidad, Empleo - SENA)',
    lecturaFacil
  );

  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(14, 36, 269, 9, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_WHITE);
  doc.text('Sector', 17, 41.8);
  doc.text(cleanText('Derecho y lo que debería existir'), 62, 41.8);
  doc.text(cleanText('Qué hay hoy'), 182, 41.8);
  doc.text(cleanText('A dónde acudir'), 233, 41.8);

  fichas.slice(4, 7).forEach((f, idx) => {
    const ry = 45 + idx * 27;
    const isSena = f.id === 'empleo-emprendimiento';
    doc.setFillColor(...(isSena ? C_GREEN_LIGHT : idx % 2 === 0 ? C_WHITE : ([241, 245, 249] as [number, number, number])));
    doc.setDrawColor(...C_SLATE_BORDER);
    doc.rect(14, ry, 269, 27, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C_SLATE_DARK);
    drawWrappedText(doc, f.sector, 17, ry + 7.5, 42, 4.4, 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      lecturaFacil ? f.lecturaFacil : f.derechoYDeberiaExistir,
      62,
      ry + 7.5,
      115,
      4.3,
      4
    );

    const pendHoy = f.queHayHoy === '[Completar]';
    doc.setFont('helvetica', pendHoy ? 'normal' : 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...(pendHoy ? C_AMBER_DARK : C_GREEN_DARK));
    drawWrappedText(
      doc,
      pendHoy ? '[Completar] Pendiente de validación' : f.queHayHoy,
      182,
      ry + 7.5,
      47,
      4.2,
      4
    );

    const pendAcudir = f.aDondeAcudir === '[Completar]';
    doc.setFont('helvetica', pendAcudir ? 'normal' : 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...(pendAcudir ? C_AMBER_DARK : C_GREEN_DARK));
    drawWrappedText(
      doc,
      pendAcudir ? '[Completar] Pendiente de validación' : f.aDondeAcudir,
      233,
      ry + 7.5,
      47,
      4.2,
      4
    );
  });

  drawCard(doc, 14, 130, 269, 20, C_AMBER_LIGHT, C_AMBER_BORDER);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...C_AMBER_DARK);
  doc.text(cleanText('Nota de Transparencia Institucional:'), 20, 138);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(...C_SLATE_DARK);
  drawWrappedText(
    doc,
    'Los campos marcados como [Completar] corresponden a información que las dependencias de la Alcaldía de Quibdó confirman y actualizan dejando constancia en el Registro de Actualizaciones.',
    75,
    138,
    202,
    4.1,
    2
  );

  // =========================================================================
  // SLIDE 14: CONTENIDO INTEGRAL DE TEMAS COMPLEMENTARIOS (6 AL 19)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    14,
    'GUÍA COMPLEMENTARIA  |  TEMAS 06 AL 19 DEL ÍNDICE',
    'Certificación, Educación Inclusiva (PIAR), Trabajo, Participación y Servidores Públicos',
    lecturaFacil
  );

  const bloquesResumen = [
    {
      titulo: 'Certificación y Rehabilitación (Temas 6 y 7)',
      texto:
        'El Certificado de Discapacidad se rige por la Resolución 1239 de 2022. Es gratuito ante EPS / Secretaría de Salud e incluye valoración multidisciplinaria, inscripción al RLCPD, terapias y ayudas técnicas.'
    },
    {
      titulo: 'Educación Inclusiva y PIAR (Tema 8)',
      texto:
        'Reglamentada por el Decreto 1421 de 2017: matrícula sin discriminación, Plan Individual de Ajustes Razonables (PIAR), intérprete de Lengua de Señas Colombiana (LSC) y material educativo accesible.'
    },
    {
      titulo: 'Violencia, Discriminación y Asesoría Legal (Temas 10 y 14)',
      texto:
        'Ante violencia o discriminación (Ley 762 de 2002), acudir a Casa de Justicia y Personería Municipal. La Ley 1996 de 2019 reconoce la capacidad legal plena y acuerdos de apoyo para adultos con discapacidad.'
    },
    {
      titulo: 'Oportunidades Laborales y Programas (Temas 9 y 11)',
      texto:
        'Formación gratuita con el SENA, vinculación laboral en el sector público (Decreto 2011 de 2017) y programas sociales de la Secretaría de Inclusión para personas con discapacidad y cuidadores.'
    },
    {
      titulo: 'Funcionarios Públicos: Servidores que Incluyen (Tema 16)',
      texto:
        'Atender con respeto, dirigirse directamente a la persona con discapacidad, preguntar qué apoyo requiere, aplicar enfoque diferencial, usar lenguaje sencillo y eliminar cualquier barrera actitudinal o comunicativa.'
    },
    {
      titulo: 'Participación y Corresponsabilidad (Temas 12, 17 y 19)',
      texto:
        'Participación activa en el Comité Municipal de Discapacidad (Ley 1145/2007 y Decreto 2107/2016), respeto ciudadano por rampas y espacios preferenciales, y uso de glosario en lenguaje sencillo.'
    }
  ];

  bloquesResumen.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 14 + col * 138;
    const by = 36 + row * 38;

    drawCard(doc, bx, by, 131, 34, C_WHITE, C_SLATE_BORDER);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...C_GREEN_DARK);
    doc.text(cleanText(b.titulo), bx + 6, by + 7.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(doc, b.texto, bx + 6, by + 13.5, 119, 4.0, 5);
  });

  // =========================================================================
  // SLIDE 15: REGISTRO DE ACTUALIZACIONES Y CIERRE INSTITUCIONAL
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    doc,
    15,
    'TRAZABILIDAD Y CIERRE  |  PÁGINA 2 DE LA CARTILLA',
    'Registro de actualizaciones y créditos institucionales',
    lecturaFacil
  );

  doc.setFillColor(...C_GREEN_DARK);
  doc.rect(14, 36, 269, 8.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...C_WHITE);
  doc.text('Fecha', 17, 41.5);
  doc.text(cleanText('Módulo afectado'), 43, 41.5);
  doc.text('Cambio registrado', 112, 41.5);
  doc.text('Motivo de la actualización', 202, 41.5);

  registros.slice(0, 6).forEach((reg, idx) => {
    const ry = 44.5 + idx * 12;
    doc.setFillColor(...(idx % 2 === 0 ? C_WHITE : ([241, 245, 249] as [number, number, number])));
    doc.setDrawColor(...C_SLATE_BORDER);
    doc.rect(14, ry, 269, 12, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...C_SLATE_DARK);
    doc.text(cleanText(reg.fecha), 17, ry + 5.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...C_GREEN_DARK);
    drawWrappedText(doc, reg.moduloAfectado, 43, ry + 4.8, 66, 3.6, 2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...C_SLATE_TEXT);
    drawWrappedText(
      doc,
      `${reg.campoModificado}: ${reg.valorAnterior} -> ${reg.valorNuevo}`,
      112,
      ry + 4.8,
      86,
      3.6,
      2
    );

    drawWrappedText(doc, reg.motivo, 202, ry + 4.8, 78, 3.6, 2);
  });

  // Closing institutional card with official banner
  drawCard(doc, 14, 122, 269, 29, C_WHITE, C_GREEN_BORDER);
  drawFittedImage(doc, imgs.bannerAlcaldiaQuibdo, 18, 125, 118, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...C_GREEN_DARK);
  doc.text(cleanText('Cartilla Pedagógica de Discapacidad - Quibdó'), 142, 132);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...C_SLATE_TEXT);
  drawWrappedText(
    doc,
    'Alcaldía de Quibdó - Secretaría de Inclusión y Cohesión Social (Código: 170) con el acompañamiento técnico del Programa de las Naciones Unidas para el Desarrollo (PNUD).',
    142,
    138.5,
    136,
    4.2,
    3
  );

  return doc;
}

export async function downloadCartillaPresentationPdf(params: GeneratePdfParams): Promise<void> {
  const doc = await buildCartillaPresentationPdf(params);
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = params.lecturaFacil
    ? 'Cartilla_Discapacidad_Quibdo_Presentacion_LecturaFacil.pdf'
    : 'Cartilla_Discapacidad_Quibdo_Presentacion.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 4000);
}
