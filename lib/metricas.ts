import type { CaptureResult, PostHog } from "posthog-js";

/*
  Métricas con PostHog: visitas, UTM, mapas de calor y eventos. Sin clave cargada no se mide nada.
  Modo sin cookies: no guarda nada en el navegador y no graba sesiones. Requiere tener activado
  "Enable cookieless tracking" en PostHog (Settings > Project > Web analytics).
  Nunca mandar acá datos del formulario que identifiquen a la persona.
*/
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

/*
  PostHog solo guarda mapas de calor de las direcciones exactas cargadas en su configuración
  (Settings > Heatmaps). Sin esto se perderían los de quien llega con UTM o navega a #contacto.
*/
function limpiarMapaDeCalor(evento: CaptureResult | null): CaptureResult | null {
  const datos = evento?.event === "$$heatmap" ? evento.properties.$heatmap_data : null;
  if (!evento || !datos) return evento;
  const limpio: Record<string, unknown[]> = {};
  for (const [url, puntos] of Object.entries(datos as Record<string, unknown[]>)) {
    (limpio[url.split(/[?#]/)[0]] ??= []).push(...puntos);
  }
  evento.properties.$heatmap_data = limpio;
  return evento;
}

let cliente: Promise<PostHog | null> | undefined;

export function iniciarMetricas(): Promise<PostHog | null> {
  if (!KEY) return Promise.resolve(null);
  cliente ??= import("posthog-js")
    .then(({ default: posthog }) => {
      posthog.init(KEY, {
        api_host: HOST,
        defaults: "2026-08-30",
        cookieless_mode: "always",
        person_profiles: "never",
        enable_heatmaps: true,
        before_send: limpiarMapaDeCalor,
        disable_session_recording: true,
        disable_surveys: true,
      });
      return posthog;
    })
    .catch(() => null); // si no carga, el sitio sigue igual
  return cliente;
}

export function medir(evento: string, datos?: Record<string, string>): void {
  void iniciarMetricas().then((ph) => ph?.capture(evento, datos));
}
