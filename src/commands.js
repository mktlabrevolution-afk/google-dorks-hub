export const COMMAND_DEFINITIONS = [
  // TÉRMINO GENERAL
  {
    id: 'base',
    category: 'Término General',
    label: 'Término',
    placeholder: 'ej. Marketing Digital',
    desc: 'Cualquier palabra clave normal a buscar. Funciona como la base de tu búsqueda donde Google intentará encontrar páginas que contengan este término específico en cualquier lugar del documento. Úsalo como punto de partida antes de aplicar filtros más restrictivos.',
    example: 'Marketing Digital',
    color: '#ffffff',
    icon: 'Search',
    format: (val) => val
  },

  // FUENTES
  {
    id: 'site',
    category: 'Fuentes y Dominios',
    label: 'site:',
    placeholder: 'ej. edu.mx',
    desc: 'Restringe todos los resultados de búsqueda a un sitio web o dominio específico. Es invaluable cuando necesitas investigar información dentro del portal de un competidor, o cuando buscas extraer documentos únicamente de organizaciones gubernamentales (ej. .gob) o educativas (ej. .edu).',
    example: 'site:stanford.edu',
    color: '#2f81f7',
    icon: 'Globe'
  },
  {
    id: 'related',
    category: 'Fuentes y Dominios',
    label: 'related:',
    placeholder: 'ej. competidor.com',
    desc: 'Identifica sitios web que el algoritmo de Google considera similares o relacionados al dominio que especifiques. Es la herramienta perfecta para descubrir nuevos competidores en tu nicho de mercado, medios alternativos o plataformas con una propuesta de valor análoga.',
    example: 'related:mit.edu',
    color: '#2f81f7',
    icon: 'Network'
  },
  {
    id: 'cache',
    category: 'Fuentes y Dominios',
    label: 'cache:',
    placeholder: 'ej. universidad.edu/tarifas',
    desc: 'Muestra la copia de seguridad (caché) más reciente que Google tiene guardada de una página web concreta. Útil para auditoría forense corporativa: permite ver versiones antiguas de una página, rescatar catálogos que han sido eliminados por la competencia o leer artículos recientemente dados de baja.',
    example: 'cache:competidor.com/precios',
    color: '#2f81f7',
    icon: 'Database'
  },

  // UBICACIÓN DE CONTENIDO
  {
    id: 'intitle',
    category: 'Ubicación del Texto',
    label: 'intitle:',
    placeholder: 'ej. Becas',
    desc: 'Fuerza a que los resultados incluyan la palabra clave proporcionada exclusivamente dentro del "Título HTML" de la página web. Filtra drásticamente el ruido, asegurando que el foco principal del artículo o documento encontrado sea exactamente sobre ese tema y no solo una mención pasajera.',
    example: 'intitle:admisiones',
    color: '#3fb950',
    icon: 'Type'
  },
  {
    id: 'allintitle',
    category: 'Ubicación del Texto',
    label: 'allintitle:',
    placeholder: 'ej. Plan de Estudios 2024',
    desc: 'Similar a "intitle:", pero exige que todas las palabras que escribas a continuación aparezcan juntas o separadas dentro del título de la página web. Si escribes "allintitle: marketing digital", ambas palabras deben estar en el título de los resultados, haciéndolo mucho más estricto.',
    example: 'allintitle:curso marketing digital',
    color: '#3fb950',
    icon: 'AlignLeft'
  },
  {
    id: 'inurl',
    category: 'Ubicación del Texto',
    label: 'inurl:',
    placeholder: 'ej. portal-alumnos',
    desc: 'Encuentra resultados donde tu término de búsqueda forma parte de la dirección web o URL de la página. Ideal para encontrar portales transaccionales, secciones de login ocultas (ej. inurl:admin), o subdirectorios específicos dentro de grandes plataformas educativas.',
    example: 'inurl:calendario-academico',
    color: '#3fb950',
    icon: 'Link'
  },
  {
    id: 'allinurl',
    category: 'Ubicación del Texto',
    label: 'allinurl:',
    placeholder: 'ej. portal pagos',
    desc: 'Al igual que "inurl:", pero obliga a que todas las múltiples palabras que le proveas existan dentro del enlace URL de las páginas encontradas. Excelente para cazar subdominios muy específicos y estructurados de la competencia.',
    example: 'allinurl:portal pagos alumnos',
    color: '#3fb950',
    icon: 'Link2'
  },
  {
    id: 'intext',
    category: 'Ubicación del Texto',
    label: 'intext:',
    placeholder: 'ej. cuotas 2024',
    desc: 'Garantiza que el término especificado se encuentre explícitamente dentro del cuerpo del texto de la página (excluyendo títulos o URLs). Útil si un término es tan común en URLs que necesitas forzar al motor a leer solo el contenido redactado.',
    example: 'intext:"costo de colegiatura"',
    color: '#3fb950',
    icon: 'FileText'
  },

  // TIPO DE DATO Y FORMATO
  {
    id: 'filetype',
    category: 'Tipos de Archivo',
    label: 'filetype:',
    placeholder: 'ej. pdf, docx, xls',
    desc: 'Filtra la búsqueda para devolver únicamente enlaces directos a tipos de archivos con la extensión especificada. Indispensable en investigación de mercado para saltarse las landings comerciales y descargar directamente matrices XLS de precios, planes curriculares en PDF o reportes financieros en PPTX.',
    example: 'filetype:pdf',
    color: '#a371f7',
    icon: 'FileDown'
  },
  {
    id: 'ext',
    category: 'Tipos de Archivo',
    label: 'ext:',
    placeholder: 'ej. csv',
    desc: 'Funciona exactamente igual que "filetype:", filtrando los resultados por la extensión del documento. Puedes usar cualquiera de los dos operadores indistintamente para encontrar bases de datos u hojas de cálculo (xlsx, csv).',
    example: 'ext:csv',
    color: '#a371f7',
    icon: 'FileCode'
  },

  // DEFINICIONES Y CONCEPTOS
  {
    id: 'define',
    category: 'Conceptos',
    label: 'define:',
    placeholder: 'ej. machine learning',
    desc: 'Fuerza al motor de Google a comportarse como un diccionario especializado, extrayendo las definiciones web del término o acrónimo sin necesidad de entrar a páginas de Wikipedia. Muy eficaz para comprender rápidamente jerga técnica B2B o corporativa.',
    example: 'define:LMS',
    color: '#58a6ff',
    icon: 'BookOpen'
  },

  // OPERADORES LÓGICOS Y SINTÁCTICOS
  {
    id: 'exact',
    category: 'Operadores Lógicos',
    label: '" "',
    placeholder: 'ej. Inteligencia Artificial',
    desc: 'Exige la indexación de la frase exacta provista, en el orden exacto. Evita que Google arroje sinónimos o palabras separadas por puntuación. Esencial para rastrear posibles plagios literales, declaraciones institucionales textuales en prensa, o mensajes de error de software exactos.',
    example: '"Plan de estudios 2024"',
    color: '#d29922',
    icon: 'Quote',
    format: (val) => `"${val}"`
  },
  {
    id: 'exclude',
    category: 'Operadores Lógicos',
    label: '-',
    placeholder: 'ej. online',
    desc: 'El operador de exclusión omite términos específicos de la página de resultados. Extraordinario para refinar búsquedas contaminadas y eliminar homonimias corporativas, falsos positivos o resultados de países que no interesan en la prospectación.',
    example: '-gratis',
    color: '#ff3b30',
    icon: 'MinusCircle',
    format: (val) => `-${val}`
  },
  {
    id: 'or',
    category: 'Operadores Lógicos',
    label: 'OR',
    placeholder: 'ej. maestría',
    desc: 'Amplía tu cobertura lógica. Le dice a Google que busque páginas que contengan al menos UNO de los términos involucrados. (El operador OR siempre debe ir en mayúsculas). Perfecto para monitorear conceptos paralelos que significan lo mismo regionalmente.',
    example: 'licenciatura OR pregrado',
    color: '#d29922',
    icon: 'MoreHorizontal'
  },
  {
    id: 'wildcard',
    category: 'Operadores Lógicos',
    label: '*',
    placeholder: 'ej. Asterisco como comodín',
    desc: 'Actúa como un comodín de rescate. Puede representar cualquier palabra o frase desconocida en el medio de una consulta. Úsalo cuando intentes recordar una frase corporativa o plan de estudios, o para encontrar variaciones creativas bajo una misma estructura.',
    example: '"maestría en * digital"',
    color: '#d29922',
    icon: 'Asterisk',
    format: () => `*`
  },
  {
    id: 'around',
    category: 'Operadores Avanzados',
    label: 'AROUND(x)',
    placeholder: 'ej. término1 AROUND(5) término2',
    desc: 'Encuentra documentos donde dos términos clave aparecen separados por un máximo de X palabras entre sí. Útil cuando dos palabras son muy genéricas por separado y necesitas que estén contextual y semánticamente cerca en el mismo párrafo del documento.',
    example: 'inteligencia AROUND(4) pedagogía',
    color: '#ff7b72',
    icon: 'ArrowLeftRight',
    format: (val) => `AROUND(${val})`
  }
];

export const CATEGORIES = [
  'Término General', 
  'Fuentes y Dominios', 
  'Ubicación del Texto', 
  'Tipos de Archivo', 
  'Conceptos',
  'Operadores Lógicos',
  'Operadores Avanzados'
];
