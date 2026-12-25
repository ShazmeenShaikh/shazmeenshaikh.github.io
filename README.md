# Shazmeen Shaikh: personal website

Live at https://shazmeenshaikh.github.io/

A plain HTML, CSS and JavaScript site. There is nothing to install or build.

## See it

Open `index.html` in a browser.

## Two copies

Edits are made in `shazmeen-website`, which is private. The finished version is copied to `shazmeenshaikh.github.io`, and that is what visitors see.

## Where things are

| Path | What it holds |
| --- | --- |
| `index.html` | Every page: home, about, experience, learn, quizzes, tools, blog, poems, travel, book, connect |
| `assets/css/style.css` | Colours, type and layout. The colours are at the top |
| `assets/js/content.js` | Site address, blog posts, guides, poems and travel photos |
| `assets/js/app.js` | Menus, quizzes, tools and contact links |
| `assets/js/background.js` | The moving contour lines and glass |
| `assets/js/bubbles.js` | The pink glass bubbles on the poems page |
| `assets/js/stars.js` | The dusk sky behind the side quests |
| `assets/js/book.js` | The book you can turn around, and the words on its back cover |
| `assets/js/blueprint.js` | The book quiz, Whose life are you building?: questions, results and scoring |
| `assets/js/house.js` | The house drawing, in twelve steps |
| `assets/css/quiz.css` | The quiz page's own blue and yellow look |
| `quiz/index.html` | Lets `/quiz` open the quiz |
| `assets/img/` | Photos and the book cover |
| `docs/photo-credits.md` | Where the stock photos came from |

## Common edits

- **Add a blog post:** copy a block in `POSTS` in `content.js`.
- **Put a guide on sale:** add `url:'...'` to it in `GUIDES` in `content.js`.
- **Add poems or travel photos:** fill in `POEMS` or `PHOTOS` at the end of `content.js`. They appear on the site by themselves.
- **Move to a new address:** change `url` in `SITE` at the top of `content.js`, and the address in the first lines of `index.html`.
- **Change the book waitlist link:** edit `waitlist` in the same place.
- **Change contact links:** edit `WAYS` near the top of `app.js`.

## Still to connect

- [ ] Booking calendar (for now, asking for a time opens an email)
- [ ] Email sign-ups (for now, every form opens an email)
- [ ] The four PDF guides
- [ ] Resume
