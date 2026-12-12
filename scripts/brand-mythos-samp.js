const fs=require('fs');
const path=require('path');
const file=path.join(process.cwd(),'App.js');
let source=fs.readFileSync(file,'utf8');
source=source.replace(/#ff202e/gi,'#8a2be2').replace(/#19ff62/gi,'#d946ef');
source=source.replace(/MYTHØS SAMP/g,'MYTHØS ROLEPLAY');
fs.writeFileSync(file,source);
console.log('MYTHØS ROLEPLAY branding applied.');
