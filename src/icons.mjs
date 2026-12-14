const paths = {
  mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/>',
  linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.5 2h17A1.5 1.5 0 0 1 22 3.5v17a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 20.5v-17A1.5 1.5 0 0 1 3.5 2ZM8 9.5H5V19h3zM6.5 4.8a1.74 1.74 0 1 0 .01 3.48A1.74 1.74 0 0 0 6.5 4.8ZM10 19h3v-4.7c0-1.2.2-2.35 1.7-2.35s1.55 1.35 1.55 2.45V19h3v-5.15c0-2.55-.55-4.55-3.55-4.55-1.38 0-2.34.76-2.78 1.52h-.04V9.5H10z"/>',
  github:'<path fill="currentColor" stroke="none" d="M12 .8A11.4 11.4 0 0 0 8.4 23c.6.1.8-.25.8-.55v-2.2c-3.2.7-3.9-1.35-3.9-1.35-.5-1.3-1.25-1.65-1.25-1.65-1-.7.1-.7.1-.7 1.15.1 1.75 1.2 1.75 1.2 1 1.75 2.65 1.25 3.34.96.1-.74.4-1.25.73-1.53-2.55-.3-5.22-1.28-5.22-5.68 0-1.25.45-2.28 1.2-3.08-.12-.3-.52-1.45.12-3.04 0 0 .96-.3 3.15 1.19a11 11 0 0 1 5.76 0c2.2-1.49 3.14-1.19 3.14-1.19.65 1.59.25 2.74.13 3.04.75.8 1.2 1.83 1.2 3.08 0 4.41-2.68 5.38-5.23 5.67.42.36.78 1.05.78 2.13v3.15c0 .3.2.65.8.55A11.4 11.4 0 0 0 12 .8Z"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  menu:'<path d="M3 8h18M3 16h18"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
  pause:'<path d="M9 6v12m6-12v12" stroke-width="3"/>', play:'<path d="M7 5v14l12-7z" fill="currentColor"/>',
  study:'<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  projects:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  cap:'<path d="m1 9 11-5 11 5-11 5zM6 12v5q6 5 12 0v-5m4-2v6"/>',
  award:'<circle cx="12" cy="9" r="6.8"/><path d="m8 15-1 7 5-3 5 3-1-7m-6-6 1.5 1.5L15 7"/>',
  add:'<path d="M4 12h16m-8-8v16"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
  data:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  systems:'<rect x="2" y="3" width="20" height="8" rx="2"/><path d="M6 7h1m4 0h1m0 4v5m-7 0h14m-14 0v4m14-4v4m-7-4v4"/>'
}
export function icon(name) {
  return `<svg aria-hidden="true" class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
}

import { readFileSync } from 'node:fs'
export const brandGlyph = `<g fill="currentColor">
  <path d="M32 3c-8 0-16.8 5.6-16.8 13 0 11.7 20 15.2 20 26.3 0 6.9-6.7 11.4-15.7 11.4-9.8 0-16.1-5.7-16.1-12.4 0-6.6 6.3-10.7 12.6-9.2 2 .5 3.2 1.5 4.3 3.1C11 33.4 7.1 39.8 8 44.5c.8 4.6 5.4 7.3 11.2 7.3 6.6 0 11.4-4 11.4-9.1 0-9.2-20.4-14.2-20.4-26.1C10.2 7.9 20.8 1 32.1 1 39 1 44.8 3.6 45 8.9c.2 4.1-4.1 9.2-10.7 10.3l-.5-1.1C43.6 13.8 44.5 3 32 3Z"/>
  <path d="M21 52Q29 50 37 38L59 5h1l6 40q.9 5.6 7 6l-.3 1.5H50.5l.3-1.5c6.4-.7 8.3-1.8 7.6-6.5l-1.2-9.8H41q-10 14.9-12 15.9l-8 2zm21.6-20.1h14.3l-2.3-18.1z" fill-rule="evenodd"/>
  <path d="M29 42C39 21 59 42 73 25c-9 18-34-2-44 17Z" fill="var(--accent,currentColor)"/>
</g>`
export const mark = `<svg aria-hidden="true" class="mark" viewBox="0 0 76 56">${brandGlyph}</svg>`
Object.assign(paths,{
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.8 14.1A9.2 9.2 0 0 1 9.9 3.2a9.1 9.1 0 1 0 10.9 10.9Z"/>',
  up:'<path d="M12 21V3M5 10l7-7 7 7"/>',down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  jump:'<path d="M5 19 19 5M6.5 5H19v12.5"/>',
  enter:'<path d="M5 5l14 14M6.5 19H19V6.5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  back:'<path d="M21 12H3m7-7-7 7 7 7"/>',
  bloom:'<g stroke-width="1.25"><ellipse cx="12" cy="12" rx="10" ry="4.3"/><ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.3" transform="rotate(120 12 12)"/></g>',
  knot:'<g stroke-width="1.35"><ellipse cx="12" cy="9" rx="8" ry="6" transform="rotate(-32 12 9)"/><ellipse cx="12" cy="15" rx="8" ry="6" transform="rotate(-32 12 15)"/></g>',
  shell:'<path stroke-width="1.35" d="M2 9Q6 2 12 7T22 5M2 14q4-7 10-2t10-2M2 19q4-7 10-2t10-2"/>',
})
export function technology(name){
  const id=name.toLowerCase().replaceAll('-','')
  const known=['tensorflow','scikitlearn','pytorch','opencv','python','flask','pandas','numpy','git','github','nvidia']
  if(!known.includes(id))return ''
  const svg=readFileSync(new URL('./logos/'+id+'.svg',import.meta.url),'utf8')
  return svg.replace('role="img"','class="tech-icon" fill="currentColor" aria-hidden="true"').replace(/<title>.*?<\/title>/,'')
}
