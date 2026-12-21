// Leave scroll control with the browser. Only animate layers in the viewport.
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const narrow = matchMedia('(max-width: 760px)')
const header = document.querySelector('header')
const hero = document.querySelector('.hero')
const sky = document.querySelector('.sky')
const study = document.querySelector('.study')
const footer = document.querySelector('footer')
const dial = document.querySelector('.dial svg')
const steps = [...document.querySelectorAll('.step')]
const glyphs = document.querySelectorAll('.glyph')
const clamp = (v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
let pending = false
let chapter = -1
let depth = 0
let motionOff = reduce.matches

function scrollScene() {
  pending = false
  const vh = innerHeight
  const y = Math.max(scrollY,0)
  const foot = footer.getBoundingClientRect()
  const photo = study?.getBoundingClientRect()
  const boxes = steps.map(step=>step.getBoundingClientRect())
  const height = hero?.offsetHeight || 0
  depth = height ? clamp(y/height) : 0
  header.classList.toggle('scrolled', y > 44)
  if(sky) sky.style.transform = motionOff ? '' : 'translate3d(0,'+depth*height*.21+'px,0)'
  if(photo && photo.bottom >= 0 && photo.top < vh) {
    const progress=clamp((vh-photo.top)/(vh+photo.height))
    study.querySelector('img').style.transform = motionOff ? '' : 'translateY('+(-13+13*progress)+'%)'
  }
  if(boxes.length){
    const target = vh*(narrow.matches ? .66 : .5)
    let next = boxes.findIndex(b=>b.bottom>target)
    if(next<0) next=boxes.length-1
    if(next!==chapter){
      glyphs.forEach((el,i)=>el.classList.toggle('current',i===next))
      chapter=next
    }
    const turn=clamp((vh-boxes[0].top)/(vh+boxes.at(-1).bottom-boxes[0].top))
    dial.style.transform=motionOff?'':'rotate('+turn*230+'deg)'
  }
  if(foot.top<vh){
    // Progress reaches one even when the footer is shorter than the viewport.
    const progress = motionOff ? 1 : clamp((vh-foot.top)/Math.min(foot.height,vh))
    const remaining = 1-progress
    footer.style.setProperty('--rise',(-Math.min(vh*.19,160)*remaining**2)+'px')
    footer.style.setProperty('--veil',(95*clamp(remaining*2.3)**2)+'%')
  }
}
function scheduleScroll(){
  if(!pending){pending=true;requestAnimationFrame(scrollScene)}
}
addEventListener('scroll',scheduleScroll,{passive:true})
addEventListener('resize',scheduleScroll)
addEventListener('pageshow',scheduleScroll)
scrollScene()

if(!motionOff && 'IntersectionObserver' in window){
  const reveal = new IntersectionObserver(entries=>{
    for(const item of entries) if(item.isIntersecting){
      item.target.classList.remove('wait')
      reveal.unobserve(item.target)
    }
  },{rootMargin:'0px 0px -3%'})
  for(const el of document.querySelectorAll('.reveal')){
    if(el.getBoundingClientRect().top >= innerHeight){
      el.classList.add('wait')
      reveal.observe(el)
    }
  }
}
if(hero) animateSun()
else reduce.addEventListener('change',event=>{motionOff=event.matches;scheduleScroll()})

function animateSun(){
  const canvas = sky.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  if(!ctx)return
  const button = hero.querySelector('.pause')
  button.hidden = false
  let visible=true, last=0, clock=0, frame=0, count=0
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
    canvas.width=Math.round(w*ratio)
    canvas.height=Math.round(h*ratio)
    const scale=Math.max(w/1672,h/941)
    const align=narrow.matches ? .87 : matchMedia('(max-aspect-ratio:13/10)').matches ? .57 : .63
    ctx.setTransform(scale*ratio,0,0,scale*ratio,(w-1672*scale)*align*ratio,(h-941*scale)*.5*ratio)
    count=narrow.matches?1300:stars.length
    render(clock)
  }
  function render(t){
    ctx.clearRect(0,0,1672,941)
    ctx.globalCompositeOperation='lighter'
    const angle=.22*sin(t*.24)+.3+depth*.4
    const c=cos(angle),s=sin(angle)
    // A tilted band of fine filaments crosses the solar surface.
    // Rotate in three dimensions and project depth into screen coordinates.
    for(let strand=0;strand<32;strand++){
      const phase=t*.26+strand*.012
      const tilt=.38+.34*sin(phase)
      const pitch=.3*sin(phase*.8)+.21
      ctx.strokeStyle=strand%5===0?'#d4ffef':'#fffab6'
      ctx.lineWidth=strand%5===0?1.45:.72
      ctx.globalAlpha=.045+.035*sin(strand*.29+phase)
      ctx.beginPath()
      for(let k=0;k<=128;k++){
        const a=k*TAU/128, ring=390+32*cos(3*a+phase)+strand*.52
        const x=ring*cos(a), z=ring*sin(a)
        const y=z*pitch+48*sin(2*a+phase*1.8)+strand*1.3-18
        const scale=1600/(1600-z)
        ctx.lineTo(1252+(x*cos(tilt)+y*sin(tilt))*scale,487+(y*cos(tilt)-x*sin(tilt))*scale)
      }
      ctx.stroke()
    }
    // Project independent orbits from nine tilted planes around the solar centre.
    ctx.fillStyle='#fcffb8'
    for(let i=0;i<count;i++){
      const p=stars[i], u=p.a+t*p.speed, v=p.band*.35+.26*sin(.23*t+p.band)
      const r=318*p.r+23*sin(3*u+v+t*.32)+15*cos(7*u-v)
      const x=r*cos(u), y=r*sin(u)*cos(v), z=r*sin(u)*sin(v)
      const size=p.size*(1+z/980)
      ctx.globalAlpha=(.53+.43*sin(p.b+1.4*t))*(.65+z/1250)
      ctx.fillRect(1252+x*c-y*s,487+y*c+x*s,size,size)
    }
    // Thin strands follow the same flow as the dust, each with its own phase.
    ctx.strokeStyle='#edffa9'
    for(let j=0;j<12;j++){
      const phase=t*.63+j*.13
      ctx.lineWidth=.65+(j%4)*.25
      ctx.globalAlpha=.07+.07*(1+sin(phase*1.8))
      ctx.beginPath()
      for(let k=0;k<=120;k++){
        const u=k/120
        const wave=sin(u*7-2.6)+.57*sin(9*u+phase)+.3*cos(12*u-t*.48+j*.21)
        ctx.lineTo(975*u,615+(1-u)*(176+124*wave+4*j))
      }
      ctx.stroke()
    }
    // A wave of light feeds into the brighter lower-left edge.
    for(let i=0;i<count/3;i++){
      const p=stars[i], u=(p.a/TAU+t*.36*p.speed)%1
      const x=980*u
      const y=763-140*u+sin(u*7-2.6)*76+(1-u)*((p.r-1)*320+92*sin(8*u+p.band*.3+t*.65))
      ctx.globalAlpha=.44*(.55+.45*sin(t+p.a*4))
      ctx.fillRect(x,y,p.size*1.5,p.size)
    }
    ctx.globalAlpha=1
    const halo=ctx.createRadialGradient(965,618,0,965,618,130+55*sin(.92*t))
    halo.addColorStop(0,'#fff998a6')
    halo.addColorStop(1,'#faff8500')
    ctx.fillStyle=halo
    ctx.fillRect(770,423,390,390)
  }
  function loop(now){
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
    button.setAttribute('aria-label',motionOff?'Play animation':'Pause animation')
    button.querySelector('path').setAttribute('d',motionOff?'M5 3L16 10L5 17Z':'M6 4v12M14 4v12')
    if(!motionOff && visible && !document.hidden)frame=requestAnimationFrame(loop)
    scheduleScroll()
  }
  button.addEventListener('click',()=>{motionOff=!motionOff;update()})
  reduce.addEventListener('change',event=>{motionOff=event.matches;update()})
  document.addEventListener('visibilitychange',update)
  addEventListener('resize',resize)
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    update()
  }).observe(hero)
  resize()
  update()
}
