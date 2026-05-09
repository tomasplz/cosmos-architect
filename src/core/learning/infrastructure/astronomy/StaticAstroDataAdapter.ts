import type { AstroDataRepositoryPort } from "@/core/learning/application";
import { AstroData } from "@/core/learning/domain";

export class StaticAstroDataAdapter implements AstroDataRepositoryPort {
  private readonly catalog: Map<string, AstroData> = new Map();

  constructor() {
    this.seed();
  }

  private seed(): void {
    const bodies = [
      {
        name: "Kepler-186f",
        type: "exoplanet",
        descriptionEs:
          "Primer exoplaneta del tamaño de la Tierra descubierto en la zona habitable de su estrella. Orbita una enana roja a 500 años luz.",
        descriptionEn:
          "First Earth-sized exoplanet discovered in the habitable zone of its star. Orbits a red dwarf 500 light-years away.",
        facts: [
          "Descubierto en 2014 por el telescopio Kepler",
          "Su órbita dura 130 días terrestres",
          "Está a 0.5 UA de su estrella Kepler-186",
          "Su estrella es más fría y pequeña que el Sol",
          "Es ~10% más grande que la Tierra",
        ],
      },
      {
        name: "TRAPPIST-1e",
        type: "exoplanet",
        descriptionEs:
          "Exoplaneta rocoso en la zona habitable del sistema TRAPPIST-1. Uno de los mejores candidatos para albergar agua líquida.",
        descriptionEn:
          "Rocky exoplanet in the habitable zone of the TRAPPIST-1 system. One of the best candidates for liquid water.",
        facts: [
          "Parte de un sistema de 7 planetas del tamaño terrestre",
          "Descubierto en 2017",
          "Orbita una estrella enana ultrafría a 40 años luz",
          "Probablemente tiene una atmósfera densa",
          "Recibe radiación similar a la Tierra",
        ],
      },
      {
        name: "Io",
        type: "moon",
        descriptionEs:
          "La luna más volcánicamente activa del Sistema Solar. Orbita Júpiter y sufre intensas fuerzas de marea.",
        descriptionEn:
          "The most volcanically active body in the Solar System. Orbits Jupiter and undergoes intense tidal forces.",
        facts: [
          "Tiene más de 400 volcanes activos",
          "Su actividad se debe a las fuerzas de marea de Júpiter",
          "Descubierta por Galileo Galilei en 1610",
          "Su superficie se renueva constantemente por la lava",
          "No tiene cráteres de impacto visibles",
        ],
      },
      {
        name: "Sagittarius A*",
        type: "black_hole",
        descriptionEs:
          "Agujero negro supermasivo en el centro de la Vía Láctea. Tiene una masa equivalente a 4 millones de soles.",
        descriptionEn:
          "Supermassive black hole at the center of the Milky Way. Has a mass equivalent to 4 million suns.",
        facts: [
          "Está a 26,000 años luz de la Tierra",
          "Su horizonte de eventos tiene ~24 millones de km de diámetro",
          "Confirmado por el movimiento de estrellas cercanas",
          "Primera imagen obtenida en 2022 por el EHT",
          "Emite destellos de rayos X periódicamente",
        ],
      },
      {
        name: "PSR B1919+21",
        type: "neutron_star",
        descriptionEs:
          "El primer púlsar descubierto (1967). Es una estrella de neutrones que gira 1.337 veces por segundo.",
        descriptionEn:
          "The first pulsar ever discovered (1967). A neutron star rotating 1.337 times per second.",
        facts: [
          "Descubierto por Jocelyn Bell Burnell",
          "Inicialmente apodado LGM-1 (Little Green Men)",
          "Es el remanente de una supernova",
          "Su campo magnético es billones de veces el terrestre",
          "Gira con precisión de reloj atómico",
        ],
      },
      {
        name: "Vega",
        type: "star",
        descriptionEs:
          "La estrella más brillante de la constelación Lyra. Fue la primera estrella (aparte del Sol) en ser fotografiada.",
        descriptionEn:
          "The brightest star in the constellation Lyra. First star (other than the Sun) to be photographed.",
        facts: [
          "Está a solo 25 años luz de la Tierra",
          "Es 40 veces más brillante que el Sol",
          "Fue la estrella polar hace 14,000 años",
          "Tiene un disco de polvo circumestelar",
          "Es una estrella blanca de secuencia principal tipo A",
        ],
      },
    ];

    for (const body of bodies) {
      const astroData = new AstroData(
        body.name,
        body.descriptionEs,
        body.descriptionEn,
        body.facts,
      );
      this.catalog.set(body.name, astroData);
    }
  }

  async getByName(name: string): Promise<AstroData | null> {
    return this.catalog.get(name) ?? null;
  }

  async getAll(): Promise<AstroData[]> {
    return Array.from(this.catalog.values());
  }
}
