import {mkdirSync,writeFileSync} from 'node:fs'
const company = 'Ameyam Private Limited'
const lab = 'https://adityalab.in/'
const chat = 'https://chat.adityalab.in/'
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const mark = '<svg class="mark" viewBox="0 0 48 44" aria-hidden="true"><path d="M0 41 19 3h10L10 41zm15 0 16.5-33 5 10L25 41zm15 0 9-18 9 18Z"/></svg>'
const logo = '<a class="brand" href="/" aria-label="Ameyam home">'+mark+'Ameyam</a>'
const links = {Aditya:'/aditya/',Company:'/about/',Insights:'/insights/'}
const nav = active=>Object.entries(links).map(([title,url])=>'<a href="'+url+'" '+(active===title?'aria-current="page"':'')+'>'+title+'</a>').join('')
const cta = (label,url,style='')=>`<a href="${url}" class="btn ${style}"><span>${label}</span><i>${arrow}</i></a>`
const tag = t=>'<div class="tag">'+t+'</div>'
const intro=(label,t,d)=>`<section class="wrap intro">${tag(label)}<h1>${t}</h1><p>${d}</p></section>`
const footer = `<footer class="frame">
<div class="footer-top">
  <div><h2>Let’s build something together.</h2>${cta('Work with us','/contact/','ghost')}</div>
  <nav aria-label="Footer"><small>Navigate</small>${nav()}<a href="/services/">Services</a></nav>
  <nav aria-label="Connect"><small>Connect</small><a href="/contact/">Get in touch</a><a href="${lab}">Aditya Lab ↗</a><a href="${chat}">Chat with Aditya ↗</a></nav>
  <a class="up" href="#top" aria-label="Back to top">${arrow}</a>
</div>
<a class="signature" href="/" aria-label="Ameyam home">${mark}<span>Ameyam</span></a>
<div class="legal"><span>© ${new Date().getFullYear()} ${company}</span><span>Surat, India</span><a href="/privacy/">Privacy</a></div>
</footer>`
function page(path,active,title,description,content){
  const route=path==='404'?'404.html':path?path+'/index.html':'index.html'
  mkdirSync('site/'+route.slice(0,route.lastIndexOf('/')+1),{recursive:true})
  writeFileSync('site/'+route,`<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Ameyam</title><meta name="description" content="${description}">
<meta name="theme-color" content="#f7f8f5"><meta property="og:title" content="${title} | Ameyam"><meta property="og:description" content="${description}">
<meta property="og:image" content="https://ameyam.netlify.app/assets/aditya.webp">
${['thanks','404'].includes(path)?'<meta name="robots" content="noindex">':''}
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" as="font" type="font/woff" href="/assets/DMSans_400Regular.woff" crossorigin>
<link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script><script defer src="/motion.js"></script></head>
<body id="top" class="${path?'inner':'home'}"><a class="skip" href="#main">Skip to content</a>
<header>${logo}
<nav id="menu" aria-label="Main">${nav(active)}<a class="mobile" href="/services/">Services</a><a class="talk" href="/contact/">Work with us ${arrow}</a></nav>
<button class="menu mobile" aria-label="Toggle navigation" aria-expanded="false" aria-controls="menu"><span></span><span></span></button></header>
<main id="main">${content}</main>
${footer}
</body></html>`)
}
const services=[
 ['Web platforms','Customer portals, online stores and business dashboards that stay quick as the data grows.','We map the tasks customers and staff repeat every day, then design the screens, permissions and APIs around them. For an existing product we can start by fixing one slow or fragile workflow.','React · TypeScript · Node.js','M3 5h26v22H3zM3 12h26M8 8.5h1m3 0h1M12 12v15'],
 ['Mobile apps','iOS and Android apps with simple onboarding, native device features and a clear release plan.','We prototype the main journey on a phone, test it across screen sizes and connection speeds, then prepare store builds. We also connect notifications, location and offline storage where they help.','Flutter · Dart · Firebase','M10 2h12q3 0 3 3v22q0 3-3 3H10q-3 0-3-3V5q0-3 3-3zM13 6h6M15 26h2'],
 ['AI systems','Language, image and automation tools built around the decisions your team makes.','We begin with examples of real input and an agreed definition of a good result. We compare the model against that baseline, review mistakes and design a path for people to check uncertain outputs.','Python · PyTorch · Language models','M16 3 29 10v12l-13 7-13-7V10zM3 10l13 7 13-7M16 17v12M9 7l13 7v5'],
 ['Cloud infrastructure','Delivery pipelines, databases and monitoring for the systems behind your product.','We trace how a change gets from a developer to a user. We set up repeatable builds, deploys, health checks and a recovery plan, and document how to operate them.','Docker · PostgreSQL · Cloud hosting','M9 25h15a6 6 0 0 0 0-12A9 9 0 0 0 6 15a5 5 0 0 0 3 10z']
]
const icon = d=>'<svg viewBox="0 0 32 32" class="icon" aria-hidden="true"><path d="'+d+'"/></svg>'
const faq=[
 ['Can you work on an existing product?','Yes. Share what works, what breaks and which parts need to stay unchanged. We can review the codebase and plan the first change around those constraints.'],
 ['How much will my project cost?','Cost depends on the workflows, integrations and platforms involved. Send us the main goal, your deadline and any budget constraints. We’ll identify what fits in a first release and what can wait.'],
 ['Can we work together remotely?','Yes. We work from Surat, India, and use written updates and demos so teams in different time zones can review progress and give feedback.'],
 ['What happens after launch?','We agree on handover and support before release. This can include deployment notes, monitoring, fixes and a plan for the next set of improvements.']
]
const questions='<section class="wrap block columns"><div>'+tag('FAQ')+'</div><div><h2>Common questions</h2>'+faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')+'</div></section>'
const posts=[
 ['script','Language','What changes when Hindi is written in English letters?', 'A small test for keeping the shape of a conversation.',[
 ['One question, two keyboards','Consider “कल की मीटिंग कितने बजे है?” and “Kal ki meeting kitne baje hai?” Someone asking either question wants a time. They may have a different keyboard open or simply prefer one script. The second message is still a Hindi question.'],
 ['The answer has two jobs','Imagine the conversation mentions a meeting at 10 in the morning. “Kal subah 10 baje” gets the time right and keeps the script the person chose. “कल सुबह 10 बजे” gives the same fact but changes how the reader has to read it. Without the meeting details, a good response would ask which meeting they mean.'],
 ['Test the next turn','Repeat the question in both scripts. Then add “Uska reminder likh do” and see if the model carries the time into the reminder. Mark factual accuracy, language and script separately. That makes it easier to tell which part of the conversation needs work.']]],
 ['context','Evaluation','Can a model follow a correction?', 'Testing what happens when a single detail changes halfway through a task.',[
 ['Start with a small task','Ask for a message to a supplier about twelve boxes to be delivered on Friday. Give a destination and ask for the message in Gujarati. This creates four things to check in the answer.'],
 ['Change one detail','Follow up with “Actually, make that fourteen.” The model needs to update the number while keeping the delivery day, address and language. A fluent reply that still orders twelve boxes is a failed test.'],
 ['Check what stayed the same','Run the exchange with different quantities and dates. Record which facts changed, which disappeared and whether the response stayed in the requested language. Keeping these checks separate helps us see what a single overall score would hide.']]]
]
const notes=`<div class="posts">${posts.map(([slug,cat,t,d],index)=>`<a class="post reveal" href="/insights/${slug}/"><small>0${index+1} / ${cat}</small><div><h3>${t}</h3><p>${d}</p></div>${arrow}</a>`).join('')}</div>`
const examples=[
 ['English','en','Why does the sky turn red at sunset?','At sunset, sunlight travels through more air. Much of the blue light scatters away, leaving more red and orange light to reach your eyes.'],
 ['हिन्दी','hi','सूरज ढलते समय आसमान लाल क्यों दिखता है?','शाम को सूरज की रोशनी हवा में लंबा रास्ता तय करती है। नीली रोशनी ज़्यादा बिखर जाती है, इसलिए हमारी आँखों तक लाल और नारंगी रोशनी ज़्यादा पहुँचती है।'],
 ['ગુજરાતી','gu','સૂર્યાસ્ત વખતે આકાશ લાલ કેમ દેખાય છે?','સાંજે સૂર્યપ્રકાશને વાતાવરણમાં લાંબો રસ્તો કાપવો પડે છે. વાદળી પ્રકાશ વધુ વિખેરાઈ જાય છે, એટલે આપણી આંખો સુધી લાલ અને નારંગી પ્રકાશ વધુ પહોંચે છે.'],
 ['Hinglish','hi-Latn','Sunset ke time aasman laal kyun dikhta hai?','Shaam ko sunlight ko hawa mein zyada door tak travel karna padta hai. Blue light zyada bikhar jaati hai, isliye humein red aur orange light zyada dikhti hai.']
]
const language=`<section class="demo frame">
  <div class="demo-left">${tag('Language examples')}<h2>One question.<br>Four ways to ask.</h2>
  <div class="choices" role="group" aria-label="Select example language">${examples.map(([name,code],i)=>`<button lang="${code}" aria-pressed="${!i}" aria-controls="example-${i}">${name}</button>`).join('')}</div></div>
  <div class="samples" aria-live="polite">${examples.map(([,code,q,a],i)=>`<div id="example-${i}" lang="${code}" ${i?'hidden':''}><h3>${q}</h3><p>${a}</p></div>`).join('')}
  <small>Illustrative conversation</small></div>
</section>`
const study = `<figure class="study frame"><img loading="lazy" src="/assets/study.webp" width="1536" height="1024" alt="A student making notes with a phone and notebook by a sunlit window"></figure>`
const steps=[
 ['Language','Keep the user’s script.','A message can start in Gujarati and end with an English technical term. Aditya is designed to keep that mix when it helps the reader.','અ','अ','A'],
 ['Context','Follow the conversation.','A short follow-up like “make it more formal” only makes sense in context. We test whether Aditya keeps the facts intact when the wording changes.','“','…','”'],
 ['Evaluation','Look at the details.','A natural-sounding answer can still get a date or a name wrong. We check meaning, accuracy and language choice separately to see where the model needs work.','+','=','✓']
]
const processSection=`<section class="method wrap"><div class="pinned">${tag('Inside the model')}<div class="dial" aria-hidden="true">
<svg viewBox="-100 -100 200 200">${Array.from({length:144},(_,i)=>`<path transform="rotate(${i*2.5})" d="M0 -96V-${i%6?88:80}"/>`).join('')}</svg>
${steps.map((s,i)=>`<div class="glyph ${!i?'current':''}"><span>${s[3]}</span><strong>${s[4]}</strong><span>${s[5]}</span></div>`).join('')}</div></div>
<div class="steps">${steps.map(([name,t,d],i)=>`<section class="step reveal"><small>0${i+1} / ${name}</small><h2>${t}</h2><p>${d}</p></section>`).join('')}</div></section>`
page('','Home','AI for India’s languages','Meet Aditya, the first project from Ameyam, an AI and software company based in Surat, India.',`
<section class="hero frame">
  <div class="sky" aria-hidden="true"><img src="/assets/aditya.webp" fetchpriority="high" width="1672" height="941" alt=""><canvas></canvas></div>
  <h1><span>Building AI for</span> <span>the way India</span> <span>speaks<span class="period">.</span></span></h1>
  <div class="hero-bottom">
    <p>Meet Aditya, our flagship AI model for India’s many languages.</p>
    <div class="controls"><button class="pause" aria-label="Pause animation" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4v12M14 4v12"/></svg></button>${cta('Explore Aditya','#aditya','down')}</div>
  </div>
</section>
<section id="aditya" class="wrap block columns"><div>${tag('Our first project')}</div>
<div class="reveal"><h2>Aditya starts with a simple idea. <em>You shouldn’t have to switch to English to use AI.</em></h2>
<p>At Ameyam, we’re building a multilingual AI model in Surat, India. Our first project brings together the languages people speak at home, the scripts they type in and the technical words they use at work.</p>
${cta('Discover Aditya','/aditya/')}</div></section>
${study}
${processSection}
${language}
<section class="wrap block notes"><div class="heading">${tag('Insights')}<h2>Research notes</h2>${cta('All insights','/insights/')}</div>${notes}</section>
<section class="wrap block columns company"><div>${tag('Company')}</div><div class="reveal"><h2>From Surat, <em>for India.</em></h2>
<p>Ameyam is an AI and software company. We work on the model, the applications people use to talk to it and the infrastructure that connects the two.</p>
${cta('Our company','/about/')}</div></section>`)
page('aditya','Aditya','Aditya','Discover Aditya, Ameyam’s first AI model for Indian languages.',intro('Flagship model','Aditya','Ask a question in Hindi, write a draft in Gujarati or work through an idea in Hinglish. Aditya is our first project at Ameyam.')+
`<div class="wrap actions">${cta('Chat with Aditya',chat)}${cta('Visit Aditya Lab',lab,'quiet')}</div>
<div class="frame sun"><img src="/assets/aditya.webp" alt="A sun formed from fine streams of light"></div>
<section class="wrap block columns"><div>${tag('Our approach')}</div><div class="reveal"><h2>Language is part of the task.</h2><p>Imagine drafting a Gujarati notice from English meeting notes. The names, numbers and dates need to stay the same. The phrasing needs to sound at home on a neighbourhood noticeboard. We use tasks like this to guide how we develop Aditya.</p></div></section>`+
language+processSection+`<section class="wrap block columns"><div>${tag('Developers')}</div><div><h2>Build with Aditya.</h2><p>Explore the model documentation and developer platform for your own application.</p><div class="actions">${cta('Documentation','https://docs.adityalab.in/')}${cta('Platform','https://platform.adityalab.in/','quiet')}</div></div></section>`)
page('about','Company','Company','Ameyam is an AI research and software company based in Surat, Gujarat.',intro('Company','We are Ameyam.','Based in Surat, Gujarat, we build AI models and the software people use to work with them.')+study+
`<section class="wrap block columns"><div>${tag('Our beginning')}</div><div class="reveal"><h2>Our first project is Aditya.</h2><p>In Surat, a conversation might move from Gujarati to Hindi to English in a few sentences. We started Ameyam’s first project with a question. Could a language model follow those changes as naturally as the people in the conversation?</p>${cta('Meet Aditya','/aditya/')}</div></section>
<section class="wrap block columns company"><div>${tag('Engineering')}</div><div><h2>Beyond the model</h2><p>We design web and mobile applications, integrate AI into existing workflows and build cloud infrastructure for the products we work on.</p>${cta('Our services','/services/')}</div></section>`)
page('services','Services','Services','Explore web, mobile, AI and cloud engineering services from Ameyam.',intro('Services','What we <em>build.</em>','Start with a single workflow or bring us a whole product. We can design, build and run the software behind it.')+
'<div class="wrap">'+services.map(([t,d,body,tags,i],n)=>`<section id="service-${n}" class="split">${icon(i)}<h2>${t}</h2><div><h3>${d}</h3><p>${body}</p><small>${tags}</small></div></section>`).join('')+'</div>'+questions)
page('insights','Insights','Insights','Notes on language and how we evaluate AI models.',intro('Insights','Research <em>notes.</em>','Practical decisions behind the products we build.')+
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
<label>What do you need?<select name="service" required><option value="">Select a topic</option><option>Aditya</option><option>Research partnership</option>${services.map(([t])=>'<option>'+t+'</option>').join('')}<option>Something else</option></select></label>
<label>Your message<textarea name="message" rows="5" required maxlength="5000" placeholder="Goals, timelines or anything else we should know"></textarea></label>
<p>We’ll use these details to respond to your enquiry. <a href="/privacy/">Privacy notice</a></p>
<button type="submit" class="btn primary">Send enquiry ${arrow}</button></form></section>`,false)
page('thanks','','Enquiry sent','Your message was submitted.',intro('Contact','Thank <em>you.</em>','Your enquiry has been sent. We’ll reply to the email address you provided.')+'<div class="wrap block">'+cta('Back home','/')+'</div>',false)
page('privacy','','Privacy notice','How Ameyam handles website enquiries.',intro('Ameyam','Privacy <em>notice.</em>','This notice covers the Ameyam website and its project enquiry form.')+
'<article><h2>Project enquiries</h2><p>When you send an enquiry we receive your name, email address, selected service and message. We use them to review your request, follow up and discuss the project. Please leave out passwords, payment details and private client data.</p><h2>Hosting</h2><p>Netlify hosts this website and processes and stores form submissions. Its systems may log technical information such as your IP address and the page requested. We don’t add advertising trackers to this site. External websites linked from these pages have their own privacy practices.</p><h2>Your information</h2><p>Use the contact form and select “Something else” to request a copy, correction or deletion of an enquiry. Include the email address used for the original message.</p>'+cta('Contact us','/contact/','text')+'</article>',false)
page('404','','Page not found','Return to Ameyam.',intro('Error 404','Page <em>not found.</em>','That address doesn’t lead to a page on our site.')+'<div class="wrap block">'+cta('Back home','/')+'</div>',false)
