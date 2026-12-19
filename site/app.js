const menu = document.querySelector('.menu')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  document.querySelector('header').classList.toggle('open', open)
}
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true'
  setMenu(opening)
  if (opening) document.querySelector('#menu a').focus()
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) setMenu(false)
})
const message = document.querySelector('textarea')
if (message) {
  message.addEventListener('input', () => {
    message.setCustomValidity(message.value.trim() ? '' : 'Please describe your project.')
  })
}
