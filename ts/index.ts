import { pnmConfigString } from "./pnm";
const file = Bun.file("test.ppm").writer();

const widthPx = 256;
const heightPx = 256;
const maxColorValue = 255;

const configString = pnmConfigString({
  encoding: "ASCII",
  colorSpace: "rgb",
  height: heightPx,
  width: widthPx,
  maxColorValue: maxColorValue
});
if (Error.isError(configString)) throw configString

file.write(configString);

for (let y = 0; y < heightPx; y++) {
  console.debug(`Scanlines remaining: ${heightPx - y}`)

  for (let x = 0; x < widthPx; x++) {
    const r = Math.floor(maxColorValue * (x / (widthPx - 1)));
    const g = Math.floor(maxColorValue * (y / (heightPx - 1)));
    const b = 0;
    file.write(`${r} ${g} ${b}\n`);
  }
}

file.end();

console.debug("Done!");
