# sonudileep.github.io

Source of my personal website, https://sonudileep.github.io. It is a React app
built on the Paper Kit React template by Creative Tim (MIT license, see
`LICENSE.md`).

## How to update the website

This repository has two branches.

- `main` holds the source code. Edit the site here.
- `gh-pages` holds the built site that visitors see at https://sonudileep.github.io.
  Do not edit it by hand. The deploy command below rewrites it from `main`.

### Where things are

| To change | Edit this file |
|---|---|
| Home page text and the News list | `src/components/Home/Home.js` |
| Publications (papers, links, figures) | `src/components/Publications/Publications.js` |
| Look of the Publications page | `src/components/Publications/Publications.css` |
| Projects | `src/components/Projects/Projects.js` |
| Readings | `src/components/Readings/Readings.js` |
| What Else? | `src/components/Justme/Justme.js` |
| Menu bar and social links | `src/components/Navbars/IndexNavbar.js` |
| Page addresses (routes) | `src/index.js` |
| Images | `src/assets/images/` |

The CV page (`src/components/CV/CV.js`) is kept in the source but is not on the
site. `src/index.js` says how to turn it back on.

### One-time setup on a new machine

Node.js and npm are needed.

```bash
git clone https://github.com/SonuDileep/SonuDileep.github.io.git
cd SonuDileep.github.io
npm ci
```

### Change the site

```bash
npm start            # preview at http://localhost:3000, reloads when a file is saved
```

When it looks right, save the source and publish it:

```bash
git add -A
git commit -m "Describe the change"
git push origin main
npm run deploy       # builds the site and pushes it to gh-pages
```

The live site updates a minute or two after `npm run deploy` finishes.

### Add a paper

Open `src/components/Publications/Publications.js`. Copy one block in the
`published` list, put the copy at the top, and change the text. Put the figure
in `src/assets/images/` and import it at the top of the file next to the others.

### Add a page

1. Copy `src/components/Readings/Readings.js` to a new folder under
   `src/components/` and change its content.
2. Copy `src/views/Readings.js` to a new file in `src/views/` and point it at
   the new component.
3. Add a `<Route>` line for it in `src/index.js`.
4. Add a menu link for it in `src/components/Navbars/IndexNavbar.js`.
