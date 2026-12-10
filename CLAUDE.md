@AGENTS.md

# Lago Dental: sitio informativo del consultorio

## Contexto
Sitio web informativo del consultorio odontológico Lago Dental (Ecuador). Muestra quiénes son los profesionales (título y especialidad), qué servicios ofrece cada uno, una explicación breve de los tratamientos poco conocidos, dónde queda el consultorio, los horarios y cómo contactarlos.

- Las citas y consultas se piden por WhatsApp o teléfono. El sitio no guarda datos de pacientes.
- Fase actual: sitio informativo estático. Sin base de datos, login, formularios que guarden datos ni CMS.
- Idioma: español de Ecuador, tratando de "usted" (confirmar tono con el consultorio).
- Público: pacientes de todas las edades, incluidas personas mayores. La mayoría llegará desde el celular.

## Stack
Next.js (la versión que instale `create-next-app@latest`; confírmala en `package.json`), App Router, sin `src/`, alias `@/`, React, TypeScript, Tailwind v4 (tokens en `@theme inline` dentro de `app/globals.css`), `next/font/google`, `next/image`.

- Esta versión de Next.js tiene cambios respecto a lo que conoces. Antes de usar una API nueva, lee la guía correspondiente en `node_modules/next/dist/docs/`.
- Cache Components está desactivado: es incompatible con la exportación estática (`output: "export"`). No lo actives.
- Publicación como sitio estático (`output: "export"`, `images.unoptimized: true`) en Cloudflare Pages. No uses API routes, rewrites, redirects, headers en next.config ni nada que necesite servidor. Las rutas dinámicas necesitan `generateStaticParams`.
- Entorno del autor: Windows + PowerShell, con el proyecto fuera de OneDrive (`node_modules` dentro de una carpeta sincronizada da problemas).
- Comandos: `npm run dev`, `npm run lint`, `npm run build`.

## Estructura
- `lib/clinica.ts`: nombre, dirección, enlace a Google Maps, horarios, teléfono, WhatsApp, correo, redes.
- `lib/profesionales.ts`: slug, nombre, título, especialidad, bio corta, foto opcional, lista de slugs de servicios.
- `lib/servicios.ts`: slug, nombre, especialidad, resumen de una línea, explicación para pacientes, `revisado` (boolean).
- Los componentes no llevan texto real escrito a mano: todo sale de `lib/`.
- Páginas: inicio, `/servicios`, `/servicios/[slug]`, `/equipo`, `/contacto`.
- Imágenes: logo en `public/logo/`, fotos en `public/fotos/` (máximo 1920 px de ancho y menos de 500 KB cada una).

## Contenido de salud (reglas estrictas)
- Nunca inventes datos reales: nombres, títulos, registros, especialidades, horarios, teléfono, dirección, precios. Usa marcadores claros ("Profesional 1", "Especialidad por definir") hasta que el consultorio entregue los datos.
- Las explicaciones de tratamientos son borradores: sencillas, prudentes y en lenguaje de paciente. Cada una lleva `revisado: false` hasta que un odontólogo del consultorio la valide. Antes de publicar, todas deben estar en `true`.
- No prometas resultados ("garantizado", "sin dolor", "el mejor"), no compares con otros consultorios, no des diagnósticos, dosis ni consejos médicos personalizados. Cada explicación recuerda que el odontólogo evalúa cada caso.
- No uses fotos de pacientes ni "antes y después" sin consentimiento escrito. No uses imágenes de otros consultorios ni de stock con marcas. Las fotos de los profesionales solo con su autorización.
- No muestres precios a menos que el consultorio los entregue y pida mostrarlos.
- No reutilices código, textos ni datos del sistema de citas del trabajo de titulación. Este repositorio es un proyecto aparte y no debe contener datos de pacientes.

## Dirección de diseño
- Prioridad: las reglas de contenido de salud, accesibilidad y tono de este archivo mandan sobre cualquier skill de diseño (Hallmark u otro).
- Tono: sereno, confiable y cálido. Evita los clichés dentales: fotos de sonrisas de stock, degradados turquesa, un diente en cada ícono, emojis.
- Colores: salen del logo y la marca del consultorio (pendientes). Mientras tanto, tokens neutros en `globals.css`, cambiables en un solo lugar.
- Tipografía: elige una pareja con personalidad, no las opciones por defecto de siempre. Texto de cuerpo de al menos 18 px, líneas de menos de 80 caracteres.
- Accesibilidad: contraste AA, foco visible, objetivos táctiles grandes, respeta `prefers-reduced-motion`, jerarquía de títulos correcta, `lang="es"`.
- Mobile-first. Prueba a 375 px y a 1280 px.
- Movimiento: el sitio puede ser dinámico y moderno. Se permiten entradas escalonadas, aparición al hacer scroll, microinteracciones, animaciones ambientales en bucle en elementos decorativos (brillo del ícono dorado, flotación suave, anillos, fondos animados con CSS), parallax suave de hasta 24 px y textos decorativos que se desplazan despacio. Límites que no se negocian:
  1. Con prefers-reduced-motion: reduce, todo queda estático, sin excepción.
  2. Toda animación que arranque sola y dure más de 5 segundos lleva un botón visible "Pausar animación", o se detiene sola a los 5 segundos.
  3. Nada parpadea más de 3 veces por segundo ni cambia bruscamente de luz en zonas grandes.
  4. Solo transform, opacity y filtros sencillos; no animar el layout. CSS puro; las librerías de animación solo con mi aprobación.
  5. Las animaciones se pausan cuando salen de pantalla o la pestaña no está visible.
  6. Máximo 2 animaciones a la vez en pantalla. Debe verse fluido con la CPU a 4× más lenta en las herramientas del navegador.
  7. El contenido nunca depende de la animación: se ve completo sin JavaScript.
  8. Sin secuestrar el scroll, sin carruseles automáticos de contenido importante y sin sonido.
- Botón de agendar por WhatsApp (enlace `wa.me` con texto prellenado) siempre visible, y enlace `tel:` en contacto.
- No cambies el concepto ni los textos sin que te lo pida. Si algo es decisión de diseño, pregunta.

## Reglas generales
- No copies textos, fotos, logos ni estructura de otros consultorios.
- No crees ni subas archivos `.env`, claves ni tokens.
- No instales dependencias sin preguntar antes.
- Si agregan formularios que guarden datos, se necesita política de privacidad y cumplir la ley de protección de datos personales de Ecuador: no lo hagas sin que se pida.
- Commits pequeños, en español, uno por cambio con sentido.

