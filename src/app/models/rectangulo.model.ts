export class Rectangulo {
  constructor(
    public base: number = 0,
    public altura: number = 0
  ) {}

  calcularArea(): number {
    return this.base * this.altura;
  }
}
