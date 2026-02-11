# React Internationalization Example

This project demonstrates internationalization (i18n) in a React app using **i18next** and **react-i18next**. It is built with Vite and TypeScript.

## Features

- Language switching (English, French, Spanish)
- Translations stored in JSON files
- Simple component structure

## Project Structure

- `src/components/`
  - `Header.tsx`: Language switcher and header message
  - `Home.tsx`: Home page content
- `src/translations/`
  - `en/global.json`, `fr/global.json`, `es/global.json`: Translation files
- `src/main.tsx`: i18next setup and React entry point

## Usage

1. **Install dependencies:**
   ```
   yarn install
   ```
2. **Run the app:**
   ```
   yarn dev
   ```
3. **Switch languages:** Use the buttons in the header.

## Customization

- Add new languages by creating a folder in `src/translations/` and updating `main.tsx`.
- Edit translation keys in the JSON files.

## Dependencies

- `react`, `react-dom`
- `i18next`, `react-i18next`
- `vite`, `typescript`
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

For questions or suggestions, feel free to reach out!

---

<div align="center">

**Built with ❤️ for learning and education**

Made with React.js, Typescript, i18next and Vite.

</div>