// Хранилище данных дашборда: Netlify Blobs. Доступ только с паролем из переменной DASH_PASSWORD.
import { getStore } from "@netlify/blobs";

export default async (req) => {
  const pass = Netlify.env.get("DASH_PASSWORD");
  if (!pass) return new Response("DASH_PASSWORD не задан в настройках Netlify", { status: 500 });
  if (req.headers.get("x-pass") !== pass) return new Response("unauthorized", { status: 401 });

  const path = new URL(req.url).searchParams.get("path") || "";
  if (!/^pay\/(emps|settings|m\d{4}-\d{2})$/.test(path)) return new Response("bad path", { status: 400 });

  const store = getStore({ name: "grantel-dashboard", consistency: "strong" });

  if (req.method === "GET") {
    const v = await store.get(path, { type: "json" });
    return Response.json(v ?? null, { headers: { "cache-control": "no-store" } });
  }
  if (req.method === "PUT") {
    const body = await req.json();
    await store.setJSON(path, body);
    return Response.json({ ok: true });
  }
  return new Response("method not allowed", { status: 405 });
};

export const config = { path: "/api/doc" };
