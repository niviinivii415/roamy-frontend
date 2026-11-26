// report-countries.mjs – print stats for countries.json
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.resolve(__dirname, '..', 'public', 'geo', 'countries.json');

async function main(){
  const raw = await readFile(DATA_PATH,'utf8');
  const data = JSON.parse(raw);
  const features = data.features;
  console.log('features', features.length);
  const s = await stat(DATA_PATH);
  console.log('rawKB', (s.size/1024).toFixed(2));
  console.log('gzKB', (gzipSync(Buffer.from(raw)).length/1024).toFixed(2));
  const names = ['France','Norway','India','Japan','Singapore','Maldives','United States'];
  for (const n of names){
    const f = features.find(d=>d.properties.name_en===n);
    console.log(n, f?JSON.stringify(f.properties):'NOT FOUND');
  }
}
main();
