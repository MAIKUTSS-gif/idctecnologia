const SERVICES = ["Automatización industrial", "Mantenimiento industrial", "Distribución de componentes", "Industria 4.0 / digitalización", "Otro"];

export function getContactPrefill(search: { service?: string; message?: string }) {
  return {
    service: search.service && SERVICES.includes(search.service) ? search.service : "",
    message: search.message ?? "",
  };
}
