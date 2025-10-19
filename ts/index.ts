const file = Bun.file("test.ppm").writer();

const width = 256; 
const height = 256;

file.write(`P3\n${height} ${width}\n255\n`);

for (let y = 0; y < height; y++) {
  console.debug(`Scanlines remaining: ${height - y}`)
  
  for (let x = 0; x < width; x++) {
    const r = Math.floor(255.999 * (x / (width - 1)));
    const g = Math.floor(255.999 * (y / (height - 1)));
    const b = 0;
    file.write(`${r} ${g} ${b}\n`);
  }
}

file.end();

console.debug("Done!");