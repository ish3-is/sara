import {icon} from './icons.mjs'
import {links} from './content.mjs'
import {page,projects,layout,ext,botanical,devices} from './layout.mjs'

const chooser=(items,title,active=0)=>`<div class="switcher" role="group" aria-label="${title}" hidden>
  ${items.map((item,i)=>`<button aria-pressed="${i===active}">${item}</button>`).join('')}
</div>`
function demo(t,agri){
  return agri?`<section class="experiment" id="demo" data-lab data-in>
    <div><h2>${t.demo}</h2>
      <p>${t.demoNote}</p>${chooser(t.modes,t.demo)}
      <div aria-live="polite">${t.modeNotes.map((note,i)=>`<p class="caption" ${i?'hidden':''}>${note}</p>`).join('')}</div>
    </div>
    <div class="sample">
      <img src="assets/crop.webp" width="1586" height="992" alt="${t.photoCaption}" loading="lazy">
      <canvas aria-hidden="true" width="300" height="300" hidden></canvas>
    </div>
  </section>`:
  `<section class="comparison" id="demo" data-in>
    <h2>${t.compare}</h2><p>${t.compareNote}</p>${chooser(t.shots,t.switchView,t.lang==='ar'?1:0)}
    ${['en','ar'].map(lang=>`<div data-version="${lang}" ${t.lang!==lang?'hidden':''}>${devices(t,lang)}</div>`).join('')}
  </section>`
}
export function study(t,id){
  const agri=id==='agriculture', info=t[id], next=agri?'techraco':'agriculture'
  const external=agri?ext(links.repo,t.source,'github','primary'):ext(links.tech,t.visit,'jump','primary')
  const back=`<a href="${page(t.lang)}#projects" class="inline return">${icon('back')}${t.back}</a>`
  return layout(t,id,`<div class="frame case ${id}">
    ${back}
    <section class="case-hero">
      <div>
        <h1 dir="ltr">${projects[id]}</h1>
        <p class="category">${info.type} ${agri?'<bdi>· '+info.year+'</bdi>':''}</p>
        <p>${info.summary}</p>${external}
      </div>
      ${agri?botanical(t):devices(t)}
    </section>
    <ul class="stack">${info.tools.map(item=>`<li dir="auto">${item}</li>`).join('')}</ul>
    <div class="chapters">
      ${info.sections.map(([name,copy],i)=>`
        <section class="chapter" id="section-${i}" data-in><h2>${name}</h2><div>
          <p>${copy}</p>
          ${i===2?`<ol class="flow">${(agri?t.agriPath:t.techPath).map(part=>`<li>${part}</li>`).join('')}</ol>`:''}
        </div></section>
        ${i===(agri?4:2)?demo(t,agri):''}`).join('')}
    </div>
    <div class="end-case">${back}
      <a href="${page(t.lang,next)}">${t.other}<span><bdi>${projects[next]}</bdi>${icon('jump')}</span></a>
    </div>
  </div>`)
}
