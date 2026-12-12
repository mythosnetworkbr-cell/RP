const fs=require('fs');
const path=require('path');

// Keep the launcher connected to the single Mythos Roleplay server.
const appPath=path.join(process.cwd(),'App.js');
let app=fs.readFileSync(appPath,'utf8');
app=app.replace(/const SERVER=[^\\n]+;/, "const SERVER={name:'MYTHØS ROLEPLAY',host:'ip.oscrias.com.br',port:7777,players:0,slots:500,mode:'Android',client:'2.11'};");
app=app.replace(/#ff202e/gi,'#8a2be2').replace(/#19ff62/gi,'#d946ef');
fs.writeFileSync(appPath,app);
console.log('Mythos Roleplay server and purple branding configured.');
