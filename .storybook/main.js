module.exports = {
  stories: [
    '../stories/*.stories.mdx',
    '../stories/**/*.stories.mdx',
    '../stories/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
    '@storybook/addon-storysource',
    // '@chakra-ui/storybook-addon', // borke with latest version of chakra
    '@a110/storybook-expand-all',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  refs: {
    '@chakra-ui/react': {
      disable: true,
    },
  },
  features: {
    buildStoriesJson: true,
    previewMdx2: true,
    emotionAlias: false,
    interactionsDebugger: true,
  },
  docs: {
    autodocs: true,
  },
};
