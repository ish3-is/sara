// Parametric point surfaces. No uploaded geometry, textures, or third-party runtime.
(async () => {
  const stage = document.querySelector('.sculpture')
  if (!stage) return
  const canvas = stage.querySelector('canvas')
  const gl = canvas.getContext('webgl', { alpha:false, antialias:false, depth:false, powerPreference:'low-power' })
  if (!gl) {stage.classList.remove('await');return}

  const vertex = `
    precision highp float;
    attribute vec4 seed;
    uniform float time, scale, morph, density;
    uniform vec2 pointer;
    uniform vec3 source, target;
    varying vec3 light;
    const float PI=3.14159265;
    mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}

    vec3 bloom(float u,float v,float t) {
      float f = 2.*u+.50*sin(2.*u+t)+.36*sin(t);
      float w = v+.2*sin(4.*u+v+t);
      vec2 section = turn(f) * vec2(.426*cos(w),.20*sin(w));
      float r=.54 + .056*sin(3.*u+.4+t*.6)+section.x;
      return vec3(r*cos(u), r*sin(u), .248*sin(3.*u-.2+t*.5)+section.y);
    }
    vec3 knot(float u,float v,float t) {
      float r=.54+.19*cos(3.*u)+.17*cos(v+3.*u+t);
      return vec3(r*cos(2.*u),r*sin(2.*u),.29*sin(3.*u)+.17*sin(v+3.*u+t));
    }
    vec3 shell(float u,float v,float t) {
      float r=.62+.16*cos(v);
      return vec3(r*cos(u),r*sin(u),.39*sin(2.*u+.6*cos(v)+t)+.18*sin(v));
    }
    void main(){
      float u=seed.x*2.*PI, v=seed.y*2.*PI, n=seed.z;
      float t=time*.18;
      vec3 weight=mix(source,target,morph);
      vec3 p=bloom(u,v,t)*weight.x + knot(u,v,t)*weight.y + shell(u,v,t)*weight.z;
      p.yz=turn(-.62+.15*sin(t)+pointer.y*.52-weight.z*.32)*p.yz;
      p.xz=turn(.25+.24*sin(t*.98)+pointer.x*.66)*p.xz;
      p.xy=turn(.52+.22*sin(t*.55))*p.xy;
      float scatter=pow(n,22.)*.14+pow(n,84.)*.34;
      p.xyz+=scatter*vec3(sin(111.3*seed.w+t),sin(112.5*n-t),cos(133.*seed.w+t));
      float z=clamp(.52+p.z*.8,0.,1.);
      float bright=pow(seed.w,11.);
      float stitch=.5+.5*cos(20.*v+3.*u+t);
      float weightLight = (.17+.54*z+.4*bright)*(.35+1.05*stitch)*(1.-.40*pow(n,5.));
      vec3 color=mix(vec3(.47,.37,.99),vec3(.9,.63,.99),smoothstep(-.65,.70,p.y+.3*sin(2.*u)));
      color=mix(color,vec3(.85,.88,1.),.78*pow(.5+.5*cos(v+2.*u+.36),3.));
      float shimmer=.95+.23*sin(n*34.+time*1.5);
      light=color*weightLight*shimmer*density;
      float radius=.88+1.12*z+bright*1.2;
      gl_PointSize=max(1.15,scale*radius);
      gl_Position=vec4(p.xy*.88/(1.-.165*p.z),0.,1.);
    }
  `
  const fragment = `
    precision mediump float;
    varying vec3 light;
    void main(){
      vec2 pt=gl_PointCoord*2.-1.;
      float a=max(0.,1.-dot(pt,pt));
      gl_FragColor=vec4(light*a,1.);
    }
  `

  const program=gl.createProgram()
  function attach(type,code) {
    const shader=gl.createShader(type)
    gl.shaderSource(shader,code)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  attach(gl.VERTEX_SHADER,vertex)
  attach(gl.FRAGMENT_SHADER,fragment)
  const asyncCompile=gl.getExtension('KHR_parallel_shader_compile')
  gl.linkProgram(program)
  const yieldFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  if(asyncCompile){
    while(!gl.getProgramParameter(program,asyncCompile.COMPLETION_STATUS_KHR))await yieldFrame()
  }
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)){stage.classList.remove('await');return}
  gl.useProgram(program)
  const uniform=name=>gl.getUniformLocation(program,name)
  const vars=Object.fromEntries(['time','morph','scale','source','target','density','pointer'].map(name=>[name,uniform(name)]))
  const mobile=matchMedia('(max-width:740px)').matches
  const columns=mobile?360:600, rows=mobile?132:204
  const points=new Float32Array(rows*columns*4)
  let random=4310
  function next(){ random=16807*random%2147483647;return random/2147483647 }
  for(let j=0,k=0;j<rows;j++){
    if(j>0&&j%65===0)await yieldFrame()
    for(let i=0;i<columns;i++){
      points[k++]=(i+next()*.17)/columns
      points[k++]=(j+next()*.17)/rows
      points[k++]=next()
      points[k++]=next()
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,points,gl.STATIC_DRAW)
  const seed=gl.getAttribLocation(program,'seed')
  gl.enableVertexAttribArray(seed)
  gl.vertexAttribPointer(seed,4,gl.FLOAT,false,0,0)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE,gl.ONE)
  gl.uniform1f(vars.density,mobile?1.45:1)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const pause=stage.querySelector('.motion')
  const options=[...stage.querySelectorAll('[data-shape]')]
  let source=[1,0,0], target=source, mix=1, time=0, last=0, frame=0
  let x=0, y=0, tx=0, ty=0, paused=motion.matches, visible=true
  const interpolation=()=>mix*mix*(3-2*mix)
  function paint(){
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform1f(vars.time,time)
    gl.uniform1f(vars.morph,interpolation())
    gl.uniform3fv(vars.source,source)
    gl.uniform3fv(vars.target,target)
    gl.uniform2f(vars.pointer,x,y)
    gl.drawArrays(gl.POINTS,0,points.length/4)
  }
  function resize(){
    const size=Math.round(Math.min(mobile?820:1340,canvas.clientWidth*Math.min(2,devicePixelRatio||1)))
    if(size<1)return
    canvas.width=canvas.height=size
    gl.viewport(0,0,size,size)
    gl.uniform1f(vars.scale,size/(mobile?470:625))
    paint()
  }
  function tick(now) {
    if(!last || now-last>=(mobile?39:30)){
      const delta=last?Math.min(80,now-last)/1000:0
      last=now
      if(!paused){
        time+=delta
        x+=(tx-x)*.085;y+=(ty-y)*.085
      }
      mix=Math.min(1,mix+delta*.92)
      paint()
    }
    if(!paused || mix<1)frame=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=0
    pause.setAttribute('aria-label',paused?pause.dataset.play:pause.dataset.pause)
    pause.title=pause.getAttribute('aria-label')
    pause.classList.toggle('paused',paused)
    if(visible&&!document.hidden&&(!paused||mix<1))frame=requestAnimationFrame(tick)
  }
  function select(index){
    source=source.map((s,i)=>s+(target[i]-s)*interpolation())
    target=options.map((button,i)=>{
      button.setAttribute('aria-pressed',String(i===index))
      return i===index?1:0
    })
    mix=motion.matches||paused?1:0
    paint();sync()
  }
  options.forEach((button,index)=>button.addEventListener('click',()=>select(index)))
  pause.addEventListener('click',()=>{paused=!paused;sync()})
  motion.addEventListener('change',()=>{paused=motion.matches;mix=1;paint();sync()})
  canvas.addEventListener('pointermove',event=>{
    if(paused||event.pointerType==='touch')return
    const rect=canvas.getBoundingClientRect()
    tx=(event.clientX-rect.left)/rect.width*2-1
    ty=(event.clientY-rect.top)/rect.height*2-1
  })
  canvas.addEventListener('pointerleave',()=>{tx=ty=0})
  resize()
  new ResizeObserver(resize).observe(stage)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage)
  document.addEventListener('visibilitychange',sync)
  canvas.addEventListener('webglcontextlost',()=>{
    visible=false;paused=true;sync();stage.classList.remove('ready')
  })
  stage.classList.add('ready')
  stage.classList.remove('await')
  if(stage.dataset.wanted)select(Number(stage.dataset.wanted))
  if(stage.dataset.run)paused=false
  sync()
})()
