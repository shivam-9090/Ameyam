import { useState } from 'react'
import { Tag } from './UI'

const examples = [
  {
    "name": "English",
    "lang": "en",
    "question": "Why does the sky turn red at sunset?",
    "answer": "At sunset, sunlight travels through more air. Much of the blue light scatters away, leaving more red and orange light to reach your eyes."
  },
  {
    "name": "हिन्दी",
    "lang": "hi",
    "question": "सूरज ढलते समय आसमान लाल क्यों दिखता है?",
    "answer": "शाम को सूरज की रोशनी हवा में लंबा रास्ता तय करती है। नीली रोशनी ज़्यादा बिखर जाती है, इसलिए हमारी आँखों तक लाल और नारंगी रोशनी ज़्यादा पहुँचती है।"
  },
  {
    "name": "ગુજરાતી",
    "lang": "gu",
    "question": "સૂર્યાસ્ત વખતે આકાશ લાલ કેમ દેખાય છે?",
    "answer": "સાંજે સૂર્યપ્રકાશને વાતાવરણમાં લાંબો રસ્તો કાપવો પડે છે. વાદળી પ્રકાશ વધુ વિખેરાઈ જાય છે, એટલે આપણી આંખો સુધી લાલ અને નારંગી પ્રકાશ વધુ પહોંચે છે."
  },
  {
    "name": "Hinglish",
    "lang": "hi-Latn",
    "question": "Sunset ke time aasman laal kyun dikhta hai?",
    "answer": "Shaam ko sunlight ko hawa mein zyada door tak travel karna padta hai. Blue light zyada bikhar jaati hai, isliye humein red aur orange light zyada dikhti hai."
  }
]

export function LanguageExamples() {
  const [selected, setSelected] = useState(0)
  return <section className="demo frame">
    <div className="demo-left"><Tag>Language examples</Tag><h2>One question.<br />Four ways to ask.</h2>
      <div className="choices flex flex-wrap" role="group" aria-label="Select example language">
        {examples.map((example, index) => <button key={example.lang} lang={example.lang} aria-pressed={index === selected} aria-controls={`example-${index}`} onClick={() => setSelected(index)}>{example.name}</button>)}
      </div>
    </div>
    <div className="samples min-w-0" aria-live="polite">
      {examples.map((example, index) => <div key={example.lang} id={`example-${index}`} lang={example.lang} hidden={index !== selected}><h3>{example.question}</h3><p>{example.answer}</p></div>)}
      <small>Illustrative conversation</small>
    </div>
  </section>
}
