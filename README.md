# little-lemon-repo

Little Lemon SPA website Meta Front-end capstone project

![figma-mockup](./little-lemon-app/src/assets/mock/Little%20Lemon%20Mockup.png)

[Figma prototype preview](https://www.figma.com/proto/JXGuTtbLSiUPafRybIWoYU/Little-Lemon-Restaurant-Wireframes?node-id=30-67&t=Pz3RgUYHUjVaoqkn-1)

## Folder structure

```markdown
little-lemon/
├── public/
│   └── index.html        ← loads the Google Fonts used in the design
├── src/
│   ├── components/
│   │   ├── Header.jsx / Header.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── Specials.jsx / Specials.css
│   │   ├── Testimonials.jsx / Testimonials.css
│   │   ├── About.jsx / About.css
│   │   └── Footer.jsx / Footer.css
│   ├── App.jsx            ← puts all the sections together in order
│   ├── index.css          ← global reset + shared .btn styles
│   └── index.js           ← entry point, renders <App /> into the page
└── package.json
```

## How it works

- `index.js` is the starting point. It renders `<App />` into the
  `<div id="root">` in `public/index.html`.
- `App.jsx` just imports and lists each section component in order:
  `Header`, `Hero`, `Specials`, `Testimonials`, `About`, `Footer`.
- Each component is a plain function that returns JSX — no props, no
  state, nothing fancy. All the text is hardcoded directly inside the
  component so it's easy to read top-to-bottom and see exactly what
  will show up on the page.
- Every component imports its own CSS file (e.g. `Hero.jsx` imports
  `Hero.css`). That CSS is scoped by naming convention only (plain
  CSS, not CSS Modules), so class names like `.hero-inner` are unique
  to that section — just keep class names specific to avoid clashes
  if you add more components later.
- `index.css` holds the CSS reset (removing default margins, etc.) and
  the `.btn` / `.btn-primary` button styles, since the yellow button
  is reused in the Header, Specials, and Footer sections.

## Running it

```bash
npm install
npm start
```

This uses Create React App (`react-scripts`), so `npm start` opens the
site at `http://localhost:3000`.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
