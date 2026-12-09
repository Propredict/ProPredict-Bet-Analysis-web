import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Body = z.object({ id: z.string().uuid(), status: z.enum(["won", "pending"]) });
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Unauthorized" }, 401);
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: u } = await admin.auth.getUser(token);
  if (!u?.user) return json({ error: "Unauthorized" }, 401);
  const { data: isAdmin } = await admin.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
  if (isAdmin !== true) return json({ error: "Forbidden" }, 403);
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  // WON badge is an admin-only tag in key_factors; the automatic result checker never sets it.
  const { data: row, error: readErr } = await admin.from("ai_predictions").select("key_factors").eq("id", parsed.data.id).maybeSingle();
  if (readErr || !row) return json({ error: "Not found" }, 404);
  const kf = ((row.key_factors as string[] | null) ?? []).filter((t) => t !== "ADMIN_WON");
  if (parsed.data.status === "won") kf.push("ADMIN_WON");
  const { error } = await admin.from("ai_predictions").update({ key_factors: kf }).eq("id", parsed.data.id);
  if (error) return json({ error: error.message }, 500);
  return json({ ok: true });
});
