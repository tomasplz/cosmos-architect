import { Module } from "@/core";
import type { Level } from "@/core";

export interface GalaxyDefinition {
  id: string;
  title: Record<"es" | "en", string>;
  description: Record<"es" | "en", string>;
  icon: string;
  modules: Module[];
}

export const galaxies: GalaxyDefinition[] = [
  {
    id: "architecture",
    title: { es: "Arquitectura de Software", en: "Software Architecture" },
    description: {
      es: "Explora diferentes arquitecturas de software y aprende a aplicarlas en proyectos reales. Desde hexagonal hasta CQRS, cada sistema solar te enseña una arquitectura.",
      en: "Explore different software architectures and learn to apply them in real projects. From hexagonal to CQRS, each solar system teaches you an architecture.",
    },
    icon: "🏗️",
    modules: [
      Module.create({
        id: "hexagonal-fundamentals",
        title: { es: "Arquitectura Hexagonal", en: "Hexagonal Architecture" },
        description: {
          es: "Puertos, adaptadores y la regla de dependencia. Tu primer sistema solar.",
          en: "Ports, adapters, and the dependency rule. Your first solar system.",
        },
        level: "basic" as Level,
        order: 1,
        lessonIds: ["hexagonal-intro", "solid-principles", "ports-adapters"],
      }),
    ],
  },
  {
    id: "technologies",
    title: { es: "Tecnologías", en: "Technologies" },
    description: {
      es: "Aprende cómo implementar arquitectura hexagonal en diferentes frameworks y tecnologías del ecosistema.",
      en: "Learn how to implement hexagonal architecture in different frameworks and technologies.",
    },
    icon: "🛠️",
    modules: [],
  },
  {
    id: "languages",
    title: { es: "Lenguajes de Programación", en: "Programming Languages" },
    description: {
      es: "Explora cómo los diferentes lenguajes abordan los patrones arquitectónicos y las buenas prácticas.",
      en: "Explore how different programming languages approach architectural patterns and best practices.",
    },
    icon: "💻",
    modules: [],
  },
];
