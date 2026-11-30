import { buildOpds } from "utils";

export const revalidate = false;

export async function GET() {
  return new Response(buildOpds(), {
    headers: {
      "Content-Type": "application/opds+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
