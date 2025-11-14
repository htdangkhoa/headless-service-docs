---
sidebar_position: 6
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Tab Recording

Tab Recording allows you to capture video recordings of browser tab activities, including both visual content and audio. This feature is perfect for creating tutorials, documenting automation processes, debugging web applications, and generating visual reports of your automation sessions.

## Key Features

- **Video Recording**: Capture high-quality video of tab activities
- **Audio Recording**: Record audio from browser sessions  
- **Automatic Download**: Recordings are automatically saved to your system
- **WebM Format**: Modern video format with good compression

## How Tab Recording Works

Tab Recording uses a multi-layered approach with a built-in Chrome extension that handles screen capture through the MediaRecorder API. The recording process is controlled via Chrome DevTools Protocol (CDP) commands and automatically downloads WebM files to your system.

:::warning
Recording requires the browser to run in non-headless mode (`headless: false`). The service automatically configures this when `record=true` is set.
:::

## Basic Usage

When enabling recording with `record=true`, Headless Service automatically configures the browser for screen capture and loads the recording extension. You can then control recording using CDP commands to start and stop capturing.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    <CodeBlock language="typescript">
      {dedent`
        import puppeteer from 'puppeteer-core';

        async function main() {
          const browser = await puppeteer.connect({
            browserWSEndpoint: '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<YOUR_TOKEN>&record=true',
          });
          const page = await browser.newPage();
          const cdp = await page.createCDPSession();

          await page.goto('https://example.com');

          // Start recording
          await cdp.send('HeadlessService.startRecording');

          // Perform your automation tasks
          await page.click('#button');
          await page.type('#input', 'Hello World');
          await page.waitForTimeout(2000);

          // Stop recording (file will be automatically downloaded)
          await cdp.send('HeadlessService.stopRecording');

          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>

  <TabItem value="playwright" label="Playwright">
    <CodeBlock language="typescript">
      {dedent`
        import { chromium } from 'playwright-core';

        async function main() {
          const browser = await chromium.connectOverCDP(
            '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<YOUR_TOKEN>&record=true'
          );
          const context = await browser.newContext();
          const page = await context.newPage();
          const cdpSession = await context.newCDPSession(page);

          await page.goto('https://example.com');

          // Start recording
          await cdpSession.send('HeadlessService.startRecording');

          // Perform your automation tasks
          await page.click('#button');
          await page.type('#input', 'Hello World');
          await page.waitForTimeout(2000);

          // Stop recording (file will be automatically downloaded)
          await cdpSession.send('HeadlessService.stopRecording');

          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>
</Tabs>

## Common Use Cases

- **Tutorial Creation**: Perfect for creating step-by-step video guides
- **Bug Documentation**: Record issues for easier debugging and reporting
- **Process Documentation**: Capture complex automation workflows
- **Training Materials**: Create visual training content for teams

## Configuration Options

| Parameter | Type | Options | Default | Description |
|-----------|------|---------|---------|-------------|
| `record` | boolean/string | `true`, `false` | `false` | Enable tab recording |

### CDP Commands

| Command | Description | Parameters |
|---------|-------------|------------|
| `HeadlessService.startRecording` | Start recording the current tab | None |
| `HeadlessService.stopRecording` | Stop recording and download file | None |
