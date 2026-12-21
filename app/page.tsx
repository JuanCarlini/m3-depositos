/*
  M3 Depósitos, landing.
  Secciones: hero (fachada) · #complejo historia de fotos (frente, terraza, calle interna, nave) ·
  #unidades superficies y plantas de las naves · #servicios infraestructura sobre Verde Bosque con el cartel D 01 ·
  #contacto ubicación + formulario · footer (cierre + links).
*/
import { ContactForm } from "@/components/ContactForm";
import { Isologotipo } from "@/components/Logo";
import { Cartel } from "@/components/Cartel";
import { Plantas } from "@/components/Plantas";
import { marca, precio, resumen, servicios, unidades } from "@/content/proyecto";
import { whatsappUrl } from "@/lib/whatsapp";

const ACCION = "Pedir disponibilidad";
const { calle, barrio, ciudad } = marca.ubicacion;
const lugar = encodeURIComponent(`${calle}, ${barrio}, ${ciudad}, Santa Fe, Argentina`);
const mapa = `https://www.google.com/maps/search/?api=1&query=${lugar}`;
const mapaEmbebido = `https://www.google.com/maps?q=${lugar}&z=15&hl=es&output=embed`;

function Flecha() {
  return (
    // La flecha diagonal de la señalética del manual (↘), dibujada.
    <svg className="m-arrow m3-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M2 2l8 8" />
      <path className="m-arrow__head" d="M10 3.5V10H3.5" />
    </svg>
  );
}

export default function Home() {
  const wa = whatsappUrl();
  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Ir al contenido</a>
          <a className="nav__logo" href="#top" aria-label="M3 Depósitos, inicio">
            <Isologotipo />
          </a>
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item"><a className="nav__link" href="#complejo">Complejo</a></div>
            <div className="nav__item"><a className="nav__link" href="#unidades">Unidades</a></div>
            <div className="nav__item"><a className="nav__link" href="#servicios">Infraestructura</a></div>
            <div className="nav__item"><a className="nav__link" href="#contacto">Ubicación</a></div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#contacto">{ACCION}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero: el render ocupa toda la pantalla; el título y la bajada con los botones van al
            pie, en dos columnas, sobre un difuminado oscuro para que se lean. */}
        <section className="hero hero--full" aria-labelledby="hero-h">
          {/* En el teléfono va el render vertical, de frente al ingreso. */}
          <picture>
            <source media="(max-width: 639px)" srcSet="/img/fachada-telefono.jpg" width={1200} height={1603} />
            <img
              className="hero__bg"
              src="/img/fachada.jpg"
              alt="Fachada de M3 Depósitos sobre la avenida al atardecer: planta baja vidriada con locales y vehículos, oficinas arriba, terraza verde y el nombre en letras blancas"
              width={2400}
              height={2400}
              fetchPriority="high"
              data-source="client"
              data-subject="la fachada del complejo"
            />
          </picture>
          <div className="wrap">
            <div className="hero-text hero__in">
              <h1 id="hero-h">Naves, oficinas y locales comerciales en Fisherton, Rosario</h1>
              <div className="hero__panel">
                <p className="hero__lead">
                  {resumen.navesM2} de naves en {resumen.navesCantidad} de {resumen.navesRango}, más locales
                  comerciales y oficinas, en {calle}. Almacenamiento, comercio y trabajo en un mismo desarrollo.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#contacto">{ACCION}<Flecha /></a>
                  <a className="btn btn--secondary" href="#unidades">Ver las unidades</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="complejo" data-moment="photo-chapters" aria-labelledby="complejo-h">
          <div className="wrap mo-ph">
            <div className="mo-ph__head">
              <h2 id="complejo-h">El desarrollo, de la avenida a la nave</h2>
              <p>Al frente, locales y oficinas con terraza verde; detrás, la calle interna que lleva a cada nave.</p>
            </div>
            <ol className="mo-ph__list">
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img style={{ objectPosition: "50% 45%" }} src="/img/frente.jpg" alt="Frente vidriado de M3 Depósitos en perspectiva al atardecer, con el nombre sobre la terraza verde, canteros y vereda de adoquines" width={1800} height={2404} loading="lazy" data-source="client" data-subject="el frente del complejo" />
                </figure>
                <h3>Locales y oficinas al frente</h3>
                <p>Locales con office, sanitarios y doble altura en la planta baja, y módulos de oficinas de hasta 50 m² arriba.</p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img style={{ objectPosition: "50% 65%" }} src="/img/terraza.jpg" alt="Terraza del edificio al atardecer, con una mesa, dos sillas y un cantero de flores y pastos junto a la baranda" width={1800} height={2404} loading="lazy" data-source="client" data-subject="la terraza verde" />
                </figure>
                <h3>Terraza verde</h3>
                <p>Una terraza verde accesible sobre las oficinas, que se suma a las áreas comunes y los servicios.</p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img style={{ objectPosition: "50% 56%" }} src="/img/calle-interna.jpg" alt="Calle interna entre dos filas de naves con portones verdes numerados, un camión estacionado y el edificio del frente al fondo" width={1800} height={2404} loading="lazy" data-source="client" data-subject="la calle interna y las naves" />
                </figure>
                <h3>Calle interna</h3>
                <p>El ingreso del frente lleva a la calle interna, con las 15 naves a los lados y cada portón numerado.</p>
              </li>
              <li className="mo-ph__ch">
                <figure className="mo-ph__pic">
                  <img style={{ objectPosition: "50% 68%" }} src="/img/nave.jpg" alt="Interior de una nave con estructura metálica verde, piso de hormigón, estanterías, pallets y una plataforma elevadora" width={1800} height={2404} loading="lazy" data-source="client" data-subject="el interior de una nave" />
                </figure>
                <h3>El interior de la nave</h3>
                <p>Piso de hormigón llaneado para alto tránsito y cerramientos con panel <span translate="no">Cover</span>.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section" id="unidades" aria-labelledby="unidades-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="unidades-h">Unidades y superficies</h2>
              <p>{resumen.navesM2} de naves, {resumen.localesM2} de locales comerciales y {resumen.oficinasM2} de oficinas en un mismo desarrollo. {precio}: te mandamos el plano y el valor de las unidades libres.</p>
            </div>
            <ul className="rows rows--spec unidades">
              {unidades.map((u) => (
                <li key={u.id} id={u.id} className={u.plantas ? "unidades__con-plantas" : undefined}>
                  <figure className="unidades__fig">
                    <img className={u.imagen.lamina ? "unidades__lamina" : undefined} src={u.imagen.src} alt={u.imagen.alt} width={u.imagen.ancho} height={u.imagen.alto} loading="lazy" data-source="client" data-subject={u.nombre.toLowerCase()} />
                  </figure>
                  <div className="unidades__body">
                    <h3>{u.nombre}</h3>
                    <p className="unidades__m2">{u.superficie}</p>
                    <p>{u.descripcion}</p>
                    <a className="link unidades__cta" href="#contacto" data-unidad={u.nombre}>
                      Pedir planos de {u.nombre.toLowerCase()}
                    </a>
                  </div>
                  <dl className="unidades__data">
                    <div><dt>Características</dt><dd>{u.detalle}</dd></div>
                  </dl>
                  {u.plantas && <Plantas plantas={u.plantas} />}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-inverse" id="servicios" aria-labelledby="servicios-h">
          <div className="wrap">
            <div className="servicios">
              <div className="section-head servicios__head">
                <h2 id="servicios-h">Infraestructura del complejo</h2>
                <p>Servicios y terminaciones que tienen las naves de todo el desarrollo.</p>
                <Cartel codigo="N" numero="01" palabra="Naves" href="#naves" />
              </div>
              <ul className="servicios__list">
                {servicios.map((s) => (
                  <li key={s.titulo}>
                    <h3>{s.titulo}</h3>
                    <p>{s.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="contacto" aria-labelledby="contacto-h">
          <div className="wrap">
            {/* En el teléfono el formulario va pegado al título; la ubicación queda debajo (m3.css). */}
            <div className="grid grid--top consulta">
              <div className="span-5 consulta__info">
                <div className="section-head consulta__head">
                  <h2 id="contacto-h">Disponibilidad y precios</h2>
                  <p>Dejanos tus datos y te mandamos las unidades libres, con plano, superficie y precio.</p>
                </div>
                <div className="consulta__lugar">
                <address className="consulta__address">
                  {calle}
                  <br />
                  {barrio}, {ciudad}
                </address>
                <p><a className="link" href={mapa} target="_blank" rel="noopener">Abrir en Google Maps</a></p>
                <iframe
                  className="mapa"
                  src={mapaEmbebido}
                  title={`Mapa de Google: ${calle}, ${barrio}, ${ciudad}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                </div>
              </div>
              <div className="span-6 start-7 consulta__formcol">
                <ContactForm boton={ACCION} whatsapp={wa} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Unidades libres en {calle}</h2>
              <p>Naves, locales y oficinas en {barrio}. Te respondemos por email con planos y precios.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#contacto">{ACCION}<Flecha /></a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top" aria-label="M3 Depósitos, volver arriba"><Isologotipo /></a>
                <p className="footer__lede">Naves, locales y oficinas en {barrio}, {ciudad}.</p>
              </div>
              <div className="span-2 start-9 footer__col">
                <h3>Complejo</h3>
                <ul>
                  <li><a href="#complejo">El predio</a></li>
                  <li><a href="#unidades">Unidades</a></li>
                  <li><a href="#servicios">Infraestructura</a></li>
                </ul>
              </div>
              <div className="span-2 start-11 footer__col">
                <h3>Contacto</h3>
                <ul>
                  <li><a href="#contacto">Consulta</a></li>
                  <li><a href={mapa} target="_blank" rel="noopener">Abrir en Google Maps</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span className="footer__copy">© 2026 M3 Depósitos <a href="/privacidad/">Privacidad</a></span>
            </div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Acción rápida">
        <a className="btn btn--primary" href="#contacto">{ACCION}</a>
      </nav>
    </>
  );
}
