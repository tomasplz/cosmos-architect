export class AstroData {
  constructor(
    public readonly celestialName: string,
    public readonly descriptionEs: string,
    public readonly descriptionEn: string,
    public readonly realFacts: string[],
  ) {}

  description(language: "es" | "en"): string {
    return language === "es" ? this.descriptionEs : this.descriptionEn;
  }
}
