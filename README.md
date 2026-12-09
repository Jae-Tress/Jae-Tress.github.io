# jaetress.com

GitHub Pages builds this site with Jekyll on every commit to `main`. Check the Actions tab if a change doesn't show up.

## Add a blog post or project

1. Copy `_templates/new-post.md` (or `new-post.html`) into `_posts/`.
2. Rename it `YYYY-MM-DD-short-name.md`. The date sets the order, newest first. The short name sets the address: `jaetress.com/blog/short-name/`.
3. Fill in the front matter at the top and write the post below it.
4. Commit. It appears on the homepage and on `/blog/` within a minute or two.

- `tags: [project]` also lists it on `/projects/` and in the homepage Projects section. Leave it out for a plain blog post.
- Posts dated in the future are not published until that date.
- Put images in `assets/posts/short-name/` and link them as `/assets/posts/short-name/photo.jpg`.
- `{{` and `{%` in a post are read as Jekyll code. Wrap a post that needs them in `{% raw %}` ... `{% endraw %}`.

## Layout of the repo

- `index.html` homepage. Projects and Blog sections fill in automatically, latest 3 each.
- `blog/`, `projects/` full lists.
- `_posts/` posts. `_templates/` starting files, not published.
- `_layouts/default.html` top bar and footer for every page. `_layouts/post.html` the post page.
- `_includes/card.html` one card. `assets/site.css` main styles, `assets/posts.css` post and list styles.
- `404.html`, `work/` plain pages, not part of the blog.
