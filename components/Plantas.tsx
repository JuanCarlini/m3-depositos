import type { CSSProperties } from "react";
import type { Planta } from "@/content/proyecto";

/* Plantas de las naves, todas a la misma escala para poder compararlas (--w es el ancho del plano). */
export function Plantas({ plantas }: { plantas: Planta[] }) {
  return (
    <div className="plantas">
      <h4 className="plantas__titulo">Plantas tipo, a la misma escala</h4>
      <ul className="plantas__lista">
        {plantas.map((p) => (
          <li key={p.src} style={{ "--w": p.ancho } as CSSProperties}>
            <figure>
              <img src={p.src} alt={`Planta de ${p.superficie}: ${p.medidas}`} width={p.ancho} height={p.alto} loading="lazy" />
              <figcaption>
                <span className="plantas__m2">{p.superficie}</span>
                <span className="plantas__medidas">{p.medidas}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
