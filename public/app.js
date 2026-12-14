'use strict'
const one=(selector,scope=document)=>scope.querySelector(selector)
const all=(selector,scope=document)=>Array.from(scope.querySelectorAll(selector))
const root=document.documentElement
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
root.classList.add('js')
function remember(key,value){try{localStorage.setItem('sara.'+key,value)}catch{}}

function theme(){
  const btn=one('.theme')
  function update(){
    const light=root.dataset.theme==='light'
    btn.title=light?btn.dataset.dark:btn.dataset.light
    btn.setAttribute('aria-label',btn.title)
    one('meta[name="theme-color"]').content=light?'#faf8f5':'#0b0912'
  }
  btn.hidden=false;update()
  let timer
  btn.addEventListener('click',()=>{
    root.classList.add('changing')
    root.dataset.theme=root.dataset.theme==='light'?'dark':'light'
    remember('theme',root.dataset.theme)
    update()
    clearTimeout(timer)
    timer=setTimeout(()=>root.classList.remove('changing'),380)
  })
}
function navigation(){
  const header=one('header'),btn=one('.menu'),switcher=one('.language')
  const langHref=switcher.getAttribute('href')
  const home=document.body.dataset.page==='home'
  const nav=all('[data-section]')
  const sections=home?nav.map(a=>document.getElementById(a.dataset.section)):all('.chapters section')
  function toggle(open){
    header.classList.toggle('open',open)
    btn.setAttribute('aria-expanded',String(open))
    btn.setAttribute('aria-label',open?btn.dataset.close:btn.dataset.menu)
  }
  btn.addEventListener('click',()=>toggle(!header.classList.contains('open')))
  document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))toggle(false)})
  document.addEventListener('focusin',e=>{if(!header.contains(e.target))toggle(false)})
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&header.classList.contains('open')){toggle(false);btn.focus()}
  })
  matchMedia('(max-width:880px)').addEventListener('change',()=>toggle(false))
  let pending=false,previous
  function update(){
    pending=false
    header.classList.toggle('scrolled',scrollY>20)
    const marker=header.offsetHeight+Math.min(innerHeight*.25,180)
    let current=sections.filter(area=>area.getBoundingClientRect().top<=marker).at(-1)
    if(home && Math.ceil(scrollY+innerHeight)>=root.scrollHeight-3)current=sections.at(-1)
    if(previous===current)return
    previous=current
    if(home)for(const a of nav){
      if(a.dataset.section===current?.id)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
    switcher.href=langHref+(current&&current.id!=='home'?'#'+current.id:'')
  }
  const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  window.addEventListener('pageshow',update)
  switcher.addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    update()
    remember('lang',switcher.hreflang)
    try{
      const chosen=one('.picker [aria-pressed=true]')
      if(chosen)sessionStorage.setItem('sara.skill',chosen.getAttribute('aria-controls'))
    }catch{}
  })
  update()
}

function groups(){
  const picker=one('.picker,.switcher')
  if(!picker)return
  const buttons=all('button',picker)
  const panels=all('.tool-views article,[data-version],.caption')
  function choose(index){
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)))
    panels.forEach((panel,i)=>panel.hidden=index!==i)
    if(one('[data-lab]'))prepareImage(index)
  }
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>choose(i))
    button.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(event.key))return
      event.preventDefault()
      const forward=event.key==='ArrowDown'||event.key===(root.dir==='rtl'?'ArrowLeft':'ArrowRight')
      const index=(i+buttons.length+(forward?1:-1))%buttons.length
      choose(index);buttons[index].focus()
    })
  })
  if(picker.classList.contains('picker')){
    let active
    try{active=sessionStorage.getItem('sara.skill');sessionStorage.removeItem('sara.skill')}catch{}
    choose(Math.max(0,panels.findIndex(panel=>panel.id===active)))
  }
  picker.hidden=false
}

function copyAddress(){
  const btn=one('.copy')
  if(!btn)return
  const email=one('.email a'),note=one('.email [role=status]')
  let timer
  btn.hidden=false
  btn.addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(email.textContent)
      note.textContent=btn.dataset.copied
      btn.classList.add('success')
    }catch{
      const range=document.createRange()
      range.selectNodeContents(email)
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      note.textContent=btn.dataset.manual
    }
    clearTimeout(timer)
    timer=setTimeout(()=>{note.textContent='';btn.classList.remove('success')},3100)
  })
}
function reveal(){
  if(reduceMotion.matches||!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>{
    let i=0
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      observer.unobserve(target)
      target.style.setProperty('--delay',Math.min(i++,3)*65+'ms')
      target.classList.add('arrive')
    }
  },{rootMargin:'0px 0px 45px'})
  all('[data-in]').forEach(el=>observer.observe(el))
}

function artwork(){
  const stage=one('.sculpture')
  if(!stage)return
  let loading=false
  function start(){
    if(loading)return
    loading=true
    const script=document.createElement('script')
    script.src='sculpture.js'
    script.onerror=()=>stage.classList.remove('await')
    document.head.appendChild(script)
  }
  // Smaller devices start with the matching still. Initialize WebGL on demand.
  if(matchMedia('(max-width:740px)').matches||reduceMotion.matches||navigator.connection?.saveData){
    const play=one('.motion')
    stage.classList.add('await')
    play.classList.add('paused')
    play.setAttribute('aria-label',play.dataset.play)
    play.title=play.dataset.play
    stage.addEventListener('click',event=>{
      const button=event.target.closest('button')
      if(!button||!stage.classList.contains('await'))return
      if(button===play)stage.dataset.run='true'
      else stage.dataset.wanted=button.dataset.shape
      start()
    })
    return
  }
  if('requestIdleCallback' in window)requestIdleCallback(start,{timeout:1400})
  else setTimeout(start,250)
}
theme()
navigation()
groups()
copyAddress()
reveal()
artwork()
function prepareImage(index){
  const photo=one('.sample img'),canvas=one('.sample canvas'),ctx=canvas.getContext('2d')
  photo.onload=null
  if(!photo.complete){photo.onload=()=>prepareImage(index);return}
  photo.hidden=index!==0;canvas.hidden=!index;canvas.style.filter='none'
  if(!index)return
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(photo,0,0,300,300)
  if(index!==2)return
  // Display the model's z-scores in a visible [-2.5, 2.5] range.
  const mean=[.485,.456,.406], deviation=[.229,.224,.225]
  try{
    const surface=ctx.getImageData(0,0,300,300)
    const pixels=surface.data
    for(let i=0;i<pixels.length;i+=4)for(let c=0;c<3;c++){
      const z=(pixels[i+c]/255-mean[c])/deviation[c]
      pixels[i+c]=(z/5+.5)*255
    }
    ctx.putImageData(surface,0,0)
  }catch{
    // File URLs can be opaque origins. Apply the same affine mapping in SVG.
    const transforms=mean.map((m,c)=>'<feFunc'+'RGB'[c]+' type="linear" slope="'+1/(5*deviation[c])+'" intercept="'+(.5-m/(5*deviation[c]))+'"/>').join('')
    if(!one('#color-map'))canvas.insertAdjacentHTML('afterend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="color-map" color-interpolation-filters="sRGB"><feComponentTransfer>'+transforms+'</feComponentTransfer></filter></svg>')
    canvas.style.filter='url(#color-map)'
  }
}
