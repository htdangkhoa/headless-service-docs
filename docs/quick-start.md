---
sidebar_position: 2
---

import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Quick Start

## **Function API**
<CodeBlock language="bash">
{dedent`
  curl --location "${useConfigFields('customFields', 'HEADLESS_SERVICE_URL')}/api/function" \
  --header "Content-Type: application/javascript" \
  --header "Authorization: <YOUR_TOKEN>" \
  --data '
    export default async function ({ page }: { page: Page }) {
      await page.goto("https://example.com", {
        waitUntil: "domcontentloaded",
      });
      const title = await page.title();
      return { title };
    };
  '
`}
</CodeBlock>

## **Screenshot API**
<CodeBlock language="bash">
{dedent`
  curl --location "${useConfigFields('customFields', 'HEADLESS_SERVICE_URL')}/api/screenshot" \
  --header "Content-Type: application/json" \
  --header "Authorization: <YOUR_TOKEN>" \
  --data '
    {
      "url": "https://example.com",
      "options": {
        "fullPage": true,
        "type": "png"
      }
    }
  '
`}
</CodeBlock>

## **Web Scraping API**
<CodeBlock language="bash">
{dedent`
  curl --location "${useConfigFields('customFields', 'HEADLESS_SERVICE_URL')}/api/scrape" \
  --header "Content-Type: application/json" \
  --header "Authorization: <YOUR_TOKEN>" \
  --data '
    {
      "url": "https://example.com",
      "elements": [
        {
          "selector": "h1"
        },
        {
          "selector": "h2",
          "timeout": 5000
        }
      ],
      "debug_options": {
        "console": true,
        "network": true
      }
    }
  '
`}
</CodeBlock>

## **WebSocket Connection**
<CodeBlock language="typescript">
{dedent`
    import puppeteer from 'puppeteer-core';

    async function main() {
      const browser = await puppeteer.connect({
        browserWSEndpoint: '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=YOUR_TOKEN',
      });

      const page = await browser.newPage();
      await page.goto('https://example.com');
      const title = await page.title();
      console.log(title);

      await browser.close();
    }
`}
</CodeBlock>