import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

async function main(){
  const raw = await readFile('frontend/public/geo/countries.json','utf8');
  const data = JSON.parse(raw);
  const features = data.features;
  console.log('features', features.length);
  const s = await stat('frontend/public/geo/countries.json');
  console.log('rawKB', (s.size/1024).toFixed(2));
  console.log('gzKB', (gzipSync(Buffer.from(raw)).length/1024).toFixed(2));
  const names = ['France','Norway','India','Japan','Singapore','Maldives','United States'];
  for(const n of names){
    const f = features.find(d=>d.properties.name_en===n);
    console.log(n, f ? JSON.stringify(f.properties) : 'NOT FOUND');
  }
}
main();
