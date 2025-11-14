---
sidebar_position: 3
---

import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Proxy Support

Proxy Support allows you to route your browser traffic through third-party proxy servers, providing enhanced anonymity, geo-location spoofing, and IP rotation capabilities. This feature is essential for web scraping, testing geo-specific content, and avoiding IP-based blocking.

## Overview

Headless Service provides flexible proxy support that works with any third-party proxy provider. You can use `HTTP`, `HTTPS`, `SOCKS4`, or `SOCKS5` proxies to route your browser traffic through different IP addresses and locations.

**Key Benefits:**
- **IP Rotation** - Use different IP addresses for each session
- **Geo-location Spoofing** - Access content from different countries
- **Anonymity** - Hide your real IP address from websites
- **Avoid Blocking** - Bypass IP-based rate limits and blocks
- **Load Distribution** - Spread requests across multiple IPs

## How Proxy Support Works

### Supported Proxy Types

Headless Service supports all major proxy protocols:

- **HTTP Proxies** - Standard HTTP proxy servers
- **HTTPS Proxies** - Secure HTTP proxy servers  
- **SOCKS4 Proxies** - SOCKS4 protocol proxies
- **SOCKS5 Proxies** - SOCKS5 protocol proxies with authentication

### Authentication Support

Most proxy providers require authentication. The service supports:

- **Username/Password** - Basic authentication
- **API Key** - Token-based authentication
- **Custom Headers** - Additional authentication methods

### Proxy Chain Processing

The service uses `proxy-chain` to handle proxy connections:

- **Automatic Protocol Detection** - Detects proxy type from URL
- **Connection Pooling** - Efficiently manages proxy connections
- **Error Handling** - Graceful fallback when proxies fail
- **Performance Optimization** - Minimizes connection overhead

## Usage

### Basic Proxy Usage

Connect through a proxy server using the `proxy` parameter:

<CodeBlock language="typescript">
{dedent`
const browserURL = new URL('${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}'); // also works with HTTP URL
browserURL.searchParams.set('token', 'YOUR_TOKEN');
browserURL.searchParams.set('proxy', 'http://proxy-server:port');
`}
</CodeBlock>

### Proxy with Authentication

Use proxies that require username and password:

```typescript
// HTTP proxy with authentication
const proxyUrl = 'http://username:password@proxy-server:port';
browserURL.searchParams.set('proxy', proxyUrl);

// SOCKS5 proxy with authentication
const socksProxyUrl = 'socks5://username:password@proxy-server:port';
browserURL.searchParams.set('proxy', socksProxyUrl);
```

## Best Practices

### Choosing the Right Proxy

- **Residential Proxies** - Best for avoiding detection, more expensive
- **Datacenter Proxies** - Faster and cheaper, easier to detect
- **Mobile Proxies** - Excellent for mobile app testing
- **Static IPs** - Good for maintaining sessions

### Performance Optimization

- **Connection Pooling** - Reuse proxy connections when possible
- **Timeout Settings** - Set appropriate timeouts for proxy connections
- **Error Handling** - Implement fallback mechanisms for failed proxies
- **Monitoring** - Track proxy performance and success rates

### Security Considerations

- **Credential Management** - Store proxy credentials securely
- **HTTPS Proxies** - Use encrypted connections when possible
- **Proxy Validation** - Test proxies before using in production
- **Rate Limiting** - Respect proxy provider rate limits

## Troubleshooting

### Common Issues

**Connection Timeouts:**
- Check proxy server status and credentials
- Verify network connectivity
- Try different proxy servers
- Increase timeout settings

**Authentication Failures:**
- Verify username and password
- Check proxy URL format
- Ensure proxy supports your authentication method
- Test with proxy provider's tools

**Slow Performance:**
- Try different proxy servers
- Use datacenter proxies for better speed
- Check proxy server load
- Optimize your automation code

**IP Not Changing:**
- Verify proxy is working with a test tool
- Check if proxy requires session management
- Ensure proxy supports your target websites
- Try different proxy protocols

## API Reference

### Parameters

| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| `proxy` | String | Proxy server URL | No |

### Supported Proxy URL Formats

- `http://proxy-server:port`
- `https://proxy-server:port`
- `socks4://proxy-server:port`
- `socks5://proxy-server:port`
- `http://username:password@proxy-server:port`
- `socks5://username:password@proxy-server:port`

### Authentication Methods

- **Basic Auth** - `http://username:password@proxy-server:port`
- **API Key** - `http://api-key@proxy-server:port`
- **Custom Headers** - Contact your proxy provider for details
