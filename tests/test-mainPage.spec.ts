import { test, expect } from '@playwright/test';

const elements: [name: string, (page: any) => any, text: string][] = [
  [
    'Playwright logo',
    (page) => page.getByRole('link', { name: 'Playwright logo Playwright' }),
    'Playwright',
  ],
  ['Docs', (page) => page.getByRole('link', { name: 'Docs' }), 'Docs'],
  ['MCP', (page) => page.getByRole('link', { name: 'MCP', exact: true }), 'MCP'],
  ['CLI', (page) => page.getByRole('link', { name: 'CLI', exact: true }), 'CLI'],
  ['API', (page) => page.getByRole('link', { name: 'API' }), 'API'],
  ['GitHub', (page) => page.getByRole('link', { name: 'GitHub repository' }), ''],
  ['Discord', (page) => page.getByRole('link', { name: 'Discord server' }), ''],
  [
    'Theme switcher',
    (page) => page.getByRole('button', { name: 'Switch between dark and light' }),
    '',
  ],
  ['Node.js', (page) => page.getByRole('button', { name: 'Node.js' }), 'Node.js'],
  ['Search', (page) => page.getByRole('button', { name: 'Search (Ctrl+K)' }), 'Search'],
];

const textElements: [string, (page: any) => any, string][] = [
  [
    'Playwright logo',
    (page) => page.getByRole('link', { name: 'Playwright logo Playwright' }),
    'Playwright',
  ],
  ['Docs', (page) => page.getByRole('link', { name: 'Docs' }), 'Docs'],
  ['MCP', (page) => page.getByRole('link', { name: 'MCP', exact: true }), 'MCP'],
  ['CLI', (page) => page.getByRole('link', { name: 'CLI', exact: true }), 'CLI'],
  ['API', (page) => page.getByRole('link', { name: 'API' }), 'API'],
  ['Node.js', (page) => page.getByRole('button', { name: 'Node.js' }), 'Node.js'],
  ['Search', (page) => page.getByRole('button', { name: 'Search (Ctrl+K)' }), 'Search'],
];

const hrefElements: [string, (page: any) => any, string][] = [
  [
    'Playwright logo',
    (page) => page.getByRole('link', { name: 'Playwright logo Playwright' }),
    '/',
  ],
  ['Docs', (page) => page.getByRole('link', { name: 'Docs' }), '/docs/intro'],
  ['MCP', (page) => page.getByRole('link', { name: 'MCP', exact: true }), '/mcp/introduction'],
  [
    'CLI',
    (page) => page.getByRole('link', { name: 'CLI', exact: true }),
    '/agent-cli/introduction',
  ],
  ['API', (page) => page.getByRole('link', { name: 'API' }), '/docs/api/class-playwright'],
  ['Get started', (page) => page.getByRole('link', { name: 'Get started' }), '/docs/intro'],
  [
    'TypeScript',
    (page) => page.getByRole('link', { name: 'TypeScript' }),
    'https://playwright.dev/docs/intro',
  ],
  [
    'Python',
    (page) => page.getByRole('banner').getByRole('link', { name: 'Python' }),
    'https://playwright.dev/python/docs/intro',
  ],
  [
    '.NET',
    (page) => page.getByRole('banner').getByRole('link', { name: '.NET' }),
    'https://playwright.dev/dotnet/docs/intro',
  ],
  [
    'Java',
    (page) => page.getByRole('banner').getByRole('link', { name: 'Java' }),
    'https://playwright.dev/java/docs/intro',
  ],
];

//
// Тесты главной страницы
//
test.describe('Тесты главной страницы', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev/');
  });

  //
  // Проверка отображения элементов навигации хедера
  //
  test('Проверка отображения элементов навигации хедера', async ({ page }) => {
    for (const [name, locatorFn] of elements) {
      await test.step(`Проверка отображения «${name}»`, async () => {
        await expect.soft(locatorFn(page)).toBeVisible();
      });
    }
  });

  //
  // Проверка названия элементов навигации хедера
  //
  test('Проверка названия элементов навигации хедера', async ({ page }) => {
    for (const [name, locatorFn, text] of textElements) {
      await test.step(`Проверка названия «${name}»`, async () => {
        await expect.soft(locatorFn(page)).toContainText(text);
      });
    }
  });

  //
  // Проверка названия элементов навигации хедера 2
  //
  test('Проверка названия элементов навигации хедера 2', async ({ page }) => {
    for (const [name, locatorFn, text] of elements) {
      if (text) {
        await test.step(`Проверка названия «${name}»`, async () => {
          await expect.soft(locatorFn(page)).toContainText(text);
        });
      }
    }
  });

  //
  // Проверка атрибутов href навигации хедера
  //
  test('Проверка атрибутов href навигации хедера', async ({ page }) => {
    for (const [name, locatorFn, href] of hrefElements) {
      await test.step(`Проверка атрибута href ${href}`, async () => {
        await expect.soft(locatorFn(page)).toHaveAttribute('href', href);
      });
    }
  });

  //
  // Проверка изменения темы страницы
  //
  test('Проверка изменения темы страницы', async ({ page }) => {
    await page.getByRole('button', { name: 'Switch between dark and light' }).click();
    await expect.soft(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.getByLabel('Switch between dark and light').click();
    await expect.soft(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  //
  // Проверка текста заголовка страницы
  //
  test('Проверка текста заголовка страницы', async ({ page }) => {
    await expect
      .soft(page.getByRole('heading', { name: 'Playwright enables reliable' }))
      .toBeVisible();
    await expect
      .soft(page.getByRole('heading', { name: 'Playwright enables reliable' }))
      .toContainText(
        'Playwright enables reliable web automation for testing, scripting, and AI agents.',
      );
    await expect
      .soft(page.getByText('One API to drive Chromium,'))
      .toContainText(
        'One API to drive Chromium, Firefox, and WebKit — in your tests, your scripts, and your agent workflows. Available for TypeScript, Python, .NET, and Java.',
      );
  });

  //
  // Проверка кнопки Get Started
  //
  test('Проверка кнопки Get Started', async ({ page }) => {
    await expect.soft(page.getByRole('link', { name: 'Get started' })).toBeVisible();
    await expect.soft(page.getByRole('link', { name: 'Get started' })).toContainText('Get started');
    await expect
      .soft(page.getByRole('link', { name: 'Get started' }))
      .toHaveAttribute('href', '/docs/intro');
    await expect.soft(page.getByLabel('Star microsoft/playwright on')).toContainText('Star');
    await expect
      .soft(page.getByLabel('Star microsoft/playwright on'))
      .toHaveAttribute('href', 'https://github.com/microsoft/playwright');
  });
});
