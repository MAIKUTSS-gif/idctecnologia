# Dos páginas de divisiones de Servicios

## 1. Estado actual y alcance

La página Servicios presenta tres tarjetas: «Ingeniería para la Automatización», «Mantenimiento Industrial» y «Distribución Técnica». No son pestañas. Las mismas tarjetas aparecen en Inicio porque ambas páginas utilizan `src/components/sections/Services.tsx`.

Las tarjetas de mantenimiento y distribución contienen una imagen, un título, una descripción, una lista breve y el enlace «Conocer servicio», que actualmente lleva a `/servicios`.

Se cambiará únicamente el destino del enlace «Conocer servicio» existente: en Mantenimiento Industrial llevará a `/servicios/mantenimiento-industrial` y en Distribución Técnica a `/servicios/distribucion-tecnica`. No se añadirá ningún enlace nuevo ni se cambiarán las imágenes, textos, listas o estilos. La tarjeta de Ingeniería quedará intacta, incluido su enlace actual a `/servicios`.

## 2. Ajuste mínimo necesario en Contacto

Actualmente Contacto no lee valores iniciales desde un enlace: el desplegable empieza con «Selecciona un servicio» y el mensaje está vacío. Sí existen las opciones «Mantenimiento industrial» y «Distribución de componentes».

El único ajuste será permitir que Contacto reciba dos valores opcionales en la dirección del enlace: el servicio y el mensaje inicial. Se utilizarán para rellenar esos dos campos, que seguirán siendo editables.

| Botón de origen | Servicio seleccionado | Mensaje inicial literal |
| --- | --- | --- |
| Solicitar información | Mantenimiento industrial | Me interesa: Mantenimiento industrial |
| Solicitar asesoramiento | Distribución de componentes | Me interesa: Distribución técnica |

Si se entra en Contacto sin esos valores, seguirá apareciendo como ahora. Un servicio que no coincida con una opción existente dejará el desplegable sin seleccionar. Los valores iniciales se actualizarán también al llegar mediante navegación dentro de la web, sin sobrescribir lo que el usuario escribe mientras permanece en el formulario.

No se modificarán el aspecto del formulario, los demás campos, las validaciones de envío, las protecciones antispam, los destinatarios, las confirmaciones, el remitente, Reply-To ni SMTP. Los enlaces no enviarán el formulario automáticamente.

## 3. Página de Mantenimiento industrial

Crear `/servicios/mantenimiento-industrial`, con cabecera oscura titulada «Mantenimiento industrial», tipografía, colores, tarjetas y botones del estilo existente. Añadir esta dirección a la lista de páginas oscuras de la cabecera para conservar el logo claro y el menú legible arriba y su cambio habitual con el scroll.

Copiar literalmente todo el contenido de mantenimiento del mensaje original, respetando títulos, frases, puntuación y orden:

1. **Servicios:** seis tarjetas con título y texto, desde «Mantenimiento preventivo» hasta «Mejoras y modificaciones».
2. **Sectores industriales que solicitan nuestro servicio de mantenimiento:** lista de los siete sectores.
3. **Por qué elegirnos:** cinco tarjetas con sus títulos y textos completos.
4. **Calidad, seguridad y prevención de riesgos laborales:** lista de los ocho puntos.
5. **Cómo trabajamos:** cuatro pasos numerados, con sus títulos y textos completos.
6. Botón final **«Solicitar información»**, con los valores de Contacto indicados arriba.

## 4. Página de Distribución técnica

Crear `/servicios/distribucion-tecnica`, con cabecera oscura titulada «Distribución técnica» y el mismo estilo. Añadir también su dirección a la lista de páginas oscuras de la cabecera.

Copiar literalmente todo el contenido de distribución del mensaje original, respetando títulos, frases, puntuación y orden:

1. **Por qué elegirnos:** cuatro tarjetas con sus títulos y textos completos.
2. **Familias de productos y soluciones:** seis tarjetas con título, texto e icono de la librería actual, desde «Sensores y detección» hasta «Instrumentación».
3. **Marcas representadas:** SICK y SMC como texto enlazado, sin logotipos. Reutilizar `https://www.sick.com` y `https://www.smc.eu`, con apertura en pestaña nueva y `rel="noopener noreferrer"`.
4. Bloque final con el título **«¿Buscas un proveedor industrial que entienda tus necesidades?»**, los dos párrafos y las cinco preguntas del mensaje original, sin reformularlos.
5. Botón **«Solicitar asesoramiento»**, con los valores de Contacto indicados arriba.

Las dos páginas nuevas no incluirán imágenes ni logotipos de marcas. El logo corporativo de la cabecera y el pie compartidos se conservará como en las demás páginas. Las tarjetas se dispondrán en una columna en móvil y varias en pantallas amplias, con listas y textos legibles.

## 5. Metadatos

Usar la misma forma de declarar metadatos que las páginas actuales, con título, descripción, etiquetas para compartir y canónica propia:

- **Mantenimiento industrial | IDC Tecnología**
  - Descripción: «Servicios de mantenimiento preventivo, correctivo, predictivo e integral, reparaciones industriales y mejoras de instalaciones en IDC Tecnología.»
  - Canónica: `https://idctecnologia.vercel.app/servicios/mantenimiento-industrial`.
- **Distribución técnica | IDC Tecnología**
  - Descripción: «Asesoramiento y suministro de componentes industriales: sensores, neumática, automatización, visión artificial, seguridad e instrumentación en IDC Tecnología.»
  - Canónica: `https://idctecnologia.vercel.app/servicios/distribucion-tecnica`.

Estas descripciones se redactarán únicamente para los metadatos; no sustituyen ni amplían el contenido literal solicitado.

## 6. Detalles técnicos y archivos previstos

- Crear `src/routes/servicios_.mantenimiento-industrial.tsx` y `src/routes/servicios_.distribucion-tecnica.tsx`. El nombre con guion bajo permite mantener las URL solicitadas sin convertir la página actual Servicios en un contenedor ni mostrar su contenido encima de las nuevas páginas.
- Modificar `src/components/sections/Services.tsx` únicamente para cambiar el destino de los enlaces «Conocer servicio» de Mantenimiento Industrial y Distribución Técnica, sin añadir enlaces nuevos ni modificar el de Ingeniería.
- Modificar `src/components/layout/SiteHeader.tsx` únicamente para añadir las dos direcciones a `DARK_TOP_ROUTES`.
- Modificar `src/routes/contacto.tsx` únicamente para validar y aplicar los valores iniciales opcionales de servicio y mensaje. Usar la validación de búsqueda admitida por el router, sin añadir dependencias.
- Si hace falta separar la selección de valores iniciales para probarla, añadir un helper pequeño fuera de `src/routes` y su prueba en `src/test`.
- No editar manualmente `src/routeTree.gen.ts`: lo genera el proyecto.

No cambiar el menú, otras divisiones, otras secciones, el pie, las imágenes existentes, el sistema de correo, la autenticación ni los datos guardados.

## 7. Comprobaciones y entrega

- Comprobar las dos páginas y sus textos contra el mensaje original.
- Verificar «Conocer servicio» desde Inicio y Servicios para ambas divisiones, y comprobar que el enlace de Ingeniería conserva su destino actual.
- Comprobar en escritorio y móvil de 390 px la lectura de las páginas y la cabecera arriba y con scroll, sin corregir otros problemas de la cabecera ajenos a este cambio.
- Probar que cada botón abre Contacto con el servicio y mensaje exactos, que ambos siguen siendo editables y que entrar sin valores conserva el formulario vacío.
- Añadir y ejecutar una prueba pequeña de la selección de valores iniciales, incluyendo servicio desconocido y ausencia de valores. No realizar envíos reales de correo.
- Ejecutar el typecheck admitido por el proyecto y `npm run build`, de forma consecutiva.
- Entregar la relación de archivos creados y modificados y el resultado de las comprobaciones.
