import type { Preview } from '@storybook/angular-vite';
import '../node_modules/ng-zorro-antd/style/index.min.css';
import '../node_modules/ng-zorro-antd/button/style/index.min.css';
import '../src/styles.scss';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Orbit color theme',
      toolbar: { title: 'Theme', icon: 'circlehollow', items: ['light', 'dark', 'system'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, context) => {
      document.documentElement.dataset['theme'] = context.globals['theme'] ?? 'light';
      return story();
    },
  ],
  parameters: { layout: 'padded', controls: { expanded: true }, a11y: { test: 'error' } },
};
export default preview;
