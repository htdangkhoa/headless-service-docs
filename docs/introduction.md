---
sidebar_position: 1
---

import { useConfigFields } from '@site/src/hooks';

# Introduction

{useConfigFields('customFields', 'HEADLESS_SERVICE_URL')}

## What is Headless Service?

Headless Service is a powerful **Browser as a Service (BaaS)** that provides server-side browser automation without requiring browsers to be installed on client machines. It acts as a remote browser service that clients can connect to via WebSocket or HTTP APIs, enabling you to run complex browser automation tasks in a centralized, scalable environment. Whether you're building web scrapers, testing applications, or creating content generation tools, its flexible API design and comprehensive feature set make it suitable for both simple tasks and complex automation workflows.

## Key Features

### 🌐 **Server-Side Browser Automation**
- Run browser automation tasks without installing browsers on client machines
- Centralized browser management and resource optimization
- Support for multiple browser variants (Chrome, Brave, etc.)

### 🔌 **Multiple Connection Methods**
- **WebSocket API**: Direct browser connection for real-time control
- **HTTP REST API**: Simple JSON-based requests for common tasks
- **Function API**: Execute custom JavaScript code in browser context

### 🛡️ **Advanced Browser Features**
- **Stealth Mode**: Advanced anti-detection capabilities for web scraping
- **Ad Blocking**: Built-in Ghostery integration for cleaner browsing
- **Proxy Support**: Route traffic through custom proxy servers
- **Session Management**: Keep browser sessions alive for extended operations

### 🔄 **Hybrid Automation**
- **Live URL Streaming**: Real-time browser session viewing for manual intervention
- **Manual Task Handling**: Solve 2FA, CAPTCHA, and human verification challenges

### 📊 **Debugging & Monitoring**
- **DevTools Integration**: Full Chrome DevTools debugging capabilities
- **Session Inspector**: Web-based debugging interface
- **Performance Monitoring**: Real-time performance tracking and analysis

### 🎥 **Recording & Documentation**
- **Session Recording**: Record browser sessions as video files
- **Screen Capture**: Capture screenshots and videos of browser activities

### 🚀 **Performance & Scalability**
- **Request Timeout Management**: Configurable timeouts for different operations
- **Resource Optimization**: Efficient browser instance management
- **Docker Support**: Easy deployment with containerized browsers
- **Token-based Authentication**: Secure access control

## Core Capabilities

### 1. **Web Scraping & Data Extraction**
Extract data from websites using CSS selectors with advanced options:
- Custom user agents and viewports
- Cookie management and authentication
- Request interception and modification
- JavaScript execution and waiting strategies
- Debug information (network, console, HTML, screenshots)

### 2. **Screenshot & PDF Generation**
Capture visual content from web pages:
- Full page or element-specific screenshots
- PDF generation with custom formatting
- Multiple image formats (PNG, JPEG, WebP)
- High-quality output with configurable options

### 3. **Performance Analysis**
Monitor and analyze web page performance:
- Lighthouse integration for performance audits
- Network timing and resource analysis
- Custom performance metrics collection
- Real-time performance monitoring

### 4. **Custom Function Execution**
Run custom JavaScript code in browser context:
- TypeScript compilation support
- External library imports
- Full Puppeteer API access
- Return structured data from functions

### 5. **Hybrid Automation & Live Session Management**
Seamless combination of automation and manual control:
- **Live URL Streaming**: Real-time browser viewing for manual intervention
- **Manual Task Resolution**: Handle 2FA, CAPTCHA, and human verification
- **Keep-alive functionality**: Maintain sessions for long-running tasks
- **Multi-tab management**: Control multiple browser tabs simultaneously

### 6. **Session Recording & Documentation**
Capture and document browser activities:
- **Video Recording**: Record browser sessions as video files
- **Screen Capture**: Take screenshots and videos of browser activities
- **Session Documentation**: Create visual documentation of user interactions

## Use Cases

### **Web Scraping & Data Collection**
- E-commerce price monitoring
- News article extraction
- Social media data collection
- Market research and competitive analysis

### **Hybrid Automation & Manual Tasks**
- **2FA and Authentication**: Handle two-factor authentication manually
- **CAPTCHA Solving**: Manual resolution of human verification challenges
- **Complex User Flows**: Combine automation with manual intervention
- **Interactive Testing**: Manual testing with automated setup
- **User Journey Simulation**: Realistic user behavior simulation

### **Testing & Quality Assurance**
- Automated UI testing
- Cross-browser compatibility testing
- Performance testing and monitoring
- Visual regression testing

### **Content Generation & Documentation**
- Automated report generation
- Screenshot-based documentation
- PDF report creation
- Social media content automation
- **Video Tutorial Creation**: Record browser sessions for tutorials
- **Bug Documentation**: Capture visual evidence of issues

### **Monitoring & Analytics**
- Website uptime monitoring
- Performance tracking
- User behavior analysis
- Security scanning

### **Development & Debugging**
- Browser automation development
- Web application debugging
- API testing with browser context
- Prototype and MVP development

## Browser Support

- **Chrome**: Full support with all features
- **Brave**: Complete compatibility with Chrome features
- **Custom Browsers**: Support for any Chromium-based browser

## Deployment Options

- **Docker**: Pre-built containers for easy deployment
- **Local Installation**: Direct Node.js installation
- **Cloud Deployment**: Compatible with major cloud platforms
- **Kubernetes**: Scalable container orchestration support

## Security Features

- **Token Authentication**: Secure API access control
- **Request Timeout**: Protection against long-running operations
- **Resource Limits**: Browser instance management
- **Sandboxed Execution**: Isolated browser environments
