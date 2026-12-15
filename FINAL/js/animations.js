// load animation
const tl = gsap.timeline()

tl.from('.hero', { opacity: 0, duration: 0.5, ease: 'power2.out' })
  .from('nav a', {
    opacity: 0,
    y: -20,
    duration: 0.3,
    ease: 'power2.out',
    stagger: 0.06,
  })
  .from('.title', { opacity: 0, y: 30, duration: 0.4, ease: 'power2.out' })
  .from('.statement', { opacity: 0, y: 30, duration: 0.4, ease: 'power2.out' })

// scroll reveals
// 
// What I did not animate: only the home page sections fade up on scroll. the nav, works gallery,
// about page and marquee do not because they already animate or would be
// frustrating for the user trying to read/view my works

gsap.registerPlugin(ScrollTrigger)

gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.from(el, {
    opacity: 0,
    y: 40,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  })
})

// home link scrolls to top
document
  .querySelector('nav a[href="index.html"]')
  .addEventListener('click', goToTop)
