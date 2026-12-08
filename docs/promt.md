# PROMT PARA PREPARACIÓN DE ENTREVISTA FINCEA

Actúa como un Arquitecto de Software Senior, Líder Técnico (Tech Lead) en
empresas Fintech y preparador experto para entrevistas técnicas.

Mañana **martes 8 de diciembre de 2026 a las 12:00 hrs** tengo una entrevista
técnica presencial con **Erick Galindo Chávez**, Líder de Desarrollo en
**Fincea** (`https://fincea.com/`), para la vacante de **Desarrollador Web con
experiencia en IA**. Necesito que me prepares una guía de estudio exhaustiva con
**al menos 200 preguntas teóricas y técnicas**, con sus respuestas claras,
explicaciones profundas y **diagramas visuales en código SVG** para los
conceptos clave de arquitectura y flujo de datos.

---

## 1. CONTEXTO COMPLETO DEL PROCESO HASTA AHORA

- **Fase 1 (Superada):** Entrevista filtro con una reclutadora externa de
  _REDagencia Headhunters_. Validaron mis referencias laborales y envié mi CV
  actualizado y el _Reporte de Alineación al Perfil_.
- **Fase 2 (Mañana):** Entrevista presencial directa con el cliente final
  (**Fincea**), empresa del sector fintech/servicios financieros y soluciones
  digitales.
- **Oferta económica:** $20,000 MXN mensuales, prestaciones de ley, bonos por
  cumplimiento de objetivos y vales de gasolina.

---

## 2. MI PERFIL REAL (FORTALEZAS Y PUNTOS DÉBILES)

- **Formación:** Egresado de Ingeniería en Sistemas Inteligentes por la UASLP
  (Dic. 2025).
- **Mis fortalezas reales:**
  - **Python (mi mayor fuerte):** Desarrollo backend con **Django**, pipelines
    de IA, visión por computadora (PyTorch, OpenCV, CNN, U-Net, SAM), embeddings
    y autoencoders (con publicación científica en _Oxford University Press_).
  - **IA Aplicada y LLMs:** Diseño e implementación desde cero de una aplicación
    web con **arquitectura RAG** (Retrieval-Augmented Generation) para el
    Repositorio Institucional de la UASLP (procesamiento de documentos,
    embeddings, PostgreSQL, Django, Angular).
  - **Orquestación de Agentes de IA:** Flujo diario de desarrollo usando agentes
    para generación de código y un agente auditor que valida calidad, seguridad
    y estándares antes de mi revisión manual.
  - **Full Stack en producción:** Desarrollo de un Sistema Punto de Venta (POS)
    desde cero para _Abarrotes Quistian_ (Angular, Express.js, MongoDB) y
    despliegues en servidores Linux con **Docker, Nginx, Git y flujos CI/CD**.
- **Mis áreas de oportunidad (donde necesito reforzar teoría y equivalencias):**
  - **Next.js / React:** Lo he utilizado principalmente mediante agentes de IA
    (con Prisma), pero no lo he programado manualmente a profundidad como
    **Angular** (que sí domino).
  - **Nube (AWS):** He desplegado en servidores Linux on-premise/VPS con Docker
    y Nginx, pero **no tengo experiencia directa administrando AWS** (EC2, S3,
    RDS).
  - **NestJS:** No lo he usado directamente, aunque domino Express.js, Django y
    la arquitectura modular/inyección de dependencias de Angular.

---

## 3. QUIÉN ES MI ENTREVISTADOR (ERICK GALINDO CHÁVEZ)

- **Cargo actual:** Líder de Desarrollo en **Fincea** (arquitecturas full-stack
  para sistemas de _credit scoring_, integraciones bancarias y plataformas de
  análisis de datos impulsadas por IA).
- **Formación:** Ingeniero en Computación por la **UASLP** (2015–2020) — misma
  facultad que yo.
- **Experiencia previa relevante:** 5+ años construyendo soluciones fintech,
  automatización de e-commerce (procesando 100K+ devoluciones), plataformas
  inmobiliarias, CRMs y ERPs/MRPs industriales.
- **Stack diario de Erick:** **Next.js, React, TypeScript, Node.js, NestJS,
  Python, AWS (EC2, S3), bases de datos SQL (PostgreSQL) / NoSQL, e integración
  de AI/LLMs** (sistemas de recomendación con Python + LLMs, sincronización en
  tiempo real, manejo de cientos de miles de registros).

---

## 4. LO QUE ME EVALUARON EN EL REPORTE DE ALINEACIÓN Y LA VACANTE

Las preguntas y requisitos clave que debo dominar teórica y técnicamente son:

1. **Desarrollo de software y aplicaciones web:** Arquitectura cliente-servidor,
   ciclo de vida de una petición HTTP, SPA vs SSR, aplicaciones monolíticas vs
   microservicios.
2. **Lenguajes de programación:** **Python**, **JavaScript / TypeScript**
   (tipado estático, asincronía, event loop, promesas, decoradores) y nociones
   de **PHP**.
3. **Continuidad, mantenimiento y sistemas en producción:** Refactorización de
   código legado, adición de módulos sin romper producción, manejo de logs,
   monitoreo y diagnóstico de errores en vivo.
4. **Bases de datos SQL, estructuras de datos, APIs REST, microservicios y
   Git:** Diseño relacional en **PostgreSQL**, índices, transacciones ACID
   (crucial en fintech), optimización de consultas, diseño y seguridad de **APIs
   REST** (JWT, OAuth, CORS, rate limiting, códigos HTTP), estructuras de
   datos/algoritmos, Docker, Nginx y flujos **Git / CI/CD**.
5. **Integración profesional de IA y automatizaciones:** Arquitecturas **RAG**
   (chunking, embeddings, bases de datos vectoriales, búsqueda semántica,
   mitigación de alucinaciones), consumo de APIs de LLMs, agentes autónomos,
   function calling / tool use y automatización de procesos de negocio.
6. **Desarrollo sin IA y validación de código generado por IA:** Fundamentos
   puros de ingeniería de software, pruebas unitarias y de integración, revisión
   de código (Code Review), detección de vulnerabilidades (OWASP) y deuda
   técnica generada por LLMs.
7. **Resolución autónoma de problemas técnicos y contexto Fintech (Fincea):**
   Análisis de cuellos de botella, estimación de tiempos, manejo de
   concurrencia/consistencia de datos en operaciones financieras y sistemas de
   _credit scoring_.

---

## 5. INSTRUCCIONES PARA GENERAR EL CUESTIONARIO (200 PREGUNTAS + SVG)

Genera un banco de **200 preguntas técnicas y teóricas** (del nivel Junior-Mid a
Mid-Senior) organizadas estratégicamente en los siguientes **8 módulos (25
preguntas por módulo)**:

- **Módulo 1 (P1–P25):** Python Avanzado, Django y Desarrollo Backend.
- **Módulo 2 (P26–P50):** JavaScript, TypeScript, Node.js, Express y
  equivalencias con NestJS.
- **Módulo 3 (P51–P75):** Desarrollo Frontend: Angular (mi fuerte) vs React /
  Next.js (SSR, CSR, hidratación, estado).
- **Módulo 4 (P76–P100):** Bases de Datos SQL (PostgreSQL), Optimización,
  Transacciones ACID y NoSQL (MongoDB).
- **Módulo 5 (P101–P125):** Diseño de APIs REST, Seguridad Web (OWASP, JWT) y
  Arquitectura Fintech (Credit Scoring, Integraciones Bancarias, Idempotencia).
- **Módulo 6 (P126–P150):** Inteligencia Artificial Generativa, LLMs,
  Arquitectura RAG, Embeddings y Agentes.
- **Módulo 7 (P151–P175):** DevOps, Linux, Docker, Nginx, Git/CI-CD y
  Fundamentos de Nube AWS (EC2, S3, RDS traducidos desde Linux/Docker).
- **Módulo 8 (P176–P200):** Ingeniería de Software Pura, Estructuras de Datos,
  Testing, Validación de Código generado por IA y Casos Prácticos de Resolución
  de Problemas en Producción.

## Formato y Diseño

**Formato obligatorio para cada pregunta:**

1. **Pregunta:** Clara y directa (como la haría un Tech Lead en entrevista).
2. **Respuesta directa (Elevator Pitch):** 2 a 3 líneas listas para decir
   verbalmente con seguridad.
3. **Explicación técnica profunda:** Detalle de cómo funciona por debajo y cómo
   conectarlo con mi experiencia (o cómo hacer el "puente conceptual" si es algo
   de AWS/Next.js/NestJS).
4. **Diagramas en SVG:** Incluye al menos **2 a 3 diagramas en código SVG
   limpio, bien etiquetado y legible por cada módulo (con su caption breve de lo
   que estoy viendo)** (diagramas SVG donde sea más necesario) ilustrando
   arquitecturas, flujos de peticiones, pipelines RAG, transacciones SQL, event
   loop, contenedores Docker/AWS, etc.

**Diseño de la plataforma para la practica**:

- Vas a utilizar HTML, CSS y JavaScript. Un archivo `index.html` ya que pienso
  desplegarlo en github pages.
- Puedes utilizar `gh` utilizando a donde apunta el upstream del workspace de
  github actual, el cual es el repo donde se harán los push.
- Los estilos los trabajaras en `css/styles.csss` y la lógica de programación
  para el dinamismo de la pagina lo harás en `js/*.js` ahí podrás crear los
  códigos de JavaScript.
- Debe ser responsivo para laptops y celulares.
- Utiliza el estilo de catpuccin.
- Sí incluyes fragmentos de código, que sean comprensibles, cortos y visualmente
  se note la sintaxis cual si fuera un editor de código.
- Las preguntas se presentan como un tipo flashcards.
- Debo poder marcar las que no sé, las que no tengo muy claras y las que sí sé.
- Guardas el progreso en el local storage.
- Deben verse los temas y poder indicar que tema trabajar (los módulos con algún
  nombre de temática que pueda identificarse) así sea desde el inicio ver los
  cards de los módulos para indicar cual iniciar, o todos (sí estamos en todos
  ahí mismo debemos poder cambiar).
- Hay que poder visualizar el progreso, puntaje en cuanto a los no sé, no tengo
  muy claro, y sé.
- por modulo o por todos, debe ser posible hacer un shuffle, que se active o
  desactive, cada que se active deber ser un nuevo orden.

**Nota**:

La intención es poder recorrer todos los temas, para empaparme lo mejor que se
pueda. Y así obtener un buen resultado de esta entrevista, por lo tanto trata de
ser claro y conciso, también hay que ser coherente en cuanto a la alineación de
los temas.
