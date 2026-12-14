const player = document.querySelector('dialog')
const video = document.querySelector('video')
if (video && (!player || player.showModal)) {
  document.querySelectorAll('[data-play]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (player) player.showModal()
      else video.scrollIntoView({block: 'center'})
      video.currentTime = Number(link.dataset.play)
      video.play().catch(() => { /* Native controls remain available. */ })
    })
  })
  if (player) player.addEventListener('close', () => video.pause())
}
