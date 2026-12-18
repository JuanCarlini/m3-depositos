/* Cartel de señalética del manual (N 01, raya, palabra y flecha), hecho en tipografía.
   Es un link: la flecha lleva a lo que el cartel señala. */
export function Cartel({ codigo, numero, palabra, href }: { codigo: string; numero: string; palabra: string; href: string }) {
  return (
    <a className="cartel" href={href} aria-label={`Ver las ${palabra.toLowerCase()}`}>
      <span className="cartel__code" aria-hidden="true">{codigo}</span>
      <span className="cartel__num" aria-hidden="true">{numero}</span>
      <span className="cartel__rule" aria-hidden="true" />
      <span className="cartel__word" aria-hidden="true">{palabra}</span>
      {/* Flecha de cartel como la del manual: cabeza en L de trazo grueso y vástago diagonal con
          corte recto, dibujados como formas rellenas para que la unión quede limpia. */}
      <svg className="cartel__arrow" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
        <path d="M29 11h5v23H11v-5h18z" />
        <polygon points="8.77,5.23 32.77,29.23 29.23,32.77 5.23,8.77" />
      </svg>
    </a>
  );
}
