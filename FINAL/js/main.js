// work pop-up
const popup = document.querySelector('#popup')

if (popup) {
  // pop up opens
  document.querySelectorAll('.tile').forEach((tile) => {
    tile.setAttribute('data-bs-toggle', 'modal')
    tile.setAttribute('data-bs-target', '#popup')
  })

  popup.addEventListener('show.bs.modal', (event) => {
    const tile = event.relatedTarget
    const img = tile.querySelector('img')
    // description
    const desc = tile.dataset.desc || tile.querySelector('p').textContent

    popup.querySelector('.modal-title').textContent =
      tile.querySelector('h2').textContent
    popup.querySelector('.modal-body img').src = img.src
    popup.querySelector('.modal-body img').alt = img.alt
    popup.querySelector('.modal-body p').textContent = desc
  })
}

// works filter
if ($('#Container').length) {
  $(function () {
    $('#Container').mixItUp({
      load: {
        filter: 'all',
      },
      animation: {
        effects: 'fade scale',
        duration: 500,
        easing: 'ease',
      },
      layout: {
        display: 'block',
      },
    })
  })
}
