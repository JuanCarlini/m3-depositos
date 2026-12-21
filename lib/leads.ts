/*
  Envío de leads a Supabase por su API REST, desde el navegador.
  El sitio es un export estático, así que no hay servidor propio: la tabla `leads` tiene RLS
  y la clave publicable solo puede insertar (ver supabase/migrations). Nunca usar acá la service key.
*/
export type Lead = {
  interes: "invertir" | "operar";
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
};

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const leadsConfigurado = Boolean(URL && KEY);

/*
  De dónde llegó la visita: "instagram/social/lanzamiento" (utm_source/medium/campaign) o "landing".
  Se recuerda durante la sesión por si pasa por Privacidad antes de consultar.
  La columna `origen` admite 40 caracteres.
*/
export function origenVisita(): string {
  const params = new URLSearchParams(location.search);
  const origen = ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => (params.get(k) ?? "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-"))
    .filter(Boolean)
    .join("/")
    .slice(0, 40);
  try {
    if (origen) sessionStorage.setItem("origen", origen);
    return origen || sessionStorage.getItem("origen") || "landing";
  } catch {
    return origen || "landing"; // navegador con el almacenamiento bloqueado
  }
}

export async function enviarLead(lead: Lead): Promise<void> {
  if (!leadsConfigurado) throw new Error("Supabase sin configurar");
  const res = await fetch(`${URL}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: KEY,
      // La clave publicable (sb_publishable_...) va solo en apikey; la anon vieja (JWT) también como Bearer.
      ...(KEY.startsWith("eyJ") ? { Authorization: `Bearer ${KEY}` } : {}),
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      ...lead,
      origen: origenVisita(),
      user_agent: navigator.userAgent.slice(0, 300),
    }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
}
