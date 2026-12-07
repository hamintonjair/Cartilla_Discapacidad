export interface NormativaItem {
  id: string;
  norma: string;
  queDice: string;
  lecturaFacil: string;
  estado: string;
  esVigente: boolean;
  alertaNoUsar?: string;
}

export interface TipoDiscapacidad {
  id: string;
  nombre: string;
  descripcionCartilla: string;
  lecturaFacil: string;
  ejemplosApoyo: string[];
  barreraFrecuente: string;
  ajusteRazonableEjemplo: string;
  iconoTipo: 'fisica' | 'visual' | 'auditiva' | 'intelectual' | 'psicosocial' | 'sordoceguera' | 'multiple';
}

export interface EntidadRuta {
  id: string;
  nombre: string;
  cuandAcudir: string;
  lecturaFacil: string;
  descripcionDetallada: string;
  dependencia?: string;
  contacto: string;
  direccion: string;
  horario: string;
  estadoValidacion: 'Confirmado' | 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL';
  casosQueAtiende: string[];
}

export interface FichaSector {
  id: string;
  sector: string;
  derechoYDeberiaExistir: string;
  lecturaFacil: string;
  queHayHoy: string;
  aDondeAcudir: string;
  validado: boolean;
}

export interface RegistroActualizacion {
  id: string;
  fecha: string;
  moduloAfectado: string;
  campoModificado: string;
  valorAnterior: string;
  valorNuevo: string;
  motivo: string;
}

export interface CasoDidactico {
  id: string;
  titulo: string;
  contextoQuibdo: string;
  situacion: string;
  lecturaFacil: string;
  tipoBarreraCorrecta: 'Física' | 'Comunicativa' | 'Actitudinal';
  explicacionBarrera: string;
  normaRelacionada: string;
  opcionesAjuste: {
    id: string;
    texto: string;
    esCorrecta: boolean;
    retroalimentacion: string;
  }[];
}

export interface TemaComplementario {
  numero: number;
  titulo: string;
  resumen: string;
  lecturaFacil: string;
  puntosClave: string[];
}

export const GRUPOS_SECRETARIA = [
  {
    id: 'discapacidad',
    nombre: 'Discapacidad',
    activoEnCartilla: true,
    descripcion: 'Derechos, tipos de discapacidad, accesibilidad y rutas de atención integral en Quibdó.'
  },
  {
    id: 'infancia',
    nombre: 'Infancia y Adolescencia',
    activoEnCartilla: false,
    descripcion: 'Protección integral, educación inclusiva (PIAR) y desarrollo temprano sin barreras.'
  },
  {
    id: 'adulto-mayor',
    nombre: 'Adulto Mayor',
    activoEnCartilla: false,
    descripcion: 'Atención prioritaria, envejecimiento digno, salud, cuidado y movilidad segura.'
  },
  {
    id: 'mujeres',
    nombre: 'Mujeres',
    activoEnCartilla: false,
    descripcion: 'Equidad, prevención de violencias, autonomía económica y reconocimiento a mujeres cuidadoras.'
  },
  {
    id: 'lgbtiq',
    nombre: 'Población LGBTIQ+',
    activoEnCartilla: false,
    descripcion: 'Enfoque diferencial, trato digno, igualdad de derechos y espacios libres de discriminación.'
  }
];

export const CONCEPTOS_MODULO_1 = [
  {
    id: 'que-es-discapacidad',
    pregunta: '¿Qué es la discapacidad?',
    respuestaCartilla:
      'Según la ley colombiana, una persona con discapacidad tiene una condición física, mental, intelectual o sensorial que dura mucho tiempo. Esa condición, junto con las barreras que encuentra en su entorno, puede impedirle participar en la sociedad en igualdad de condiciones con los demás. Es decir, la discapacidad no está solo en la persona: también está en las barreras que la sociedad no ha quitado.',
    notaImportante:
      'Importante: una rampa que falta, un trámite que no se explica con claridad o un trato irrespetuoso también son barreras.',
    lecturaFacil:
      'La discapacidad ocurre cuando una persona con una condición física, sensorial, intelectual o mental se enfrenta a obstáculos en su ciudad. El problema no es la persona: el problema son las barreras como escaleras sin rampa, trámites confusos o malos tratos.'
  },
  {
    id: 'que-es-inclusion',
    pregunta: '¿Qué significa inclusión?',
    respuestaCartilla:
      'Inclusión es lograr que las personas con discapacidad participen en la vida de la comunidad con las mismas oportunidades que las demás: estudiar, trabajar, recibir atención en salud, opinar y decidir. Para lograrlo, las entidades deben tomar medidas concretas, como las acciones afirmativas y los ajustes razonables.',
    notaImportante:
      'Acciones afirmativas: medidas que favorecen a las personas con discapacidad para eliminar las desigualdades que viven. Ajustes razonables: cambios o adaptaciones en un caso particular para que una persona pueda ejercer sus derechos, siempre que no impliquen una carga desproporcionada.',
    lecturaFacil:
      'Incluir es asegurar que todas las personas puedan estudiar, trabajar, ir al médico y tomar sus propias decisiones. Para esto se hacen adaptaciones prácticas llamadas ajustes razonables.'
  },
  {
    id: 'enfoque-diferencial',
    pregunta: '¿Qué es el enfoque diferencial?',
    respuestaCartilla:
      'Significa reconocer que cada persona o grupo tiene necesidades distintas y atenderlas según esas necesidades. Una persona sorda y una persona con movilidad reducida no necesitan lo mismo para hacer el mismo trámite.',
    notaImportante:
      'Atender con igualdad no es dar a todos exactamente el mismo formato rígido, sino brindar el apoyo que cada persona requiere.',
    lecturaFacil:
      'Cada persona necesita apoyos diferentes. Por ejemplo: para hacer un trámite, una persona en silla de ruedas necesita una rampa y una mesa a su altura, mientras que una persona sorda necesita intérprete de Lengua de Señas.'
  },
  {
    id: 'cuidadores',
    pregunta: 'Los Cuidadores: derechos y reconocimiento',
    respuestaCartilla:
      'Los cuidadores son familiares o personas de apoyo que dedican su tiempo a otra persona. También tienen derecho a información, descanso y orientación, y esta cartilla les habla directamente.',
    notaImportante:
      'Cuidar a quien cuida es fundamental: las rutas de salud, cultura, turismo y apoyo psicosocial de Quibdó deben contemplar también a las personas cuidadoras.',
    lecturaFacil:
      'Si cuidas o apoyas a un familiar con discapacidad, tú también tienes derechos: derecho a recibir orientación clara, a descansar y a participar en programas de apoyo.'
  }
];

export const TIPOS_BARRERAS = [
  {
    id: 'actitudinales',
    titulo: 'Barreras Actitudinales',
    definicionCartilla:
      'Conductas, palabras o prejuicios que impiden o dificultan el acceso, como la lástima, la burla o suponer que la persona no puede decidir.',
    lecturaFacil:
      'Son los malos tratos o prejuicios. Por ejemplo: hablarle solo al acompañante e ignorar a la persona con discapacidad, sentir lástima o creer que no puede tomar decisiones.',
    comoEliminarla:
      'Dirigirse directamente a la persona con respeto, reconocer su autonomía y capacidad legal (Ley 1996 de 2019), y evitar expresiones de burla o compasión.'
  },
  {
    id: 'comunicativas',
    titulo: 'Barreras Comunicativas',
    definicionCartilla:
      'Obstáculos en la información o en la forma de comunicarse, como no contar con intérprete de Lengua de Señas o con documentos en lenguaje sencillo.',
    lecturaFacil:
      'Ocurren cuando la información no se entiende o no se puede ver ni escuchar. Por ejemplo: carteles con letra muy pequeña, falta de Lengua de Señas o textos llenos de palabras complicadas.',
    comoEliminarla:
      'Usar documentos en lenguaje sencillo y lectura fácil, disponer de interpretación en Lengua de Señas Colombiana (LSC), audio, braille y señalización clara.'
  },
  {
    id: 'fisicas',
    titulo: 'Barreras Físicas',
    definicionCartilla:
      'Obstáculos en los espacios, como escaleras sin rampa o puertas estrechas.',
    lecturaFacil:
      'Son obstáculos en las calles o edificios. Por ejemplo: escalones altos sin rampa, baños o puertas muy angostas donde no cabe una silla de ruedas, o carros parqueados sobre el andén.',
    comoEliminarla:
      'Construir rampas seguras, mantener andenes continuos y despejados, instalar pasamanos, puertas amplias y transporte accesible.'
  }
];

export const NORMATIVIDAD_COLOMBIANA: NormativaItem[] = [
  {
    id: 'ley-361-1997',
    norma: 'Ley 361 de 1997',
    queDice: 'Establece mecanismos de integración social de las personas con discapacidad.',
    lecturaFacil: 'Crea medidas y garantías en Colombia para que las personas con discapacidad puedan integrarse a la educación, el trabajo y la ciudad sin barreras.',
    estado: 'Vigente',
    esVigente: true
  },
  {
    id: 'ley-762-2002',
    norma: 'Ley 762 de 2002',
    queDice: 'Aprueba la Convención Interamericana para la Eliminación de Todas las Formas de Discriminación contra las Personas con Discapacidad.',
    lecturaFacil: 'Prohíbe cualquier trato desigual o discriminación contra las personas con discapacidad en todo el país.',
    estado: 'Vigente',
    esVigente: true
  },
  {
    id: 'ley-1145-2007',
    norma: 'Ley 1145 de 2007',
    queDice: 'Organiza el Sistema Nacional de Discapacidad (SND) y establece mecanismos de coordinación entre las entidades públicas y las organizaciones de personas con discapacidad.',
    lecturaFacil: 'Crea los comités municipales y departamentales donde las personas con discapacidad participan en las decisiones de su municipio.',
    estado: 'Vigente. El Decreto 2107 de 2016 cambió el organismo rector.',
    esVigente: true
  },
  {
    id: 'ley-1618-2013',
    norma: 'Ley Estatutaria 1618 de 2013',
    queDice: 'Incorpora al ordenamiento jurídico colombiano la Convención de las Naciones Unidas sobre los Derechos de las Personas con Discapacidad.',
    lecturaFacil: 'Obliga a las entidades públicas y privadas a eliminar barreras y hacer adaptaciones (ajustes razonables) en salud, educación, trabajo y transporte.',
    estado: 'Vigente',
    esVigente: true
  },
  {
    id: 'ley-1752-2015',
    norma: 'Ley 1752 de 2015',
    queDice: 'Modifica la legislación penal para sancionar actos de discriminación por motivos de discapacidad.',
    lecturaFacil: 'Según la revisión normativa de esta cartilla, esta referencia aparece marcada como derogada / no usar.',
    estado: 'Derogada por la Resolución 1239 de 2022. No usar en la cartilla.',
    esVigente: false,
    alertaNoUsar: 'Atención funcionarios y ciudadanos: en la tabla normativa revisada el 19 de noviembre de 2026, esta entrada figura como "Derogada por la Resolución 1239 de 2022. No usar en la cartilla."'
  },
  {
    id: 'decreto-1421-2017',
    norma: 'Decreto 1421 de 2017',
    queDice: 'Reglamenta la atención educativa a la población con discapacidad en el marco de la educación inclusiva.',
    lecturaFacil: 'Garantiza que todos los niños, niñas y jóvenes con discapacidad puedan estudiar en el colegio con apoyos y un plan individual (PIAR).',
    estado: 'Vigente',
    esVigente: true
  },
  {
    id: 'decreto-2011-2017',
    norma: 'Decreto 2011 de 2017',
    queDice: 'Establece disposiciones para garantizar la vinculación laboral de personas con discapacidad en el sector público.',
    lecturaFacil: 'Promueve que las entidades públicas contraten personas con discapacidad en empleos dignos y con igualdad de oportunidades.',
    estado: 'Vigente según la búsqueda. Verificar.',
    esVigente: true
  }
];

export const LEY_1996_DESTACADA = {
  titulo: 'Ley 1996 de 2019',
  subtitulo: 'Autonomía y capacidad legal plena · Página 7 de la Cartilla',
  textoCartilla:
    'Ley 1996 de 2019: reconoce la capacidad legal plena de las personas adultas con discapacidad y regula los apoyos para el ejercicio de sus derechos y la toma de decisiones.',
  lecturaFacil:
    'Toda persona adulta con discapacidad tiene derecho a decidir por sí misma, firmar documentos, trabajar y manejar su dinero con los apoyos que elija, sin interdicción.',
  objetivosInfografia: [
    'Garantizar el ejercicio pleno de sus derechos.',
    'Eliminar barreras de discriminación.',
    'Promover una sociedad más inclusiva.'
  ],
  lema: 'La discapacidad no limita tus derechos, ¡tus derechos te incluyen!'
};

export const TIPOS_DISCAPACIDAD: TipoDiscapacidad[] = [
  {
    id: 'fisica',
    nombre: 'Discapacidad física',
    descripcionCartilla:
      'Personas que presentan dificultades relacionadas con el movimiento, la movilidad o el funcionamiento físico.',
    lecturaFacil:
      'Personas que tienen dificultad para caminar, mover sus brazos o piernas, o mantener el equilibrio. Muchas veces usan silla de ruedas, bastón, muletas o caminador.',
    ejemplosApoyo: [
      'Rampas con inclinación segura y pasamanos firme',
      'Puertas, pasillos y baños amplios',
      'Ventanillas y mesas de atención a altura accesible'
    ],
    barreraFrecuente: 'Escaleras sin rampa, andenes rotos o vehículos estacionados bloqueando el paso peatonal.',
    ajusteRazonableEjemplo: 'Trasladar la atención al primer piso del edificio o instalar una rampa segura y despejada.',
    iconoTipo: 'fisica'
  },
  {
    id: 'visual',
    nombre: 'Discapacidad visual',
    descripcionCartilla:
      'Personas con ceguera o baja visión.',
    lecturaFacil:
      'Personas que no ven nada (ceguera) o que ven con dificultad aun usando gafas (baja visión). Pueden guiarse con bastón blanco, perro guía o lectores de pantalla.',
    ejemplosApoyo: [
      'Lectura en voz alta de documentos y pantallas (audio)',
      'Textos con letra grande y alto contraste para baja visión',
      'Franjas guía táctiles en el piso y señalización en Braille'
    ],
    barreraFrecuente: 'Entregar formularios impresos en letra pequeña sin leerlos ni ofrecer formato digital o audio.',
    ajusteRazonableEjemplo: 'Leer el documento en voz alta, guiar con respeto indicando obstáculos y entregar copia digital accesible.',
    iconoTipo: 'visual'
  },
  {
    id: 'auditiva',
    nombre: 'Discapacidad auditiva',
    descripcionCartilla:
      'Personas con sordera o hipoacusia.',
    lecturaFacil:
      'Personas que no escuchan (sordera) o que escuchan poco (hipoacusia). Muchas personas sordas se comunican en Lengua de Señas Colombiana (LSC).',
    ejemplosApoyo: [
      'Intérprete de Lengua de Señas Colombiana (LSC) presencial o virtual',
      'Avisos visuales, pantallas de turnos y subtítulos en videos',
      'Hablar de frente vocalizando con claridad sin taparse la boca'
    ],
    barreraFrecuente: 'Llamar el turno únicamente por altavoz o exigir trámites solo por llamada telefónica de voz.',
    ajusteRazonableEjemplo: 'Habilitar canales escritos o en Lengua de Señas y mostrar el llamado de turnos en pantalla visual.',
    iconoTipo: 'auditiva'
  },
  {
    id: 'intelectual',
    nombre: 'Discapacidad intelectual',
    descripcionCartilla:
      'Personas que pueden presentar dificultades en el funcionamiento intelectual y en habilidades adaptativas.',
    lecturaFacil:
      'Personas que aprenden y comprenden a su propio ritmo y pueden necesitar explicaciones más claras y sencillas para hacer trámites o actividades diarias.',
    ejemplosApoyo: [
      'Documentos y guías en Lectura Fácil y lenguaje sencillo',
      'Uso de pictogramas, ejemplos concretos y explicaciones paso a paso',
      'Brindar el tiempo necesario sin presionar durante la atención'
    ],
    barreraFrecuente: 'Explicar un trámite con palabras técnicas o jurídicas complejas y apresurar a la persona.',
    ajusteRazonableEjemplo: 'Explicar paso a paso con palabras sencillas, verificar que la información fue clara y permitir persona de apoyo si lo solicita.',
    iconoTipo: 'intelectual'
  },
  {
    id: 'psicosocial',
    nombre: 'Discapacidad psicosocial',
    descripcionCartilla:
      'Personas que experimentan barreras relacionadas con condiciones de salud mental y su interacción con el entorno.',
    lecturaFacil:
      'Personas con condiciones de salud mental que pueden enfrentar barreras para relacionarse o participar cuando hay prejuicios, estrés extremo o falta de empatía en el entorno.',
    ejemplosApoyo: [
      'Entornos tranquilos, trato empático y libre de estigmas o prejuicios',
      'Instrucciones claras y predecibles en los trámites y servicios',
      'Flexibilidad en horarios o pausas en entornos laborales y educativos'
    ],
    barreraFrecuente: 'Prejuicios, descalificación de sus opiniones o ambientes hostiles y ruidosos en la atención.',
    ajusteRazonableEjemplo: 'Atender en un espacio tranquilo, con respeto, escucha activa y sin juicios sobre su condición de salud mental.',
    iconoTipo: 'psicosocial'
  },
  {
    id: 'sordoceguera',
    nombre: 'Sordoceguera',
    descripcionCartilla:
      'Personas con una combinación de discapacidad visual y auditiva que requiere formas particulares de comunicación y orientación.',
    lecturaFacil:
      'Es una discapacidad única en la que una persona tiene al mismo tiempo dificultades para ver y para escuchar. Utiliza formas de comunicación táctil y guías intérpretes.',
    ejemplosApoyo: [
      'Acompañamiento de guía-intérprete especializado',
      'Lengua de señas táctil (manos sobre manos) o escritura en la palma',
      'Identificarse con un toque suave en el hombro antes de iniciar la comunicación'
    ],
    barreraFrecuente: 'Falta de guía-intérprete o tomar del brazo bruscamente a la persona sin avisarle primero.',
    ajusteRazonableEjemplo: 'Garantizar guía-intérprete o comunicación táctil acordada con la persona y su red de apoyo.',
    iconoTipo: 'sordoceguera'
  },
  {
    id: 'multiple',
    nombre: 'Discapacidad múltiple',
    descripcionCartilla:
      'La discapacidad múltiple se presenta cuando una persona tiene dos o más deficiencias asociadas, que pueden generar necesidades particulares de apoyo y barreras para realizar actividades cotidianas y participar plenamente en la sociedad.',
    lecturaFacil:
      'Cuando una persona tiene dos o más tipos de discapacidad al mismo tiempo (por ejemplo, discapacidad física e intelectual) y requiere apoyos combinados.',
    ejemplosApoyo: [
      'Ajustes razonables integrados (físicos, comunicativos y pedagógicos)',
      'Coordinación entre salud, educación y programas de apoyo al cuidador',
      'Atención domiciliaria o prioritaria sin filas cuando el desplazamiento es complejo'
    ],
    barreraFrecuente: 'Exigir múltiples traslados presenciales innecesarios a diferentes oficinas para un solo trámite.',
    ajusteRazonableEjemplo: 'Simplificar y unificar trámites en una sola ventanilla accesible o brindar orientación integral a la familia y cuidador.',
    iconoTipo: 'multiple'
  }
];

export const ENTIDADES_RUTA_MODULO_3: EntidadRuta[] = [
  {
    id: 'eps-salud',
    nombre: 'EPS o Secretaría de Salud Municipal',
    cuandAcudir:
      'Cuando existan dificultades para acceder a servicios de salud, tratamientos, medicamentos, terapias o atención médica.',
    lecturaFacil:
      'Acude aquí si necesitas tu Certificado de Discapacidad (Resolución 1239 de 2022), o si tu EPS demora citas médicas, terapias de rehabilitación, sillas de ruedas o medicamentos.',
    descripcionDetallada:
      'La Secretaría de Salud de Quibdó autoriza y orienta el proceso de Certificación de Discapacidad e inscripción en el Registro de Localización y Caracterización de Personas con Discapacidad (RLCPD), y vigila que las EPS e IPS presten atención integral sin barreras.',
    dependencia: 'Secretaría de Salud Municipal / Tu EPS asignada',
    contacto: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    direccion: 'Alcaldía de Quibdó - Secretaría de Salud (Validar sede actual)',
    horario: 'Lunes a viernes (Horario institucional por confirmar)',
    estadoValidacion: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    casosQueAtiende: [
      'Solicitud del Certificado de Discapacidad (Resolución 1239 de 2022)',
      'Negación o demora en citas médicas, terapias o rehabilitación integral',
      'Entrega de ayudas técnicas (sillas de ruedas, bastones, audífonos)',
      'Barreras de atención en hospitales, clínicas o IPS'
    ]
  },
  {
    id: 'personeria',
    nombre: 'Personería Municipal de Quibdó',
    cuandAcudir:
      'Para recibir orientación y acompañamiento en la defensa de tus derechos.',
    lecturaFacil:
      'Si una entidad no respeta tus derechos o no responde tus solicitudes, la Personería te ayuda gratis a redactar un Derecho de Petición o una Acción de Tutela.',
    descripcionDetallada:
      'Como Ministerio Público en el municipio, defiende los derechos humanos y fundamentales de las personas con discapacidad y sus cuidadores, vigila la conducta de los servidores públicos y brinda asistencia gratuita para activar mecanismos constitucionales de protección.',
    dependencia: 'Personería Municipal de Quibdó',
    contacto: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    direccion: 'Quibdó, Chocó (Pendiente de validación institucional)',
    horario: 'Lunes a viernes (Horario institucional por confirmar)',
    estadoValidacion: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    casosQueAtiende: [
      'Elaboración gratuita de Derechos de Petición y Acciones de Tutela',
      'Quejas por trato discriminatorio o barreras en entidades públicas',
      'Defensa del derecho a la salud, educación inclusiva o mínimo vital',
      'Acompañamiento ante incumplimiento de fallos judiciales'
    ]
  },
  {
    id: 'casa-justicia',
    nombre: 'Casa de Justicia o Consultorios Jurídicos',
    cuandAcudir:
      'Para buscar orientación sobre mecanismos de protección de derechos y asesoría jurídica.',
    lecturaFacil:
      'Es un centro gratuito donde varias entidades te orientan para resolver conflictos familiares, pedir asesoría legal o formalizar acuerdos de apoyo (Ley 1996 de 2019).',
    descripcionDetallada:
      'Es un centro interinstitucional de información, referencia, orientación y prestación de servicios para la solución de conflictos, donde se centraliza la oferta de justicia formal y no formal a través de una atención integral, oportuna y gratuita mediante la intervención coordinada de las diferentes entidades del orden nacional y local.',
    dependencia: 'Casa de Justicia de Quibdó / Consultorios Jurídicos Universitarios',
    contacto: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    direccion: 'Quibdó, Chocó (Pendiente de validación institucional)',
    horario: 'Lunes a viernes (Horario institucional por confirmar)',
    estadoValidacion: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    casosQueAtiende: [
      'Orientación sobre mecanismos de protección de derechos y asesoría jurídica gratuita',
      'Solución pacífica de conflictos familiares o comunitarios y conciliación',
      'Orientación sobre acuerdos de apoyo para toma de decisiones (Ley 1996 de 2019)',
      'Ruta de atención ante casos de violencia intrafamiliar o discriminación'
    ]
  },
  {
    id: 'secretaria-inclusion',
    nombre: 'Secretaría de Inclusión y Cohesión Social',
    cuandAcudir:
      'Para solicitar orientación sobre programas, servicios y oferta institucional dirigida a personas con discapacidad y ajustes razonables.',
    lecturaFacil:
      'Es la oficina de la Alcaldía de Quibdó que lidera los programas sociales para personas con discapacidad, familias y cuidadores, y el Comité Municipal de Discapacidad.',
    descripcionDetallada:
      'Dependencia de la Alcaldía de Quibdó (Código: 170) encargada de coordinar la política pública de discapacidad, articular la oferta social municipal, promover la participación ciudadana en el Comité Municipal de Discapacidad y orientar sobre ajustes razonables.',
    dependencia: 'Secretaría de Inclusión y Cohesión Social (Código: 170)',
    contacto: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    direccion: 'Palacio Municipal - Alcaldía de Quibdó (Pendiente de validación)',
    horario: 'Lunes a viernes (Horario institucional por confirmar)',
    estadoValidacion: 'PENDIENTE DE VALIDACIÓN INSTITUCIONAL',
    casosQueAtiende: [
      'Información e inscripción en programas sociales del municipio de Quibdó',
      'Orientación a personas con discapacidad, familias y cuidadores',
      'Participación en el Comité Municipal de Discapacidad',
      'Articulación institucional para eliminación de barreras y ajustes razonables'
    ]
  }
];

export const FICHAS_POR_SECTOR_INICIALES: FichaSector[] = [
  {
    id: 'salud',
    sector: 'Salud',
    derechoYDeberiaExistir:
      'Certificado de discapacidad, inscripción en el registro, rehabilitación integral, ayudas técnicas y atención con ajustes razonables en toda IPS.',
    lecturaFacil:
      'Derecho a obtener el certificado oficial de discapacidad, recibir terapias, medicamentos, ayudas técnicas y atención médica respetuosa.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'educacion',
    sector: 'Educación',
    derechoYDeberiaExistir:
      'Matrícula sin discriminación, plan individual de ajustes razonables (PIAR), intérprete de lengua de señas y material accesible.',
    lecturaFacil:
      'Ningún colegio puede negar el cupo por discapacidad. El colegio debe hacer un plan de apoyos (PIAR) para cada estudiante.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'deporte-recreacion',
    sector: 'Deporte y recreación',
    derechoYDeberiaExistir:
      'Escenarios accesibles, programas adaptados, apoyo al deporte paralímpico y recreación inclusiva para todas las edades.',
    lecturaFacil:
      'Canchas, parques y actividades deportivas adaptadas donde puedan participar niños, jóvenes y adultos con discapacidad.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'cultura-turismo',
    sector: 'Cultura y turismo accesible',
    derechoYDeberiaExistir:
      'Espacios, rutas y eventos accesibles; información en formatos alternativos; oferta turística pensada también para cuidadores.',
    lecturaFacil:
      'Eventos culturales, bibliotecas y sitios turísticos de Quibdó sin barreras físicas ni comunicativas, incluyendo espacios para cuidadores.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'gastronomia',
    sector: 'Gastronomía',
    derechoYDeberiaExistir:
      'Restaurantes con acceso físico, menús en braille, pictogramas o lectura fácil, personal capacitado y emprendimientos gastronómicos liderados por personas con discapacidad.',
    lecturaFacil:
      'Restaurantes con entrada sin escalones, cartas fáciles de leer o en braille, y apoyo a negocios de comida de personas con discapacidad.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'movilidad-espacio',
    sector: 'Movilidad y espacio público',
    derechoYDeberiaExistir:
      'Rampas, andenes continuos, semáforos sonoros, transporte accesible y parqueaderos preferenciales.',
    lecturaFacil:
      'Calles, andenes con rampas, semáforos con sonido y transporte público seguro para movernos por Quibdó.',
    queHayHoy: '[Completar]',
    aDondeAcudir: '[Completar]',
    validado: false
  },
  {
    id: 'empleo-emprendimiento',
    sector: 'Empleo y emprendimiento',
    derechoYDeberiaExistir:
      'Formación para el trabajo, incentivos a empresas que contratan, estabilidad laboral reforzada y apoyo a emprendimientos.',
    lecturaFacil:
      'Cursos gratuitos para aprender un oficio, apoyo para conseguir empleo digno o crear tu propio negocio en Quibdó.',
    queHayHoy: 'SENA',
    aDondeAcudir: 'SENA',
    validado: true
  }
];

export const DERECHOS_MOVILIDAD = [
  'Desplazarnos libremente y con seguridad.',
  'Acceder a espacios públicos en igualdad de condiciones.',
  'Contar con infraestructura accesible.',
  'Utilizar medios de transporte con condiciones de accesibilidad.',
  'Recibir información y señalización en formatos accesibles.',
  'Participar en la planificación y transformación de nuestros entornos.'
];

export const ACCIONES_CIUDADANAS_MOVILIDAD = [
  'Identificar y reportar barreras físicas que dificulten la movilidad.',
  'Respetar los espacios destinados a personas con discapacidad.',
  'Evitar estacionar vehículos u objetos sobre rampas y pasos peatonales.',
  'Promover espacios públicos accesibles e incluyentes.',
  'Participar en iniciativas comunitarias para mejorar la movilidad.'
];

export const CASOS_DIDACTICOS: CasoDidactico[] = [
  {
    id: 'caso-1',
    titulo: 'Trámite en una oficina pública sin intérprete ni formato claro',
    contextoQuibdo: 'Oficina de atención ciudadana en Quibdó',
    situacion:
      'Mariana es una joven sorda usuaria de Lengua de Señas Colombiana. Acude a realizar una consulta sobre un programa municipal, pero en la ventanilla solo la llaman por altavoz y le entregan un folleto con vocabulario técnico sin apoyo visual ni intérprete.',
    lecturaFacil:
      'Mariana es sorda. En la oficina la llaman por parlante y no hay intérprete de Lengua de Señas ni explicaciones claras.',
    tipoBarreraCorrecta: 'Comunicativa',
    explicacionBarrera:
      'Es una barrera comunicativa porque existen obstáculos en la forma de transmitir la información (llamado solo por voz y ausencia de Lengua de Señas o lenguaje sencillo).',
    normaRelacionada: 'Ley Estatutaria 1618 de 2013 y Ley 762 de 2002 (Accesibilidad comunicativa, no discriminación y enfoque diferencial).',
    opcionesAjuste: [
      {
        id: 'op-1a',
        texto: 'Pedirle que regrese otro día únicamente si trae a un familiar que hable por ella.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Negar la atención o desconocer su autonomía vulnera su derecho a la igualdad y al enfoque diferencial.'
      },
      {
        id: 'op-1b',
        texto: 'Disponer de interpretación en Lengua de Señas (presencial o virtual), aviso visual de turno y guía en lenguaje sencillo.',
        esCorrecta: true,
        retroalimentacion: '¡Correcto! Ese es un ajuste razonable y de accesibilidad comunicativa con enfoque diferencial.'
      },
      {
        id: 'op-1c',
        texto: 'Hablarle mucho más fuerte desde detrás del vidrio de la ventanilla.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Gritar no resuelve una barrera comunicativa para una persona sorda.'
      }
    ]
  },
  {
    id: 'caso-2',
    titulo: 'Ignorar la decisión de una persona adulta con discapacidad',
    contextoQuibdo: 'Entidad bancaria o notarial en Quibdó',
    situacion:
      'Carlos tiene 28 años y tiene discapacidad intelectual. Va acompañado de su hermana para abrir una cuenta de ahorros. El funcionario ignora a Carlos, no lo mira y le dice a la hermana: "Usted firme y decida por él, porque él no puede decidir solo".',
    lecturaFacil:
      'Carlos tiene 28 años y discapacidad intelectual. El funcionario lo ignora y cree que Carlos no puede tomar sus propias decisiones.',
    tipoBarreraCorrecta: 'Actitudinal',
    explicacionBarrera:
      'Es una barrera actitudinal basada en el prejuicio de suponer que una persona con discapacidad no puede decidir por sí misma.',
    normaRelacionada: 'Ley 1996 de 2019 (Reconoce la capacidad legal plena de todas las personas con discapacidad mayores de edad).',
    opcionesAjuste: [
      {
        id: 'op-2a',
        texto: 'Dirigirse directamente a Carlos con respeto, explicarle el contrato en lenguaje sencillo y permitir el apoyo de su hermana sin anular su decisión.',
        esCorrecta: true,
        retroalimentacion: '¡Correcto! La Ley 1996 de 2019 garantiza que toda persona mayor de edad con discapacidad tiene capacidad legal para decidir con los apoyos que requiera.'
      },
      {
        id: 'op-2b',
        texto: 'Exigirle una sentencia de interdicción judicial antes de atenderlo.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. La interdicción fue eliminada en Colombia por la Ley 1996 de 2019 y está prohibido exigirla.'
      },
      {
        id: 'op-2c',
        texto: 'Negar el servicio para evitar demoras en la fila.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Negar un servicio por motivo de discapacidad es un acto de discriminación.'
      }
    ]
  },
  {
    id: 'caso-3',
    titulo: 'Rampa bloqueada y escalones en el ingreso a un servicio',
    contextoQuibdo: 'Espacio público e ingreso a establecimiento en Quibdó',
    situacion:
      'Don Luis utiliza silla de ruedas. Al llegar a una entidad, encuentra una motocicleta estacionada justo frente a la única rampa del andén y la puerta principal tiene un escalón alto sin adecuación.',
    lecturaFacil:
      'Don Luis usa silla de ruedas. No puede pasar porque una moto bloquea la rampa del andén y la entrada tiene un escalón alto.',
    tipoBarreraCorrecta: 'Física',
    explicacionBarrera:
      'Es una barrera física en el espacio público y en la edificación que impide el desplazamiento y el ingreso autónomo en igualdad de condiciones.',
    normaRelacionada: 'Módulo de Movilidad y Espacio Público / Ley Estatutaria 1618 de 2013.',
    opcionesAjuste: [
      {
        id: 'op-3a',
        texto: 'Despejar de inmediato la rampa peatonal, adecuar el acceso con rampa segura y garantizar atención accesible en primer nivel.',
        esCorrecta: true,
        retroalimentacion: '¡Correcto! La movilidad y accesibilidad física exigen entornos, andenes y entradas libres de obstáculos.'
      },
      {
        id: 'op-3b',
        texto: 'Decirle que espere en la calle mientras alguien sale a preguntarle qué necesita.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Todas las personas tienen derecho a ingresar, permanecer y participar en condiciones de dignidad e igualdad.'
      },
      {
        id: 'op-3c',
        texto: 'Dejar la motocicleta ahí porque "solo se demora cinco minutos".',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Como ciudadanos debemos evitar estacionar vehículos u objetos sobre rampas y pasos peatonales.'
      }
    ]
  },
  {
    id: 'caso-4',
    titulo: 'Educación inclusiva y ajustes razonables (PIAR) en el colegio',
    contextoQuibdo: 'Institución educativa en Quibdó',
    situacion:
      'Sofía es una estudiante con discapacidad auditiva e intelectual leve. Al iniciar el año escolar, en el colegio le dicen a su mamá que "no tienen cómo enseñarle" y que no cuentan con Plan Individual de Ajustes Razonables (PIAR) ni apoyo de lengua de señas.',
    lecturaFacil:
      'En el colegio no quieren recibir a Sofía ni hacer su Plan Individual de Ajustes Razonables (PIAR) para que pueda estudiar con apoyos.',
    tipoBarreraCorrecta: 'Actitudinal',
    explicacionBarrera:
      'Es una barrera actitudinal e institucional basada en prejuicios que niegan el derecho a la educación inclusiva y los ajustes razonables.',
    normaRelacionada: 'Decreto 1421 de 2017 (Reglamenta la atención educativa a la población con discapacidad en el marco de la educación inclusiva).',
    opcionesAjuste: [
      {
        id: 'op-4a',
        texto: 'Garantizar la matrícula sin discriminación, elaborar el PIAR junto con la familia y gestionar apoyos como intérprete de Lengua de Señas y material accesible.',
        esCorrecta: true,
        retroalimentacion: '¡Correcto! El Decreto 1421 de 2017 y la Ley Estatutaria 1618 de 2013 garantizan la educación inclusiva con ajustes razonables.'
      },
      {
        id: 'op-4b',
        texto: 'Negar el cupo escolar hasta que la familia pague un docente privado.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. Ninguna institución educativa puede negar la matrícula por discapacidad ni trasladar esa obligación a la familia.'
      },
      {
        id: 'op-4c',
        texto: 'Matricularla pero dejarla en el salón sin adaptaciones ni comunicación accesible.',
        esCorrecta: false,
        retroalimentacion: 'Incorrecto. La inclusión exige garantizar el PIAR y los apoyos pedagógicos y comunicativos necesarios.'
      }
    ]
  }
];

export const INDICE_COMPLETO_19_TEMAS: TemaComplementario[] = [
  {
    numero: 1,
    titulo: 'Conozcamos nuestros derechos',
    resumen: 'Conceptos fundamentales de discapacidad, inclusión, acciones afirmativas, ajustes razonables, enfoque diferencial, accesibilidad y normatividad vigente.',
    lecturaFacil: 'Explica qué son tus derechos, qué es una barrera y qué leyes te protegen en Colombia.',
    puntosClave: ['Modelo social: la barrera está en el entorno', 'Ajustes razonables y acciones afirmativas', 'Reconocimiento a los cuidadores']
  },
  {
    numero: 2,
    titulo: 'Reconozcamos los diferentes tipos de discapacidad',
    resumen: 'Reconocimiento de las 7 categorías: física, visual, auditiva, intelectual, psicosocial, sordoceguera y múltiple.',
    lecturaFacil: 'Explica los 7 tipos de discapacidad y qué apoyos necesita cada persona.',
    puntosClave: ['7 tipos reconocidos en Colombia', 'Apoyos específicos según cada necesidad', 'Trato digno sin etiquetas ni prejuicios']
  },
  {
    numero: 3,
    titulo: '¿A dónde puedo acudir?',
    resumen: 'Instituciones clave en Quibdó cuando los derechos son vulnerados: EPS/Secretaría de Salud, Personería Municipal, Casa de Justicia y Secretaría de Inclusión y Cohesión Social.',
    lecturaFacil: 'Te dice a qué oficina ir en Quibdó si tienes un problema de salud, necesitas ayuda legal o buscas un programa social.',
    puntosClave: ['EPS y Secretaría de Salud', 'Personería Municipal y Casa de Justicia', 'Secretaría de Inclusión y Cohesión Social']
  },
  {
    numero: 4,
    titulo: 'Rutas de atención y protección de derechos',
    resumen: 'Paso a paso para activar peticiones, quejas, acciones de tutela, conciliación y acompañamiento institucional.',
    lecturaFacil: 'Pasos claros para defender tus derechos gratis con ayuda de la Personería o la Casa de Justicia.',
    puntosClave: ['Atención respetuosa con enfoque diferencial', 'Asesoría gratuita sin intermediarios', 'Seguimiento a respuestas institucionales']
  },
  {
    numero: 5,
    titulo: 'Movilidad y espacio público',
    resumen: 'Derecho a desplazarse por Quibdó con seguridad: andenes, rampas, transporte accesible, señalización y deberes ciudadanos.',
    lecturaFacil: 'Tu derecho a moverte por las calles, parques y transporte de Quibdó sin obstáculos.',
    puntosClave: ['Andenes y rampas despejadas', 'Transporte y señalización accesibles', 'Corresponsabilidad ciudadana']
  },
  {
    numero: 6,
    titulo: 'Certificación de discapacidad',
    resumen: 'Proceso gratuito regido por la Resolución 1239 de 2022 para valoración multidisciplinaria e inscripción en el RLCPD.',
    lecturaFacil: 'Cómo obtener tu Certificado Oficial de Discapacidad con tu historia clínica ante la Secretaría de Salud y tu EPS.',
    puntosClave: ['Regido por Resolución 1239 de 2022', 'Trámite gratuito ante EPS / Secretaría de Salud', 'Permite inscripción en el registro oficial (RLCPD)']
  },
  {
    numero: 7,
    titulo: 'Rehabilitación y habilitación',
    resumen: 'Acceso a terapias físicas, ocupacionales, de lenguaje, psicología y entrega oportuna de ayudas técnicas en las IPS.',
    lecturaFacil: 'Derecho a terapias y ayudas técnicas (como sillas de ruedas, bastones o audífonos) a través del sistema de salud.',
    puntosClave: ['Rehabilitación integral y funcional', 'Ayudas técnicas y tecnológicas', 'Atención con ajustes razonables en toda IPS']
  },
  {
    numero: 8,
    titulo: 'Educación inclusiva',
    resumen: 'Derecho a matrícula sin discriminación en colegios oficiales y privados (Decreto 1421 de 2017), implementación del PIAR, intérprete de LSC y materiales accesibles.',
    lecturaFacil: 'Todo niño, niña o joven con discapacidad tiene derecho a estudiar en el colegio con un Plan Individual de Ajustes Razonables (PIAR).',
    puntosClave: ['Reglamentada por Decreto 1421 de 2017', 'Plan Individual de Ajustes Razonables (PIAR)', 'Apoyos pedagógicos y Lengua de Señas']
  },
  {
    numero: 9,
    titulo: 'Programas sociales',
    resumen: 'Oferta de la Secretaría de Inclusión y Cohesión Social para personas con discapacidad, sus familias y personas cuidadoras.',
    lecturaFacil: 'Programas de apoyo social, recreación, cultura y acompañamiento familiar de la Alcaldía de Quibdó.',
    puntosClave: ['Articulación desde la Secretaría de Inclusión', 'Enfoque en persona con discapacidad y cuidador', 'Priorización territorial']
  },
  {
    numero: 10,
    titulo: 'Violencia o discriminación',
    resumen: 'Rutas urgentes ante cualquier forma de maltrato, abandono, violencia intrafamiliar, violencia basada en género o acto discriminatorio (Ley 762 de 2002).',
    lecturaFacil: 'A dónde acudir de inmediato si sufres maltrato, violencia o discriminación en tu casa, trabajo o calle.',
    puntosClave: ['Atención en Casa de Justicia y Comisarías', 'Acompañamiento de Personería Municipal', 'Protección integral y cero discriminación']
  },
  {
    numero: 11,
    titulo: 'Oportunidades laborales',
    resumen: 'Formación para el trabajo y emprendimiento con el SENA, vinculación en el sector público (Decreto 2011 de 2017), incentivos a empresas y estabilidad laboral reforzada.',
    lecturaFacil: 'Capacitación gratuita en el SENA, empleo digno en entidades públicas (Decreto 2011 de 2017) y apoyo a negocios propios.',
    puntosClave: ['Oferta confirmada con el SENA en Quibdó', 'Vinculación en sector público (Decreto 2011 de 2017)', 'Apoyo a emprendimientos locales (ej. gastronomía)']
  },
  {
    numero: 12,
    titulo: 'Participación ciudadana',
    resumen: 'Incidencia en el Comité Municipal de Discapacidad (Ley 1145 de 2007 y Decreto 2107 de 2016) y veeduría a políticas públicas.',
    lecturaFacil: 'Tu derecho a opinar, votar y participar en el Comité Municipal de Discapacidad de Quibdó.',
    puntosClave: ['Comité Municipal de Discapacidad', 'Organizaciones de personas con discapacidad', 'Participación en planeación del entorno']
  },
  {
    numero: 13,
    titulo: 'Accesibilidad y eliminación de barreras',
    resumen: 'Identificación y eliminación de barreras actitudinales, comunicativas y físicas en espacios públicos y privados.',
    lecturaFacil: 'Cómo quitar los obstáculos en edificios, trámites y actitudes para que todos participen por igual.',
    puntosClave: ['Cero barreras actitudinales', 'Formatos en lectura fácil, Braille y LSC', 'Infraestructura y transporte accesible']
  },
  {
    numero: 14,
    titulo: 'Orientación jurídica y protección de derechos',
    resumen: 'Reconocimiento de la capacidad legal plena (Ley 1996 de 2019), acuerdos de apoyo y defensa constitucional gratuita.',
    lecturaFacil: 'Asesoría legal gratuita para defender tus derechos y formalizar acuerdos de apoyo para tomar decisiones.',
    puntosClave: ['Capacidad legal plena (Ley 1996 de 2019)', 'Casa de Justicia y consultorios jurídicos', 'Personería Municipal']
  },
  {
    numero: 15,
    titulo: 'Oferta institucional del municipio de Quibdó',
    resumen: 'Fichas sectoriales actualizables en Salud, Educación, Deporte, Cultura y Turismo, Gastronomía, Movilidad y Empleo.',
    lecturaFacil: 'Tabla clara por sectores con los servicios disponibles hoy en Quibdó y a dónde acudir.',
    puntosClave: ['7 fichas sectoriales estructuradas', 'Marcación transparente de datos por validar', 'Registro público de actualizaciones']
  },
  {
    numero: 16,
    titulo: 'Funcionarios públicos: servidores que incluyen',
    resumen: 'Guía práctica para que todo servidor público de Quibdó atienda con respeto, sin barreras y aplicando enfoque diferencial.',
    lecturaFacil: 'Reglas para que los trabajadores de la Alcaldía y entidades públicas atiendan con respeto y buen trato.',
    puntosClave: ['Preguntar qué apoyo requiere la persona', 'Hablar directamente a la persona usuaria', 'Aplicar ajustes razonables de inmediato']
  },
  {
    numero: 17,
    titulo: 'Participación y corresponsabilidad',
    resumen: 'Compromiso conjunto entre Estado, familia, cuidadores, sector privado y ciudadanía para construir un Quibdó incluyente.',
    lecturaFacil: 'La inclusión es tarea de todos: Alcaldía, familias, empresas y vecinos de Quibdó.',
    puntosClave: ['Respeto por los espacios preferenciales', 'Apoyo comunitario y familiar', 'Cultura ciudadana incluyente']
  },
  {
    numero: 18,
    titulo: 'Directorio institucional y contactos de interés',
    resumen: 'Datos de ubicación, dependencia, contacto y horarios de atención sujetos a validación institucional continua.',
    lecturaFacil: 'Lista de oficinas, direcciones y horarios para hacer tus trámites en Quibdó.',
    puntosClave: ['Actualización continua por la Alcaldía', 'Constancia en el registro de cambios', 'Transparencia en datos pendientes de validación']
  },
  {
    numero: 19,
    titulo: 'Glosario y preguntas frecuentes',
    resumen: 'Definiciones claras en lenguaje sencillo de los términos clave de la cartilla y respuestas a dudas habituales.',
    lecturaFacil: 'Diccionario fácil de entender con las palabras importantes de esta cartilla.',
    puntosClave: ['Lenguaje claro y directo', 'Disponible con lectura en voz alta', 'Pensado para familias y cuidadores']
  }
];
