# Learn JavaScript

An English-language website: Reading JavaScript code. Each chapter provides a concise explanation, small runnable examples together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-javascript/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-javascript/
npm run build           # output in dist/
npm run preview
npm run lint            # checks the lessons (structure, length, register, links)
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later and Bash.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Values and Types, Functions and Scope, Conditions and Loops |
| `data/` | Arrays and Iteration, Objects and JSON, Destructuring and Spread, Dates and Formatting with Intl |
| `async/` | Promises and async/await, The Event Loop |
| `modules/` | ESM Modules, npm and package.json |
| `errors/` | Errors and try/catch, Common JavaScript Pitfalls, Custom Errors and Useful Messages |
| `reading/` | Reading AI-Written Code, Reviewing a Diff from an Agent |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-javascript`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://ko-learn.github.io/learn-javascript/`.
