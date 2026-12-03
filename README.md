# komponents

Shared React and TypeScript UI component library built on Chakra UI, Framer Motion, and React Three Fiber, documented with Storybook.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=flat-square&logo=storybook&logoColor=white)
[![License](https://img.shields.io/badge/license-GPL--3.0-blue?style=flat-square)](https://github.com/jukefr/komponents/blob/main/LICENSE)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/cmoswipe)

## Contents

Components live under [`src/Chakra/`](./src/Chakra):

- `ColorModeToggle.tsx` light/dark mode switch
- `Header.tsx` navigation header component
- `draculaTheme.ts` Chakra UI Dracula theme extension

## Development

Requires Node.js and npm.

```bash
git clone https://github.com/jukefr/komponents.git
cd komponents
npm install
npm run storybook
```

Storybook opens on `http://localhost:6006`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run storybook` | Run Storybook dev server on port 6006 |
| `npm run build` | Compile CommonJS (`dist/cjs`) and ESM (`dist/esm`) bundles |
| `npm run build-storybook` | Build static Storybook site |
| `npm test` | Build library and Storybook, then run Storybook test runner |

## License

GPL-3.0-or-later. See [LICENSE](./LICENSE).
