---
sidebar_position: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Puppeteer Sharp

## Install Puppeteer Sharp

<Tabs>
  <TabItem value="nuget" label="NuGet">
    ```bash
    dotnet add package PuppeteerSharp
    ```
  </TabItem>
</Tabs>

## Usage

<Tabs>
  <TabItem value="csharp" label="C#">
    ```csharp
    using System;
    using System.Threading.Tasks;
    using PuppeteerSharp;

    class Program
    {
        static async Task Main()
        {
            const string TOKEN = "<token>";
            string browserWSEndpoint = $"{{{{wsUrl}}}}/?token={TOKEN}";

            // Connect to an existing Chrome instance over CDP (like connectOverCDP in Playwright)
            await new BrowserFetcher().DownloadAsync(BrowserFetcher.DefaultChromiumRevision);

            try
            {
                var browser = await Puppeteer.ConnectAsync(new ConnectOptions
                {
                    BrowserWSEndpoint = browserWSEndpoint
                });

                // Create a new page (equivalent to browser.newContext().newPage())
                var page = await browser.NewPageAsync();

                // Navigate to a URL
                await page.GoToAsync("https://news.ycombinator.com/");

                // Close the page
                await page.CloseAsync();

                // Close the browser connection
                await browser.CloseAsync();

                Console.WriteLine("Done.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }
    }
    ```
  </TabItem>
</Tabs>