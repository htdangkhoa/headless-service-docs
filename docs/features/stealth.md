---
sidebar_position: 1
---

import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Stealth Mode

Stealth Mode enables your automated browser sessions to mimic real user behavior and bypass bot detection systems. This feature is essential for web scraping, automated testing, and other legitimate automation tasks that need to avoid being blocked by anti-bot systems.

:::warning
Remember to use stealth mode responsibly and in compliance with website terms of service and applicable laws.
:::

## Overview

Headless Service provides multiple levels of stealth capabilities to help your automation blend in with real user traffic:

- **Basic Stealth Mode** - Removes obvious automation indicators for basic protection
- **Advanced Stealth Mode** - Creates realistic browser fingerprints for serious automation
- **Custom Stealth Configuration** - Full control over browser appearance and behavior

## Stealth Mode Types

Choose the right stealth level for your needs:

- **Basic Stealth** - Good for simple tasks, removes obvious automation signs
- **Advanced Stealth** - Best for serious automation, creates realistic browser fingerprints  
- **Custom Stealth** - Maximum control, perfect for specific requirements

## How Stealth Mode Works

### Browser Fingerprinting

Your browser leaves a unique "fingerprint" that websites can use to identify you. Stealth mode makes this fingerprint look like a real user's browser:

- **User Agent** - Makes your browser appear as popular real browsers (Chrome, Firefox, Safari)
- **WebGL & Canvas** - Spoofs graphics rendering to match real devices
- **WebRTC** - Hides your real IP address and shows fake local IPs
- **Fonts** - Shows realistic font lists that match real operating systems
- **Screen Size** - Uses common screen resolutions from real devices
- **Timezone** - Sets appropriate timezone based on location

### What Websites See

Instead of seeing an automated browser, websites will see:
- A normal browser with realistic properties
- Common screen resolutions and device types
- Natural browser headers and capabilities
- No signs of automation or bot detection tools

**Example:**
- Without stealth: Website sees "Chrome with webdriver=true" (obvious bot)
- With basic stealth: Website sees "Chrome" (looks normal)
- With advanced stealth: Website sees "Chrome 120 on Windows 11, 1920x1080" (looks like real user)

## Usage

### Basic Stealth Mode

Basic Stealth Mode provides fundamental anti-detection measures to help your browser appear more like a real user's browser. This mode automatically removes common automation indicators that websites use to detect bots.

**What it does:**
- Hides automation-related properties that reveal your browser is automated
- Makes your browser's navigator properties look more natural
- Removes webdriver signatures that websites commonly check for
- Provides basic protection against simple bot detection

<CodeBlock language="typescript">
{dedent`
// Using WebSocket connection
const browserURL = new URL('${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}');
browserURL.searchParams.set('token', 'YOUR_TOKEN');
browserURL.searchParams.set('stealth', 'basic');
`}
</CodeBlock>

### Advanced Stealth Mode

Advanced Stealth Mode creates a highly realistic browser fingerprint that makes your automation virtually indistinguishable from a real user's browser. This mode generates unique, realistic browser characteristics for each session.

**What it does:**
- Creates realistic browser fingerprints that look like real browsers
- Spoofs WebGL, Canvas, and WebRTC fingerprints to match real devices
- Generates authentic browser headers and properties
- Makes your browser appear as different real devices and operating systems
- Significantly reduces the chance of being detected as a bot

<CodeBlock language="typescript">
{dedent`
// Using WebSocket connection with advanced stealth
const browserURL = new URL('${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}'); // also works with HTTP URL
browserURL.searchParams.set('token', 'YOUR_TOKEN');
browserURL.searchParams.set('stealth', 'advanced');
`}
</CodeBlock>

### Custom Stealth Configuration

For maximum control, you can customize your browser fingerprint to match specific requirements. This allows you to control exactly what your browser looks like to websites.

<CodeBlock language="typescript">
{dedent`
    import qs from 'qs';

    const customStealthConfig = {
      browsers: [
        {
          name: 'chrome',
          minVersion: 90,
          maxVersion: 120,
          httpVersion: '2'
        }
      ],
      operating_systems: ['windows', 'macos', 'linux'],
      devices: ['desktop', 'mobile'],
      locales: ['en-US', 'en-GB', 'de-DE'],
      http_version: '2',
      strict: true,
      screen: {
        min_width: 1024,
        max_width: 1920,
        min_height: 768,
        max_height: 1080
      },
      mock_webrtc: true,
      slim: false
    };

    // Using custom configuration
    const browserURL = new URL('${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}'); // also works with HTTP URL
    browserURL.searchParams.set('token', 'YOUR_TOKEN');
    browserURL.searchParams.set('stealth', qs.stringify(customStealthConfig));
`}
</CodeBlock>

## Best Practices

### Site Compliance & Ethical Automation

- **Review Terms of Service** - Always check the website's terms before automating
- **Respect robots.txt** - Follow crawling guidelines when applicable
- **Cache Responses** - Reduce unnecessary requests to improve efficiency
- **Rate Limiting** - Implement appropriate delays between requests

### Request Rate Management

- **Add Delays** - Include realistic delays between requests (1-3 seconds)
- **Exponential Backoff** - Implement backoff strategies for failed requests
- **Monitor Response Times** - Adjust request frequency based on site performance

### Performance Optimization

- **Session Management** - Reuse sessions when possible to reduce overhead
- **Resource Cleanup** - Properly close pages and browsers to free resources
- **Choose Right Mode** - Use basic stealth for simple tasks, advanced for complex automation

## Troubleshooting

### Common Issues

**Encountering CAPTCHAs:**
- Use advanced stealth mode for better detection avoidance
- Consider using manual solving services if needed
- Implement delays and human-like behavior patterns
- Try different fingerprint configurations

**Still Detected as Bot:**
- Try advanced stealth mode instead of basic
- Adjust fingerprinting parameters
- Add more realistic delays between actions
- Use custom stealth configuration for specific requirements

**Performance Issues:**
- Use basic stealth for simple tasks
- Disable unnecessary features
- Optimize viewport settings

## API Reference

### Parameters

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `stealth` | String/Object | Stealth mode configuration | No |

### Stealth Values

- `false` - Disable stealth mode (no anti-detection features)
- `'basic'` - Enable basic stealth mode (removes automation indicators)
- `'advanced'` - Enable advanced stealth mode (creates realistic browser fingerprints)
- `Object` - Custom stealth configuration (full control over browser fingerprint)

### Custom Configuration Parameters

When using custom stealth configuration (Object), you can specify the following parameters:

#### Browser Settings

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `browsers` | Array | Supported browsers and versions | Auto-generated |
| `operating_systems` | Array | Target operating systems | `['windows', 'macos', 'linux']` |
| `devices` | Array | Device types (`desktop`, `mobile`) | `['desktop']` |
| `locales` | Array | Browser locales | `['en-US']` |
| `http_version` | String | HTTP version (`1.1`, `2`) | `'2'` |
| `strict` | Boolean | Use strict fingerprinting mode | `false` |

#### Screen Configuration

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `min_width` | Number | Minimum screen width | `1024` |
| `max_width` | Number | Maximum screen width | `1920` |
| `min_height` | Number | Minimum screen height | `768` |
| `max_height` | Number | Maximum screen height | `1080` |

#### Advanced Options

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `mock_webrtc` | Boolean | Mock WebRTC fingerprinting | `true` |
| `slim` | Boolean | Use slim fingerprinting mode | `false` |
