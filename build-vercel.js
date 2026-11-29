import {copyFile,mkdir} from 'node:fs/promises';

await mkdir('dist/vercel',{recursive:true});
await Promise.all(['index.html','style.css','client.js'].map(
  file => copyFile(file,'dist/vercel/' + file),
));
