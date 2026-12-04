School project

install the right components: write "npm install" in console terminal

How to use SASS: make sure to write "npm run watch" to update css file while working in sass file

Using naming system BEM


## Bundling with Vite

This project uses [Vite](https://vite.dev/) to bundle JavaScript and compile SCSS to CSS.

### Setup and usage

1. Install dependencies: npm install
2. Start the development server (http://localhost:3000): npm run dev
3. Build the production bundle (output in the `dist/` folder): npm run build
4. Preview the built website (http://localhost:3000): npm run preview


### Notes

- Run `npm run build` before `npm run preview`, because preview serves the `dist/` folder.
- Styles are written in SCSS (`src/styles/main.scss`) and compiled by Vite. There is no need to run Sass separately, and `output.css` is no longer used.
- Images are stored in `public/images/` and referenced as `/images/...`.