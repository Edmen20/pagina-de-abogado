import { despacho, ETIQUETAS, type Dato } from "@/lib/data";
import { enlaceWhatsapp } from "@/lib/mensaje";

function valor(k: Dato) {
  const v = despacho[k];
  if (despacho.ejemplo) return v;
  const href = k === "telefono" ? `tel:${v.replace(/[^\d+]/g, "")}` : k === "correo" ? `mailto:${v}` : k === "whatsapp" ? enlaceWhatsapp(v) : "";
  return href ? <a href={href} className="underline underline-offset-4">{k === "whatsapp" ? "Escribir por WhatsApp" : v}</a> : v;
}

export function Datos() {
  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {(Object.keys(ETIQUETAS) as Dato[]).map((k) => (
        <div key={k}><dt className="text-sm opacity-80">{ETIQUETAS[k]}</dt><dd className="font-semibold">{valor(k)}</dd></div>
      ))}
    </dl>
  );
}
