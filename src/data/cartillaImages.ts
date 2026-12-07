import bannerAlcaldiaQuibdo from '../assets/cartilla/banner_alcaldia_quibdo.jpg';
import portadaInclusion from '../assets/cartilla/portada_inclusion.jpg';
import m1DiscapacidadBarrera from '../assets/cartilla/m1_discapacidad_barrera.jpg';
import m1InclusionComunidad from '../assets/cartilla/m1_inclusion_comunidad.jpg';
import m1EnfoqueDiferencial from '../assets/cartilla/m1_enfoque_diferencial.jpg';
import m1AccesibilidadAula from '../assets/cartilla/m1_accesibilidad_aula.jpg';
import m1Cuidadores from '../assets/cartilla/m1_cuidadores.jpg';
import m1Ley19962019 from '../assets/cartilla/m1_ley_1996_2019.png';

import m2Fisica from '../assets/cartilla/m2_fisica.jpg';
import m2Visual from '../assets/cartilla/m2_visual.jpg';
import m2Auditiva from '../assets/cartilla/m2_auditiva.jpg';
import m2Intelectual from '../assets/cartilla/m2_intelectual.jpg';
import m2Psicosocial from '../assets/cartilla/m2_psicosocial.jpg';
import m2Sordoceguera from '../assets/cartilla/m2_sordoceguera.jpg';
import m2Multiple from '../assets/cartilla/m2_multiple.jpg';

import m3OrientacionIntro from '../assets/cartilla/m3_orientacion_intro.jpg';
import m3EpsSalud from '../assets/cartilla/m3_eps_salud.png';
import m3Personeria from '../assets/cartilla/m3_personeria.jpg';
import m3CasaJusticia from '../assets/cartilla/m3_casa_justicia.jpg';
import m3SecretariaInclusion from '../assets/cartilla/m3_secretaria_inclusion.jpg';

import m4MovilidadCiudad from '../assets/cartilla/m4_movilidad_ciudad.jpg';
import m4CiudadanosComunidad from '../assets/cartilla/m4_ciudadanos_comunidad.jpg';
import m4TransporteAccesible from '../assets/cartilla/m4_transporte_accesible.jpg';
import m4CrucePeatonalBaston from '../assets/cartilla/m4_cruce_peatonal_baston.jpg';

export const CARTILLA_IMAGES = {
  bannerAlcaldiaQuibdo,
  portadaInclusion,
  m1DiscapacidadBarrera,
  m1InclusionComunidad,
  m1EnfoqueDiferencial,
  m1AccesibilidadAula,
  m1Cuidadores,
  m1Ley1996: m1Ley19962019,
  m2Fisica,
  m2Visual,
  m2Auditiva,
  m2Intelectual,
  m2Psicosocial,
  m2Sordoceguera,
  m2Multiple,
  m3OrientacionIntro,
  m3EpsSalud,
  m3Personeria,
  m3CasaJusticia,
  m3SecretariaInclusion,
  m4MovilidadCiudad,
  m4CiudadanosComunidad,
  m4TransporteAccesible,
  m4CrucePeatonalBaston
} as const;

export const CONCEPTO_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'que-es-discapacidad': {
    src: m1DiscapacidadBarrera,
    alt: 'Ilustración de una persona en silla de ruedas frente a unas escaleras sin rampa, representando las barreras del entorno.'
  },
  'que-es-inclusion': {
    src: m1InclusionComunidad,
    alt: 'Ilustración de personas diversas con y sin discapacidad tomadas de la mano en círculo, representando la inclusión comunitaria.'
  },
  'enfoque-diferencial': {
    src: m1EnfoqueDiferencial,
    alt: 'Cuadrícula ilustrativa de distintas condiciones y apoyos de accesibilidad que muestra el enfoque diferencial.'
  },
  cuidadores: {
    src: m1Cuidadores,
    alt: 'Ilustración de cuidadores, familiares y personas con discapacidad compartiendo juntos como red de apoyo.'
  }
};

export const DISCAPACIDAD_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  fisica: {
    src: m2Fisica,
    alt: 'Ilustración de una mujer en silla de ruedas representando la discapacidad física.'
  },
  visual: {
    src: m2Visual,
    alt: 'Ilustración de una persona con gafas oscuras, bastón blanco y perro guía representando la discapacidad visual.'
  },
  auditiva: {
    src: m2Auditiva,
    alt: 'Ilustración de dos personas comunicándose en Lengua de Señas representando la discapacidad auditiva.'
  },
  intelectual: {
    src: m2Intelectual,
    alt: 'Ilustración de estudiantes participando en un aula inclusiva representando la discapacidad intelectual.'
  },
  psicosocial: {
    src: m2Psicosocial,
    alt: 'Ilustración de un espacio comunitario tranquilo y de apoyo para la discapacidad psicosocial.'
  },
  sordoceguera: {
    src: m2Sordoceguera,
    alt: 'Ilustración de acompañamiento y comunicación táctil para personas con sordoceguera.'
  },
  multiple: {
    src: m2Multiple,
    alt: 'Ilustración de personas con diferentes apoyos interactuando en comunidad, representando la discapacidad múltiple.'
  }
};

export const ENTIDAD_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'eps-salud': {
    src: m3EpsSalud,
    alt: 'Ilustración institucional de centro médico y hospital para EPS o Secretaría de Salud.'
  },
  personeria: {
    src: m3Personeria,
    alt: 'Ilustración institucional de edificio de atención ciudadana para la Personería Municipal.'
  },
  'casa-justicia': {
    src: m3CasaJusticia,
    alt: 'Infografía oficial ¿Qué es una Casa de Justicia? de la Alcaldía de Quibdó.'
  },
  'secretaria-inclusion': {
    src: m3SecretariaInclusion,
    alt: 'Ilustración del punto de información accesible de la Secretaría de Inclusión y Cohesión Social de Quibdó.'
  }
};
