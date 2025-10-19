export type Point = [number, number, number];

export class Vector {
  public point: Point

  constructor(point: Point) {
    this.point = point;
  }
  
  public rotate(n: number): Point {
    const mod = n % 3;
    return this.point.map((v, i, arr) =>
      arr[i + mod]
    ) as Point;
  }
  
  public dot(operand: Vector | Point | number): number {
    return this.multiply(operand).reduce((acc, curr) => acc + curr);
  }
  public cross(operand: Point | Vector): Point {
    if (Array.isArray(operand)) {
      return this.cross(new Vector(operand));
    }
    return [
      this.y * operand.z - this.z * operand.y,
      this.z * operand.x - this.x * operand.z,
      this.x * operand.y - this.y * operand.x
    ];
  }
  
  public unitVector() {
    return this.divide(this.length);
  }
  
  public get length() : number {
    return Math.sqrt(this.lengthSquared);
  }
  
  public get lengthSquared() : number {
    return this.multiply(this).reduce((acc, curr) => acc+ curr);
  }
  
  public toString(): string {
    return `${this.x} ${this.y} ${this.z}`;
  }
  
  public apply(operand: Vector | Point | number, op: (a: number, b: number) => number): Point {
    if (typeof operand == "number") {
      return this.point.map((v) => op(v, operand)) as Point
    } else if (operand instanceof Vector) {
      return this.apply(operand.point, op);
    } else {
      return this.point.map((v, i) => op(v, operand[i] as number)) as Point
    }
  }
  public add(operand: Vector | Point | number): Point {
    return this.apply(operand, (a, b) => a + b);
  }
  public subtract(operand: Vector | Point | number): Point {
    return this.apply(operand, (a, b) => a - b);
  }
  public multiply(operand: Vector | Point | number): Point {
    return this.apply(operand, (a, b) => a * b);
  }
  public divide(operand: Vector | Point | number): Point {
    return this.apply(operand, (a, b) => a / b);
  }

  public get x(): number {
    const x = this.point[0];
    return x;
  }
  public set x(v: number) {
    this.x = v;
  }
  public get y(): number {
    const y = this.point[1];
    return y;
  }
  public set y(v: number) {
    this.y = v;
  }
  public get z(): number {
    const z = this.point[2];
    return z;
  }
  public set z(v: number) {
    this.z = v;
  }
}
