---
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Midscene.js

Midscene.js is a browser automation library that allows you to control your browser with natural language.

## Prerequisites

- Node.js `20.0` or higher

## Step-by-step setup

### Install @midscene/web

```bash npm2yarn
npm install @midscene/web dotenv
```

### Usage

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    <CodeBlock language="typescript">
      {dedent`
        import 'dotenv/config';
        import puppeteer from 'puppeteer-core';
        import { overrideAIConfig, PuppeteerAgent } from '@midscene/web/puppeteer';

        overrideAIConfig({
          OPENAI_API_KEY: process.env.OPENAI_API_KEY,
        });

        function sleep(ms: number) {
          return new Promise(resolve => setTimeout(resolve, ms));
        }

        async function main() {
          const browser = await puppeteer.connect({
            browserWSEndpoint: '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>'
          });

          const page = await browser.newPage();
          
          await page.goto('https://www.ebay.com');
          await sleep(5000);

          // 👀 init Midscene agent
          const agent = new PuppeteerAgent(page);

          // 👀 type keywords, perform a search
          await agent.aiAction('type "Headphones" in search box, hit Enter');
          await sleep(5000);

          // 👀 understand the page content, find the items
          const items = await agent.aiQuery(
            '{itemTitle: string, price: Number}[], find item in list and corresponding price'
          );
          console.log('headphones in stock', items);

          // 👀 assert by AI
          await agent.aiAssert('There is a category filter on the left');

          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>

  <TabItem value="playwright" label="Playwright">
    <CodeBlock language="typescript">
      {dedent`
        import 'dotenv/config';
        import { chromium } from 'playwright-core';
        import { overrideAIConfig, PlaywrightAgent } from '@midscene/web/playwright';

        overrideAIConfig({
          OPENAI_API_KEY: process.env.OPENAI_API_KEY,
        });

        function sleep(ms: number) {
          return new Promise(resolve => setTimeout(resolve, ms));
        }

        async function main() {
          const browser = await chromium.connectOverCDP(
            '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>'
          );

          const context = await browser.newContext();

          const page = await context.newPage();
          
          await page.goto('https://www.ebay.com');
          await sleep(5000);

          // 👀 init Midscene agent
          const agent = new PlaywrightAgent(page);

          // 👀 type keywords, perform a search
          await agent.aiAction('type "Headphones" in search box, hit Enter');
          await sleep(5000);

          // 👀 understand the page content, find the items
          const items = await agent.aiQuery(
            '{itemTitle: string, price: Number}[], find item in list and corresponding price'
          );
          console.log('headphones in stock', items);

          // 👀 assert by AI
          await agent.aiAssert('There is a category filter on the left');

          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>
</Tabs>