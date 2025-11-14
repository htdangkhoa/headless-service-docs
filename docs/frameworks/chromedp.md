---
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ChromeDP

## Install ChromeDP

<Tabs>
  <TabItem value="go" label="Go">
  ```bash
  go get -u github.com/chromedp/chromedp
  ```
  </TabItem>
</Tabs>

## Usage

<Tabs>
  <TabItem value="go" label="Go">
    ```go
    package main

    import (
      "context"
      "fmt"
      "log"

      "github.com/chromedp/chromedp"
    )

    func main() {
      // Replace with your actual token and WebSocket URL
      token := "<token>"
      wsURL := fmt.Sprintf("{{wsUrl}}/?token=%s", token)

      // Create allocator context (acts like connecting to remote browser)
      allocCtx, cancelAlloc := chromedp.NewRemoteAllocator(context.Background(), wsURL)
      defer cancelAlloc()

      // Create a new browser context
      ctx, cancelCtx := chromedp.NewContext(allocCtx)
      defer cancelCtx()

      // Navigate to Hacker News and close the page
      if err := chromedp.Run(ctx,
        chromedp.Navigate("https://news.ycombinator.com/"),
      ); err != nil {
        log.Fatalf("Failed to navigate: %v", err)
      }

      log.Println("Navigation complete, closing browser...")

      defer ctx.Cancel()
    }
    ```
  </TabItem>
</Tabs>