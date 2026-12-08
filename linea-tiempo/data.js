// Datos editables de las actividades del Congreso NEXT UTXJ 2026.
// Las evidencias son fotos generales por día; las imágenes de lunes corresponden
// en orden a las ocho actividades virtuales.
window.CONGRESS_EVENTS = [
  {
    id: "pln-espanol",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "09:00 - 10:00 a.m.",
    type: "Conferencia Virtual",
    title: "De las Palabras a la Inteligencia Artificial: PLN en Español",
    venue: "Modalidad virtual",
    speaker: "Dr. Víctor Giovanni Morales Trujillo",
    evidence: [{ src: "./evidencias/lunes1.png", alt: "Evidencia de la primera sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me interesa aprender cómo una IA interpreta los matices del español; también entiendo que una respuesta depende mucho de los datos y del contexto disponible.",
        "Me quedo pensando en la tokenización, la calidad del corpus y la evaluación: son detalles que no debo dar por resueltos solo porque el modelo parezca funcionar."
      ],
      challenge: "Quiero probar un clasificador de texto en español, comparar resultados con distintos datos y ser autocrítico con los errores antes de decir que quedó bien.",
      conclusion: "Me gustó descubrir otra área de la IA y confirmé que aprender también es reconocer lo que todavía no entiendo. El PLN tiene posibilidades, pero sus límites dependen de cómo se construya y evalúe."
    }
  },
  {
    id: "ia-responsable-inclusiva",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "10:00 - 11:00 a.m.",
    type: "Conferencia Virtual",
    title: "Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa",
    venue: "Modalidad virtual",
    speaker: "Dra. Yenny Villuendas-Rey",
    evidence: [{ src: "./evidencias/lunes2.png", alt: "Evidencia de la segunda sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me hizo cuestionar la idea de que un modelo es justo solo porque obtiene buenos resultados generales; los sesgos pueden esconderse en los datos y afectar de forma distinta a las personas.",
        "Valoro la transparencia y la representación equitativa porque me permiten revisar a quién beneficia una solución y a quién podría dejar fuera."
      ],
      challenge: "Quiero revisar con más cuidado los datos y los errores de mis proyectos, en vez de conformarme con una métrica alta o asumir que mi primera solución es imparcial.",
      conclusion: "Esta sesión me recordó que mejorar una tecnología no significa ignorar sus límites. Para mí, innovar también implica aceptar críticas y explicar con honestidad qué puede hacer el sistema."
    }
  },
  {
    id: "trabajar-con-ia-agentes",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "11:00 a.m. - 12:00 p.m.",
    type: "Conferencia Virtual",
    title: "No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás",
    venue: "Modalidad virtual",
    speaker: "Mtra. Erika Vilches González / Microsoft",
    evidence: [{ src: "./evidencias/lunes3.png", alt: "Evidencia de la tercera sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me interesa aprender a trabajar con LLMs y agentes, pero distingo entre una herramienta que ayuda y una que puede resolver correctamente cualquier tarea.",
        "La supervisión y la verificación me parecen indispensables: como en el deporte, practicar con una herramienta no sustituye desarrollar criterio propio."
      ],
      challenge: "Quiero probar estas herramientas en tareas pequeñas, medir si de verdad me ayudan y revisar sus fallos antes de depender de ellas.",
      conclusion: "Me llevo ganas de seguir aprendiendo, sin perseguir cada novedad a ciegas. Avanzar para mí también significa saber cuándo una decisión necesita mi propio análisis."
    }
  },
  {
    id: "ingenieria-social-mexico",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "1:00 - 2:00 p.m.",
    type: "Conferencia Virtual",
    title: "Hackeando Mentes: La ingeniería Social y su impacto en México",
    venue: "Modalidad virtual",
    speaker: "MGTI. Ricardo Luis Ignacio Sánchez",
    evidence: [{ src: "./evidencias/lunes4.png", alt: "Evidencia de la cuarta sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me hizo revisar mis propios hábitos: la urgencia puede llevarme a confiar demasiado rápido, incluso si conozco recomendaciones de seguridad.",
        "Entendí que la prevención necesita considerar cómo se comunican las personas, no solo instalar herramientas o repetir reglas."
      ],
      challenge: "Quiero practicar cómo verificar mensajes y enlaces antes de actuar, y ser autocrítico cuando detecte que respondí por impulso.",
      conclusion: "Me interesa seguir aprendiendo de seguridad, pero reconozco que ninguna persona está libre de equivocarse. La prevención mejora cuando acepto esa limitación y creo hábitos más cuidadosos."
    }
  },
  {
    id: "ama-exgoogler",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "2:00 - 3:00 p.m.",
    type: "Conferencia Virtual",
    title: "Ask Me Anything: Pregunta lo que quieras a un Ex-Googler y emprendedor en IA Responsable",
    venue: "Modalidad virtual",
    speaker: "Dr. Héctor Pérez-Urbina / Tlanextli Group",
    evidence: [{ src: "./evidencias/lunes5.png", alt: "Evidencia de la quinta sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me interesó escuchar una experiencia profesional y comparar sus decisiones con mis propias ideas sobre cómo crear tecnología útil.",
        "Me quedo con que el impacto y los riesgos deben pensarse desde el inicio; una buena intención no garantiza por sí sola un buen resultado."
      ],
      challenge: "Quiero hacer mejores preguntas y justificar cuándo una solución de IA sí tiene sentido, incluyendo qué límites debo comunicar y cómo evaluar sus efectos.",
      conclusion: "Aprecio este tipo de espacios porque me ayudan a aprender de otros y a cuestionar mis propias suposiciones. No espero tener todas las respuestas, pero sí mantener la disposición de mejorar."
    }
  },
  {
    id: "ia-desarrollo-real",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "3:00 - 4:00 p.m.",
    type: "Conferencia Virtual",
    title: "IA en entornos de desarrollo reales",
    venue: "Modalidad virtual",
    speaker: "Ing. Irving Jahir Ramirez Flores",
    evidence: [{ src: "./evidencias/lunes6.png", alt: "Evidencia de la sexta sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me llamó la atención llevar la IA a tareas reales de desarrollo; también veo que una sugerencia útil puede fallar si ignora el contexto o los requisitos.",
        "Las pruebas y la revisión de código me parecen una forma de comprobar, no de suponer, que la herramienta aportó una mejora."
      ],
      challenge: "Quiero comparar una tarea hecha con y sin asistente, revisar los errores y decidir con autocrítica si realmente mejoró mi trabajo.",
      conclusion: "Me gusta aprender herramientas nuevas, pero no quiero confundir rapidez con calidad. La IA puede ayudarme a avanzar; entender y responder por el resultado sigue siendo mi responsabilidad."
    }
  },
  {
    id: "navegacion-robot-movil",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "4:00 - 5:00 p.m.",
    type: "Conferencia Virtual",
    title: "Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration",
    venue: "Modalidad virtual",
    speaker: "Mtro. Alexander Agudelo Cardenas",
    evidence: [{ src: "./evidencias/lunes7.png", alt: "Evidencia de la séptima sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me atrae cómo un robot conecta lenguaje, percepción y movimiento; por mi gusto por el deporte, me interesa especialmente cómo se transforma una instrucción en una acción coordinada.",
        "También veo un límite importante: una orden ambigua o un entorno distinto al de entrenamiento puede cambiar por completo el resultado."
      ],
      challenge: "Quiero aprender cómo se integran percepción y planificación, y pensar pruebas para instrucciones ambiguas y situaciones nuevas, no solo para las que salen bien.",
      conclusion: "Me pareció una aplicación que invita a aprender más, pero también a ser realista: cuando la IA interactúa con el mundo físico, reconocer sus limitaciones es parte de diseñar con responsabilidad."
    }
  },
  {
    id: "datos-decisiones",
    day: "lunes",
    dayLabel: "Lunes 23 Nov",
    date: "2026-11-23",
    time: "5:00 - 6:00 p.m.",
    type: "Conferencia Virtual",
    title: "Análisis de datos para la toma de decisiones estratégicas",
    venue: "Modalidad virtual",
    speaker: "Dra. Lesly Katherin Herrera Riveros",
    evidence: [{ src: "./evidencias/lunes8.png", alt: "Evidencia de la octava sesión virtual del lunes" }],
    reflection: {
      interests: [
        "Me interesa que los datos sirvan para responder preguntas concretas; una gráfica atractiva no necesariamente significa que la conclusión sea correcta.",
        "Me quedo con la importancia de revisar calidad, contexto e incertidumbre antes de interpretar una métrica como una verdad definitiva."
      ],
      challenge: "Quiero empezar mis análisis definiendo qué necesito saber, revisar los datos y cuestionar si mis indicadores realmente respaldan la conclusión.",
      conclusion: "Aprendí que mejorar una decisión requiere revisar también cómo llegué a ella. Los datos ayudan, pero tienen límites y necesito interpretarlos con criterio."
    }
  },
  {
    id: "marcha-humana-ia",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "09:00 - 9:50 a.m.",
    type: "Conferencia Presencial",
    title: "Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales",
    venue: "Centro Cultural Xicotepec",
    speaker: "Dr. Juan Carlos González Islas",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Como me gusta el deporte, me dio curiosidad ver cómo la IA puede ayudar a observar la marcha y el movimiento con más detalle.",
        "También entendí que una medición no cuenta toda la historia: hacen falta datos confiables y la interpretación de especialistas."
      ],
      challenge: "Quiero aprender cómo se capturan datos de movimiento y qué límites tienen, evitando sacar conclusiones sobre una persona a partir de una muestra pequeña.",
      conclusion: "La sesión conectó mi interés por el deporte con la tecnología. Me entusiasma aprender más, aunque sé que una predicción no reemplaza la valoración profesional."
    }
  },
  {
    id: "estado-actual-ia",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "9:50 - 10:40 a.m.",
    type: "Conferencia Presencial",
    title: "Estado Actual de la Inteligencia Artificial",
    venue: "Centro Cultural Xicotepec",
    speaker: "Dr. Felix Agustín Castro Espinoza",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Me gusta aprender cosas nuevas y por eso me interesó conocer el estado actual de la IA; al mismo tiempo, quiero separar lo que ya funciona de lo que todavía es expectativa.",
        "Me quedo con la necesidad de reconocer límites en razonamiento, datos y confiabilidad, incluso cuando una demostración resulta convincente."
      ],
      challenge: "Quiero seguir aprendiendo con fuentes confiables y pruebas propias, cuestionando mis conclusiones en lugar de adoptar una herramienta solo porque está de moda.",
      conclusion: "Me llevo curiosidad, pero también una postura autocrítica: mejorar en TI implica actualizarme y aceptar que todavía hay cosas que no sé o que la tecnología no resuelve."
    }
  },
  {
    id: "seguridad-ia",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "10:40 - 11:30 a.m.",
    type: "Conferencia Presencial",
    title: "Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial",
    venue: "Centro Cultural Xicotepec",
    speaker: "Ing. Sergio Cruz Molina",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Me interesó que la IA pueda apoyar la defensa, pero también crear nuevos riesgos; una herramienta no hace seguro un sistema por sí sola.",
        "La seguridad requiere práctica constante y revisar los controles, igual que mejorar una habilidad exige reconocer en qué todavía fallo."
      ],
      challenge: "Quiero incorporar revisiones de seguridad desde el inicio de mis proyectos y no esperar a que algo falle para preguntarme qué pude haber previsto.",
      conclusion: "La charla me hizo pensar de forma crítica sobre mis propios diseños: innovar me motiva, pero debo entender sus riesgos y aceptar que la protección nunca es una tarea terminada."
    }
  },
  {
    id: "machine-learning-salud",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "12:00 - 12:50 p.m.",
    type: "Conferencia Presencial",
    title: "Machine Learning: aplicaciones en la salud",
    venue: "Centro Cultural Xicotepec",
    speaker: "Dra. Abril Valeria Uriarte Arcia",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Me interesó cómo el aprendizaje automático puede encontrar patrones en datos de salud, aunque un patrón no significa automáticamente que exista un diagnóstico.",
        "Entendí que la privacidad, la explicación y el costo de equivocarse importan tanto como el rendimiento del modelo."
      ],
      challenge: "Quiero aprender a comparar métricas y analizar falsos positivos y negativos, sin afirmar más de lo que los datos permiten concluir.",
      conclusion: "Me entusiasma que la tecnología pueda apoyar la salud, pero reconozco sus límites: los modelos deben probarse con rigor y no reemplazar el criterio de profesionales."
    }
  },
  {
    id: "diagnostico-medico-aumentado",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "12:50 - 1:40 p.m.",
    type: "Conferencia Presencial",
    title: "La transición hacia el diagnóstico Médico Aumentado por IA",
    venue: "Centro Cultural Xicotepec",
    speaker: "Dr. Antonio Alarcón Paredes",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Me interesó la idea de que la IA acompañe el diagnóstico y aporte señales, sin asumir que una recomendación automatizada es necesariamente correcta.",
        "Para que esa ayuda sea útil, los resultados deben ser claros y revisables por quienes conocen el contexto clínico."
      ],
      challenge: "Quiero aprender a diseñar apoyos que expliquen sus resultados y reconocer cuándo el modelo no tiene suficiente información para responder.",
      conclusion: "Esta sesión reforzó mi interés por aprender IA aplicada, pero también mi cautela: una herramienta responsable debe mostrar sus límites y dejar espacio al criterio humano."
    }
  },
  {
    id: "ia-apnea-obstructiva",
    day: "miercoles",
    dayLabel: "Miércoles 25 Nov",
    date: "2026-11-25",
    time: "1:40 - 2:30 p.m.",
    type: "Conferencia Presencial",
    title: "Descifrando el sueño: El impacto de la Inteligencia Artificial en la Apnea Obstructiva",
    venue: "Centro Cultural Xicotepec",
    speaker: "Dr. Elías Jesús Ventura Molina",
    evidence: [{ src: "./evidencias/miercoles.jpg", alt: "Evidencia general de las conferencias presenciales del miércoles 25 de noviembre" }],
    reflection: {
      interests: [
        "Me llamó la atención aplicar IA a señales del sueño para estudiar la apnea; me interesa cómo la tecnología puede ayudar a detectar patrones difíciles de notar.",
        "También veo que una señal incompleta o una población distinta puede limitar lo que el modelo aprende y la confianza que merece."
      ],
      challenge: "Quiero aprender cómo se evalúan modelos con señales de salud y preguntar qué tan bien funcionan fuera de los datos con los que se probaron.",
      conclusion: "Me pareció una aplicación interesante y concreta. Mi conclusión es que aprender más sobre IA también implica no perder de vista la incertidumbre de cada predicción."
    }
  },
  {
    id: "ingenieria-prompts-llms",
    day: "jueves",
    dayLabel: "Jueves 26 Nov",
    date: "2026-11-26",
    time: "8:00 a.m. - 1:00 p.m.",
    type: "Taller",
    title: "Ingeniería de Prompts y LLMs: Integración de Modelos de Lenguaje Avanzados en Aplicaciones con Python",
    venue: "Laboratorio 1",
    speaker: "M.C.I.C. Alan Carlos Curiel Consuelos, M.C.C. Antonello Garibaldi Rodríguez y D.C.C. Emmanuel Alejandro Ruiz Fonseca",
    evidence: [{ src: "./evidencias/jueves.jpg", alt: "Evidencia del taller presencial de ingeniería de prompts del jueves 26 de noviembre" }],
    reflection: {
      interests: [
        "Me gustó pasar de la curiosidad por los prompts a pensar cómo integrar un LLM en Python; disfruto aprender practicando y mejorando una solución paso a paso.",
        "Me quedó claro que una instrucción bien escrita no elimina los errores: el contexto, las pruebas y la validación siguen siendo necesarios."
      ],
      challenge: "Quiero crear un prototipo pequeño, probar distintos prompts y registrar cuándo falla, en vez de quedarme solo con los ejemplos que funcionan.",
      conclusion: "El taller me motivó a seguir practicando. Como en el deporte, mejorar requiere repetir y corregir; en este caso también debo aceptar que un LLM puede equivocarse y diseñar alrededor de ese límite."
    }
  },
  {
    id: "demostracion-proyectos",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "9:00 a.m.",
    type: "Demostración",
    title: "6ª Demostración de Proyectos Integradores 2026",
    venue: "Cancha Techada · Área de Tecnologías de la Información",
    speaker: "Estudiantes del Área de Tecnologías de la Información",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me motivó ver a estudiantes llevar sus ideas a proyectos concretos; disfruto observar distintas formas de aprender y resolver problemas.",
        "También me fijé en que presentar un proyecto exige explicar sus decisiones, reconocer lo que falta y colaborar para que la solución mejore."
      ],
      challenge: "Quiero trabajar mis proyectos con metas claras, probarlos de forma honesta y pedir retroalimentación para saber qué puedo mejorar antes de presentarlos.",
      conclusion: "La muestra me inspiró a seguir aprendiendo y construyendo. También me recordó que ser autocrítico no es restar valor al esfuerzo, sino identificar el siguiente paso."
    }
  },
  {
    id: "duilio-carrillo",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "10:30 - 11:00 a.m.",
    type: "Conferencia Magistral",
    title: "Conferencia Magistral",
    venue: "Cancha Techada",
    speaker: "Atleta Duilio Jared Carrillo González",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Como me gusta el deporte, me interesó especialmente escuchar a un atleta y pensar en la disciplina que exige entrenar y mejorar con constancia.",
        "Relacioné esa experiencia con mis estudios: equivocarme o no avanzar al ritmo esperado no significa que no pueda aprender, pero sí que debo revisar mi proceso."
      ],
      challenge: "Quiero ponerme metas realistas, mantener la constancia y evaluar mis avances sin compararme de forma injusta ni ignorar lo que todavía me cuesta.",
      conclusion: "Esta conferencia conectó directamente con algo que disfruto. Me recordó que mejorar en el deporte y en TI requiere esfuerzo, paciencia y autocrítica, además de reconocer cuándo necesito ajustar el plan."
    }
  },
  {
    id: "ia-tu-sabes",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "11:00 - 11:30 a.m.",
    type: "Conferencia Presencial",
    title: "¿IA-tu sabes?",
    venue: "Cancha Techada",
    speaker: "L.S.C.A. Raúl Eduardo Gonzalez Argote",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me hizo revisar cuánto entiendo realmente de IA y cuánto podría estar repitiendo por entusiasmo o por lo que escucho de otras personas.",
        "Me gusta aprender herramientas nuevas, pero también quiero reconocer cuándo no conozco suficiente para confiar en sus respuestas."
      ],
      challenge: "Quiero investigar y probar las herramientas antes de recomendarlas, y poder explicar tanto sus posibilidades como sus limitaciones.",
      conclusion: "Me quedo con una curiosidad más crítica: aprender algo nuevo también significa comprobarlo y aceptar que una respuesta convincente puede estar equivocada."
    }
  },
  {
    id: "copilotos-aula",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "11:30 a.m. - 12:00 p.m.",
    type: "Conferencia Presencial",
    title: "Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA",
    venue: "Cancha Techada",
    speaker: "Ing. Fernando Alberto Aguilar Cano",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me interesa usar copilotos para explorar código y algoritmos, pero no quiero confundir recibir una respuesta con haber aprendido el concepto.",
        "La revisión crítica me parece clave para detectar errores y convertir la herramienta en apoyo, no en sustituto de mi práctica."
      ],
      challenge: "Quiero comparar soluciones con ayuda de un copiloto y después explicar por mi cuenta por qué funcionan, incluyendo qué partes todavía me cuestan.",
      conclusion: "La IA puede ayudarme a mejorar si la uso con intención. Mi aprendizaje sigue dependiendo de practicar, equivocarme y revisar con honestidad lo que comprendí."
    }
  },
  {
    id: "de-que-escuela-vienes",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "12:45 - 1:30 p.m.",
    type: "Conferencia Presencial",
    title: "¿De qué escuela vienes?",
    venue: "Cancha Techada",
    speaker: "I.T.I.C Rodolfo J. Cuevas Cabrera",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me hizo pensar en mi propio camino y en cómo cada experiencia de estudio, práctica y deporte aporta algo distinto a mi formación.",
        "Comparar trayectorias me recuerda que no todos avanzamos igual y que puedo aprender de otros sin dejar de reconocer mis propias áreas por fortalecer."
      ],
      challenge: "Quiero buscar oportunidades para aprender, pedir retroalimentación y definir metas que me reten sin dejar de ser realistas con mi punto de partida.",
      conclusion: "Me llevo una reflexión personal sobre cómo quiero crecer. No tengo que saberlo todo ahora; puedo avanzar con constancia, curiosidad y autocrítica."
    }
  },
  {
    id: "codigo-al-dato",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "1:30 - 2:15 p.m.",
    type: "Conferencia Presencial",
    title: "Del Código al Dato: Construyendo la Tecnología del Futuro",
    venue: "Cancha Techada",
    speaker: "Ing. Uriel Arturo Leal Romero",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me interesó conectar lo que programo con los datos que utiliza una solución; quiero aprender a construir proyectos cada vez más completos.",
        "También me parece importante no asumir que más datos garantizan mejores resultados: su calidad y contexto pueden limitar lo que concluyo."
      ],
      challenge: "Quiero documentar de dónde vienen los datos de mis proyectos y probar si realmente responden a la necesidad que me planteé.",
      conclusion: "La conferencia me dio ganas de seguir aprendiendo sobre software y datos. Mi reto será mejorar sin perder de vista que una solución tiene límites y debe evaluarse con cuidado."
    }
  },
  {
    id: "personas-procesos-innovacion",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "2:15 - 3:00 p.m.",
    type: "Conferencia Presencial",
    title: "Más Allá del Producto: Personas, Procesos e Innovación",
    venue: "Cancha Techada",
    speaker: "I.T.I.C. Edith Calva Pacheco",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me identifiqué con la importancia del equipo: como en el deporte, el resultado no depende solo de una persona, sino de cómo se colabora y se comunica.",
        "Me hizo pensar que una solución puede ser técnicamente buena y aun así no funcionar si no considera a quienes la usan."
      ],
      challenge: "Quiero escuchar más a mis compañeros y usuarios, aceptar observaciones sobre mi trabajo y revisar mis ideas antes de asumir que son las mejores.",
      conclusion: "Me llevo una perspectiva que conecta con mi gusto por el trabajo en equipo. Mejorar un producto también requiere mejorar la forma en que colaboramos y reconocer lo que no estamos haciendo bien."
    }
  },
  {
    id: "ecosistemas-digitales",
    day: "viernes",
    dayLabel: "Viernes 27 Nov",
    date: "2026-11-27",
    time: "3:00 - 3:45 p.m.",
    type: "Conferencia Presencial",
    title: "Ecosistemas Digitales",
    venue: "Cancha Techada",
    speaker: "M.B.A. Perla Salcedo Sánchez",
    evidence: [
      { src: "./evidencias/viernes.jpg", alt: "Evidencia general del programa presencial del viernes 27 de noviembre" },
      { src: "./evidencias/viernes1.jpg", alt: "Segunda fotografía de evidencia del viernes 27 de noviembre" }
    ],
    reflection: {
      interests: [
        "Me interesó mirar las tecnologías como partes conectadas, no como herramientas aisladas; cada componente puede influir en los demás.",
        "También entendí que esa conexión trae límites y responsabilidades: interoperar requiere cuidar la seguridad, la confianza y el uso de los datos."
      ],
      challenge: "Quiero aprender a identificar dependencias en mis proyectos y revisar qué podría fallar si cambia un servicio o si los datos no están disponibles.",
      conclusion: "Cierro el congreso con ganas de seguir explorando y mejorar mi criterio. Para mí, ser autocrítico también es mirar el sistema completo y reconocer que ninguna solución funciona sin límites ni contexto."
    }
  }
];
