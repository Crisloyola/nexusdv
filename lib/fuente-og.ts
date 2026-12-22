// Misma tipografía que la web: Proxima Nova del kit de Adobe Fonts (eus5hqq). Se descarga al generar la imagen
// (no se guarda en el repo, la licencia no lo permite). Si falla, la imagen sale con la letra por defecto.
const KIT = "https://use.typekit.net/eus5hqq.css";
type Fuente = { name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" };

export async function proximaNova(): Promise<Fuente[]> {
  try {
    const css = await (await fetch(KIT)).text();
    const fuentes: Fuente[] = [];
    for (const bloque of css.split("@font-face").slice(1)) {
      if (!/font-style:normal/.test(bloque)) continue;
      const peso = Number(bloque.match(/font-weight:(\d+)/)?.[1]);
      const url = bloque.match(/url\("([^"]+)"\) format\("opentype"\)/)?.[1];
      if ((peso !== 400 && peso !== 700) || !url) continue;
      const r = await fetch(url);
      if (r.ok) fuentes.push({ name: "proxima-nova", data: await r.arrayBuffer(), weight: peso, style: "normal" });
    }
    return fuentes;
  } catch {
    return [];
  }
}


/** Color de acento de la marca (verde lima) para las imágenes generadas y los correos. */
export const ACENTO = "#C8F135";
