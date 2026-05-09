export abstract class BaseEntity {
  constructor(
    public readonly id: string,
    public readonly createdAt: Date = new Date(),
  ) {}

  equals(other: BaseEntity): boolean {
    return this.id === other.id;
  }
}
