export function startMotion() {
// Leave scroll control with the browser. Only animate layers in the viewport.
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const narrow = matchMedia('(max-width: 760px)')
const hero = document.querySelector<HTMLElement>('.hero')
const sky = document.querySelector<HTMLElement>('.sky')
const study = document.querySelector<HTMLElement>('.study')
const footer = document.querySelector<HTMLElement>('footer')
const dial = document.querySelector<SVGSVGElement>('.dial svg')
const reading = document.querySelector<HTMLElement>('.reading-progress')
const manifesto = document.querySelector<HTMLElement>('.manifesto')
const words = [...document.querySelectorAll('.scroll-words span')]
const wordTitle = document.querySelector<HTMLElement>('.scroll-words')
const photoReveal = document.querySelector<HTMLElement>('.photo-reveal')
let litWords = -1
let motionY = 0
const steps = [...document.querySelectorAll('.step')]
const glyphs = document.querySelectorAll('.glyph')
const clamp = (v: number,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
let pending = false
let scrollFrame = 0
const controller = new AbortController()
const {signal} = controller
const observers: IntersectionObserver[] = []
let stopSun: (() => void) | undefined
let chapter = -1
let depth = 0
let motionOff = reduce.matches

function scrollScene() {
  pending = false
  const vh = innerHeight
  const y = Math.max(scrollY,0)
  const foot = footer?.getBoundingClientRect()
  const photo = study?.getBoundingClientRect()
  const boxes = steps.map(step=>step.getBoundingClientRect())
  const height = hero?.offsetHeight || 0
  const missionBox = manifesto?.getBoundingClientRect()
  const maskBox = photoReveal?.getBoundingClientRect()
  const total = reading ? document.documentElement.scrollHeight-vh : 0
  if(reading)reading.style.setProperty('--reading',String(total>0?clamp(y/total):0))
  if(missionBox && wordTitle && words.length){
    // Highlight a new word only when the reader crosses its scroll threshold.
    const p=motionOff?1:clamp((vh*.83-missionBox.top)/(missionBox.height*.78+vh*.12))
    const count=Math.ceil(p*words.length)
    wordTitle.classList.toggle('motion-ready',!motionOff)
    if(count!==litWords){
      words.forEach((word,i)=>word.classList.toggle('lit',i<count))
      litWords=count
    }
  }
  if(maskBox && photoReveal){
    const p=motionOff||narrow.matches?1:clamp((vh-maskBox.top)/(vh*.75))
    photoReveal.style.setProperty('--photo-scale',(.84+.16*(1-(1-p)**2)).toFixed(4))
  }
  depth = height ? clamp(y/height) : 0
  if(sky) sky.style.transform = motionOff ? '' : 'translate3d(0,'+depth*height*.21+'px,0)'
  if(study && photo && photo.bottom >= 0 && photo.top < vh) {
    const progress=clamp((vh-photo.top)/(vh+photo.height))
    study.querySelector('img')!.style.transform = motionOff ? '' : 'translateY('+(-13+13*progress)+'%)'
  }
  if(boxes.length && dial){
    const target = vh*(narrow.matches ? .66 : .5)
    let next = boxes.findIndex(b=>b.bottom>target)
    if(next<0) next=boxes.length-1
    if(next!==chapter){
      glyphs.forEach((el,i)=>el.classList.toggle('current',i===next))
      chapter=next
    }
    const turn=clamp((vh-boxes[0].top)/(vh+boxes.at(-1)!.bottom-boxes[0].top))
    dial.style.transform=motionOff?'':'rotate('+turn*230+'deg)'
  }
  if(footer && foot && foot.top<vh){
    // Progress reaches one even when the footer is shorter than the viewport.
    const progress = motionOff ? 1 : clamp((vh-foot.top)/Math.min(foot.height,vh))
    const remaining = 1-progress
    footer.style.setProperty('--rise',(-Math.min(vh*.19,160)*remaining**2)+'px')
    footer.style.setProperty('--veil',(95*clamp(remaining*2.3)**2)+'%')
  }
}
function scheduleScroll(){
  if(!pending){pending=true;scrollFrame=requestAnimationFrame(scrollScene)}
}
addEventListener('scroll',scheduleScroll,{passive:true,signal})
addEventListener('resize',scheduleScroll,{signal})
addEventListener('pageshow',scheduleScroll,{signal})
scrollScene()

if(!motionOff && 'IntersectionObserver' in window){
  const reveal = new IntersectionObserver(entries=>{
    for(const item of entries) if(item.isIntersecting){
      item.target.classList.remove('wait')
      reveal.unobserve(item.target)
    }
  },{rootMargin:'0px 0px -3%'})
  observers.push(reveal)
  for(const el of document.querySelectorAll('.reveal')){
    if(el.getBoundingClientRect().top >= innerHeight){
      el.classList.add('wait')
      reveal.observe(el)
    }
  }
}
if(hero && sky) {
  // Gentle pointer perspective on desktop; scrolling and touch remain native.
  if(matchMedia('(pointer: fine)').matches){
    hero.addEventListener('pointermove',event=>{
      if(motionOff)return
      const rect=hero.getBoundingClientRect()
      motionY=(event.clientY-rect.top-rect.height/2)/rect.height*10
      scheduleScroll()
    },{passive:true,signal})
    hero.addEventListener('pointerleave',()=>{motionY=0;scheduleScroll()},{signal})
  }
  stopSun = animateSun(hero,sky)
}
else reduce.addEventListener('change',event=>{motionOff=event.matches;scheduleScroll()},{signal})

function animateSun(hero: HTMLElement, sky: HTMLElement){
  const canvas = sky.querySelector('canvas')
  const ctx = canvas?.getContext('2d')
  const button = hero.querySelector<HTMLButtonElement>('.pause')
  if(!ctx || !canvas || !button)return
  const context = ctx
  const surface = canvas
  const pause = button
  pause.hidden = false
  let visible=true, last=0, clock=0, frame=0, count=0, pointerTilt=0
  const TAU=2*Math.PI
  const {sin,cos}=Math
  // Seed the particles so returning from a paused state never reshuffles the scene.
  let seed=407
  function rand(){
    seed = Math.imul(seed,1664525)+1013904223|0
    return (seed>>>0)/4294967296
  }
  const stars=Array.from({length:2600},(_,i)=>({
    a:rand()*TAU,b:rand()*TAU,r:.78+rand()*.53,
    speed:.08+.19*rand(),size:.45+rand()**4*2.6,band:i%9
  }))
  function resize(){
    const w=sky.clientWidth,h=sky.clientHeight
    const ratio=Math.min(devicePixelRatio,1.5,2000/w)
    surface.width=Math.round(w*ratio)
    surface.height=Math.round(h*ratio)
    const scale=Math.max(w/1672,h/941)
    const align=narrow.matches ? .87 : matchMedia('(max-aspect-ratio:13/10)').matches ? .57 : .63
    context.setTransform(scale*ratio,0,0,scale*ratio,(w-1672*scale)*align*ratio,(h-941*scale)*.5*ratio)
    count=narrow.matches?1100:stars.length
    render(clock)
  }
  function render(t: number){
    context.clearRect(0,0,1672,941)
    context.globalCompositeOperation='lighter'
    pointerTilt+=((motionOff?0:motionY)-pointerTilt)*.045
    const angle=.22*sin(t*.24)+.3+depth*.4+pointerTilt*.018
    const c=cos(angle),s=sin(angle)
    // A tilted band of fine filaments crosses the solar surface.
    // Rotate in three dimensions and project depth into screen coordinates.
    for(let strand=0;strand<(narrow.matches?18:32);strand++){
      const phase=t*.26+strand*.012
      const tilt=.38+.34*sin(phase)+pointerTilt*.015
      const pitch=.3*sin(phase*.8)+.21
      context.strokeStyle=strand%5===0?'#d4ffef':'#fffab6'
      context.lineWidth=strand%5===0?1.45:.72
      context.globalAlpha=.045+.035*sin(strand*.29+phase)
      context.beginPath()
      const segments=narrow.matches?80:128
      for(let k=0;k<=segments;k++){
        const a=k*TAU/segments, ring=390+32*cos(3*a+phase)+strand*.52
        const x=ring*cos(a), z=ring*sin(a)
        const y=z*pitch+48*sin(2*a+phase*1.8)+strand*1.3-18
        const scale=1600/(1600-z)
        context.lineTo(1252+(x*cos(tilt)+y*sin(tilt))*scale,487+(y*cos(tilt)-x*sin(tilt))*scale)
      }
      context.stroke()
    }
    // Project independent orbits from nine tilted planes around the solar centre.
    context.fillStyle='#fcffb8'
    for(let i=0;i<count;i++){
      const p=stars[i], u=p.a+t*p.speed, v=p.band*.35+.26*sin(.23*t+p.band)
      const r=318*p.r+23*sin(3*u+v+t*.32)+15*cos(7*u-v)
      const x=r*cos(u), y=r*sin(u)*cos(v), z=r*sin(u)*sin(v)
      const size=p.size*(1+z/980)
      context.globalAlpha=(.53+.43*sin(p.b+1.4*t))*(.65+z/1250)
      context.fillRect(1252+x*c-y*s,487+y*c+x*s,size,size)
    }
    // Thin strands follow the same flow as the dust, each with its own phase.
    context.strokeStyle='#edffa9'
    for(let j=0;j<12;j++){
      const phase=t*.63+j*.13
      context.lineWidth=.65+(j%4)*.25
      context.globalAlpha=.07+.07*(1+sin(phase*1.8))
      context.beginPath()
      for(let k=0;k<=120;k++){
        const u=k/120
        const wave=sin(u*7-2.6)+.57*sin(9*u+phase)+.3*cos(12*u-t*.48+j*.21)
        context.lineTo(975*u,615+(1-u)*(176+124*wave+4*j))
      }
      context.stroke()
    }
    // A wave of light feeds into the brighter lower-left edge.
    for(let i=0;i<count/3;i++){
      const p=stars[i], u=(p.a/TAU+t*.36*p.speed)%1
      const x=980*u
      const y=763-140*u+sin(u*7-2.6)*76+(1-u)*((p.r-1)*320+92*sin(8*u+p.band*.3+t*.65))
      context.globalAlpha=.44*(.55+.45*sin(t+p.a*4))
      context.fillRect(x,y,p.size*1.5,p.size)
    }
    context.globalAlpha=1
    const halo=context.createRadialGradient(965,618,0,965,618,130+55*sin(.92*t))
    halo.addColorStop(0,'#fff998a6')
    halo.addColorStop(1,'#faff8500')
    context.fillStyle=halo
    context.fillRect(770,423,390,390)
  }
  function loop(now: number){
    frame=0
    if(motionOff||!visible||document.hidden)return
    clock+=Math.min((now-(last||now))/1000,.05)
    last=now
    render(clock)
    frame=requestAnimationFrame(loop)
  }
  function update(){
    cancelAnimationFrame(frame)
    last=0
    pause.setAttribute('aria-label',motionOff?'Play animation':'Pause animation')
    pause.querySelector('path')!.setAttribute('d',motionOff?'M5 3L16 10L5 17Z':'M6 4v12M14 4v12')
    if(!motionOff && visible && !document.hidden)frame=requestAnimationFrame(loop)
    scheduleScroll()
  }
  pause.addEventListener('click',()=>{motionOff=!motionOff;update()},{signal})
  reduce.addEventListener('change',event=>{motionOff=event.matches;update()},{signal})
  document.addEventListener('visibilitychange',update,{signal})
  addEventListener('resize',resize,{signal})
  if('IntersectionObserver' in window){
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
    observer.observe(hero)
    observers.push(observer)
  }
  resize()
  update()
  return () => cancelAnimationFrame(frame)
}

return () => {
  controller.abort()
  observers.forEach(observer => observer.disconnect())
  cancelAnimationFrame(scrollFrame)
  stopSun?.()
}
}
