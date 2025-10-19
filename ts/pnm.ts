import { Vector } from "./lib";

const colorSpaceToMagicNumber = {
  "monochrome": 1,
  "grayscale": 2,
  "rgb": 3
} as const;
type ColorSpace = (keyof typeof colorSpaceToMagicNumber)
//^ "monochrome" | "grayscale" | "rgb"
type Encoding = "ASCII" | "binary";
type PnmFormat = "P1" | "P2" | "P3" | "P4" | "P5" | "P6";

export function pnmConfigString({
  encoding = "ASCII",
  colorSpace,
  width,
  height,
  maxColorValue
}: {
  encoding: Encoding
  colorSpace: ColorSpace
  width: number
  height: number
  /* Must be between 0-65536 */
  maxColorValue: number
}) {
  const p = pnmFormat({ encoding, colorSpace});

  switch (true) {
    case maxColorValue < 0:
    case 65536 < maxColorValue:
    case width < 0:
    case height < 0:
      return Error("Incorrect configuration")
  
    default:
      return {
        toString: `${p}\n${width} ${height}\n${maxColorValue}\n`,
        toColorRange: (v: Vector) => new Vector(v.multiply(maxColorValue))
      }
  }

}

export function pnmFormat({
  encoding = "ASCII",
  colorSpace
}: {
  encoding: Encoding, // Default to ASCII
  colorSpace: ColorSpace
}): PnmFormat {
  // Look up magic number for color space
  var magicNumber = colorSpaceToMagicNumber[colorSpace];

  // Add offset for binary encoding
  if (encoding === "binary") magicNumber += 3;

  return `P${magicNumber}` as PnmFormat;
}
