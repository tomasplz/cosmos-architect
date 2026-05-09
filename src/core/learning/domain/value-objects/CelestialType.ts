export class CelestialType {
  private static readonly VALID = [
    "exoplanet",
    "moon",
    "star",
    "asteroid",
    "black_hole",
    "nebula",
    "neutron_star",
    "dwarf_planet",
    "gas_giant",
  ] as const;

  private constructor(public readonly value: string) {}

  static isValid(value: string): boolean {
    return CelestialType.VALID.includes(value as (typeof CelestialType.VALID)[number]);
  }

  static fromString(value: string): CelestialType {
    if (!CelestialType.isValid(value)) {
      throw new Error(`Invalid celestial type: ${value}`);
    }
    return new CelestialType(value);
  }

  get label(): string {
    const labels: Record<string, string> = {
      exoplanet: "Exoplanet",
      moon: "Moon",
      star: "Star",
      asteroid: "Asteroid",
      black_hole: "Black Hole",
      nebula: "Nebula",
      neutron_star: "Neutron Star",
      dwarf_planet: "Dwarf Planet",
      gas_giant: "Gas Giant",
    };
    return labels[this.value] ?? this.value;
  }
}
