import { Module } from "@/core";
import type { Level } from "@/core";

export const architectureModules: Module[] = [
  Module.create({
    id: "hexagonal-fundamentals",
    title: { es: "Fundamentos Hexagonales", en: "Hexagonal Fundamentals" },
    description: {
      es: "Aprende los conceptos básicos de la arquitectura hexagonal: puertos, adaptadores y la regla de dependencia. Este es tu primer sistema solar.",
      en: "Learn the basics of hexagonal architecture: ports, adapters, and the dependency rule. This is your first solar system.",
    },
    level: "basic" as Level,
    order: 1,
    lessonIds: ["hexagonal-intro", "solid-principles", "ports-adapters"],
  }),
];

export const galaxy = {
  id: "architecture",
  title: { es: "Arquitectura de Software", en: "Software Architecture" },
  description: {
    es: "Explora diferentes arquitecturas de software y aprende a aplicarlas en proyectos reales.",
    en: "Explore different software architectures and learn to apply them in real projects.",
  },
  modules: architectureModules,
};
