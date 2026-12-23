# Destinatarios separados para avisos internos

## Cambios

1. **`src/lib/email.server.ts`**
   - Añadir a `sendInternalNotice()` un tipo de aviso de servidor: `consulta`, `presupuesto` o `candidatura`.
   - Relacionar esos tipos, respectivamente, con `EMAIL_TO_CONSULTAS`, `EMAIL_TO_PRESUPUESTOS` y `EMAIL_TO_CANDIDATURAS`.
   - Leer cada lista separando por comas, recortando espacios y descartando entradas vacías o direcciones que no superen una validación de email en servidor.
   - Si la variable específica no existe, está vacía o no contiene ninguna dirección válida, aplicar el mismo tratamiento a `EMAIL_NOTIFICATIONS` y usarla como respaldo.
   - Si tampoco queda ningún destinatario válido de respaldo, conservar el fallo de configuración de correo en lugar de enviar a una dirección inválida.
   - Mantener sin cambios el transporte SMTP, el remitente, `Reply-To`, los asuntos, los contenidos y `sendUserConfirmation()`.

2. **`src/routes/api/public/contact.ts`**
   - Pasar a `sendInternalNotice()` el tipo `consulta` cuando el servicio sea `Otro` y `presupuesto` en el resto, reutilizando el `isQuote` actual.
   - No modificar la distinción entre consulta y presupuesto, la validación del formulario ni las confirmaciones al usuario.

3. **`src/routes/api/public/application-email.ts`**
   - Pasar a `sendInternalNotice()` el tipo fijo `candidatura`.
   - No modificar la consulta de la oferta, el guardado de candidaturas, el `Reply-To` ni las confirmaciones.

4. **`README.md`**
   - Documentar `EMAIL_TO_CONSULTAS`, `EMAIL_TO_PRESUPUESTOS` y `EMAIL_TO_CANDIDATURAS` en la sección de variables de servidor, sin valores, indicando que admiten varias direcciones separadas por comas y que usan `EMAIL_NOTIFICATIONS` como respaldo.

El navegador no enviará ningún destinatario ni podrá seleccionar el tipo fuera de estas decisiones del servidor. No se tocarán plantillas, formularios, autenticación, base de datos ni otras partes.

## Comprobación

- Ejecutar el typecheck y `npm run build`.
- Revisar que las únicas llamadas a `sendInternalNotice()` sean las dos existentes y que cada una determine su tipo en el servidor.
- Informar de los archivos modificados.
