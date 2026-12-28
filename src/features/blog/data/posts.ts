import type { Post } from "../types/post.types";

// Games, studios and products are fictional, so the demo never publishes fake news about real ones.
export const posts: Post[] = [
  {
    slug: "corona-de-ceniza",
    title: {
      es: "Corona de Ceniza: un padre, su hija y el invierno que no termina",
      en: "Crown of Ash: a father, his daughter and the winter that won't end",
    },
    summary: {
      es: "Jugamos las primeras tres horas. El combate pesa, el frío también, y la pequeña Eira toma decisiones que el jugador no controla.",
      en: "We played the first three hours. Combat has weight, so does the cold, and young Eira makes choices the player can't control.",
    },
    image: "/images/posts/corona-de-ceniza.webp",
    author: "Renata Solís",
    date: "2026-12-23",
    reads: 12480,
    comments: 96,
    readable: true,
  },
  {
    slug: "neon-distrito-nueve",
    title: {
      es: "Distrito Nueve abre sus puertas: así se vive una ciudad sin mapa",
      en: "District Nine opens its gates: living in a city with no map",
    },
    summary: {
      es: "El nuevo RPG de mundo abierto elimina el minimapa por completo. Te orientas por anuncios, por ruido y por la gente que te sigue.",
      en: "This open-world RPG drops the minimap entirely. You find your way by billboards, by noise and by whoever is following you.",
    },
    image: "/images/posts/neon-distrito-nueve.webp",
    author: "Bruno Ibarra",
    date: "2026-12-22",
    reads: 9875,
    comments: 134,
    readable: true,
  },
  {
    slug: "orbita-muerta",
    title: {
      es: "Órbita Muerta te deja solo en el espacio, y ese es su mejor truco",
      en: "Dead Orbit leaves you alone in space, and that is its best trick",
    },
    summary: {
      es: "Una nave, once planetas y ningún enemigo a la vista. Hablamos con el estudio de cuatro personas detrás del simulador.",
      en: "One ship, eleven planets and not an enemy in sight. We talked to the four-person studio behind the simulator.",
    },
    image: "/images/posts/orbita-muerta.webp",
    author: "Kai Moreno",
    date: "2026-12-21",
    reads: 8210,
    comments: 71,
    readable: true,
  },
  {
    slug: "consola-portatil-vega",
    title: {
      es: "Vega Go: una portátil que por fin aguanta el viaje completo",
      en: "Vega Go: a handheld that finally lasts the whole trip",
    },
    summary: {
      es: "Nueve horas de batería en nuestra prueba, a cambio de una pantalla algo más modesta.",
      en: "Nine hours of battery in our test, in exchange for a slightly humbler screen.",
    },
    image: "/images/posts/consola-portatil-vega.webp",
    author: "Noa Villar",
    date: "2026-12-20",
    reads: 7340,
    comments: 88,
    readable: true,
  },
  {
    slug: "chips-trazado-rayos",
    title: {
      es: "Trazado de rayos en gama media: qué cambia de verdad",
      en: "Ray tracing on mid-range cards: what really changes",
    },
    summary: {
      es: "Medimos doce juegos con la luz encendida y apagada. En cinco no notarás nada.",
      en: "We measured twelve games with the lights on and off. In five, you won't notice.",
    },
    image: "/images/posts/chips-trazado-rayos.webp",
    author: "Noa Villar",
    date: "2026-12-19",
    reads: 6920,
    comments: 143,
  },
  {
    slug: "asfalto-infinito",
    title: {
      es: "Asfalto Infinito apuesta por carreras de una hora",
      en: "Endless Asphalt bets on hour-long races",
    },
    summary: {
      es: "Sin vueltas ni atajos: solo tú, el tanque de gasolina y un atardecer larguísimo.",
      en: "No laps, no shortcuts: just you, a fuel tank and one very long sunset.",
    },
    image: "/images/posts/asfalto-infinito.webp",
    author: "Bruno Ibarra",
    date: "2026-12-18",
    reads: 5410,
    comments: 39,
  },
  {
    slug: "ciudadela-de-niebla",
    title: {
      es: "Los secretos que seguimos encontrando en Ciudadela de Niebla",
      en: "The secrets we keep finding in Citadel of Mist",
    },
    summary: {
      es: "Un año después, la comunidad abrió la puerta que nadie creía real.",
      en: "A year on, the community opened the door nobody believed was real.",
    },
    image: "/images/posts/ciudadela-de-niebla.webp",
    author: "Renata Solís",
    date: "2026-12-17",
    reads: 8055,
    comments: 162,
  },
  {
    slug: "ultimo-forajido",
    title: {
      es: "El último forajido: el final que dividió a toda una comunidad",
      en: "The Last Outlaw: the ending that split a whole community",
    },
    summary: {
      es: "Cuarenta horas de cabalgata para llegar a una sola decisión. Reunimos las tres lecturas del desenlace y lo que dice su guionista.",
      en: "Forty hours of riding to reach a single decision. We gathered the three readings of the finale and what its writer has to say.",
    },
    image: "/images/posts/ultimo-forajido.webp",
    author: "Kai Moreno",
    date: "2026-12-12",
    reads: 48213,
    comments: 268,
    readable: true,
  },
  {
    slug: "final-mundial-arena",
    title: {
      es: "La final que se decidió en once segundos",
      en: "The final that was decided in eleven seconds",
    },
    summary: {
      es: "Repasamos la jugada que le dio la copa a Nébula.",
      en: "We break down the play that won Nebula the cup.",
    },
    image: "/images/posts/final-mundial-arena.webp",
    author: "Bruno Ibarra",
    date: "2026-12-08",
    reads: 31870,
    comments: 517,
  },
  {
    slug: "mando-haptico",
    title: {
      es: "Un mando que te deja sentir la lluvia",
      en: "A controller that lets you feel the rain",
    },
    summary: {
      es: "Probamos la vibración por zonas durante un mes.",
      en: "We tried zoned haptics for a month.",
    },
    image: "/images/posts/mando-haptico.webp",
    author: "Noa Villar",
    date: "2026-12-10",
    reads: 22640,
    comments: 342,
  },
  {
    slug: "visor-mixto",
    title: {
      es: "Realidad mixta sin marearse: ya es posible",
      en: "Mixed reality without the nausea: it's here",
    },
    summary: {
      es: "El truco está en lo que el visor deja de mostrar.",
      en: "The trick is in what the headset stops showing.",
    },
    image: "/images/posts/visor-mixto.webp",
    author: "Kai Moreno",
    date: "2026-12-05",
    reads: 19300,
    comments: 288,
  },
];
