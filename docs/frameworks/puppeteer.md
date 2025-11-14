---
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Puppeteer

## Install Puppeteer

```bash npm2yarn
npm install puppeteer-core
```

## Usage

```typescript
import puppeteer from 'puppeteer-core';

const TOKEN = '<token>';
const browserWSEndpoint = '{{wsUrl}}/?token=${TOKEN}';

async function main() {
  const browser = await puppeteer.connect({ browserWSEndpoint });

  const page = await browser.newPage();

  await page.goto('https://news.ycombinator.com/');

  await page.close();

  await browser.close();
}

main().catch(console.error);
```
