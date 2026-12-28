# Jubayer Hossain's website

[jubayerhere.github.io](https://jubayerhere.github.io/) is built with Next.js and Tailwind CSS.

## Publishing to GitHub Pages

Edit the files in this repository and push to `main`. GitHub Actions builds a static copy in `out/` and publishes it automatically. The [deployment history](https://github.com/JubayerHere/jubayerhere.github.io/actions/workflows/pages.yml) shows whether each update succeeded.

Keep the repository public on GitHub Free. Keep the Pages source set to GitHub Actions under Settings → Pages.

## Running locally

Use Node.js 24 and the committed lockfile.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # check everything before deploying
```

## Changing the words

Almost every word on the site is in `src/data/site.js`. Each section is labelled there.
Inside any text you can write:

| You write | You get |
| --- | --- |
| `**bold**` | bold |
| `*italic*` | italic |
| `[[a small aside]]` | a handwritten note |
| `{{BRAC University}}` | a link, looked up in `LINKS` at the top of the file |
| `{{my label\|https://example.com}}` | a link to any address |
| `{{my thesis\|#access-control}}` | a link to a project on this site |

- `WORKING_ON` is the list under "What I’m working on". Swap the lines as your work changes.
- To add news, copy an item in `NEWS`. `month` can be left out.
- A paper with a `status` in `PUBLICATIONS` is listed under "Under review". Delete its `status` once it is published.
- When you change something, update `lastUpdated` near the top.

The sentences inside each room sketch are in that sketch's file in `src/app/components/room/`.

## Changing the themes

`THEMES` in `src/data/site.js` lists the choices behind the little window, with their names and
handwritten notes. The first one is what new visitors see.

- **Colors:** each theme is five colors at the top of `src/app/globals.css`, plus the light in the
  room sketches a little further down.
- **Drawings:** the ones in the menu are in `src/app/components/theme/ThemeDrawings.jsx`, and what the
  window shows is in `WindowScene.jsx` next to it.

A visitor's choice is saved in their browser under `palette`.

## Changing pictures and files

- **Round photo:** replace the two files in `public/photos/` with square ones. Their
  descriptions are in `PHOTO` in `src/data/site.js`.
- **A project picture:** put the file in `public/research/`. In `PROJECTS`, delete the project's
  `sketch` line and add an `image` like the one under `access-control`.
- **CV:** replace `public/Jubayer_Hossain_CV.pdf`. Keep private contact details out of it. If you
  remove the file, set `CV_PDF` in `src/data/site.js` to `null`.
- **Link preview:** `src/app/opengraph-image.jpg` is the picture shown when the site is shared.
  Put your site's address in `address` at the top of `SITE` in `src/data/site.js` so that other sites can
  find the picture. On Vercel it can stay empty.

## Adding a postcard

1. Put the photo in `public/postcards/`, about 1440 pixels wide, and a copy 480 pixels wide in
   `public/postcards/thumbs/`. Photos straight from a phone can carry the exact place they were
   taken, so remove the location first.
2. In `src/data/postcards.json`, find the place and copy the entry next to where the photo should go.
   `width` and `height` are the size of the large photo. `position` picks which part the square
   preview shows. `tone` names a light color correction from the end of `src/app/postcards.css`.
   Both can be left out.
3. For a new trip, add a group with `place`, `year` and `photos` at the top of the list, because the
   newest trip comes first. Bangladesh stays last. It has a `label` in place of a `year`. `note` is
   the handwriting below the photos, and is optional.

The order in the file is the order on the page and in the large view. The numbers in the file names
play no part in it. A place with 12 photos or more is shown in two rows, with the first half on top.

## Links to each part

`/#research`, `/#publications`, `/#cv` and `/#postcards` open those pages. A project’s `id` from `PROJECTS` opens
Research at that project, for example `/#access-control`.
