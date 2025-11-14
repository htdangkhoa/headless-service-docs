---
sidebar_position: 2
---

import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Ad Blocking

Ad Blocking automatically blocks advertisements, tracking scripts, and other unwanted content to improve performance and reduce detection risk during web automation. This feature makes your browser faster, more efficient, and less likely to be flagged by anti-bot systems.

## Overview

Headless Service includes built-in ad blocking capabilities powered by Ghostery AdBlocker, one of the most effective ad blocking solutions available. This feature helps your automation run more smoothly by:

- **Blocking advertisements** - Removes banner ads, pop-ups, and video ads
- **Blocking tracking scripts** - Prevents analytics and tracking code from running
- **Improving performance** - Faster page loading and reduced bandwidth usage
- **Reducing detection risk** - Less tracking means lower chance of being flagged as a bot

## How Ad Blocking Works

### What Gets Blocked

Ad blocking automatically filters out:

- **Display Ads** - Banner ads, sidebar ads, and in-content advertisements
- **Video Ads** - Pre-roll, mid-roll, and post-roll video advertisements
- **Tracking Scripts** - Google Analytics, Facebook Pixel, and other tracking code
- **Social Media Widgets** - Like buttons, share buttons, and social media embeds
- **Malicious Content** - Known malicious domains and suspicious scripts
- **Resource-Heavy Content** - Large images, videos, and other bandwidth-heavy elements

### Blocking Methods

The ad blocker uses multiple techniques to identify and block unwanted content:

- **URL Pattern Matching** - Blocks requests to known ad and tracking domains
- **Content Filtering** - Removes ad elements from the page after loading
- **Request Interception** - Prevents ad requests from being made in the first place
- **Element Hiding** - Hides ad containers and tracking elements using CSS

## Benefits

### Performance Improvements

- **Faster Page Loading** - Pages load significantly faster without ads
- **Reduced Bandwidth** - Saves data by blocking unnecessary content
- **Lower CPU Usage** - Less JavaScript execution means better performance
- **Faster Automation** - Your scripts run quicker without waiting for ads

### Detection Avoidance

- **Less Tracking** - Fewer tracking scripts means less data collection
- **Cleaner Requests** - No ad-related network requests to flag your automation
- **Reduced Fingerprinting** - Fewer third-party scripts means less fingerprinting data
- **Better Stealth** - Combined with stealth mode for maximum protection

### Cost Savings

- **Reduced Bandwidth Costs** - Especially important for cloud deployments
- **Lower Resource Usage** - Less memory and CPU consumption
- **Faster Execution** - Reduced automation time means lower costs

## Usage

<CodeBlock language="typescript">
{dedent`
  const browserURL = new URL('${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}'); // also works with HTTP URL
  browserURL.searchParams.set('token', 'YOUR_TOKEN');
  browserURL.searchParams.set('block_ads', 'true');
`}
</CodeBlock>

## Best Practices

### When to Use Ad Blocking

- **Web Scraping** - Always enable for data extraction tasks
- **Automated Testing** - Use to ensure consistent test results
- **Performance-Critical Tasks** - Enable for faster execution
- **Stealth Operations** - Combine with stealth mode for maximum protection

### When Not to Use

- **Testing Ad Functionality** - Disable when testing ad-related features
- **Analytics Testing** - Turn off when testing tracking implementations
- **Content Verification** - Disable when you need to see the full page content

### Performance Optimization

- **Combine with Stealth Mode** - Use both features together for best results
- **Monitor Blocking Effectiveness** - Test regularly to ensure it's working
- **Update Block Lists** - The service automatically updates blocking rules

## API Reference

### Parameters

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `block_ads` | Boolean/String | Enable ad blocking | No |

### Supported Values

- `true` or `"true"` - Enable ad blocking
- `false` or `"false"` - Disable ad blocking (default)
- `1` - Enable ad blocking
- `0` - Disable ad blocking
