# Alexander Parthimos · Portfolio

Static site for GitHub Pages. No build step.

```
index.html        Home: intro, scroll story (highlights), projects
about.html        About: bio, education, Baja work, art & photography
experience.html   Experience: timeline and skills
css/style.css     all styling (colours are the variables at the top)
js/main.js        renders everything from the data file
data/content.js   ALL the content: edit this to update the site
images/           your existing images folder (keep it as is)
```

## Adding things

Open `data/content.js` and copy an existing entry:

- **New project**: copy a block in `projects`, give it a unique `id`, set `cover` and `gallery` images. Set `featured: true` to pin it to the top. A new `category` automatically gets its own filter button.
- **New accomplishment**: add to `highlights`. Each one becomes a chapter of the home page scroll story; give it an `image` and the picture swaps to it as you scroll. Add `project: "<id>"` to link it to a project.
- **New job / role**: add to `experience` with `start: "YYYY-MM"` and `end: ""` while it's current. It is sorted automatically.
- **New photos / art**: add file names to a `gallery` collection, or add a new collection to get a new tab.
- **Résumé / Instagram**: fill in `resume` and `instagram` in `profile` and the buttons appear.

Every project has a shareable link: `yoursite/#project/steering`.

The nav (Home / About / Experience) and footer are generated in `js/main.js`, so a new page only needs the same `<header id="nav">` and `<footer id="footer">` placeholders.

If an image path is wrong, the site shows a striped placeholder with the file name instead of breaking, so typos are easy to spot. File names are case-sensitive on GitHub Pages.

## Preview locally

Just open `index.html` in a browser.
