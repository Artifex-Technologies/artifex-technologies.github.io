# artifextech.sh

The landing page for Artifex Technologies, served by GitHub Pages. Plain HTML and CSS: no framework, no cookies, and one small script of our own, `viewer.js`, on the project pages. It lets the arrow keys move the screenshot viewer, makes the arrows and thumbnails scroll the viewer without jumping the page, and marks the thumbnail in view; without it the arrows and thumbnails are plain links and still work. It stores nothing and loads nothing from other sites.

The page `/upcoming/` has a style and a script of its own beside it (`upcoming/upcoming.css`, `upcoming/upcoming.js`). The script runs the desktop mock-up and the living wallpaper, and swaps the large picture; without it the pictures, names and notes are all there and only those two are missing. The living wallpaper is one file, `upcoming/img/hilltown.day` (one drawing in twelve lights), and `upcoming/zones.json` names a city for each time zone, for the times of sunrise and sunset. It stores nothing and loads nothing from other sites either.

## Adding a project or a screenshot

Each project has its own page at `/projects/<slug>/`, made by `tools/build.py` from `tools/projects.toml`. The pages and their
images are committed as built; GitHub Pages serves them as they are.

1. Check out the project's repository (and any other repository a screenshot comes from) side by side in one folder.
2. Add a `[[project]]` entry to `tools/projects.toml` (the comment at its top lists the fields), or a line to a section's
   `shots`. A screenshot's caption says plainly what the picture shows. Its `name` must match the card's title on the landing
   page.
3. Run `python3 tools/build.py --src FOLDER`. It writes the page, converts the new pictures to WebP (at most 1920 wide, and a
   320-wide thumbnail) with cwebp, magick, vips or ffmpeg, whichever is installed, and points the project's card at its page.
   Pictures already in `projects/<slug>/img/` are not converted again (`--force` does), and a picture no longer listed is
   removed.

Only the projects in the data file are built, so a new entry changes nothing else.

The Applications page comes from `tools/apps.toml`. An app in Agora without a page of its own (a game, a plugin for the top bar) gets
a card there that isn't a link, with its icon or a picture of the app itself from `applications/img/`; `applications/applications.css`
is the style of those cards.

A page written by hand (About, Contact) is `tools/pages/<slug>.html`: its title on the first line, its description
for search engines (not shown on the page) on the second, then the body's HTML. The build gives it the landing
page's header and footer at `/<slug>/`.

The footer is written by the build too: its columns come from `tools/projects.toml`, so a new project shows up there by itself,
and its icons from the tiles on the Contact page.

The brand marks on the Contact and About tiles are inline SVG, one colour (the text's), each linking to that
profile: GitHub, X, Mastodon and Facebook from Simple Icons (CC0), LinkedIn from Font Awesome Free (CC BY 4.0,
credited in the markup), and the Sponsor heart drawn for this site.

Each build also writes `sitemap.xml` (the landing page, every project page and the applications page, each with the day
it last changed), which `robots.txt` points to. Its address is given once in Google Search Console. Commit it with the pages.
