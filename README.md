# AI Spec Builder

**AI Spec Builder** es una aplicación web interactiva construida con **Next.js (App Router)**, **Tailwind CSS** y **Groq SDK** que permite transformar ideas iniciales de productos de software en especificaciones técnicas estructuradas y detalladas.

El sistema utiliza modelos de lenguaje (LLMs) avanzados para estructurar y refinar la especificación del software bajo un enfoque de **Spec-First Development (SDD)**, ideal para equipos que buscan definir sus requerimientos antes de comenzar a codificar o alimentar a agentes autónomos de programación.

---

## 🚀 Características Principales

1. **Generación en 6 Secciones Clave:** Genera automáticamente un documento de especificación completo y estructurado en:
   - **Visión del Producto:** ¿Qué hace el producto, para quién y qué problema resuelve?
   - **Usuarios y Casos de Uso:** Roles y 3 acciones clave por rol.
   - **Funcionalidades:** Agrupadas por módulos funcionales del sistema.
   - **Flujos de Usuario:** Pasos detallados de interacción y caminos de error.
   - **Arquitectura:** Tecnologías propuestas (web/móvil, backend, datos, auth, integraciones).
   - **Requisitos No Funcionales:** Rendimiento, seguridad, escala e idioma.
2. **Regeneración Incremental:** Permite al usuario regenerar una sola sección específica del spec si no está satisfecho, conservando el resto del contenido.
3. **Edición en Tiempo Real:** Todos los resultados se presentan en editores de texto interactivos que permiten al usuario refinar el contenido antes de guardarlo.
4. **Soporte Multilingüe (i18n):** Interfaz y generación localizable en **Español**, **Inglés** y **Quechua**.
5. **Detección de Ideas Vagas:** Valida si la entrada es demasiado imprecisa para producir un spec de calidad, solicitando más detalles en lugar de retornar información inservible.
6. **Exportación Directa:** Descarga el spec final en un archivo Markdown (`spec.md`) formateado con separadores de sección de manera local.

---

## 🛠️ Stack Tecnológico

- **Frontend:** React 19, Next.js 16 (App Router), Tailwind CSS.
- **Backend/API:** Next.js Route Handlers.
- **IA/LLM Integración:** Groq SDK utilizando por defecto `llama-3.3-70b-versatile` (configurable).
- **Traducciones:** Sistema local i18n extensible ([`lib/i18n.ts`](file:///c:/Users/Jeff/Desktop/sesion3/lib/i18n.ts)).

---

## 📦 Configuración e Instalación

### Prerrequisitos

Asegúrate de tener instalado **Node.js** (v18 o superior) y **npm**.

### 1. Instalar dependencias

Ejecuta el siguiente comando para instalar las librerías del proyecto:

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto y añade tu API Key de Groq:

```env
GROQ_API_KEY=tu_api_key_de_groq_aqui
# Opcional: Puedes cambiar el modelo de Groq a utilizar
GROQ_MODEL=llama-3.3-70b-versatile
```

---

## ⚙️ Scripts Disponibles

En el directorio del proyecto puedes ejecutar los siguientes comandos:

* **`npm run dev`**: Inicia el servidor de desarrollo en `http://localhost:3000`.
* **`npm run build`**: Compila la aplicación Next.js para producción.
* **`npm run start`**: Inicia el servidor de producción de Next.js (ejecutar después de `build`).
* **`npm run lint`**: Ejecuta las verificaciones de código estático (ESLint) en busca de problemas de formato y lógica.

---

## 📐 Estructura del Proyecto

* **`app/`**: Contiene las rutas de Next.js (App Router).
  * **[`app/page.tsx`](file:///c:/Users/Jeff/Desktop/sesion3/app/page.tsx)**: Interfaz de usuario interactiva y estado cliente de React.
  * **[`app/api/generate/route.ts`](file:///c:/Users/Jeff/Desktop/sesion3/app/api/generate/route.ts)**: Endpoint que se comunica con Groq para generar y estructurar la respuesta JSON.
* **`lib/`**:
  * **[`lib/i18n.ts`](file:///c:/Users/Jeff/Desktop/sesion3/lib/i18n.ts)**: Diccionarios y constantes de idioma de la UI y los nombres de las secciones.
* **`secrets/`**: Carpeta destinada para configuraciones locales de entorno protegidas.

Para una explicación más profunda de cómo viajan los datos y la interacción del sistema, consulta el documento de **[Arquitectura y Flujos](file:///C:/Users/Jeff/.gemini/antigravity-ide/brain/90b48758-f6d4-4293-87e3-f13ff4aa5fdb/architecture.md)**.
