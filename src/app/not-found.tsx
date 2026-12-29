import Link from "next/link";
import { Cabecera } from "@/components/cabecera";

export default function NoEncontrada() {
  return <Cabecera titulo="Esta página no existe"><p>Puede volver al <Link href="/" className="underline underline-offset-4">inicio</Link> o ver los <Link href="/servicios" className="underline underline-offset-4">servicios jurídicos</Link>.</p></Cabecera>;
}
