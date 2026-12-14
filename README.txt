THE MOTO DIARIES
A birthday scrapbook for Muskan (Moto), from her brother.

Preview and deployment
  python3 build.py
  python3 -m http.server 8090 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8090/ in a browser. The build uses Python's standard
library and copies only the page, scripts, styling, typeface with license,
curated web images, music and birthday video. Deploy the contents of dist/
together. All paths are relative. No CDN, package install or server code
is required. Keep the original photographs private when sharing the site.

Experience
Open the box or use the button. Music starts when the surprise opens
unless muted first. It pauses during the film.
The page follows the device’s reduced motion setting.

Choose a star or use Next wish. Filter photos, open one, then swipe or use
the arrow keys. Escape closes the viewer.
Blow out each candle or use the button for all five, then replay the
fireworks, revisit the photos or relight the cake.

Source
  index.html       Page, gift illustration and first wish
  styles.css       Responsive layouts, comic styling and transitions
  app.js           Photo framing, remaining wishes, interactions and motion
  assets/web/      Curated web photos, responsive versions and cinema poster
  assets/type/     Fira Sans Condensed Ultra Italic and its SIL OFL license
  build.py         Standalone packaging script
