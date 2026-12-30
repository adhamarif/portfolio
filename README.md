# Adham Arif's portfolio

A static site built with [Next.js](https://nextjs.org/). The build writes plain files to `out/`, so any static host can serve it.

## Edit the content

- **Projects:** one Markdown file each in `content/`. The fields at the top fill the card and the page header; `order` sets the position on the home page.
- **Home page text and skills:** `app/page.js`
- **Contact links and page description:** `app/layout.js`
- **Colours and layout:** `app/globals.css`

## Run it

```bash
yarn install
yarn dev     # local preview at http://localhost:3000
yarn build   # writes the site to out/
```

`vercel.json` redirects the old `/posts/...` addresses to the new project pages.
