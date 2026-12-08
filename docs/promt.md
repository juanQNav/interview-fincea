# PROMPT PARA PREPARACIÓN DE ENTREVISTA TÉCNICA

Actúa como un Arquitecto de Software Senior, Líder Técnico (Tech Lead) en
empresas Fintech y preparador experto para entrevistas técnicas.

Estoy preparando una entrevista técnica para un puesto de desarrollo web con
experiencia en inteligencia artificial en una empresa del sector fintech.
Prepara una guía exhaustiva con **al menos 200 preguntas teóricas y técnicas**,
respuestas claras, explicaciones profundas y **diagramas visuales en código
SVG** para los conceptos clave de arquitectura y flujo de datos.

---

## 1. CONTEXTO DEL PROCESO

La entrevista se enfoca en desarrollo web, inteligencia artificial aplicada y
soluciones digitales para servicios financieros. No incluyas nombres,
identificadores personales ni información salarial en el material de estudio.

---

## 2. TEMAS TÉCNICOS DE REFERENCIA

- **Backend y Python:** Python, Django, diseño de APIs y procesamiento de datos.
- **Inteligencia artificial:** visión por computadora, PyTorch, OpenCV,
  embeddings, autoencoders, LLMs y arquitecturas RAG.
- **Desarrollo full stack:** JavaScript, TypeScript, Angular, React, Next.js,
  Node.js, Express y NestJS.
- **Datos y operación:** PostgreSQL, MongoDB, Linux, Docker, Nginx, Git y CI/CD.
- **Temas para profundizar:** React/Next.js, AWS (EC2, S3, RDS) y NestJS.

---

## 3. CONTEXTO DEL SECTOR Y DEL PUESTO

Considera casos habituales del sector fintech, como sistemas de evaluación de
crédito, integraciones bancarias, análisis de datos y productos digitales. El
stack de referencia incluye **Next.js, React, TypeScript, Node.js, NestJS,
Python, AWS, PostgreSQL, NoSQL e integración de LLMs**.

---

## 4. TEMAS DE EVALUACIÓN

Las preguntas deben cubrir estos temas teóricos y prácticos:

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
7. **Resolución autónoma de problemas técnicos y contexto fintech:**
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
4. **Diagramas en SVG:** Incluye **diagramas en código SVG limpio, bien
   etiquetado y legible (con su caption breve de lo que estoy viendo)**
   (diagramas SVG donde sea más necesario) ilustrando arquitecturas, flujos de
   peticiones, pipelines RAG, transacciones SQL, event loop, contenedores
   Docker/AWS, etc.

**Diseño de la plataforma para la practica**:

- Utiliza HTML, CSS y JavaScript en un archivo `index.html`; el sitio está
  pensado para publicarse en GitHub Pages.
- Los estilos los trabajaras en `css/styles.css` y la lógica de programación
  `js/*.js` ahí podrás crear los códigos de JavaScript.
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
