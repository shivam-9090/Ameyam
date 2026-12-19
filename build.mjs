import {mkdirSync, writeFileSync} from 'node:fs'
const company = 'Ameyam Private Limited'
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const logo = '<a class="brand" href="/" aria-label="Ameyam home"><img src="/assets/mark.svg" width="43" height="38" alt="">Ameyam</a>'
const links = {Home:'/', Services:'/services/',Work:'/work/',About:'/about/', Insights:'/insights/'}
const nav = (active='')=>Object.entries(links).map(([title,url])=>'<a href="'+url+'" '+(active===title?'aria-current="page"':'')+'>'+title+'</a>').join('')
const cta = (label='Start a project',url='/contact/',style='primary')=>'<a href="'+url+'" class="btn '+style+'">'+label+arrow+'</a>'
const tag = t=>'<div class="tag">'+t+'</div>'
const section = (label,heading,content,action='')=>`<section class="wrap block">${tag(label)}<div class="row"><h2>${heading}</h2>${action}</div>${content}</section>`
function page(path,active,title,description,content,offer=true){
  const route=path==='404'?'404.html':path?path+'/index.html':'index.html'
  mkdirSync('site/'+route.slice(0,route.lastIndexOf('/')+1),{recursive:true})
  writeFileSync('site/'+route,`<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Ameyam</title><meta name="description" content="${description}">
<meta name="theme-color" content="#05070d"><meta property="og:title" content="${title} | Ameyam"><meta property="og:description" content="${description}">
${['thanks','404'].includes(path)?'<meta name="robots" content="noindex">':''}
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" as="font" type="font/woff" href="/assets/DMSans_400Regular.woff" crossorigin>
<link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head>
<body id="top"><a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${logo}
<nav id="menu" aria-label="Main">${nav(active)}<a class="mobile" href="/contact/">Contact</a></nav>
${cta('Let’s talk','/contact/','light')}<button class="menu mobile" aria-label="Toggle navigation" aria-expanded="false" aria-controls="menu"><span></span><span></span></button></div></header>
<main id="main">${content}
${offer?`<section class="end"><div class="wrap"><h2>What are you <em>building?</em></h2>${cta()}</div></section>`:''}</main>
<footer class="wrap"><div class="row">${logo}<nav aria-label="Footer">${nav()}<a href="/contact/">Contact</a></nav></div>
<div class="bottom"><span>© ${new Date().getFullYear()} ${company}</span><a href="/privacy/">Privacy</a><a href="#top">Back to top ↑</a></div></footer>
</body></html>`)
}
const services=[
 ['Web platforms','Customer portals, online stores and business dashboards that stay quick as the data grows.','We map the tasks customers and staff repeat every day, then design the screens, permissions and APIs around them. For an existing product we can start by fixing one slow or fragile workflow.','React · TypeScript · Node.js','M3 5h26v22H3zM3 12h26M8 8.5h1m3 0h1M12 12v15'],
 ['Mobile apps','iOS and Android apps with simple onboarding, native device features and a clear release plan.','We prototype the main journey on a phone, test it across screen sizes and connection speeds, then prepare store builds. We also connect notifications, location and offline storage where they help.','Flutter · Dart · Firebase','M10 2h12q3 0 3 3v22q0 3-3 3H10q-3 0-3-3V5q0-3 3-3zM13 6h6M15 26h2'],
 ['AI systems','Language, image and automation tools built around the decisions your team makes.','We begin with examples of real input and an agreed definition of a good result. We compare the model against that baseline, review mistakes and design a path for people to check uncertain outputs.','Python · PyTorch · Language models','M16 3 29 10v12l-13 7-13-7V10zM3 10l13 7 13-7M16 17v12M9 7l13 7v5'],
 ['Cloud infrastructure','Delivery pipelines, databases and monitoring for the systems behind your product.','We trace how a change gets from a developer to a user. We set up repeatable builds, deploys, health checks and a recovery plan, and document how to operate them.','Docker · PostgreSQL · Cloud hosting','M9 25h15a6 6 0 0 0 0-12A9 9 0 0 0 6 15a5 5 0 0 0 3 10z']
]
const icon = d=>'<svg viewBox="0 0 32 32" class="icon" aria-hidden="true"><path d="'+d+'"/></svg>'
const cards=services.map(([t,d,,,i],n)=>`<a class="service" href="/services/#service-${n}">${icon(i)}${arrow}<h3>${t}</h3><p>${d}</p></a>`).join('')
const work=[
 ['catalstudio','CatalStudio','AI commerce','From one product photo to a full fashion catalogue.','https://catalstudio.com/','Fashion sellers need consistent images for every style and angle. Organising a fresh shoot for each catalogue update can delay a collection.','CatalStudio starts with a product photograph. The seller creates a set of views and checks the garment’s colour, cut and details before choosing images for a listing. Keeping review and generation together gives the seller control over what goes live.','React · TypeScript · Generative AI · Cloudflare'],
 ['nivassetu','NivasSetu','Property marketplace','A direct connection between tenants and homeowners.','https://nivassetu.com/','Searching for a rental often means revisiting the same listing across several channels, then waiting for an intermediary to confirm basic details.','NivasSetu puts property discovery, location and conversation in a single rental journey. Owners list their homes and tenants can explore the area, review property details and contact the owner directly without a broker.','Flutter · NestJS · PostgreSQL · Maps'],
 ['triluna','Triluna Fashion','E-commerce','A mobile storefront for discovering a new collection.','https://trilunafashion.com/','On a small screen, customers need to move from browsing a collection to inspecting a garment without losing their place.','The storefront gives photography room to show fabric and fit. Clear product information, responsive layouts and a direct path to purchase let shoppers move from a collection to the item they want.','React · Responsive design · Commerce']
]
const projects=(list=work)=>'<div class="projects">'+list.map(([slug,t,category,desc])=>`<a class="project" href="/work/${slug}/"><div aria-hidden="true" class="cover ${slug}"><span>${t}</span></div><div class="row"><h3>${t}</h3>${arrow}</div><small>${category}</small><p>${desc}</p></a>`).join('')+'</div>'
const faq=[
 ['Can you work on an existing product?','Yes. Share what works, what breaks and which parts need to stay unchanged. We can review the codebase and plan the first change around those constraints.'],
 ['How much will my project cost?','Cost depends on the workflows, integrations and platforms involved. Send us the main goal, your deadline and any budget constraints. We’ll identify what fits in a first release and what can wait.'],
 ['Can we work together remotely?','Yes. We work from Surat, India, and use written updates and demos so teams in different time zones can review progress and give feedback.'],
 ['What happens after launch?','We agree on handover and support before release. This can include deployment notes, monitoring, fixes and a plan for the next set of improvements.']
]
const questions=section('FAQ','Common <em>questions.</em>',faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''))
const intro=(label,t,d)=>`<section class="wrap intro">${tag(label)}<h1>${t}</h1><p>${d}</p></section>`
const tech = `<div class="stack"><div class="wrap">
<span><svg viewBox="-13 -12 26 24"><circle r="2" fill="currentColor"/><g stroke="currentColor" fill="none"><ellipse rx="12" ry="4.5"/><ellipse rx="12" ry="4.5" transform="rotate(60)"/><ellipse rx="12" ry="4.5" transform="rotate(120)"/></g></svg>React</span>
<span><svg viewBox="0 0 26 30"><path d="M1 15 16 0h9L5.5 19.5ZM8 22l8-8h9l-8 8 8 8h-9Z"/></svg>Flutter</span>
<span class="node"><svg viewBox="0 0 30 32"><path d="M15 1 28 8.5v15L15 31 2 23.5v-15Z" fill="none" stroke="currentColor" stroke-width="2"/><text x="6" y="22" font-size="15" font-weight="700">JS</text></svg>Node.js</span>
<span><svg viewBox="0 0 32 32"><path fill-rule="evenodd" d="M8 8V5Q8 1 16 1T24 5v6q0 4-4 4h-8q-6 0-6 6v2H5q-4 0-4-7t4-7h11V8Zm3-3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M24 24v3q0 4-8 4t-8-4v-6q0-4 4-4h8q6 0 6-6V9h1q4 0 4 7t-4 7H16v1Zm-3 3a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0"/></svg>Python</span>
<span><svg viewBox="0 0 38 28"><path d="M1 15h25q4 0 4-2-2-3 0-7 4 2 4 5l4 .5q-1 4-6 4Q26 27 14 27T1 15M3 10h4v4H3zm5 0h4v4H8zm5 0h4v4h-4zm5 0h4v4h-4zm5 0h4v4h-4zM8 5h4v4H8zm5 0h4v4h-4zm5 0h4v4h-4zm0-5h4v4h-4z"/></svg>Docker</span>
<span><svg viewBox="0 0 28 32"><path d="M14 2 5 11a12.7 12.7 0 1 0 18 0" fill="none" stroke="currentColor" stroke-width="3.6"/><circle cx="19" cy="7" r="2.2"/></svg>PyTorch</span></div></div>`
page('','Home','Software Engineering & AI','Ameyam builds web platforms, mobile apps, AI systems and cloud infrastructure for businesses in India and beyond.',`
<section class="hero"><div class="wrap stage"><div class="copy">${tag('Software engineering company')}
<h1>We engineer<br><em>digital products.</em></h1>
<p>Ameyam builds web platforms, mobile apps and AI systems for businesses in India and beyond.</p>
<div class="actions">${cta()}<a class="btn outline" href="#work">Explore work <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18m-7-7 7 7 7-7"/></svg></a></div></div>
<div class="visual" aria-hidden="true"><img fetchpriority="high" src="/assets/loop.webp" width="1254" height="1254" alt=""></div></div></section>
${tech}
${section('Services','What we <em>build.</em>','<div class="grid">'+cards+'</div>',cta('All services','/services/','text'))}
<div id="work">${section('Portfolio','Selected <em>work.</em>',projects(work.slice(0,2)),cta('All work','/work/','text'))}</div>
${questions}`)
page('services','Services','Services','Explore web, mobile, AI and cloud engineering services from Ameyam.',intro('Services','What we <em>build.</em>','Start with a single workflow or bring us a whole product. We can design, build and run the software behind it.')+
'<div class="wrap">'+services.map(([t,d,body,tags,i],n)=>`<section id="service-${n}" class="split">${icon(i)}<h2>${t}</h2><div><h3>${d}</h3><p>${body}</p><small>${tags}</small></div></section>`).join('')+'</div>'+questions)
page('work','Work','Selected work','Explore CatalStudio, NivasSetu and Triluna Fashion.',intro('Portfolio','Selected <em>work.</em>','A look at the products our team has worked on, from AI catalogues to a rental marketplace.')+'<div class="wrap block">'+projects()+'</div>')
for(const [slug,t,category,d,url,problem,approach,stack] of work){
  page('work/'+slug,'Work',t,d,intro(category,t,d)+`<div class="wrap case"><div class="cover ${slug}" aria-hidden="true"><span>${t}</span></div>
  <article><h2>The challenge</h2><p>${problem}</p><h2>The product</h2><p>${approach}</p><small>${stack}</small><div class="actions">${cta('Visit website',url)}${cta('All work','/work/','outline')}</div></article></div>`)
}
page('about','About','About us','Meet Ameyam, a software engineering company based in Surat, Gujarat.',intro('About Ameyam','Built in <em>Surat.</em>','We’re a software engineering company in Gujarat, India. We build our own products and work with teams that need help bringing theirs to market.')+
section('How we work','From idea to <em>release.</em>',[
 ['Define the first useful version','We start with the person using the product. What are they trying to do today, and where do they get stuck? Together we choose one journey to improve and agree on how to measure it.'],
 ['Build in small releases','We put a working version in your hands early. You can try the main workflow, review trade-offs and change direction while the cost of doing so is still low.'],
 ['Keep the product running','We check the release on real devices, set up monitoring and document how to deploy and recover it. After launch we use feedback to choose the next improvement.']
].map(([t,p],i)=>`<div class="split"><small>0${i+1}</small><h3>${t}</h3><p>${p}</p></div>`).join(''))+questions)
const posts=[
 ['catalogue','Applied AI','How to review an AI fashion catalogue','A convincing photograph can still show the wrong product.',[
 ['Start with one difficult garment','Pick a piece that is hard to reproduce, such as a shirt with fine stripes, embroidered cuffs and an unusual collar. Keep the original image next to each generated view. Can a shopper identify the exact same item in both?'],
 ['Separate the checks','Review colour, fabric pattern, seams, fasteners and silhouette one at a time. A missing button is easier to miss when you’re also judging the lighting. Mark any hidden detail as unknown and request a second reference photo if the detail matters.'],
 ['Make publication a separate step','Keep a shortlist of approved views and record the reason for each rejection. When you change models, rerun the same set. The useful measure is how many images a merchandiser can publish without correcting product details.']]],
 ['first-release','Product design','What belongs in the first release?','Follow one customer through a complete task before adding more features.',[
 ['Write down the finish line','For a rental marketplace, a tenant wants to find a suitable home and reach its owner. A gallery of attractive properties only gets them halfway there.'],
 ['Work backwards','To contact the owner, the tenant needs a working enquiry route. To choose a property, they need the rent, location, availability and photos. To see up-to-date information, the owner needs a way to edit the listing. That gives you both sides of the first release.'],
 ['Test the awkward cases','Ask someone to list a home, correct its price, reply to a tenant and mark it rented. Watch what happens when their connection drops or the home is taken mid-enquiry. Fix those gaps before investing in recommendations.']]]
]
page('insights','Insights','Insights','Practical notes on software design, engineering and applied AI.',intro('Insights','Engineering <em>notes.</em>','Practical decisions behind the products we build.')+
 '<div class="wrap block">'+posts.map(([slug,cat,t,d])=>`<a class="post" href="/insights/${slug}/"><small>${cat}</small><div><h3>${t}</h3><p>${d}</p></div>${arrow}</a>`).join('')+'</div>')
for(const [slug,cat,t,d,sections] of posts)page('insights/'+slug,'Insights',t,d,intro(cat,t,d)+
 '<article>'+sections.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')+cta('More insights','/insights/','text')+'</article>')
page('contact','','Contact','Discuss a web, mobile, AI or cloud project with Ameyam.',`
<section class="wrap contact"><div>${tag('Contact')}<h1>Let’s <em>talk.</em></h1><p>What would you like to build or improve? Tell us where you are today and what you want to change.</p><small>${company}<br>Surat, Gujarat, India</small></div>
<form name="project-enquiry" method="POST" action="/thanks/" data-netlify="true" netlify-honeypot="bot-field">
<input type="hidden" name="form-name" value="project-enquiry">
<label hidden>Leave empty<input name="bot-field"></label>
<label>Your name<input name="name" autocomplete="name" maxlength="100" required pattern=".*\\S.*"></label>
<label>Email address<input type="email" name="email" maxlength="254" required autocomplete="email"></label>
<label>What do you need?<select name="service" required><option value="">Select a service</option>${services.map(([t])=>'<option>'+t+'</option>').join('')}<option>Something else</option></select></label>
<label>Project details<textarea name="message" rows="5" required maxlength="5000" placeholder="Goals, timelines or anything else we should know"></textarea></label>
<p>We’ll use these details to respond to your enquiry. <a href="/privacy/">Privacy notice</a></p>
<button type="submit" class="btn primary">Send enquiry ${arrow}</button></form></section>`,false)
page('thanks','','Enquiry sent','Your message was submitted.',intro('Contact','Thank <em>you.</em>','Your enquiry has been sent. We’ll reply to the email address you provided.')+'<div class="wrap block">'+cta('Back home','/')+'</div>',false)
page('privacy','','Privacy notice','How Ameyam handles website enquiries.',intro('Ameyam','Privacy <em>notice.</em>','This notice covers the Ameyam website and its project enquiry form.')+
'<article><h2>Project enquiries</h2><p>When you send an enquiry we receive your name, email address, selected service and message. We use them to review your request, follow up and discuss the project. Please leave out passwords, payment details and private client data.</p><h2>Hosting</h2><p>Netlify hosts this website and processes and stores form submissions. Its systems may log technical information such as your IP address and the page requested. We don’t add advertising trackers to this site. Project websites linked from our portfolio have their own privacy practices.</p><h2>Your information</h2><p>Use the contact form and select “Something else” to request a copy, correction or deletion of an enquiry. Include the email address used for the original message.</p>'+cta('Contact us','/contact/','text')+'</article>',false)
page('404','','Page not found','Return to Ameyam.',intro('Error 404','Page <em>not found.</em>','That address doesn’t lead to a page on our site.')+'<div class="wrap block">'+cta('Back home','/')+'</div>',false)
