import { readFile } from "node:fs/promises";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { siteConfig } from "../config";

const SCALE = 200 / 72; // 200 dpi

async function openCv() {
  const data = new Uint8Array(await readFile(`public/${siteConfig.cv}`));
  return getDocument({ data, standardFontDataUrl: "node_modules/pdfjs-dist/standard_fonts/" }).promise;
}

/** Size, links and text of each page. Link boxes are percentages of the page. */
export async function getCvPages() {
  const pdf = await openCv();
  const pages = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const { width, height } = page.getViewport({ scale: 1 });
    const links = (await page.getAnnotations())
      // Skips links with no real host, such as "http://aspire/".
      .filter((a) => a.subtype === "Link" && a.url && !/^https?:\/\/[^./]+(\/|$)/.test(a.url))
      .map((a) => {
        const [x1, y1, x2, y2] = a.rect;
        return {
          href: a.url as string,
          left: (Math.min(x1, x2) / width) * 100,
          top: ((height - Math.max(y1, y2)) / height) * 100,
          width: (Math.abs(x2 - x1) / width) * 100,
          height: (Math.abs(y2 - y1) / height) * 100,
        };
      });
    const text = (await page.getTextContent()).items
      .map((item) => ("str" in item ? item.str + (item.hasEOL ? "\n" : "") : ""))
      .join("");
    pages.push({ number: n, width: Math.round(width * SCALE), height: Math.round(height * SCALE), links, text });
  }
  return pages;
}

export async function renderCvPage(number: number) {
  const page = await (await openCv()).getPage(number);
  const viewport = page.getViewport({ scale: SCALE });
  const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
  await page.render({ canvas: canvas as never, viewport }).promise;
  return canvas.encode("webp", 90);
}
