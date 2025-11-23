# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Adding Redux (optional)

This project can use Redux Toolkit to manage the book list globally. A minimal setup has been added under `src/store/` with a `booksSlice` and `store`.

Install the packages:

```bash
npm install @reduxjs/toolkit react-redux
```

Files added/edited:
- `src/store/booksSlice.js` - slice with `addBook` and `removeBook` reducers
- `src/store/store.js` - configured Redux store
- `src/main.jsx` - app wrapped with `<Provider store={store}>`
- `src/components/Addbooks.jsx` - dispatches `addBook` on submit
- `src/components/BrowseBooks.jsx` - reads books from the Redux store

Usage notes: After installing, run the dev server with `npm run dev`. Adding a book via the Add Books form will update the global store and reflect in the Browse Books view.
