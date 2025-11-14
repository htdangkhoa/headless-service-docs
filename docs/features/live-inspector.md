---
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Live Inspector

Live Inspector is a powerful debugging feature that allows you to inspect and debug browser sessions running in the Headless Service. It provides access to Chrome DevTools Protocol (CDP) debugging capabilities through a web-based interface, enabling real-time inspection of pages, network activity, console logs, and more.

![Live Inspector](./images/live-debugger.png)

## Overview

Live Inspector provides:

- **Real-time Page Inspection**: Inspect DOM elements, CSS styles, and page structure
- **Network Monitoring**: View network requests, responses, and timing
- **Console Access**: See console logs, errors, and warnings
- **Performance Profiling**: Analyze page performance and resource usage
- **JavaScript Debugging**: Set breakpoints and step through code
- **Memory Analysis**: Detect memory leaks and analyze usage
- **Security Inspection**: View security information and certificates

## Basic Usage

When creating a `debuggerURL` in our Chrome DevTools API, Headless Service will return URLs that you can use to access the full Chrome DevTools interface for debugging your browser sessions.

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
          await page.goto('https://example.com');
            
          const cdp = await page.createCDPSession();
          const { webSocketDebuggerURL, devtoolsFrontendURL } = await cdp.send('HeadlessService.debuggerURL');
            
          console.log('WebSocket Debugger URL:', webSocketDebuggerURL);
          console.log('DevTools Frontend URL:', devtoolsFrontendURL);
            
          // Open the DevTools Frontend URL in your browser to start debugging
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
          const [context] = await browser.contexts();
          const page = await context.newPage();
          await page.goto('https://example.com');
            
          const cdpSession = await context.newCDPSession(page);
          const { webSocketDebuggerURL, devtoolsFrontendURL } = await cdpSession.send('HeadlessService.debuggerURL');
            
          console.log('WebSocket Debugger URL:', webSocketDebuggerURL);
          console.log('DevTools Frontend URL:', devtoolsFrontendURL);
            
          // Open the DevTools Frontend URL in your browser to start debugging
          await browser.close();
        }

        main().catch(console.error);
      `}
    </CodeBlock>
  </TabItem>
</Tabs>

## DevTools Frontend

The DevTools frontend provides a full Chrome DevTools experience including:

### Available Panels

1. **Elements**: Inspect and modify DOM structure and CSS styles
2. **Console**: View console logs, execute JavaScript, and debug code
3. **Sources**: Debug JavaScript with breakpoints and step-through debugging
4. **Network**: Monitor network requests, responses, and performance
5. **Performance**: Profile page performance and identify bottlenecks
6. **Memory**: Analyze memory usage and detect leaks
7. **Application**: Inspect storage, service workers, and manifest
8. **Security**: View security information and certificates
9. **Lighthouse**: Run performance and accessibility audits

### URL Structure

The DevTools frontend URL follows this pattern:

```
/devtools/inspector.html?ws=<websocket-url>?token=<token>
```
