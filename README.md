# artifextech.sh

The landing page for Artifex Technologies, served by GitHub Pages. Plain HTML and CSS: no framework, no scripts, no cookies.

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
