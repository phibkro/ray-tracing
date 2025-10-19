import { Vector } from "./lib";
import { pnmConfigString } from "./pnm";
const file = Bun.file("test.ppm").writer();

const widthPx = 256;
const heightPx = 256;
const maxColorValue = 255;

const config = pnmConfigString({
  encoding: "ASCII",
  colorSpace: "rgb",
  height: heightPx,
  width: widthPx,
  maxColorValue: maxColorValue
});
if (Error.isError(config)) throw config

file.write(config.toString);

for (let y = 0; y < heightPx; y++) {
  console.debug(`\rScanlines remaining: ${heightPx - y}`)

  for (let x = 0; x < widthPx; x++) {
    const r = x / (widthPx - 1);
    const g = y / (heightPx - 1);
    const b = 0;
    const rgb = config.toColorRange(new Vector([r, g, b]))
    file.write(`${rgb.toString()}\n`);
  }
}

file.end();

console.debug("Done!");
