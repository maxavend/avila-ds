import { readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
// Radial profile of the official, star-shaped Avila outline for the GPU shader.
const source = readFileSync(new URL('../src/lib/avila-symbol.ts', import.meta.url), 'utf8');
const path = source.match(/avilaSilhouette = '([^']+)'/)[1];
const tokens = path.match(/[MCLZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi);
let i = 0, current = [0,0];
const points = [];
while (i < tokens.length) {
  const command = tokens[i++];
  const point = () => [Number(tokens[i++]), Number(tokens[i++])];
  if (command === 'M' || command === 'L') { current = point(); points.push(current); }
  else if (command === 'C') {
    const from = current, a = point(), b = point(), end = point();
    for (let j=1;j<=48;j++) {
      const t=j/48, s=1-t;
      points.push([0,1].map(k => s*s*s*from[k]+3*s*s*t*a[k]+3*s*t*t*b[k]+t*t*t*end[k]));
    }
    current=end;
  }
}
const contour = points.map(([x,y])=>[(x-129.9135)/130,(94-y)/130]);
const width=2048, pixels=Buffer.alloc(width*4+1);
for (let x=0;x<width;x++) {
  const angle=((x+.5)/width)*Math.PI*2-Math.PI;
  const ray=[Math.cos(angle),Math.sin(angle)];
  let radius=Infinity;
  for(let j=0;j<contour.length;j++) {
    const a=contour[j], b=contour[(j+1)%contour.length], v=[b[0]-a[0],b[1]-a[1]];
    const cross=ray[0]*v[1]-ray[1]*v[0];
    if(Math.abs(cross)<1e-10) continue;
    const t=(a[0]*v[1]-a[1]*v[0])/cross;
    const u=(a[0]*ray[1]-a[1]*ray[0])/cross;
    if(t>0 && u>=0 && u<=1) radius=Math.min(radius,t);
  }
  if(!Number.isFinite(radius)) throw new Error(`Missing outline intersection at ${x}`);
  const value=Math.round(radius/2*65535), offset=1+x*4;
  pixels[offset]=value>>8; pixels[offset+1]=value&255; pixels[offset+2]=0; pixels[offset+3]=255;
}
const crc32 = data => {
  let crc=0xffffffff;
  for(const value of data) { crc^=value; for(let k=0;k<8;k++) crc=(crc>>>1)^((crc&1)?0xedb88320:0); }
  return (crc^0xffffffff)>>>0;
};
const chunk=(type,data)=>{
  const tag=Buffer.from(type), length=Buffer.alloc(4), crc=Buffer.alloc(4);
  length.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(Buffer.concat([tag,data])));
  return Buffer.concat([length,tag,data,crc]);
};
const header=Buffer.alloc(13);header.writeUInt32BE(width);header.writeUInt32BE(1,4);header[8]=8;header[9]=6;
writeFileSync(new URL('../public/avila-logo-profile.png',import.meta.url),Buffer.concat([
  Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))
]));
console.log('Avila logo profile: 2048 directions, 16-bit radius, generated from official SVG.');
