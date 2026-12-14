import {icon,technology} from './icons.mjs'
import {links} from './content.mjs'
import {layout,projects,page,botanical,devices,cv,ext,socials} from './layout.mjs'

function hero(t) {
  return `<section class="hero frame" aria-labelledby="title">
    <div class="opening">
      <h1 id="title"><span>${t.headline[0]}</span> <em>${t.headline[1]}</em></h1>
      <p class="role">${t.role}</p>
      <p class="intro">${t.intro}</p>
      <div class="actions"><a class="primary inline" href="#projects">${t.explore}${icon('enter')}</a>${cv(t)}</div>
    </div>
    <div class="sculpture">
      <div class="surface" aria-hidden="true">
        <picture><source media="(max-width:740px)" srcset="assets/bloom-small.webp"><img width="900" height="900" src="assets/bloom.webp" fetchpriority="high" alt=""></picture>
        <canvas width="900" height="900"></canvas>
      </div>
      <div class="exhibit" role="group" aria-label="${t.choose}">
        ${t.forms.map((name,i)=>`<button data-shape="${i}" aria-label="${name}" title="${name}" aria-pressed="${i===0}">${icon(['bloom','knot','shell'][i])}</button>`).join('')}
        <button class="motion" data-play="${t.play}" data-pause="${t.pause}" aria-label="${t.pause}">${icon('pause')}${icon('play')}</button>
      </div>
    </div>
    <div class="hero-foot">${socials(t)}
      <a class="scroll inline" href="#about"><span class="mouse"></span>${t.scroll}</a>
    </div>
  </section>`
}
function about(t) {
  return `<section class="frame block about" id="about">
    <div><h2 data-in>${t.about}</h2><div class="etching" aria-hidden="true">
      <svg viewBox="-140 -115 280 230" stroke="currentColor" stroke-width=".54" fill="none">
        ${Array.from({length:43},(_,i)=>`<ellipse cx="${i-20}" cy="0" rx="96" ry="${18+i*.8}" transform="rotate(${i*3.2-109})"/>`).join('')}
      </svg>
    </div></div>
    <div><p class="statement" data-in>${t.aboutText}</p>
    <div class="columns" data-in><p>${t.bio}</p><p>${t.philosophy} ${t.techFocus}</p></div></div>
  </section>`
}
function work(t){
  return `<section class="frame block work" id="projects">
    <h2 data-in>${t.work}</h2>
    ${Object.entries(projects).map(([id,name])=>{
      const agri=id==='agriculture'
      return `<article class="project ${id}">
        <a class="poster" data-in href="${page(t.lang,id)}" aria-label="${name} · ${t.read}">${agri?botanical(t):devices(t)}</a>
        <div class="brief" data-in>
          <h3 dir="ltr">${name}</h3>
          <p class="category">${t[id].category} <span>·</span> <bdi dir="${agri?'ltr':'auto'}">${agri?t[id].year:t[id].tools[1]}</bdi></p>
          <p>${t[id].lead}</p>
          <div class="links"><a class="line inline" href="${page(t.lang,id)}">${t.read}${icon('jump')}</a>
          ${agri?ext(links.repo,t.source,'github'):ext(links.tech,t.visit,'globe')}</div>
        </div>
      </article>`
    }).join('')}
  </section>`
}
function skills(t) {
  return `<section class="frame block skills" id="expertise">
    <h2 data-in>${t.expertise}</h2>
    <div class="toolbox" data-in>
      <div class="picker" hidden role="group" aria-label="${t.expertise}">
        ${t.skills.map(([name],i)=>`<button aria-controls="skill-${i}" aria-pressed="${!i}">${icon(['bloom','code','data','systems'][i])}${name}</button>`).join('')}
      </div>
      <div class="tool-views">
      ${t.skills.map(([name,description,items],i)=>`<article id="skill-${i}">
        <h3>${name}</h3><p>${description}</p>
        <ul>${items.map(item=>`<li>${technology(item)||'<i></i>'}<bdi>${item}</bdi></li>`).join('')}</ul>
      </article>`).join('')}
      </div>
    </div>
  </section>`
}
function timeline(t) {
  const id='39C4OIQFT3-ujH5KgRTbZQ'
  return `<section class="frame block timeline" id="credentials">
    <h2 data-in>${t.credentials}</h2>
    <div class="events">
      <article class="degree" data-in><span><bdi dir="ltr">2022 – 2026</bdi></span>
        <div><h3>${t.university}</h3><p>${t.degree} · ${t.track}</p><p>${t.city}</p></div>
        <strong>${t.gpa} <bdi>4.57 / 5.0</bdi></strong>
      </article>
      <article class="credential" data-in>
        <span>${t.september}</span>
        <div><h3>${t.nvidia}</h3><p class="issuer">${technology('nvidia')} NVIDIA · ${t.competency}</p>
          <small>${t.identifier} <bdi>${id}</bdi></small></div>
        ${ext('https://learn.nvidia.com/certificates?id='+id,t.verify,'jump','line')}
      </article>
      ${t.training.map(([title,org,kind,date])=>`<article data-in><span>${date}</span><div>
        <h3>${title}</h3><p>${org}</p><small>${kind}</small>
      </div></article>`).join('')}
    </div>
  </section>`
}
function contact(t) {
  return `<section class="frame block contact" id="contact">
    <img class="coda" src="assets/shell.webp" width="900" height="900" loading="lazy" alt="">
    <h2 data-in>${t.contactHeading}</h2>
    <p data-in>${t.chat}</p>
    <div class="email" data-in>
      <a href="mailto:${links.email}" dir="ltr">${links.email}</a>
      <button class="copy" hidden aria-label="${t.copy}" title="${t.copy}" data-copied="${t.copied}" data-manual="${t.manual}">${icon('copy')}${icon('check')}</button>
      <span role="status"></span>
    </div>
    <div class="links" data-in>${ext(links.linkedin,'LinkedIn')}${ext(links.github,'GitHub')}${cv(t)}</div>
  </section>`
}
export const home=t=>layout(t,'home',[hero,about,work,skills,timeline,contact].map(fn=>fn(t)).join('\n'))
