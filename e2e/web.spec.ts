import { expect, test } from "@playwright/test";
import { servicios } from "../src/lib/data";

const RUTAS = ["", "despacho/", "servicios/", ...servicios.map((s) => `servicios/${s.slug}/`), "mediacion/", "academico/", "preguntas/", "contacto/", "aviso-legal/"];

test("todas las páginas cargan completas y sin desbordarse", async ({ page }) => {
  const fallos: string[] = [];
  page.on("console", (m) => m.type() === "error" && fallos.push(m.text()));
  page.on("response", (r) => r.status() >= 400 && fallos.push(`${r.status()} ${r.url()}`));
  for (const r of RUTAS) {
    await page.goto(r);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), r).toBeLessThanOrEqual(0);
  }
  expect(fallos).toEqual([]);
});

test("el menú lleva a un servicio y de ahí a la consulta con el área elegida", async ({ page, isMobile }) => {
  await page.goto("");
  if (isMobile) {
    await page.getByText("Menú", { exact: true }).click();
    await page.getByLabel("Menú").getByRole("link", { name: "Servicios jurídicos" }).click();
    await page.locator("main").getByRole("link", { name: "Derecho Penal" }).click();
  } else {
    await page.getByLabel("Principal").locator("summary").click();
    await page.getByLabel("Principal").getByRole("link", { name: "Derecho Penal" }).click();
  }
  await expect(page.locator("h1")).toHaveText("Derecho Penal");
  await page.locator("main").getByRole("link", { name: "Solicitar una consulta" }).click();
  await expect(page.getByRole("combobox", { name: "Área" })).toHaveValue("Derecho Penal");
});

test("el formulario avisa de los errores y prepara el mensaje", async ({ page }) => {
  await page.goto("contacto/");
  await page.locator("form button").click();
  await expect(page.getByText("Escriba su nombre.")).toBeVisible();
  await expect(page.getByLabel("Nombre")).toBeFocused();
  await page.getByLabel("Nombre").fill("Ana Prueba");
  await page.getByLabel("Teléfono").fill("0412 0000000");
  await page.getByLabel("¿Qué ocurre?").fill("Necesito revisar un contrato.");
  await page.locator("form button").click();
  await expect(page.getByRole("status")).toContainText("Necesito revisar un contrato.");
});
