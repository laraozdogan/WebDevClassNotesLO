// back to top button
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

const topButton = document.querySelector('.to-top')

ScrollTrigger.create({
  start: 400,
  end: 100000,
  onToggle: (self) => {
    topButton.classList.toggle('is-visible', self.isActive)
  },
})

// smooth scroll to top

const goToTop = (event) => {
  event.preventDefault()
  gsap.to(window, {
    duration: 0.4,
    scrollTo: {
      y: '#top',
      offsetY: document.querySelector('header').offsetHeight,
    },
    ease: 'power2.out',
  })
}

topButton.addEventListener('click', goToTop)

