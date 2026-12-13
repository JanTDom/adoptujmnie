import {existsSync,readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
// Text-encoded originals allow reproducible builds through the GitHub connector.
if(existsSync('assets')){
 mkdirSync('public',{recursive:true});
 for(const name of ['logo.png','favicon.png','hero.jpg']){
  const chunks=readdirSync('assets').filter(f=>f.startsWith(name+'.')&&f.endsWith('.b64')).sort();
  if(!chunks.length)throw new Error('Missing asset: '+name);
  writeFileSync('public/'+name,Buffer.from(chunks.map(f=>readFileSync('assets/'+f,'utf8')).join(''),'base64'));
 }
}
