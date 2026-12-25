# Protección antispam de los correos de formularios

## Comprobaciones realizadas

- `/api/public/contact` ya comprueba en el servidor el campo oculto `website` y rechaza silenciosamente los envíos con `elapsed < 3000`. Ambos controles se ejecutan antes de enviar correos.
- `elapsed` es opcional: una llamada directa puede omitirlo. Además, es un tiempo declarado por el navegador, no una prueba infalsificable de actividad humana.
- `/api/public/application-email` ya comprueba el campo oculto en el servidor. Su solicitud no contiene Empresa; el nombre se recibe como `first_name` y `last_name`.
- Las confirmaciones HTML y de texto plano incluyen el nombre. La de candidatura incluye también el título de la oferta.

## Cambios propuestos

1. **Protecciones de Contacto/Presupuesto**
   - Mantener el campo oculto y el mínimo actual de 3 segundos en el servidor.
   - Tratar también como rechazo silencioso la ausencia del tiempo, para que omitirlo no eluda la comprobación. Un valor numérico falseado seguirá sin ser una prueba de actividad humana; no se añadirá CAPTCHA ni un sistema nuevo.

2. **Filtro de contenido, exclusivamente en el servidor**
   - Comprobar Nombre y Empresa en Contacto, y nombre y apellidos en Candidatura. Rechazar si contienen `http`, `www.`, `://` o `@`, sin distinguir mayúsculas y minúsculas.
   - Rechazar mensajes con más de un enlace. Reconocer enlaces por `http`/`https`, `www.` y esquemas con `://`, contando una sola vez los prefijos de un mismo enlace. Permitir cero o un enlace.
   - Ejecutar estas comprobaciones antes de cualquier envío de correo y, en Candidatura, antes de consultar la oferta.
   - Para estos rechazos devolver HTTP 200 con `{ "ok": true }`, igual que un envío normal, sin aviso interno ni confirmación.
   - Registrar en el log del servidor una línea breve por cada rechazo de estos filtros: «Envío descartado por filtro antispam: contacto» o «Envío descartado por filtro antispam: candidatura», sin ningún dato del formulario.
   - No añadir un campo Empresa al formulario de candidatura ni filtrar el campo LinkedIn, que admite legítimamente una URL.

3. **Confirmaciones genéricas**
   - Quitar el nombre de la plantilla de confirmación y utilizar un saludo genérico, conservando el diseño.
   - Eliminar nombres y cualquier otro dato de la solicitud de las confirmaciones HTML y de texto plano. La candidatura tampoco repetirá el título de la oferta.
   - Mantener los asuntos y los mensajes genéricos de recepción adecuados a consulta, presupuesto y candidatura.
   - Mantener todos los datos actuales en los avisos internos a IDC.

## Alcance

Modificar únicamente:
- `src/routes/api/public/contact.ts`.
- `src/routes/api/public/application-email.ts`.
- `src/lib/email-templates.server.ts`, solo la confirmación.
- `src/lib/email.server.ts`, solo para alojar el filtro compartido, sin alterar envío ni selección de destinatarios.
- Un archivo de pruebas del filtro y de los rechazos de los endpoints.

Sin cambios en destinatarios, remitente, Reply-To, SMTP, formularios visibles, distinción consulta/presupuesto, guardado de candidaturas, variables de entorno ni avisos internos.

## Verificación

- Pruebas de cada indicador prohibido en Nombre/Empresa y nombre/apellidos, incluyendo mayúsculas.
- Pruebas de mensajes con cero, uno y dos enlaces, y de un solo enlace con varios prefijos reconocibles.
- Pruebas de llamadas directas a ambos endpoints: los rechazos devuelven el éxito normal y no invocan ninguno de los dos envíos de correo.
- Comprobar que cada rechazo por filtro escribe la línea de log correspondiente y que esta no contiene datos del formulario.
- Pruebas del campo oculto y del tiempo ausente, inferior a 3 segundos y válido en Contacto.
- Comprobar que las confirmaciones no repiten datos de la solicitud y que los avisos internos de los casos admitidos los conservan, usando envíos simulados, sin correos reales.
- Ejecutar el typecheck y `npm run build` y comunicar el resultado, los archivos modificados y que las protecciones del punto 1 ya estaban en el servidor, con la salvedad del tiempo opcional.
