import axe, { RunOptions } from 'axe-core';

const JSDOM_AXE_OPTIONS: RunOptions = {
  runOnly: {
    type: 'tag',
    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
  },
  rules: {
    // jsdom does not implement layout/canvas rendering required by color-contrast
    'color-contrast': { enabled: false },
  },
};

export async function expectNoA11yViolations(
  container: Element,
  options: RunOptions = {},
): Promise<void> {
  const results = await axe.run(container, {
    ...JSDOM_AXE_OPTIONS,
    ...options,
    rules: {
      ...JSDOM_AXE_OPTIONS.rules,
      ...options.rules,
    },
  });

  const formatted = results.violations.map((violation) => {
    const targets = violation.nodes.map((node) => node.target.join(' ')).join(', ');
    return `[${violation.id}] ${violation.help} (${targets})`;
  });

  expect(formatted).toEqual([]);
}
