import type { APIRoute } from "astro";
import { getCvPages, renderCvPage } from "../../utils/cv";

export async function getStaticPaths() {
  return (await getCvPages()).map(({ number }) => ({ params: { page: String(number) } }));
}

export const GET: APIRoute = async ({ params }) =>
  new Response(new Uint8Array(await renderCvPage(Number(params.page))), {
    headers: { "Content-Type": "image/webp" },
  });
