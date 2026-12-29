import { describe, expect, it } from "vitest";
import { abogada, despacho, servicios } from "@/lib/data";
import { enlaceWhatsapp, errores, textoConsulta } from "@/lib/mensaje";

const c = { nombre: " Ana ", telefono: "+58 412 000 0000", area: "Derecho Civil", mensaje: "Un contrato & una duda" };

describe("contenido", () => {
  it("cada servicio tiene dirección única y contenido", () => {
    expect(servicios).toHaveLength(29);
    expect(new Set(servicios.map((s) => s.slug)).size).toBe(29);
    for (const s of servicios) expect(s.texto.length * s.ayuda.length * s.traer.length).toBeGreaterThan(0);
  });
  it("no promete resultados ni usa elogios que el código de ética del abogado limita", () => {
    expect(JSON.stringify(servicios)).not.toMatch(/garantiza(mos|do)|expert[oa]s|los mejores|éxito/i);
  });
  it("los datos de ejemplo no pueden ser de nadie", () => {
    if (!despacho.ejemplo) return;
    expect(despacho.whatsapp).toMatch(/000 0000$/);
    expect(despacho.telefono).toMatch(/000 0000$/);
    expect(despacho.correo).toMatch(/@example\.com$/);
    expect(despacho.rif).toBe("J-00000000-0");
    expect(abogada.inpreabogado).toBe("000.000");
  });
});

describe("consulta", () => {
  it("valida los campos", () => {
    expect(errores(c)).toEqual({});
    expect(Object.keys(errores({ nombre: "", telefono: "12", area: "", mensaje: "" }))).toEqual(["nombre", "telefono", "mensaje"]);
  });
  it("prepara el enlace de WhatsApp", () => {
    const u = new URL(enlaceWhatsapp("+58 412-0000000", textoConsulta(c)));
    expect(u.pathname).toBe("/584120000000");
    expect(u.searchParams.get("text")).toContain("soy Ana y quiero");
    expect(u.searchParams.get("text")).toContain("contrato & una duda");
  });
});
