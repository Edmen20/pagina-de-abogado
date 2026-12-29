export type Consulta = { nombre: string; telefono: string; area: string; mensaje: string };

export const textoConsulta = (c: Consulta) =>
  [`Hola, soy ${c.nombre.trim()} y quiero solicitar una consulta.`, `Área: ${c.area}`, `Teléfono: ${c.telefono.trim()}`, "", c.mensaje.trim()].join("\n");

/** Enlace oficial wa.me: solo cifras, con prefijo de país. */
export const enlaceWhatsapp = (numero: string, texto?: string) =>
  `https://wa.me/${numero.replace(/\D/g, "")}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

export function errores(c: Consulta): Partial<Record<keyof Consulta, string>> {
  const e: Partial<Record<keyof Consulta, string>> = {};
  if (c.nombre.trim().length < 2) e.nombre = "Escriba su nombre.";
  if (c.telefono.replace(/\D/g, "").length < 7) e.telefono = "Escriba un teléfono con al menos 7 cifras.";
  if (c.mensaje.trim().length < 10) e.mensaje = "Cuéntenos en una frase qué ocurre.";
  return e;
}
