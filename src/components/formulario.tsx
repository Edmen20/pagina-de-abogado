"use client";
import { useEffect, useRef, useState } from "react";
import { despacho, servicios } from "@/lib/data";
import { type Consulta, enlaceWhatsapp, errores, textoConsulta } from "@/lib/mensaje";

const AREAS = ["No estoy seguro", "Mediación o negociación", ...servicios.map((s) => s.nombre), "CIDEM Académico"];
const VACIA: Consulta = { nombre: "", telefono: "", area: AREAS[0]!, mensaje: "" };

export function Formulario() {
  const [c, setC] = useState(VACIA);
  const [err, setErr] = useState<ReturnType<typeof errores>>({});
  const [listo, setListo] = useState("");
  const form = useRef<HTMLFormElement>(null);

  // La página es estática: el área que llega en el enlace se lee ya en el navegador.
  useEffect(() => {
    const s = servicios.find((x) => x.slug === new URLSearchParams(location.search).get("area"));
    if (s) setC((v) => ({ ...v, area: s.nombre }));
  }, []);

  const pon = (k: keyof Consulta) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setC({ ...c, [k]: e.target.value });
    setListo("");
  };
  const props = (k: keyof Consulta) => ({ id: k, name: k, value: c[k], onChange: pon(k), className: "campo", "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-error` : undefined });
  const error = (k: keyof Consulta) => err[k] && <p id={`${k}-error`} className="mt-1 text-sm font-semibold text-caoba">{err[k]}</p>;

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const x = errores(c);
    setErr(x);
    const primero = Object.keys(x)[0];
    if (primero) { form.current?.querySelector<HTMLElement>(`#${primero}`)?.focus(); return; }
    const texto = textoConsulta(c);
    if (!despacho.ejemplo) window.open(enlaceWhatsapp(despacho.whatsapp, texto), "_blank", "noopener");
    setListo(texto);
  }

  return (
    <form ref={form} onSubmit={enviar} noValidate className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="nombre" className="font-semibold">Nombre</label><input {...props("nombre")} autoComplete="name" maxLength={80} />{error("nombre")}</div>
      <div><label htmlFor="telefono" className="font-semibold">Teléfono</label><input {...props("telefono")} type="tel" autoComplete="tel" maxLength={25} />{error("telefono")}</div>
      <div className="sm:col-span-2"><label htmlFor="area" className="font-semibold">Área</label><select {...props("area")}>{AREAS.map((a) => <option key={a}>{a}</option>)}</select></div>
      <div className="sm:col-span-2"><label htmlFor="mensaje" className="font-semibold">¿Qué ocurre?</label><textarea {...props("mensaje")} rows={5} maxLength={800} />{error("mensaje")}<p className="mt-1 text-sm text-gris">Basta con un resumen. No incluya datos que prefiera contar en persona.</p></div>
      <button className="btn btn-caoba w-fit">{despacho.ejemplo ? "Preparar mensaje" : "Escribir por WhatsApp"}</button>
      <div role="status" className="sm:col-span-2">
        {listo && (
          <div className="border-l-4 border-verde bg-niebla p-5">
            <p className="font-semibold">{despacho.ejemplo ? "Su mensaje quedaría así. Esta es una versión de muestra y no lo envía." : "Abrimos WhatsApp con este mensaje. Solo falta que lo envíe."}</p>
            <p className="mt-3 whitespace-pre-line break-words">{listo}</p>
          </div>
        )}
      </div>
    </form>
  );
}
