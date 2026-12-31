import type { A11yParameters } from '@storybook/addon-a11y';

export const A11Y_PARAMETERS: A11yParameters = {
  test: 'error',
  /*
   * In `options.rules`, not in `config.rules`: Storybook merges objects per
   * story but replaces arrays, so a story's own array would drop every rule
   * below. `region` is off because a story has no landmarks. `target-size` is
   * off in axe by default.
   */
  options: {
    rules: {
      region: { enabled: false },
      'target-size': { enabled: true },
    },
  },
};
