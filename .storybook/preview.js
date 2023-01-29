import { draculaTheme } from '../src/Chakra/draculaTheme';

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  // chakra: {
  //   theme: draculaTheme,
  // },
};
