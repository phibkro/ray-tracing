class Ray {
  arrow: [Vector, Vector]
  constructor(origin: Vector | Point, direction: Vector | Point) {
    if (Array.isArray(origin)) origin = new Vector(origin);
    if (Array.isArray(direction)) direction = new Vector(direction);
    
    this.arrow = [origin, direction];
  }

  public at(t: number) {
    return this.origin.add(this.direction.multiply(t))
  }

  public get origin() {
    return this.arrow[0];
  }
  public get direction() {
    return this.arrow[1]
  }
}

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
  
  public dot(input: Input): number {
    return this.multiply(input).reduce((acc, curr) => acc + curr);
  }
  public cross(input: Point | Vector): Point {
    if (Array.isArray(input)) {
      return this.cross(new Vector(input));
    }
    return [
      this.y * input.z - this.z * input.y,
      this.z * input.x - this.x * input.z,
      this.x * input.y - this.y * input.x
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
    return `x:${this.x} y:${this.y} z:${this.z}`;
  }
  
  public apply(input: Input, op: (a: number, b: number) => number): Point {
    if (typeof input == "number") {
      return this.point.map((v) => op(v, input)) as Point
    } else if (input instanceof Vector) {
      return this.apply(input.point, op);
    } else {
      return this.point.map((v, i) => op(v, input[i] as number)) as Point
    }
  }
  public add(input: Input): Point {
    return this.apply(input, (a, b) => a + b);
  }
  public subtract(input: Input): Point {
    return this.apply(input, (a, b) => a - b);
  }
  public multiply(input: Input): Point {
    return this.apply(input, (a, b) => a * b);
  }
  public divide(input: Input): Point {
    return this.apply(input, (a, b) => a / b);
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

export type Input = Vector | Point | number;

export type Point = [number, number, number];
