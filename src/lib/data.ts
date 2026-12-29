/**
 * Todo el contenido que cambia está aquí.
 * Las áreas marcadas con "propuesta" no figuran en el perfil de CIDEM: la abogada debe revisar sus textos.
 */
export const despacho = {
  nombre: "CIDEM",
  nombreLargo: "Centro Iberoamericano de Mediación, Negociación y Transacción de Controversias",
  lema: "Construyendo soluciones",
  rif: "J-00000000-0",
  ciudad: "Caracas, Venezuela",
  /** Con `true`, los datos de abajo son de ejemplo: la web lo avisa, no crea enlaces y no sale en buscadores. */
  ejemplo: true,
  whatsapp: "+58 412 000 0000",
  telefono: "+58 212 000 0000",
  correo: "contacto@example.com",
  direccion: "Avenida Principal, Caracas",
  horario: "Lunes a viernes, de 8:00 a 17:00",
};

export const abogada = { nombre: "Yaqueline Landaeta", inpreabogado: "000.000", estudios: "" };

export type Dato = "whatsapp" | "telefono" | "correo" | "direccion" | "horario";
export const ETIQUETAS: Record<Dato, string> = {
  telefono: "Teléfono", whatsapp: "WhatsApp", correo: "Correo", direccion: "Oficina", horario: "Horario",
};

export type Servicio = {
  slug: string;
  nombre: string;
  /** Una frase para listados. */
  resumen: string;
  texto: string[];
  ayuda: string[];
  /** Orientativo: la abogada debe revisarlo. */
  traer: string[];
  /** El área no figura en el perfil de CIDEM: texto por revisar. */
  propuesta?: boolean;
};

export const grupos: { titulo: string; servicios: Servicio[] }[] = [
  {
    titulo: "Familia y personas",
    servicios: [
      {
        slug: "derecho-de-familia", nombre: "Derecho de Familia",
        resumen: "Divorcios, instituciones familiares y protección de niños, niñas y adolescentes.",
        texto: [
          "Llevamos divorcios con instituciones familiares y asuntos en los que hay que proteger los derechos e intereses de niños, niñas y adolescentes, tanto individuales como colectivos y difusos.",
          "También atendemos casos de restitución internacional, conforme al Convenio de La Haya de 1980 sobre los Aspectos Civiles de la Sustracción Internacional de Menores.",
        ],
        ayuda: ["Divorcio e instituciones familiares", "Protección de niños, niñas y adolescentes", "Restitución internacional de menores"],
        traer: ["Cédula de identidad", "Acta de matrimonio, si la hay", "Partidas de nacimiento de los hijos", "Acuerdos o sentencias anteriores"],
      },
      {
        slug: "derecho-sucesoral", nombre: "Derecho Sucesoral",
        resumen: "Testamentos, herencias y conflictos entre herederos.",
        texto: [
          "Acompañamos a quienes necesitan planificar o repartir una herencia, desde la redacción del testamento hasta el cierre del procedimiento sucesoral.",
          "Cuando los herederos no se ponen de acuerdo, buscamos una solución que respete la voluntad del testador y la ley.",
        ],
        ayuda: ["Redacción de testamentos", "Representación en procedimientos sucesorales", "Conflictos entre herederos", "Planificación y distribución de bienes"],
        traer: ["Acta de defunción", "Testamento, si existe", "Documentos de los bienes", "Partidas que acrediten el parentesco"],
      },
      {
        slug: "derecho-civil", nombre: "Derecho Civil",
        resumen: "Contratos, propiedad y obligaciones entre personas o empresas.",
        texto: [
          "Asistimos a personas naturales y jurídicas en asuntos de relaciones familiares, contratos, propiedad y obligaciones.",
          "Redactamos y revisamos contratos civiles, y atendemos conflictos sucesorios y disputas de propiedad.",
        ],
        ayuda: ["Redacción y revisión de contratos", "Disputas de propiedad", "Incumplimiento de obligaciones", "Conflictos sucesorios"],
        traer: ["Cédula de identidad o RIF", "El contrato o documento en discusión", "Mensajes, recibos y pagos relacionados"],
      },
      {
        slug: "derecho-migratorio", nombre: "Derecho Migratorio",
        resumen: "Asesoría en el país de origen y en el de destino.",
        texto: [
          "Entendemos la migración como un derecho humano fundamental.",
          "Le acompañamos durante el proceso para que sus derechos estén protegidos según el ordenamiento jurídico del país de origen y del país de destino.",
        ],
        ayuda: ["Asesoría antes de iniciar el proceso", "Acompañamiento durante el trámite", "Orientación sobre derechos de la persona migrante"],
        traer: ["Pasaporte y cédula de identidad", "Visas o permisos anteriores", "Notificaciones que haya recibido"],
      },
      {
        slug: "documentos-internacionales", nombre: "Documentos y Trámites Internacionales",
        resumen: "Poderes, apostillas y sentencias extranjeras.",
        texto: [
          "Ayudamos a que un documento otorgado en un país tenga efecto en otro, tanto a quienes viven fuera de Venezuela como a quienes tienen asuntos pendientes en el exterior.",
          "Preparamos poderes, orientamos en la legalización y la apostilla, y tramitamos el reconocimiento de sentencias extranjeras.",
        ],
        ayuda: ["Redacción de poderes", "Legalización y apostilla de documentos", "Reconocimiento de sentencias extranjeras (exequátur)", "Representación de personas que viven en el exterior"],
        traer: ["Cédula o pasaporte", "El documento que necesita usar", "Traducción, si está en otro idioma"],
        propuesta: true,
      },
      {
        slug: "transito-y-seguros", nombre: "Tránsito y Seguros",
        resumen: "Accidentes, daños y reclamos a aseguradoras.",
        texto: [
          "Le asesoramos después de un accidente de tránsito: qué documentos reunir, a quién reclamar y cómo hacerlo.",
          "También revisamos pólizas y atendemos reclamos cuando la aseguradora rechaza o retrasa el pago.",
        ],
        ayuda: ["Reclamo de daños por accidentes", "Negociación con aseguradoras", "Revisión de pólizas", "Rechazo de siniestros"],
        traer: ["Informe del accidente", "Póliza y recibos de pago", "Fotos y presupuestos de reparación", "Informes médicos, si hubo lesiones"],
        propuesta: true,
      },
      {
        slug: "derecho-del-consumidor", nombre: "Derecho del Consumidor",
        resumen: "Compras, servicios y garantías incumplidas.",
        texto: [
          "Atendemos reclamos por productos defectuosos, servicios mal prestados o garantías que no se cumplen.",
          "Buscamos primero una solución directa con el comercio o proveedor.",
        ],
        ayuda: ["Reclamo de garantías", "Servicios no prestados o defectuosos", "Negociación con el proveedor"],
        traer: ["Factura o comprobante de pago", "Garantía o contrato", "Mensajes con el proveedor"],
        propuesta: true,
      },
    ],
  },
  {
    titulo: "Empresas",
    servicios: [
      {
        slug: "derecho-mercantil", nombre: "Derecho Mercantil",
        resumen: "Inicio de la actividad comercial y seguimiento continuo.",
        texto: [
          "Asistimos a nuestros clientes en el inicio formal de su actividad comercial: desde construir la estructura legal de la empresa hasta regular su funcionamiento.",
          "Después damos seguimiento y asesoría continua, conforme al Código de Comercio y la jurisprudencia venezolana.",
        ],
        ayuda: ["Estructura legal de la empresa", "Normas de funcionamiento", "Asesoría continua"],
        traer: ["Cédula y RIF de los socios", "Documento constitutivo, si la empresa ya existe", "Actas de asamblea recientes"],
      },
      {
        slug: "derecho-corporativo", nombre: "Derecho Corporativo",
        resumen: "Creación, gestión y reestructuración de empresas.",
        texto: [
          "Asesoramos en la creación, la gestión y la reestructuración de empresas conforme a la legislación venezolana.",
          "Protegemos los intereses de la empresa mientras crece, en cada contrato y en cada cambio de su estructura.",
        ],
        ayuda: ["Constitución de sociedades", "Contratos comerciales", "Fusiones y adquisiciones", "Cumplimiento de normativas corporativas"],
        traer: ["Documento constitutivo y estatutos", "Contratos vigentes que quiera revisar", "Actas de asamblea y junta directiva"],
      },
      {
        slug: "derecho-tributario", nombre: "Derecho Tributario",
        resumen: "Obligaciones, fiscalizaciones y recursos.",
        texto: [
          "Orientamos a personas y empresas en sus obligaciones ante la administración tributaria nacional y municipal.",
          "Le acompañamos en fiscalizaciones y preparamos los recursos frente a sanciones o reparos.",
        ],
        ayuda: ["Consultas sobre impuestos", "Acompañamiento en fiscalizaciones", "Recursos frente a reparos y sanciones", "Tributos municipales"],
        traer: ["RIF", "Declaraciones recientes", "Actas o notificaciones recibidas"],
        propuesta: true,
      },
      {
        slug: "derecho-bancario", nombre: "Derecho Bancario y Financiero",
        resumen: "Créditos, garantías y reclamos bancarios.",
        texto: [
          "Revisamos contratos de crédito y garantías antes de que los firme, y le explicamos a qué se compromete.",
          "También atendemos reclamos ante entidades bancarias y la renegociación de obligaciones.",
        ],
        ayuda: ["Contratos de crédito", "Garantías, fianzas e hipotecas", "Reclamos ante bancos", "Renegociación de deudas"],
        traer: ["Contrato de crédito", "Estados de cuenta", "Comunicaciones con el banco"],
        propuesta: true,
      },
      {
        slug: "propiedad-intelectual", nombre: "Propiedad Intelectual",
        resumen: "Marcas, patentes y derechos de autor.",
        texto: [
          "Le ayudamos a proteger lo que crea: el nombre de su negocio, una obra, un diseño o una invención.",
          "Gestionamos el registro y atendemos los conflictos por uso no autorizado.",
        ],
        ayuda: ["Búsqueda y registro de marcas", "Patentes y diseños", "Derechos de autor", "Licencias y uso no autorizado"],
        traer: ["Nombre o logotipo que quiere proteger", "Descripción del producto u obra", "RIF del titular"],
        propuesta: true,
      },
      {
        slug: "tecnologia-y-datos", nombre: "Tecnología y Protección de Datos",
        resumen: "Contratos digitales, privacidad y comercio electrónico.",
        texto: [
          "Redactamos los documentos que necesita un negocio en internet, desde los términos de uso hasta los contratos con desarrolladores.",
          "También asesoramos sobre el uso responsable de datos personales.",
        ],
        ayuda: ["Términos de uso y políticas de privacidad", "Contratos de software y servicios digitales", "Comercio electrónico", "Uso de datos personales"],
        traer: ["Dirección de su web o aplicación", "Contratos con proveedores", "Descripción de los datos que maneja"],
        propuesta: true,
      },
      {
        slug: "cumplimiento-normativo", nombre: "Cumplimiento Normativo",
        resumen: "Políticas internas y prevención de riesgos legales.",
        texto: [
          "Revisamos las obligaciones legales de su actividad y le ayudamos a cumplirlas de forma ordenada.",
          "Preparamos políticas internas, manuales y formación para el personal.",
        ],
        ayuda: ["Diagnóstico de obligaciones", "Políticas y manuales internos", "Prevención de legitimación de capitales", "Formación del personal"],
        traer: ["Documento constitutivo", "Políticas actuales", "Permisos y licencias de la actividad"],
        propuesta: true,
      },
    ],
  },
  {
    titulo: "Trabajo",
    servicios: [
      {
        slug: "derecho-laboral", nombre: "Derecho Laboral y Prevención de Riesgos",
        resumen: "Contratos, nómina, negociación colectiva y seguridad en el trabajo.",
        texto: [
          "Atendemos lo referente a regulaciones laborales, políticas salariales, contratos de trabajo y manejo de nómina. Representamos a nuestros clientes en negociaciones colectivas y conflictos sindicales.",
          "En prevención de riesgos, preparamos protocolos para cumplir la normativa de seguridad en el entorno laboral.",
        ],
        ayuda: ["Contratos de trabajo y nómina", "Negociación colectiva y conflictos sindicales", "Políticas corporativas", "Protocolos de prevención de riesgos"],
        traer: ["Contrato de trabajo", "Recibos de pago", "Comunicaciones entre las partes", "Políticas internas de la empresa"],
      },
      {
        slug: "seguridad-social", nombre: "Seguridad Social",
        resumen: "Pensiones, cotizaciones y prestaciones.",
        texto: [
          "Orientamos a trabajadores, jubilados y empleadores en sus derechos y obligaciones ante la seguridad social.",
          "Revisamos cotizaciones y preparamos solicitudes y reclamos.",
        ],
        ayuda: ["Pensiones y jubilaciones", "Revisión de cotizaciones", "Incapacidad y accidentes de trabajo", "Obligaciones del empleador"],
        traer: ["Cédula de identidad", "Constancias de trabajo", "Registro de cotizaciones", "Informes médicos, si corresponde"],
        propuesta: true,
      },
    ],
  },
  {
    titulo: "Inmuebles, tierra y recursos",
    servicios: [
      {
        slug: "derecho-inmobiliario", nombre: "Derecho Inmobiliario",
        resumen: "Compra, venta, arrendamiento, registro y notaría.",
        texto: [
          "Le asistimos en la búsqueda de inmuebles y en la negociación de los contratos, con asesoría legal, fiscal y administrativa en compras, ventas y arrendamientos.",
          "Redactamos y visamos los documentos y gestionamos los trámites ante el Registro Público Inmobiliario y la Notaría Pública.",
        ],
        ayuda: ["Compra, venta y arrendamiento", "Redacción y visado de documentos", "Liberación de hipotecas", "Trámites de registro y notaría"],
        traer: ["Documento de propiedad", "Cédula y RIF de las partes", "Contrato de arrendamiento o de opción a compra", "Solvencias que tenga disponibles"],
      },
      {
        slug: "condominio", nombre: "Condominio y Propiedad Horizontal",
        resumen: "Juntas, cuotas y convivencia entre vecinos.",
        texto: [
          "Asesoramos a propietarios, juntas de condominio y administradoras.",
          "La mediación es muy útil aquí, porque los vecinos seguirán siéndolo después del conflicto.",
        ],
        ayuda: ["Asambleas y juntas de condominio", "Cuotas y gastos comunes", "Conflictos entre vecinos", "Revisión del documento de condominio"],
        traer: ["Documento de condominio", "Actas de asamblea", "Recibos de condominio"],
        propuesta: true,
      },
      {
        slug: "derecho-agrario", nombre: "Derecho Agrario",
        resumen: "Tierras, producción y contratos del campo.",
        texto: [
          "Atendemos a productores y propietarios en asuntos de tenencia, uso y producción de la tierra.",
          "Preparamos contratos y representamos a nuestros clientes ante los organismos y tribunales competentes.",
        ],
        ayuda: ["Tenencia y regularización de tierras", "Contratos agrarios", "Conflictos de linderos y posesión"],
        traer: ["Documentos de la tierra", "Planos o levantamientos", "Constancias de actividad productiva"],
        propuesta: true,
      },
      {
        slug: "derecho-ambiental", nombre: "Derecho Ambiental",
        resumen: "Permisos, estudios y responsabilidad por daños.",
        texto: [
          "Orientamos a empresas y comunidades sobre permisos ambientales y responsabilidad por daños.",
          "Coordinamos la parte legal con los profesionales técnicos que intervienen en cada proyecto.",
        ],
        ayuda: ["Permisos y autorizaciones", "Procedimientos sancionatorios", "Reclamos por daño ambiental"],
        traer: ["Permisos vigentes", "Estudios técnicos", "Actas o notificaciones"],
        propuesta: true,
      },
      {
        slug: "energia-y-minas", nombre: "Energía, Hidrocarburos y Minas",
        resumen: "Contratos, permisos y contratistas del sector.",
        texto: [
          "Asesoramos a empresas y contratistas que trabajan en energía, hidrocarburos y minería.",
          "Revisamos contratos, permisos y obligaciones propias de estas actividades.",
        ],
        ayuda: ["Contratos de servicios", "Permisos y autorizaciones", "Asesoría a contratistas"],
        traer: ["Contratos vigentes", "Permisos de la actividad", "Documento constitutivo"],
        propuesta: true,
      },
    ],
  },
  {
    titulo: "Transporte y comercio exterior",
    servicios: [
      {
        slug: "derecho-maritimo", nombre: "Derecho Marítimo",
        resumen: "Fletamento, seguros y daños a cargamentos.",
        texto: [
          "Asesoramos a empresas y particulares en operaciones de comercio y transporte marítimo, según la legislación venezolana e internacional.",
          "Intervenimos tanto en la contratación como en las disputas por accidentes o daños a la carga.",
        ],
        ayuda: ["Contratos de fletamento", "Seguros marítimos", "Accidentes y daños a cargamentos", "Normativa portuaria"],
        traer: ["Conocimiento de embarque", "Contrato de fletamento", "Póliza de seguro", "Informes de daños"],
      },
      {
        slug: "derecho-aduanero", nombre: "Derecho Aduanero y Comercio Exterior",
        resumen: "Importaciones, exportaciones y sanciones.",
        texto: [
          "Asesoramos a importadores y exportadores en los requisitos legales de cada operación.",
          "Atendemos retenciones de mercancía, multas y reclamos ante la autoridad aduanera.",
        ],
        ayuda: ["Requisitos de importación y exportación", "Retención de mercancías", "Multas y recursos", "Contratos de compraventa internacional"],
        traer: ["Factura comercial", "Documentos de transporte", "Declaración de aduanas", "Actas o notificaciones"],
        propuesta: true,
      },
      {
        slug: "derecho-aeronautico", nombre: "Derecho Aeronáutico y Transporte",
        resumen: "Pasajeros, carga y operadores.",
        texto: [
          "Atendemos a pasajeros, empresas y operadores en asuntos de transporte aéreo y terrestre.",
          "Intervenimos en contratos, reclamos por pérdida o demora y trámites ante la autoridad competente.",
        ],
        ayuda: ["Reclamos de pasajeros", "Pérdida o daño de equipaje y carga", "Contratos de transporte"],
        traer: ["Boleto o guía de carga", "Reporte de la incidencia", "Contrato de transporte"],
        propuesta: true,
      },
    ],
  },
  {
    titulo: "Defensa y derechos",
    servicios: [
      {
        slug: "derecho-penal", nombre: "Derecho Penal",
        resumen: "Asesoría y representación en todas las etapas del proceso.",
        texto: [
          "Ofrecemos asesoría, representación en juicio y seguimiento personalizado en todas las etapas del proceso penal, sea cual sea la gravedad de la acusación.",
          "Lo que nos cuente queda protegido por la confidencialidad entre abogado y cliente.",
        ],
        ayuda: ["Asesoría desde la investigación", "Representación en juicio", "Seguimiento de cada etapa del proceso"],
        traer: ["Cédula de identidad", "Citaciones o notificaciones", "Número de expediente, si lo conoce", "Nombres de posibles testigos"],
      },
      {
        slug: "derecho-constitucional", nombre: "Derecho Constitucional",
        resumen: "Protección de derechos fundamentales y garantías.",
        texto: [
          "Asesoramos y representamos a quienes necesitan proteger sus derechos fundamentales y hacer cumplir las garantías constitucionales.",
          "Intervenimos ante amenazas o violaciones de derechos humanos, y revisamos sentencias y medidas que afecten derechos constitucionales.",
        ],
        ayuda: ["Amenaza o violación de derechos humanos", "Revisión de sentencias", "Defensa ante medidas que afecten derechos"],
        traer: ["Cédula de identidad", "La decisión o medida que le afecta", "Constancia de la fecha de notificación", "Copias del expediente"],
      },
      {
        slug: "derecho-administrativo", nombre: "Derecho Administrativo",
        resumen: "Trámites, sanciones y recursos ante el Estado.",
        texto: [
          "Le representamos frente a la administración pública, en trámites, procedimientos sancionatorios y recursos.",
          "También asesoramos en contrataciones públicas y función pública.",
        ],
        ayuda: ["Recursos administrativos", "Procedimientos sancionatorios", "Contrataciones públicas", "Función pública"],
        traer: ["La decisión o acto que le afecta", "Fecha de notificación", "Solicitudes y respuestas anteriores"],
        propuesta: true,
      },
      {
        slug: "violencia-de-genero", nombre: "Violencia contra la Mujer",
        resumen: "Orientación, medidas de protección y acompañamiento.",
        texto: [
          "Orientamos y acompañamos a mujeres que viven o han vivido una situación de violencia, con discreción y sin juzgar.",
          "Explicamos cómo denunciar y cómo solicitar medidas de protección. En estos casos no proponemos mediar con el agresor.", "Si está en peligro ahora, llame al 911.",
        ],
        ayuda: ["Orientación antes de denunciar", "Solicitud de medidas de protección", "Acompañamiento durante el proceso"],
        traer: ["Cédula de identidad, si puede llevarla", "Informes médicos o denuncias, si existen", "Mensajes o fotos, si puede guardarlos con seguridad"],
        propuesta: true,
      },
      {
        slug: "derecho-de-la-salud", nombre: "Derecho de la Salud",
        resumen: "Pacientes, profesionales y centros médicos.",
        texto: [
          "Asesoramos a pacientes, profesionales y centros de salud en conflictos sobre la atención médica.",
          "Revisamos la historia clínica y la documentación antes de recomendar cómo actuar.",
        ],
        ayuda: ["Responsabilidad profesional", "Acceso a la historia clínica", "Consentimiento informado", "Contratos de centros y profesionales"],
        traer: ["Historia clínica o informes", "Consentimientos firmados", "Facturas y recipes"],
        propuesta: true,
      },
    ],
  },
];

export const servicios = grupos.flatMap((g) => g.servicios);

export const pasos = [
  ["Escuchamos", "Nos cuenta qué ocurrió y qué necesita. Revisamos los documentos que tenga."],
  ["Estudiamos el caso", "Analizamos la situación jurídica y le explicamos sus opciones con palabras claras."],
  ["Buscamos el acuerdo", "Cuando el caso lo permite, acercamos a las partes y proponemos fórmulas de solución."],
  ["Le representamos", "Si no hay acuerdo, o si el asunto debe ir a tribunales, llevamos su caso allí."],
] as const;

export const metodos = [
  ["Negociación", "Las partes, o sus abogados, conversan directamente hasta encontrar un punto común."],
  ["Mediación", "Una persona imparcial facilita la conversación. La solución la construyen las partes."],
  ["Conciliación", "Quien concilia también escucha a las partes y, además, puede proponerles fórmulas de acuerdo."],
  ["Arbitraje", "Las partes acuerdan que un árbitro decida el conflicto en lugar de un juez."],
] as const;

export const preguntas = [
  ["¿Qué diferencia hay entre mediar y demandar?", "En una demanda decide un juez. En una mediación deciden ustedes, con la ayuda de una persona imparcial que facilita el diálogo. Suele ser un camino más rápido, económico y flexible que el proceso judicial."],
  ["¿Qué pasa si no llegamos a un acuerdo?", "Conserva la posibilidad de acudir a los tribunales. Conviene hacerlo dentro de los plazos legales, así que pregunte por ellos desde el principio."],
  ["¿Un acuerdo tiene valor legal?", "Un acuerdo por escrito obliga a quienes lo firman. Si pone fin a un juicio y el tribunal lo homologa, adquiere fuerza de cosa juzgada, como una sentencia definitiva."],
  ["¿Todos los conflictos se pueden mediar?", "No. Hay materias en las que la ley no permite negociar o exige la intervención de un juez. En la primera consulta le diremos si su caso admite esta vía."],
  ["¿Qué debo llevar a la primera consulta?", "Su cédula y todos los documentos que tengan relación con el asunto: contratos, notificaciones, recibos y mensajes. En la página de cada área encontrará una lista orientativa."],
  ["¿Lo que cuente será confidencial?", "Sí. El abogado está obligado a guardar el secreto profesional."],
  ["¿Atienden a empresas y a instituciones educativas?", "Sí. Asesoramos a empresas en materia mercantil, corporativa y laboral, y a unidades educativas en convivencia escolar a través de CIDEM Académico."],
] as const;
