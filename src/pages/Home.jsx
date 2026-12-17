import React from "react";
import QuienesSomos from "../../public/QuienesSomos.png";
import Peluches from "../../public/peluches.jpg";
import Macetas from "../../public/Productos-varios/Macetas.png";
import Planta from "../../public/Productos-varios/Planta.png";
import Planta2 from "../../public/Productos-varios/Planta2.png";
import Sustrato from "../../public/Productos-varios/sustrato.png";
import Arreglo from "../../public/Arreglos-funebres/Arreglo.png";
import Arreglo2 from "../../public/Arreglos-funebres/Arreglo2.png";
import Arreglo3 from "../../public/Arreglos-funebres/Arreglo3.png";
import Arreglo4 from "../../public/Arreglos-funebres/Arreglo4.png";
import ArregloP from "../../public/ArregloP.png";
import Ramo from "../../public/Ramos/Ramo.png";
import Ramo2 from "../../public/Ramos/Ramo2.png";
import Ramo3 from "../../public/Ramos/Ramo3.png";
import Hero from "../../public/hero.jpg";

function Home() {
  const images = [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200",
    "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200",
    "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1200",
    "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200",
  ];
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#171614] text-white">
        {/* FOTO DE FONDO */}
        <div className="absolute inset-0">
          <img
            src={Hero}
            alt=""
            className="h-full w-full object-cover opacity-40"
          />

          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Degradado para darle profundidad */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />
        </div>

        {/* CONTENIDO */}
        <div className="relative z-10 flex min-h-screen flex-col px-5 py-8 md:px-10 md:py-10">
          {/* Header */}
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/70 md:text-xs">
              Florería
            </p>

            <div className="h-px w-16 bg-white/30 md:w-24" />

            <p className="text-[10px] uppercase tracking-[0.25em] text-white/70 md:text-xs">
              Buenos Aires
            </p>
          </div>

          {/* Texto central */}
          <div className="flex flex-1 items-center justify-center text-center">
            <div className="max-w-5xl">
              <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-white/60 md:mb-8 md:text-xs">
                Ramos · Arreglos · Diseños florales
              </p>

              <h1 className="text-5xl font-light leading-[0.95] tracking-[-0.04em] sm:text-6xl md:text-8xl lg:text-9xl">
                Flores para
                <br />
                <span className="italic">momentos que importan.</span>
              </h1>

              <p className="mx-auto mt-8 max-w-md text-sm leading-7 text-white/70 md:mt-10 md:text-base">
                Creamos composiciones florales pensadas para acompañar cada
                momento de una manera especial.
              </p>

              <a
                href="#ramos"
                className="group mt-8 inline-flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white md:mt-10"
              >
                <span className="border-b border-white/60 pb-2">
                  Descubrí nuestros ramos
                </span>

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f5ef] text-[#1f1f1f] py-36 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          {/* TEXT */}
          <div className="lg:col-span-7">
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-6">
              Nuestra historia
            </p>

            <h2 className="text-6xl md:text-7xl font-light leading-none mb-10">
              Quiénes somos
            </h2>

            <p className="text-2xl leading-relaxed text-neutral-700 max-w-2xl mb-10">
              Más de 60 años dedicados al arte floral, combinando tradición,
              calidad y atención personalizada.
            </p>

            <div className="max-w-xl space-y-6 text-neutral-600 leading-relaxed">
              <p>
                Somos una empresa familiar que trabaja con flores frescas los
                365 días del año, creando arreglos pensados para cada ocasión.
              </p>

              <p>
                Acompañamos tanto a clientes particulares como empresas,
                ofreciendo atención cercana y asesoramiento personalizado.
              </p>

              <p>
                Nuestro apellido respalda cada trabajo, reflejando compromiso,
                experiencia y dedicación.
              </p>
            </div>
          </div>

          {/* IMAGE */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img
                src={QuienesSomos}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ed] text-[#222] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Encabezado */}
          <div className="mb-12 text-center md:mb-16">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#8b8175]">
              Flores para regalar
            </p>

            <h2 className="text-3xl font-light tracking-tight md:text-5xl">
              Ramos
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#625d56] md:text-base">
              Contamos con una gran variedad de ramos, tanto en tamaños como en
              cantidad y tipos de flores, siempre buscando satisfacer las
              necesidades de nuestros clientes.
            </p>
          </div>

          {/* Composición */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {/* Columna izquierda: 3 fotos cuadradas */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-5">
              {[Ramo, Ramo2, Ramo3].map((foto, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-2xl"
                >
                  <img
                    src={foto}
                    alt={`Ramo floral ${index + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>

            {/* Columna central: foto, información y foto */}
            <div className="flex flex-col gap-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={ArregloP}
                  alt="Ramo floral con envoltorio"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Información */}
              <div className="flex flex-1 flex-col justify-center rounded-2xl bg-[#e9e3db] px-7 py-10 text-center md:px-8 md:py-12">
                <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#8b8175]">
                  Hechos a tu medida
                </p>

                <h3 className="mb-5 text-2xl font-light md:text-3xl">
                  Un ramo pensado para vos.
                </h3>

                <p className="text-sm leading-7 text-[#625d56]">
                  Cada ramo es elaborado con dedicación, cuidando cada detalle
                  para que sea único y especial.
                </p>

                <div className="my-7 h-px w-12 self-center bg-[#b9afa3]" />

                <p className="mb-3 text-sm leading-6 text-[#625d56]">
                  Nuestros ramos incluyen doble papel para el envoltorio, un
                  moño y una tarjeta con tu dedicatoria.
                </p>

                <p className="mb-3 mt-3 text-xs uppercase tracking-[0.2em] text-[#8b8175]">
                  Elegí tu envoltorio
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {["Papel perlado", "Papel madera", "Papel crepé"].map(
                    (tipo) => (
                      <span
                        key={tipo}
                        className="rounded-full border border-[#cfc5b9] px-3 py-2 text-xs text-[#625d56]"
                      >
                        {tipo}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={Ramo}
                  alt="Detalle de un ramo floral"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Columna derecha: 3 fotos cuadradas */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-5">
              {[Ramo, Ramo2, Ramo3].map((foto, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-2xl"
                >
                  <img
                    src={foto}
                    alt={`Ramo floral ${index + 6}`}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ed] text-[#222] py-32 px-6">
        <div className="max-w-6xl mx-auto">
          {/* INTRO */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-5">
              Diseños florales
            </p>

            <h2 className="text-5xl md:text-6xl font-light mb-7">
              Arreglos personalizados
            </h2>

            <p className="text-lg leading-relaxed text-neutral-600">
              Creamos diseños florales únicos para regalos, bodas y eventos
              especiales, siempre adaptados a tu estilo y ocasión.
            </p>
          </div>

          {/* COLLAGE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* FOTO 1 */}
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
              <img
                src={Arreglo}
                alt="Diseño floral personalizado"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* FOTO 2 */}
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
              <img
                src={Arreglo2}
                alt="Arreglo floral personalizado"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* TEXTO */}
            <div className="bg-[#e9e3db] rounded-[2rem] min-h-[400px] p-10 md:p-14 flex flex-col justify-between">
              <span className="text-sm uppercase tracking-[0.2em] text-neutral-500">
                Hecho para vos
              </span>

              <div>
                <h3 className="text-3xl md:text-4xl font-light leading-tight mb-8">
                  Flores que se adaptan
                  <br />a cada ocasión.
                </h3>

                <ul className="space-y-4 text-neutral-600">
                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    Cajas florales elegantes
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    Ramos de novia a medida
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    Centros de mesa para eventos
                  </li>

                  <li className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    Diseños personalizados
                  </li>
                </ul>
              </div>
            </div>

            {/* FOTO 3 */}
            <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
              <img
                src={Arreglo3}
                alt="Ramo floral personalizado"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* FOTO 4 */}
            <div className="md:col-span-2 aspect-[16/7] overflow-hidden rounded-[2rem]">
              <img
                src={ArregloP}
                alt="Diseño floral para ocasión especial"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* CIERRE */}
          <div className="max-w-2xl mx-auto text-center mt-16">
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              Elegí colores, flores y estilos.
              <br />
              <span className="text-neutral-500">
                Nosotros transformamos tu idea en un arreglo inolvidable.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ed] text-[#222] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* TEXTO IZQUIERDA */}
            <div>
              <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-5">
                Acompañamiento floral
              </p>

              <h2 className="text-5xl md:text-6xl font-light mb-8">
                Arreglos fúnebres
              </h2>

              <p className="text-lg leading-relaxed text-neutral-600 mb-10">
                Acompañamos cada despedida con arreglos florales realizados con
                respeto, sensibilidad y dedicación.
              </p>

              <div className="flex flex-wrap gap-3 mb-8 text-sm">
                <span className="border border-neutral-300 rounded-full px-4 py-2">
                  Coronas florales
                </span>
                <span className="border border-neutral-300 rounded-full px-4 py-2">
                  Palmas
                </span>
                <span className="border border-neutral-300 rounded-full px-4 py-2">
                  Bouquets
                </span>
                <span className="border border-neutral-300 rounded-full px-4 py-2">
                  Cruces y corazones
                </span>
              </div>

              <p className="text-neutral-600 leading-relaxed">
                Cada homenaje es diseñado para expresar cariño, acompañamiento y
                memoria, con asesoramiento personalizado en todo momento.
              </p>
            </div>

            {/* FOTOS DERECHA: 2 FILAS Y 2 COLUMNAS */}
            <div className="grid grid-cols-2 grid-rows-2 gap-5">
              {[Arreglo, Arreglo2, Arreglo3, Arreglo4].map((imagen, index) => (
                <div
                  key={index}
                  className="aspect-square overflow-hidden rounded-3xl"
                >
                  <img
                    src={imagen}
                    alt={`Arreglo floral ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* <section className="bg-[#f5f2ed] text-[#222] py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-5">
              Acompañamiento floral
            </p>

            <h2 className="text-5xl md:text-6xl font-light mb-8">
              Arreglos fúnebres
            </h2>

            <p className="max-w-2xl mx-auto text-lg leading-relaxed text-neutral-600">
              Acompañamos cada despedida con arreglos florales realizados con
              respeto, sensibilidad y dedicación.
            </p>
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <div className="flex flex-wrap justify-center gap-3 mb-8 text-sm">
              <span className="border border-neutral-300 rounded-full px-4 py-2">
                Coronas florales
              </span>

              <span className="border border-neutral-300 rounded-full px-4 py-2">
                Palmas
              </span>

              <span className="border border-neutral-300 rounded-full px-4 py-2">
                Bouquets
              </span>

              <span className="border border-neutral-300 rounded-full px-4 py-2">
                Cruces y corazones
              </span>
            </div>

            <p className="text-neutral-600 leading-relaxed">
              Cada homenaje es diseñado para expresar cariño, acompañamiento y
              memoria, con asesoramiento personalizado en todo momento.
            </p>
          </div>

      
          <div className="grid grid-cols-2 gap-5 mb-16">
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Arreglo}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Arreglo2}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Arreglo3}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Arreglo4}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section> */}
      <section className="bg-[#f8f5ef] text-[#222] py-32 px-6">
        <div className="max-w-7xl mx-auto">
          {/* TOP */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            {/* TEXT */}
            <div className="max-w-xl">
              <p className="uppercase tracking-[0.25em] text-sm text-neutral-500 mb-4">
                Detalles especiales
              </p>

              <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
                Productos varios
              </h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Peluches", "Chocolates", "Macetas", "Sustratos"].map(
                  (item) => (
                    <span
                      key={item}
                      className="border border-neutral-300 rounded-full px-4 py-2 text-sm"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                Complementos pensados para transformar cada regalo en una
                experiencia aún más especial.
              </p>

              <p className="text-neutral-600 leading-relaxed">
                Opciones pensadas para acompañar tus flores y cuidar cada planta
                con estilo y dedicación.
              </p>
            </div>

            {/* FEATURED IMAGE */}
            <div className="aspect-square overflow-hidden rounded-[2rem]">
              <img
                src={Peluches}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* GRID */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.slice(1).map((img, i) => (
              <div
                key={i}
                className="aspect-square overflow-hidden rounded-3xl"
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
            ))}
          </div> */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Macetas}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Planta}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Planta2}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-3xl">
              <img
                src={Sustrato}
                alt=""
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="bg-[#f5f2ed] px-5 py-20 text-[#222] md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
            {/* LADO IZQUIERDO */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#8b8175]">
                  Estamos para ayudarte
                </p>

                <h2 className="text-5xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                  Contactanos
                </h2>

                <p className="mt-7 max-w-md text-sm leading-7 text-[#625d56] md:text-base">
                  ¿Tenés alguna idea especial o querés hacer un pedido? Nos
                  encantaría ayudarte a encontrar las flores perfectas para cada
                  ocasión.
                </p>
              </div>

              {/* REDES */}
              <div className="mt-12 md:mt-20">
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#8b8175]">
                  Seguinos en redes
                </p>

                <div className="flex flex-wrap gap-6">
                  <a
                    href="https://www.instagram.com/tuusuario"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 text-sm transition-colors hover:text-[#8b8175]"
                  >
                    <span className="border-b border-[#b9afa3] pb-1">
                      Instagram
                    </span>
                    <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>

                  <a
                    href="https://www.facebook.com/tuusuario"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-2 text-sm transition-colors hover:text-[#8b8175]"
                  >
                    <span className="border-b border-[#b9afa3] pb-1">
                      Facebook
                    </span>
                    <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* LADO DERECHO */}
            <div className="rounded-[2rem] bg-[#e9e3db] p-7 sm:p-10 md:p-12">
              {/* TELÉFONO */}
              <div className="border-b border-[#cfc5b9] pb-8">
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#8b8175]">
                  Teléfono
                </p>

                <a
                  href="tel:42225176"
                  className="text-2xl font-light transition-colors hover:text-[#8b8175] md:text-3xl"
                >
                  4222-5176
                </a>
              </div>

              {/* DIRECCIÓN */}
              <div className="border-b border-[#cfc5b9] py-8">
                <p className="mb-4 text-xs uppercase tracking-[0.2em] text-[#8b8175]">
                  Dirección
                </p>

                <p className="text-lg font-light leading-7 md:text-xl">
                  Avenida Bartolomé Mitre 1275,
                  <br />
                  Avellaneda.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Avenida+Bartolom%C3%A9+Mitre+1275+Avellaneda"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#625d56] hover:text-[#222]"
                >
                  Cómo llegar
                  <span className="transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>

              {/* HORARIOS */}
              <div className="pt-8">
                <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#8b8175]">
                  Horarios de atención
                </p>

                <div className="space-y-4 text-sm">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                    <span className="text-[#625d56]">Lunes a viernes</span>
                    <span className="font-medium">7 a 21 hs</span>
                  </div>

                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                    <span className="text-[#625d56]">Sábados</span>
                    <span className="font-medium">8 a 21 hs</span>
                  </div>

                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-4">
                    <span className="text-[#625d56]">Domingos</span>
                    <span className="font-medium">9 a 20 hs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CIERRE */}
          <div className="mt-20 border-t border-[#d9d2ca] pt-6 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8b8175]">
              Flores para cada momento
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
