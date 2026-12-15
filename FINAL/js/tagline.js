// random taglines
const taglines = [
  'with joy in mind',
  'with whimsy in mind',
  'cute dog, good design',
  'always for funsies',
  'lara wuz here',
  'made with love',
]

const subtext = document.querySelector('footer .subtext')

subtext.textContent = taglines[Math.floor(Math.random() * taglines.length)]
