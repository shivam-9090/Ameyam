import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import vm from 'node:vm'
const read = path => readFileSync('site/'+path, 'utf8')
const pages = readdirSync('site',{recursive:true}).filter(p=>p.endsWith('.html'))
test('all pages have an accessible main heading, title and valid local references',()=>{
  assert.deepEqual(pages.sort(), ['404.html','about/index.html','aditya/index.html','contact/index.html','index.html','insights/context/index.html','insights/index.html','insights/script/index.html','privacy/index.html','services/index.html','thanks/index.html'])
  const titles = new Set()
  for(const page of pages){
    const html=read(page)
    assert.equal(html.match(/<h1>/g)?.length,1,page)
    assert.match(html,/<meta name="viewport"/)
    assert.match(html,/<meta name="description" content=".+?"/)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    for(const [,link] of html.matchAll(/(?:src|href|action)="([^"]+)"/g)){
      const url=new URL(link,'https://local.test/'+page)
      if(url.host!=='local.test'){assert.equal(url.protocol,'https:'); continue}
      const target=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'')
      assert.ok(existsSync('site/'+target),page+' → '+target)
      if(url.hash)assert.ok(read(target).includes('id="'+url.hash.slice(1)+'"'),link)
    }
  }
  assert.equal(titles.size,pages.length)
})
test('all CSS assets are present',()=>{
  for(const [,path] of read('style.css').matchAll(/url\(\/([^)]+)\)/g))assert.ok(existsSync('site/'+path),path)
})
test('enquiry form has matching Netlify settings and required fields',()=>{
  const form=read('contact/index.html')
  assert.match(form,/name="project-enquiry" method="POST" action="\/thanks\/" data-netlify="true"/)
  assert.match(form,/name="form-name" value="project-enquiry"/)
  for(const field of ['name','email','service','message'])assert.match(form,new RegExp('name="'+field+'"[^>]*required'))
  assert.match(form,/name="bot-field"/)
})
test('menu opens, closes on Escape and outside click, and guards blank messages',()=>{
  const handlers={}
  const on=(event,fn)=>{handlers[event]=fn}
  let expanded='false', open=false,focused=false,error=''
  const menu={getAttribute:()=>expanded,setAttribute:(_,val)=>expanded=val,addEventListener:on,focus:()=>focused=true,contains:()=>false}
  const message={addEventListener:on,setCustomValidity:e=>error=e,value:'  '}
  const header={classList:{toggle:(_,val)=>open=val}}
  const document={querySelectorAll:()=>[],querySelector:q=>({'#menu a':{focus(){}},'.menu':menu,textarea:message,header})[q],addEventListener:(ev,fn)=>on('doc'+ev,fn)}
  vm.runInNewContext(read('app.js'),{document})
  handlers.click(); assert.ok(open); assert.equal(expanded,'true')
  handlers.dockeydown({key:'Escape'}); assert.ok(!open && focused)
  handlers.click(); handlers.docclick({}); assert.ok(!open)
  handlers.input(); assert.ok(error)
  message.value='New storefront'; handlers.input(); assert.equal(error,'')
})
test('mobile and desktop pages ship the same header rules on manual deploys',()=>{
  const headers=read('_headers')
  assert.ok(headers.startsWith('/*\n'))
  assert.ok(headers.includes("form-action 'self'"))
  assert.ok(headers.includes('X-Content-Type-Options: nosniff'))
})
test('home features Aditya and retired projects are absent from every page',()=>{
  for(const page of pages)assert.doesNotMatch(read(page),/CatalStudio|NivasSetu|Triluna/i)
  const html=read('index.html')
  assert.match(html,/Our first project/)
  assert.match(html,/href="\/aditya\/"/)
  assert.match(html,/Pause animation/)
  assert.equal(html.match(/class="step reveal"/g)?.length,3)
})
test('language switch selects exactly one matching example',()=>{
  const examples = Array.from({length:4},()=>({hidden:true}))
  const buttons = examples.map((_,i)=>({
    addEventListener:(_,cb)=>buttons[i].click=cb,
    getAttribute:()=>i,
    setAttribute:(_,v)=>buttons[i].pressed=v
  }))
  const document={querySelectorAll:()=>buttons,getElementById:i=>examples[i],querySelector:()=>({addEventListener(){}}),addEventListener(){}}
  vm.runInNewContext(read('app.js'),{document})
  for(const i of [1,3,0,2]){
    buttons[i].click()
    assert.equal(examples.filter(x=>!x.hidden).length,1)
    assert.equal(examples[i].hidden,false)
    assert.equal(buttons[i].pressed,'true')
  }
})
test('the animated scene stops on pause, offscreen and reduced motion',()=>{
  let next, observe, pause, reduced, frames=0
  const context={clearRect(){frames++}, setTransform(){}, fillRect(){},beginPath(){},lineTo(){},stroke(){},createRadialGradient:()=>({addColorStop(){}})}
  const canvas={getContext:()=>context}
  const button={querySelector:()=>({setAttribute(){}}),setAttribute(){},addEventListener:(_,fn)=>pause=fn}
  const sky={clientWidth:360,clientHeight:490,style:{},querySelector:()=>canvas}
  const doc={querySelector:s=>({
    'header':{classList:{toggle(){}}},'.hero':{offsetHeight:820,querySelector:()=>button},'.sky':sky,
    'footer':{getBoundingClientRect:()=>({top:5600})}
  })[s],querySelectorAll:()=>[],addEventListener(){}}
  vm.runInNewContext(read('motion.js'),{document:doc,matchMedia:q=>({matches:q.includes('max-width'),addEventListener:(_,fn)=>reduced=fn}),
    innerHeight:844,scrollY:0,devicePixelRatio:2,window:{IntersectionObserver:true},addEventListener(){},
    IntersectionObserver:class{constructor(callback){observe=callback} observe(){}},
    requestAnimationFrame:fn=>{if(fn.name==='loop')next=fn;return 1},cancelAnimationFrame:()=>{next=null}})
  next(16);next(32);assert.equal(frames,3)
  pause();assert.equal(next,null)
  pause();assert.ok(next)
  observe([{isIntersecting:false}]);assert.equal(next,null)
  observe([{isIntersecting:true}]);assert.ok(next)
  reduced({matches:true});assert.equal(next,null)
})
