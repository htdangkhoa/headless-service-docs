---
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Request Options

Here is a complete list of parameters for configuring browser behavior and automation settings in Headless Service.

* `launch` - Browser launch configuration (headless, devtools, args, slowMo)
* `stealth` - Anti-detection mode (basic, advanced, custom)
* `proxy` - Proxy server for traffic routing
* `block_ads` - Ad blocking using Ghostery AdBlocker
* `extensions` - Browser extensions to load
* `request_id` - Request identifier for tracking
* `record` - Tab recording with audio (WebSocket only)

## Browser Launch Settings

### `launch` - Browser Configuration

Controls how the browser is launched and configured.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?launch[headless]=false&launch[devtools]=true`,
    });
    ```
  </TabItem>

  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?launch[headless]=false&launch[devtools]=true`,
    );
    ```
  </TabItem>
</Tabs>

**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?launch[headless]=false&launch[devtools]=true'
```

#### `headless` - Headless Mode

Controls whether the browser runs in headless mode.

**Values:**
- `true` - Run browser in headless mode (no GUI)
- `false` - Run browser with GUI visible  
- `"shell"` - Run browser in headless mode with minimal shell interface

#### `devtools` - Chrome DevTools

Controls whether Chrome DevTools are opened automatically.

**Values:**
- `true` - Open DevTools automatically
- `false` - Don't open DevTools

**Note:** DevTools only work when `headless: false`.

#### `args` - Command Line Arguments

Additional arguments to pass to the browser.

**Common Arguments:**
```javascript
launch: {
  args: [
    '--no-sandbox',                    // Disable sandbox
    '--disable-setuid-sandbox',        // Disable setuid sandbox
    '--disable-dev-shm-usage',         // Disable /dev/shm usage
    '--disable-gpu',                   // Disable GPU acceleration
    '--window-size=1920,1080',         // Set window size
    '--user-agent=Custom Agent'        // Set custom user agent
  ]
}
```

#### `slowMo` - Slow Motion

Adds delay between actions for debugging.

**Values:**
- `0` - No delay (normal speed)
- `100` - 100ms delay between actions
- `500` - 500ms delay between actions

## Stealth Mode

### `stealth` - Anti-Detection

Helps reduce bot detection on websites.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?stealth=basic`,
    });
    ```
  </TabItem>

  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?stealth=basic`,
    );
    ```
  </TabItem>
</Tabs>

**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?stealth=basic&url=https%3A%2F%2Fsite.com'
```

**Values:**
- `false` - Disable stealth mode
- `"basic"` - Basic stealth with puppeteer-extra-plugin-stealth
- `"advanced"` - Advanced stealth with UnblockPlugin
- `object` - Custom stealth configuration

## Proxy Support

### `proxy` - Proxy Server

Route traffic through a proxy server.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?proxy=http://proxy:8080`,
    });
    ```
  </TabItem>
  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?proxy=http://proxy:8080`,
    );
    ```
  </TabItem>
</Tabs>

**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?proxy=http://proxy:8080&url=https%3A%2F%2Fsite.com'
```

**Supported Formats:**
- `http://proxy.example.com:8080`
- `https://proxy.example.com:8080`
- `socks5://proxy.example.com:1080`
- `http://username:password@proxy.example.com:8080`

## Ad Blocking

### `block_ads` - Block Ads

Enables Ghostery AdBlocker for blocking ads and tracking scripts.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?block_ads=true`,
    });
    ```
  </TabItem>
  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?block_ads=true`,
    );
    ```
  </TabItem>
</Tabs>

**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?block_ads=true&url=https%3A%2F%2Fsite.com'
```

**Values:**
- `true` - Enable ad blocking
- `false` - Disable ad blocking

## Browser Extensions

### `extensions` - Load Extensions

Load specific browser extensions.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?extensions=foo,bar`,
    });
    ```
  </TabItem>

  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?extensions=foo,bar`,
    );
    ```
  </TabItem>
</Tabs>
**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?extensions=foo,bar&url=https%3A%2F%2Fsite.com'
```

**Format:**
- Single: `extensions=foo`
- Multiple: `extensions=foo,bar,baz`

## Tab Recording

### `record` - Record Sessions

Record browser tab activities with audio (WebSocket only).

**Puppeteer / Playwright**

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?record=true`,
    });
    ```
  </TabItem>
  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?record=true`,
    );
    ```
  </TabItem>
</Tabs>

**Values:**
- `true` - Enable recording
- `false` - Disable recording

:::note
Only available for WebSocket connections.
:::

See [Tab Recording](/docs/features/tab-recording) for more details.

## Request Tracking

### `request_id` - Request Identifier

Unique identifier for tracking requests.

<Tabs groupId="frameworks">
  <TabItem value="puppeteer" label="Puppeteer">
    ```typescript
    import puppeteer from "puppeteer-core";

    const browser = await puppeteer.connect({
        browserWSEndpoint: `wss://your-headless-service.com/ws?request_id=my-request-123`,
    });
    ```
  </TabItem>
  <TabItem value="playwright" label="Playwright">
    ```typescript
    import playwright from "playwright";

    const browser = await playwright.chromium.connectOverCDP(
        `wss://your-headless-service.com/ws?request_id=my-request-123`,
    );
    ```
  </TabItem>
</Tabs>

**REST APIs**

```bash
curl 'https://your-headless-service.com/screenshot?request_id=my-request-123&url=https%3A%2F%2Fsite.com'
```

## API Reference

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `launch` | `object` | `{}` | Browser launch configuration |
| `launch.headless` | `boolean \| string \| 'shell'` | `true` | Whether to run browser in headless mode |
| `launch.args` | `string[]` | `[]` | Additional command-line arguments |
| `launch.devtools` | `boolean \| string` | `false` | Whether to open DevTools |
| `launch.slowMo` | `number \| string` | `0` | Delay between actions in milliseconds |
| `stealth` | `false \| 'basic' \| 'advanced' \| object` | `'basic'` | Stealth mode configuration |
| `proxy` | `string` | `undefined` | Proxy server URL |
| `block_ads` | `boolean \| string` | `false` | Whether to block ads |
| `extensions` | `string[]` | `[]` | Browser extensions to load |
| `request_id` | `string` | `undefined` | Request identifier |
| `record` | `boolean \| string` | `false` | Record browser session (WebSocket only) |

## Related Features

- [Stealth Mode](/docs/features/stealth) - Anti-detection capabilities
- [Ad Blocking](/docs/features/ad-blocking) - Block ads and tracking scripts
- [Tab Recording](/docs/features/recording) - Record browser sessions
- [Proxy Support](/docs/features/proxies) - Route traffic through proxies