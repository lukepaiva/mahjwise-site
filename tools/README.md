# Building the puzzle and guide pages

`daily/`, `embed/`, `teachers/`, `learn/`, `play/`, `sitemap.xml` and `robots.txt` are generated.
Edit the files in `tools/`, then run this with a checkout of the app repository:

    node tools/build.cjs ../mahjwise
    node tools/test.cjs ../mahjwise

It needs Node and Playwright. The Beginner questions, tiles and Jade come straight from the app, so
run it again whenever `game/course.js`, `game/daily.js` or `game/art.js` changes. Only the free Beginner
questions are published. `index.html` (support) and `privacy.html` are edited by hand.
