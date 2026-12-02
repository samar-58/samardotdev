import type { APIRoute } from "astro";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { site } from "../data/site";

// Rendered once at build time. satori reads woff, not woff2.
// Paths are resolved from the project root: this module is bundled before it runs.
const file = (p: string) => readFileSync(join(process.cwd(), p));
const fonts = [
  { name: "Geist", data: file("src/og/geist-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
  { name: "Newsreader", data: file("src/og/newsreader-latin-400-normal.woff"), weight: 400 as const, style: "normal" as const },
];
const avatar = `data:image/jpeg;base64,${file("assets/samar_pfp.jpeg").toString("base64")}`;

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, props: Record<string, unknown>, ...children: (El | string)[]): El => ({
  type,
  props: { ...props, style: { display: "flex", ...(props.style as object) }, children: children.length === 1 ? children[0] : children },
});

export const GET: APIRoute = async () => {
  const tree = h(
    "div",
    { style: { width: 1200, height: 630, boxSizing: "border-box", padding: "88px 96px", background: "#f7f6f2", flexDirection: "column", fontFamily: "Geist", color: "#1b1a17" } },
    h(
      "div",
      { style: { alignItems: "center", justifyContent: "space-between", width: 1008 } },
      h("img", { src: avatar, width: 120, height: 120, style: { borderRadius: 999, objectFit: "cover" } }),
      h(
        "div",
        { style: { alignItems: "center", gap: 14, padding: "10px 22px", borderRadius: 999, background: "rgba(45,122,76,0.12)", color: "#2d7a4c", fontSize: 26 } },
        h("div", { style: { width: 12, height: 12, borderRadius: 99, background: "#2d7a4c" } }),
        "available for new work",
      ),
    ),
    h("div", { style: { marginTop: 64, fontFamily: "Newsreader", fontSize: 112, lineHeight: 1, letterSpacing: "-0.03em" } }, site.name),
    h("div", { style: { marginTop: 22, fontSize: 34, color: "#78736a" } }, `${site.role} · systems, ai and blockchain`),
    h("div", { style: { marginTop: "auto", fontSize: 26, color: "#57534c" } }, "samardev.xyz"),
  );
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
