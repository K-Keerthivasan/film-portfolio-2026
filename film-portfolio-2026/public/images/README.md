# Images

Files here are served from `/images/<name>`.

## `about-portrait.jpg` — the About page portrait

Cropped to **4:5** (currently 765x956) so it fills the frame exactly with no
further cropping. Derived from `Portrait.png` by stripping the baked-in dark
edge bars (left 24px, right 28px, bottom 20px) and framing the face around 45%
down the frame.

To swap in a new photo, export it at 4:5 and overwrite this file. `next/image`
handles the resizing and WebP/AVIF conversion, so a ~1000-1200px wide source is
plenty. If the file is missing, the About page shows a "portrait pending"
placeholder instead of a broken image.

`Portrait.png` is the untouched original, kept as the master. It is not
referenced by the site — safe to delete if you have it backed up elsewhere
(it is 1.7MB and would otherwise ship with the deploy).

## Gear Rack

`gear-alpha7.png`, `gear-fx3.png`, `gear-dji-mic.png` — hover previews for the
Gear Rack on the About page. Not added yet.
