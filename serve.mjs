import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import {base} from './src/layout.mjs'
const port=Number(process.env.PORT||4196)
const dist=resolve('dist')
const mime={'.html':'text/html; charset=utf-8','.xml':'application/xml','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.pdf':'application/pdf','.txt':'text/plain'}
createServer(async(req,res)=>{
  try{
    const {pathname}=new URL(req.url,'http://localhost')
    if(pathname==='/'||pathname===base.slice(0,-1)){res.writeHead(302,{Location:base});res.end();return}
    if(!pathname.startsWith(base))throw Error('Outside base')
    const file=resolve(dist,decodeURIComponent(pathname.slice(base.length))||'index.html')
    if(!file.startsWith(dist+sep))throw Error('Invalid path')
    const data=await readFile(file)
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':data.length})
    res.end(data)
  }catch{
    res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'})
    res.end(await readFile(resolve(dist,'404.html')))
  }
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+base))
