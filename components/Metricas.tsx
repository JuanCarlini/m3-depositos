"use client";

import { useEffect } from "react";
import { iniciarMetricas, medir } from "@/lib/metricas";

/* Inicia las métricas y registra los clics que importan: WhatsApp y "Pedir planos". */
export function Metricas() {
  useEffect(() => {
    void iniciarMetricas();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a");
      if (a?.hostname === "wa.me") medir("whatsapp_clic");
      else if (a?.dataset.unidad) medir("planos_clic", { unidad: a.dataset.unidad });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
