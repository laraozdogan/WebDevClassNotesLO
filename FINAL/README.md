# OZDOG designs! - final project - by Lara Ozdogan
----------------------------------------------------------------------------------------------------

## LIVE SITE

[https://laraozdogan.github.io/WebDevClassNotesLO/FINAL/](https://laraozdogan.github.io/WebDevClassNotesLO/FINAL/)

----------------------------------------------------------------------------------------------------

## DOCUMENTATION

[process](#process) | [code](#one-piece-of-code) | [issues](#issues-i-ran-into) | [what I learned](#what-i-learned) | [next steps](#next-steps)

----------------------------------------------------------------------------------------------------

## PROCESS

The site has three pages: HOME (hero, intro, a moving panel of favorite works), ABOUT (bio, photo, contact form), and WORKS (a gallery of all my art with a filter).

*What I added since the midterm, thoughts behind it, order of events:*

- **Bootstrap, restyled:** Firstly, I added a sticky nav, the grid for the gallery (compared to the original bento) with Bootstrap, and a pop up box for each work. I restyled and customized it so colors and fonts would match my aesthetic. I chose the sticky nav because I wanted my site to be as easy and quick to navigate as possible no matter how far down you are on the site. I love convenience. I switched from the bento to the squares because it was easier to add and take works from, and also (I feel) encourages the user to click to see and learn more via the popup boxes I also added.

- **Pop-ups for artwork:** When you click any tile, a pop-up modal opens with the image and a further description, dimming the background behind it. I added this second because I wanted to share more about my works and show them at a bigger size.

- **Works filter:** Next, I added MixItUp (jQuery) filters such as digital, traditional, app, branding, magazine, poster, portrait and 3D. My midterm version had just two separate digital and traditional pages in a dropdown menu, so I decided to merge them into one works page with a filter to allow more variety/streamlined searching. I also just find this system more pleasing and fun.

- **GSAP load timeline:** Next, I made the hero, nav, title and tagline appear in sequence on the home page. This makes the page feel more dynamic and engaging in a subtle way.

- **ScrollTrigger reveal and back to top button:** The favorites panel fades up on scroll, and a back to top button appears and smooth scrolls (ScrollToPlugin). I also found the fade made the page feel more dynamic, and the back to top button made it more convenient, especially on the works page where the site can get long.

- **Random footer tagline:** Next, a different line under my name each time a page loads. I decided to add this because I think it's a cute and fun way to further personalize my site and add a fun easter egg.

- **Reduced motion:** The GSAP animations are skipped for people who ask their system for less motion.

- **Carousel + works link:** Next, I made the home page carousel images square and a little faster so they match the square tiles on the works page. I also added a line under that says "visit the *works* page to see more!" and *works* linking to the gallery. I added it because the carousel only shows a limited view of some of my favorites, and I wanted it to be really easy for the user to get to the full gallery.

- **Hand-drawn sparkles:** Lastly, I spread my hand-drawn pixel sparkles near the edges of every page to further personalize my site and to match my hero image. I did this by placing `<img>` tags with `position: absolute` behind everything with `z-index` (so that they don't cover text or block the user). I also made them smaller on phones.

----------------------------------------------------------------------------------------------------

## ONE PIECE OF CODE:

The piece of code I chose was the code that filled the pop up modal with whichever work was clicked, in `js/main.js`:

```js
popup.addEventListener('show.bs.modal', (event) => {
  const tile = event.relatedTarget
  const img = tile.querySelector('img')
  const desc = tile.dataset.desc || tile.querySelector('p').textContent

  popup.querySelector('.modal-title').textContent =
    tile.querySelector('h2').textContent
  popup.querySelector('.modal-body img').src = img.src
  popup.querySelector('.modal-body img').alt = img.alt
  popup.querySelector('.modal-body p').textContent = desc
})
```

There is only one modal on the page, and it starts empty like a photo frame with space for the unique info. Bootstrap then announces `show.bs.modal` right before the popup opens, and `event.relatedTarget` is which artwork tile that was clicked. The code then copies that work's title, image and text into the empty frame. I also added a system that if a tile has a longer description (`data-desc`) then it uses that instead of the shorter hover text (I put this because some of my pieces/works have longer descriptions and some don't.) This way, if I add a new work it only needs a new tile and desc, and I didn't have to write 16+ separate modals.

----------------------------------------------------------------------------------------------------

## ISSUES I RAN INTO:

- Originally, my midterm gallery was a hand-arranged bento layout. When I first added the filter, if I hid an artwork it left holes/gaps in its row. To fix this, I rebuilt it as a Bootstrap grid with square tiles instead.
- Bootstrap's `.row` class broke my gallery class because it had the same name. I had to rename mine (but then I later replaced the rows with Bootstrap's grid.)
- I found that MixItUp needs `.mix { display: none; }` in the CSS file or the category filter doesn't hide any of the works.
- I discovered that the category called `3d` doesn't work as a class selector because its name starts with a number, so I renamed it to `three-d` instead.
- I found my back to top button seemed to have a delayed reaction because `power2.inOut` starts slowly after clicking. To solve this, I switched it to `power2.out` which was faster.
- My sparkles were invisible at first because they sat behind the page's tiled grid texture background. I fixed it by giving the `body` a `z-index: 0` so the sparkles which were at `z-index: -1` would sit between the texture and the content.

----------------------------------------------------------------------------------------------------

## WHAT I LEARNED:
- I learned how Bootstrap's grids, modals and `data-bs-` attributes work, and how to override its styles with my own to show my aesthetic/design.
- I learned how to find a Bootstrap feature in its docs (the modal event for the pop ups) and use it.
- I learned jQuery and how to use the MixItUp plugin and why the script order matters in my code.
- I learned how to utilize GSAP timelines instead of just `delay` numbers, `stagger`, easing, and ScrollTrigger and ScrollToPlugin.
- Last, I learned to use restraint and I only animated the home page to prioritize ease of use in the other pages.

----------------------------------------------------------------------------------------------------

## NEXT STEPS:
- I want to write longer descriptions for the rest of my works in the pop-ups in my downtime to give users more context about my works.
- I want to add potential keyboard support so that artwork tiles can also open by clicking the enter key.
- I could replace MixItUp 2 and jQuery with a current library.

----------------------------------------------------------------------------------------------------

**Thank you for a great semester!**