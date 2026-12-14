import {readFile,stat} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {site,projects,canonical,page} from './src/layout.mjs'
import {links} from './src/content.mjs'

const text=file=>readFile('dist/'+file,'utf8')
const xml=await text('sitemap.xml')
const files=new Set()
for(const lang of ['en','ar']){
  for(const id of ['home',...Object.keys(projects),'missing']){
    const file=page(lang,id)
    const html=await text(file)
    assert(html.includes(`<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}"`),file)
    assert.equal(html.match(/<h1[ >]/g)?.length,1,file)
    if(id==='missing'){
      assert(html.includes('noindex'))
      assert(html.includes('<base href="/sara/">'))
    }else{
      const url=canonical(lang,id)
      assert(xml.includes('<loc>'+url+'</loc>'),url)
      assert(html.includes('<link rel="canonical" href="'+url+'"'))
      assert(html.includes(site+'assets/social-'+lang+'.jpg'))
      JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    }
    if(id==='home'){
      for(const href of Object.values(links))assert(html.includes(href),href)
      assert(html.includes('certificates?id=39C4OIQFT3-ujH5KgRTbZQ'))
    }
    for(const match of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)){
      const href=match[1]
      if(href.startsWith('mailto:')||href==='/sara/') continue
      const url=new URL(href,site+file)
      if(url.origin!==new URL(site).origin)continue
      assert(url.pathname.startsWith('/sara/'),url.href)
      const target=url.pathname.slice('/sara/'.length)||'index.html'
      files.add(target)
      if(url.hash)assert((await text(target)).includes('id="'+url.hash.slice(1)+'"'),url.href)
    }
  }
}
for(const match of (await text('style.css')).matchAll(/url\(([^)]+)\)/g))files.add(match[1])
for(const path of [...files,'sculpture.js','assets/social-ar.jpg','assets/social-en.jpg','robots.txt']){
  assert((await stat('dist/'+path)).size>0,path)
}
assert.equal(createHash('sha256').update(await readFile('dist/'+links.cv)).digest('hex'),'f7589325464b3b5072b5aa75b9bb2e2ef37f414b152b09d70e4cbd3830cf1726')
console.log('Validated metadata, localized routes, internal links, assets and CV.')
