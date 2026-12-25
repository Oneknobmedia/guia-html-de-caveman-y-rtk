// Genera ../index.html a partir de plantilla.html, las muestras y las etiquetas para WhatsApp.
// Uso: npm install && npm run build. La imagen de WhatsApp sale del repo, así que sirve en cualquier dominio.
// Opcional, si hay dominio definitivo: SITE_URL=https://ejemplo.com npm run build
const fs=require('fs'),path=require('path'),{getEncoding}=require('js-tiktoken'),e=getEncoding('o200k_base'),n=t=>e.encode(t).length;
const at=(...p)=>path.join(__dirname,...p);
const url=(process.env.SITE_URL||'').replace(/\/$/,'');
const img=url?url+'/og.jpg':'https://raw.githubusercontent.com/Oneknobmedia/guia-html-de-caveman-y-rtk/main/og.jpg';
const rd=f=>fs.readFileSync(at('muestras',f+'.txt'),'utf8').trim();
const S=[
{name:'Tests',tool:'RTK',raw:rd('tests-sin-rtk'),cut:rd('tests-con-rtk'),note:'Salida real de 41 tests de Python con rtk 1.4.0.'},
{name:'git status',tool:'RTK',raw:rd('status-sin-rtk'),cut:rd('status-con-rtk'),note:'Salida real con rtk 1.4.0.'},
{name:'Caveman',tool:'/caveman',talk:1,raw:'¡Buena pregunta! La razón por la que tu componente de React se está renderizando de nuevo es, probablemente, que estás creando una nueva referencia de objeto en cada ciclo de renderizado. Cuando pasas un objeto en línea como prop, la comparación superficial de React lo ve como un objeto diferente cada vez, y eso provoca un nuevo renderizado. Te recomendaría usar useMemo para memorizar el objeto.',cut:'Cada render crea un objeto nuevo y React vuelve a renderizar. Envuelve la prop en `useMemo`.',note:'Ejemplo ilustrativo, adaptado del repositorio de Caveman.'},
{name:'Ultracave',tool:'/ultracave',talk:1,cut:'Prop inline, ref nueva, re-render. `useMemo`.',note:'Ejemplo ilustrativo, adaptado del repositorio de Caveman.'}];
S[3].raw=S[2].raw;for(const s of S){s.rn=n(s.raw);s.cn=n(s.cut);console.log(s.name,s.rn,s.cn)}
const d='Guía paso a paso para gastar menos tokens en Claude Code, Codex, Cursor o Gemini CLI. Copia, pega y listo.';
const og=`<meta name="description" content="${d}">
${url?`<link rel="canonical" href="${url}/">\n<meta property="og:url" content="${url}/">\n`:''}<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Internet Jedi's">
<meta property="og:title" content="Caveman + RTK: guía de instalación">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
`;
const html=fs.readFileSync(at('plantilla.html'),'utf8')
  .replace('/*SAMPLES*/',()=>JSON.stringify(S).replace(/</g,'\\u003c'))
  .replace('<link rel="icon"',m=>og+m);
fs.writeFileSync(at('..','index.html'),html);
