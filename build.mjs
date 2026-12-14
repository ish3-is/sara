import {mkdir,writeFile,cp} from 'node:fs/promises'
import {ar,en} from './src/content.mjs'
import {home} from './src/home.mjs'
import {study} from './src/cases.mjs'
import {missing,projects,site,canonical,page} from './src/layout.mjs'
import {brandGlyph} from './src/icons.mjs'

await mkdir('dist',{recursive:true})
await cp('public','dist',{recursive:true})
const write=(file,body)=>writeFile('dist/'+file,body+'\n')
const urls=[]
for (const t of [en,ar]) {
  for (const id of ['home',...Object.keys(projects),'missing']) {
    if(id!=='missing')urls.push(canonical(t.lang,id))
    const doc=id==='home'?home(t):id==='missing'?missing(t):study(t,id)
    await write(page(t.lang,id),doc.replaceAll(/&(?![a-zA-Z0-9#]+;)(?=[^<>]*(?:<|$))/g,
      (m,offset,s)=>s.lastIndexOf('<script',offset)>s.lastIndexOf('</script',offset)?m:'&amp;'))
  }
}
await write('favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 92"><rect width="92" height="92" rx="18" fill="#120f1e"/><g color="#ded0fa" transform="translate(8 17)">${brandGlyph}</g></svg>`)
await write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml`)
await write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(loc=>`  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`)
console.log('Built '+urls.length+' public pages and two localized 404 pages.')
