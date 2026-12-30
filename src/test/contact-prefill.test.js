import { expect, test } from "bun:test";
import { getContactPrefill } from "../lib/contact-prefill";

test("mantenimiento selecciona el servicio y mensaje solicitados", () => {
  expect(getContactPrefill({ service: "Mantenimiento industrial", message: "Me interesa: Mantenimiento industrial" })).toEqual({ service: "Mantenimiento industrial", message: "Me interesa: Mantenimiento industrial" });
});
test("distribución selecciona el servicio existente y mensaje solicitado", () => {
  expect(getContactPrefill({ service: "Distribución de componentes", message: "Me interesa: Distribución técnica" })).toEqual({ service: "Distribución de componentes", message: "Me interesa: Distribución técnica" });
});
test("sin valores conserva el formulario vacío", () => {
  expect(getContactPrefill({})).toEqual({ service: "", message: "" });
});
test("servicio desconocido no se selecciona", () => {
  expect(getContactPrefill({ service: "Desconocido", message: "Consulta" })).toEqual({ service: "", message: "Consulta" });
});
