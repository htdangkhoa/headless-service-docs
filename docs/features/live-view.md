---
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Live View

Live View allows you to view and interact directly with browser sessions through a real-time web interface. This feature is very useful when you need to manually intervene in automation processes, such as entering login credentials, handling 2FA, or performing complex interactions that scripts cannot automate.

![Live View](./images/live-view.png)

## Key Features

- **Real-time streaming**: View browser screen in real-time with adjustable quality
- **Interactive control**: Click, type, scroll and interact with web pages
- **Multi-tab support**: Manage and switch between multiple tabs
- **Secure sharing**: URLs contain no API tokens or sensitive information
- **Event-driven**: Listen for completion events and other events

## Basic Usage

When creating a `liveURL` in our Chrome DevTools API, Headless Service will return a one-time link that you can share with your end-users. This link contains no API tokens or other secretive information, and no additional software or third-party packages are required.

By default, this feature intends to mimic the underlying browser's screen to your end users, and will adjust the underlying browser to "fit" your end-users screen. As an example: If your user has a screen of 1920x1080, then we'll resize the underlying browser to match.

:::warning
The Live View session is managed with JWT tokens. The session will automatically end after **10 minutes** of inactivity. This means that if the user does not interact with the session for **10 minutes** or the link is not used, the session will automatically end.
:::

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    <CodeBlock language="typescript">
      {dedent`
        import puppeteer from 'puppeteer-core';

        async function main() {
          const browser = await puppeteer.connect({
            browserWSEndpoint: '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<YOUR_TOKEN>',
          });
          const page = await browser.newPage();

          const cdp = await page.createCDPSession();
            
          const { liveURL } = await cdp.send('HeadlessService.liveURL');
          console.log('Share this URL:', liveURL);

          await page.goto('https://example.com');  
            
          // Wait for user to complete their tasks
          await new Promise((r) => cdp.on('HeadlessService.liveComplete', r));
            
          // Continue automation...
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
            '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<YOUR_TOKEN>'
          );
          const context = await browser.newContext();
          const page = await context.newPage();

          const cdpSession = await context.newCDPSession(page);

          const { liveURL } = await cdpSession.send('HeadlessService.liveURL');
          console.log('Share this URL:', liveURL);

          await page.goto('https://example.com');  

          // Wait for user to complete their tasks
          await new Promise((r) => cdpSession.on('HeadlessService.liveComplete', r));

          // Continue automation...
          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>
</Tabs>

## Common Use Cases

- **Authentication and 2FA**: Perfect for handling login flows that require human verification.
- **Multiple tabs**: Manage and switch between multiple tabs.
- **CAPTCHA solving**: Solve CAPTCHAs manually.

## Advanced Configuration Examples

### High Quality Streaming

For high-quality streaming with better image quality:

```typescript
const { liveURL } = await cdp.send('HeadlessService.liveURL', {
  format: 'png',         // PNG for better quality
  quality: 95,           // High quality
  everyNthFrame: 1       // Every frame for smooth playback
});
```

### Bandwidth Optimized

For low bandwidth scenarios:

```typescript
const { liveURL } = await cdp.send('HeadlessService.liveURL', {
  format: 'jpeg',        // JPEG for smaller file size
  quality: 60,           // Lower quality
  everyNthFrame: 2       // Every other frame to reduce data
});
```

### Webhook Support

With webhook support:

```typescript
const { liveURL } = await cdp.send('HeadlessService.liveURL', {
  webhook: {
    url: 'https://your-webhook.com/endpoint',
    method: 'GET', // 'GET', 'POST', 'PUT', 'DELETE' (default: 'GET')
    headers: {
      'Authorization': 'Bearer token' // If you need to authenticate the webhook
    }
  }
});
```

## Configuration Options

| Parameter | Type | Options | Default | Description |
|-----------|------|---------|---------|-------------|
| `format` | string | `'jpeg'`, `'png'` | `'jpeg'` | Image format for screencast frames |
| `quality` | number | 0-100 | 80 | Image quality (higher = better quality, larger size) |
| `everyNthFrame` | number | 1+ | 1 | Frame frequency (1 = every frame, 2 = every other frame) |
| `webhook` | object | - | - | Optional webhook configuration |
| `webhook.url` | string | - | - | Webhook endpoint URL |
| `webhook.method` | string | `'GET'`, `'POST'`, `'PUT'`, `'DELETE'` | - | HTTP method for webhook |
| `webhook.headers` | object | - | - | Optional headers for webhook request |
