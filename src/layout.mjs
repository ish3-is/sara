import {icon,mark} from './icons.mjs'
import {links} from './content.mjs'
export const base='/sara/', site='https://ish3-is.github.io'+base
export const projects={agriculture:'AgriStressAI',techraco:'Techraco'}
export const page=(lang,id='home')=>id==='home'?(lang==='ar'?'ar.html':'index.html'):
  ({agriculture:'agristressai',techraco:'techraco',missing:'404'})[id]+(lang==='ar'?'-ar':'')+'.html'
export const canonical=(lang,id)=>site+page(lang,id).replace(/^index\.html$/,'')
const other=t=>t.lang==='ar'?'en':'ar'
export const ext=(href,label,glyph='jump',style='')=>`<a class="inline ${style}" href="${href}" target="_blank" rel="noopener noreferrer">${label}${icon(glyph)}</a>`
export const socials=t=>`<div class="social" dir="ltr">
  <a aria-label="LinkedIn" title="LinkedIn" target="_blank" href="${links.linkedin}" rel="noopener noreferrer">${icon('linkedin')}</a>
  <a aria-label="GitHub" title="GitHub" target="_blank" href="${links.github}" rel="noopener noreferrer">${icon('github')}</a>
  <a aria-label="${t.mail}" title="${t.mail}" href="mailto:${links.email}">${icon('mail')}</a>
</div>`
export const cv=t=>`<a class="inline download" href="${links.cv}" download="${links.cv}">${t.cv}${icon('download')}</a>`
function head(t,id) {
  const missing=id==='missing'
  const name=missing?t.missing:projects[id]
  const title=id==='home'?t.name+' — '+t.role:name+' · '+t.name
  const description=missing?t.lost:id==='home'?t.description:t[id].lead
  const person={'@type':'Person',name:'Sara Abdullah',url:site,jobTitle:'AI Engineer and Software Developer',
    sameAs:[links.github,links.linkedin],alumniOf:{'@type':'CollegeOrUniversity',name:'King Khalid University'},
    knowsAbout:['Machine Learning','Computer Vision','Deep Learning','Python','Web Development']}
  const jsonld={'@context':'https://schema.org',...(id==='home'?person:{'@type':'Article',headline:title,description,author:person,url:canonical(t.lang,id)})}
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${missing?' <base href="'+base+'"><meta name="robots" content="noindex">':''}
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#0b0912">
<script>
document.documentElement.classList.add("js")
try {
  const s=localStorage, r=document.documentElement
  if(s.getItem('sara.theme')==='light')r.dataset.theme='light'
  if(s.getItem('sara.lang')==='ar' && location.pathname==='${base}')
    location.replace('ar.html'+location.search+location.hash)
  ${missing&&t.lang==='en'?`if(s.getItem('sara.lang')==='ar')location.replace('${base}404-ar.html')`:''}
} catch {}
</script>
<link rel="preload" href="fonts/${t.lang==='ar'?'naskh':'news-normal'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/${t.lang==='ar'?'readex-ar':'dm-sans'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
${missing?'':`<link rel="canonical" href="${canonical(t.lang,id)}">
<link rel="alternate" hreflang="en" href="${canonical('en',id)}">
<link rel="alternate" hreflang="ar" href="${canonical('ar',id)}">
<link rel="alternate" hreflang="x-default" href="${canonical('en',id)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="${id==='home'?'website':'article'}">
<meta property="og:url" content="${canonical(t.lang,id)}">
<meta property="og:locale" content="${t.lang==='en'?'en_US':'ar_SA'}">
<meta property="og:image" content="${site}assets/social-${t.lang}.jpg">
<meta property="og:image:alt" content="${t.name} · ${t.role}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`}
<script defer src="app.js"></script>
</head>`
}

function header(t,id) {
  const home=id==='home'?'':page(t.lang)
  const nav=Object.entries(t.nav).map(([key,text])=>`<a href="${home}#${key}" data-section="${key}" ${key===(home?'projects':'home')?'aria-current="location"':''}>${text}</a>`).join('')
  return `<a class="skip" href="${id==='missing'?page(t.lang):'#main'}">${id==='missing'?t.home:t.skip}</a>
<header>
  <div class="frame bar">
    <a class="brand" href="${home}#home" aria-label="${t.name} · ${t.nav.home}">${mark}</a>
    <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}" data-menu="${t.menu}" data-close="${t.close}">${icon('menu')}${icon('close')}</button>
    <nav id="nav" aria-label="${t.navigation}">${nav}</nav>
    <div class="controls">
      <a class="language inline" href="${page(other(t),id)}" lang="${other(t)}" hreflang="${other(t)}">${icon('globe')}${t.language}</a>
      <button hidden class="theme" data-light="${t.theme[0]}" data-dark="${t.theme[1]}" aria-label="${t.theme[0]}">${icon('sun')}${icon('moon')}</button>
      <a class="talk inline" href="${home}#contact">${t.contact}${icon('jump')}</a>
    </div>
  </div>
</header>`
}
export function layout(t,id,content) {
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}">
${head(t,id)}
<body data-page="${id}" id="home">
${header(t,id)}
<main id="main">${content}</main>
<footer class="frame">
  <a class="brand" href="${id==='missing'?page(t.lang):'#home'}" aria-label="${t.name}">${mark}</a>
  <span>© 2026 ${t.name}</span>
  <a class="top inline" href="${id==='missing'?page(t.lang):'#home'}">${id==='missing'?t.home:t.top}${icon('up')}</a>
</footer>
</body></html>`
}

export function devices(t,lang=t.lang){
  return `<div dir="ltr" class="media mock" data-ui>
    <div class="laptop"><img src="assets/techraco-${lang}-1440.webp" width="1440" height="840" alt="${t.desktopAlt}" loading="lazy"></div>
    <div class="phone"><img src="assets/techraco-${lang}-390.webp" width="780" height="1656" alt="${t.phoneAlt}" loading="lazy"></div>
  </div>`
}
export const botanical=t=>`<div class="media botanical">
  <img src="assets/crop.webp" width="1586" height="992" alt="${t.leafAlt}" loading="lazy">
  <svg aria-hidden="true" class="scan" viewBox="0 0 640 400" fill="none" stroke="#ecfff0" stroke-width="1.5">
    <path d="M231 113V90h23m148 0h23v23m0 139v23h-23m-148 0h-23v-23"/>
    <circle cx="328" cy="182" r="47" stroke-dasharray="1 4"/><circle cx="328" cy="182" r="4" fill="#fff"/>
    <path class="sweep" d="M232 182h192"/>
  </svg>
</div>`
export const missing=t=>layout(t,'missing',`<div class="frame error-page"><strong>404</strong><div><h1>${t.missing}</h1><p>${t.lost}</p><a class="primary inline" href="${page(t.lang)}">${t.home}${icon('jump')}</a></div></div>`)
