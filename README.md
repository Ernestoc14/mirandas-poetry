# Fuera de contexto.

A personal writing blog: poems, music, film and ideas. Built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Publish a new post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL.

```md
---
title: Lo que no dije
description: Un poema breve.          # optional, shown on cards
date: 2026-12-14
section: escritos                     # escritos | musica | cinemateca | referencias
tags: [Poesía]
format: poema                         # poema keeps every line break; default is prosa
cover: /images/mi-foto.jpg            # optional, file goes in public/images/
coverAlt: Descripción de la imagen
imageHint: Cuaderno / escritura       # placeholder text until there is a cover
draft: false
---

Guardé las palabras
en el bolsillo del abrigo,

y el invierno
se las llevó puestas.
```

A blank line starts a new stanza. Every single line break is kept as written.

## Structure

| Path | What |
|---|---|
| `src/styles/global.css` | Design tokens: palette, type scale, spacing (light and dark) |
| `src/lib/site.ts` | Site name, tagline, sections and navigation |
| `src/content.config.ts` | Post frontmatter schema |
| `src/pages/` | Home, sections (`/escritos/` …), post pages, about, 404 |
| `src/components/` | Header (responsive menu), Footer, PostCard, Figure (image or placeholder) |

The posts in `src/content/posts/` are samples: replace them with real ones.
