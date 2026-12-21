import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
const read = path => readFileSync('dist/'+path, 'utf8')
const pages = readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('.html'))
test('all eleven prerendered React routes have unique titles, accessible headings and valid local references',()=>{
  assert.deepEqual(pages.sort(), ['404.html','about/index.html','aditya/index.html','contact/index.html','index.html','insights/context/index.html','insights/index.html','insights/script/index.html','privacy/index.html','services/index.html','thanks/index.html'])
  const titles = new Set()
  for(const page of pages){
    const html=read(page)
    assert.equal(html.match(/<h1>/g)?.length,1,page)
    assert.match(html,/<meta name="viewport"/)
    assert.match(html,/<meta name="description" content=".+?"/)
    assert.match(html,/<div id="root">/)
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    for(const [,link] of html.matchAll(/(?:src|href|action)="([^"]+)"/g)){
      const url=new URL(link,'https://local.test/'+page)
      if(url.protocol==='mailto:'){assert.equal(url.pathname,'support@ameyamtech.com');continue}
      if(url.host!=='local.test'){assert.equal(url.protocol,'https:');continue}
      const target=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'')
      assert.ok(existsSync('dist/'+target),page+' → '+target)
      if(url.hash)assert.ok(read(target).includes('id="'+url.hash.slice(1)+'"'),link)
    }
  }
  assert.equal(titles.size,pages.length)
})
test('Netlify enquiry form is in static output with matching field names',()=>{
  const html=read('contact/index.html')
  const form=html.match(/<form[^>]*>/i)[0]
  for(const attr of ['name="project-enquiry"','method="POST"','action="/thanks/"','data-netlify="true"']) assert.ok(form.includes(attr),attr)
  assert.match(html,/<input[^>]*name="form-name"[^>]*value="project-enquiry"/)
  for(const f of ['name','email','service','message']) assert.ok([...html.matchAll(/<(?:input|select|textarea)[^>]*>/g)].some(([tag])=>tag.includes('name="'+f+'"') && tag.includes("required")),f)
  assert.match(html,/name="bot-field"/)
  assert.match(html,/<option>Product support<\/option>/)
})
test('company identity and support email appear on every page',()=>{
  for(const page of pages){
    const html=read(page)
    assert.match(html,/Ameyam Infotech Private Limited/)
    assert.match(html,/href="mailto:support@ameyamtech.com"/)
    assert.doesNotMatch(html,/Ameyam Private Limited|CatalStudio|NivasSetu|Triluna/i)
  }
})
test('home features Aditya, advanced scroll sections and accessible controls',()=>{
  const html=read('index.html')
  for(const name of ['manifesto','research-focus','engineering','principles','home-faq','support-panel','photo-reveal','reading-progress']) assert.ok(html.includes(name),name)
  assert.match(html,/Our first project/)
  assert.match(html,/Pause animation/)
  assert.match(html,/class="support-mail"[^>]*>support@ameyamtech.com/)
  assert.doesNotMatch(html,/\{supportEmail\}/)
  assert.equal(html.match(/class="step reveal"/g)?.length,3)
  assert.equal(html.match(/<details>/g)?.length,4)
  for(let i=0;i<4;i++) assert.match(html,new RegExp('aria-controls="example-'+i+'"'))
  assert.match(html,/aria-pressed="true"/)
})
test('Netlify security and legacy redirects remain intact',()=>{
  assert.match(read('_headers'),/form-action 'self'/)
  assert.match(read('_headers'),/X-Content-Type-Options: nosniff/)
  assert.match(read('_redirects'),/\/work\s+\/aditya\/\s+301/)
})
test('client bundle is local and stays within a reasonable size budget',()=>{
  const assets=readdirSync('dist/assets')
  const js=assets.filter(f=>f.endsWith('.js'))
  assert.ok(js.length>0)
  const bytes=js.reduce((sum,name)=>sum+readFileSync('dist/assets/'+name).length,0)
  assert.ok(bytes<350000,bytes)
  assert.doesNotMatch(read('index.html'),/<script[^>]+src="https?:/)
})
