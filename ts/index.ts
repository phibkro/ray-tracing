import { Vector } from "./lib/vector";
import { pnmConfigString } from "./lib/pnm";

const width = 256;
const height = 256;
const colorRange = 255;

const config = pnmConfigString({
  encoding: "ASCII",
  colorSpace: "rgb",
  height: height,
  width: width,
  colorRange: colorRange
});
if (Error.isError(config)) throw config

const file = Bun.file("test.ppm").writer();
file.write(config.toString);

for (let y = 0; y < height; y++) {
  console.debug(`\rScanlines remaining: ${height - y}`)

  for (let x = 0; x < width; x++) {
    const r = x / (width - 1);
    const g = y / (height - 1);
    const b = 0;
    const rgb = config.toColorRange(new Vector([r, g, b]))
    file.write(`${rgb.toString()}\n`);
  }
}

file.end();

console.debug("Done!");
