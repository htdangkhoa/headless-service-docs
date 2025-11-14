---
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Playwright

## Install Playwright

<Tabs groupId="languages" className="tabs__languages">
  <TabItem value="nodejs" label="Node.js">
    ```bash npm2yarn
    npm install playwright-core
    ```
  </TabItem>

  <TabItem value="python" label="Python">
    <Tabs groupId="uv2pip">
      <TabItem value="uv" label="uv">
        ```bash
        uv add playwright
        ```
      </TabItem>
      <TabItem value="pip" label="pip">
        ```bash
        pip install playwright
        ```
      </TabItem>
    </Tabs>
  </TabItem>
</Tabs>

## Usage

<Tabs groupId="languages" className="tabs__languages">
  <TabItem value="nodejs" label="Node.js">
    ```typescript
    import { chromium } from 'playwright';
    
    const TOKEN = '<token>';
    const browserWSEndpoint = '{{wsUrl}}/?token=${TOKEN}';

    async function main() {
      const browser = await chromium.connectOverCDP(browserWSEndpoint);

      const context = await browser.newContext();

      const page = await context.newPage();

      await page.goto("https://news.ycombinator.com/");

      await page.close();

      await browser.close();
    }

    main().catch(console.error);
    ```
  </TabItem>

  <TabItem value="python" label="Python">
    ```python
    from playwright.sync_api import sync_playwright, Playwright

    TOKEN = '<token>'
    browser_ws_endpoint = '{{wsUrl}}/?token=${TOKEN}'

    def run(playwright: Playwright):
      chromium = playwright.chromium

      browser = chromium.connect_over_cdp(browser_ws_endpoint)

      context = browser.new_context()

      page = context.new_page()

      page.goto("https://news.ycombinator.com/")

      page.close()

      browser.close()

    with sync_playwright() as playwright:
      run(playwright)
    ```
  </TabItem>
</Tabs>