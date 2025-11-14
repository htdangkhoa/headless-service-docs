---
sidebar_position: 1
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Browser Use

Browser Use is an open-source / commercial platform (or library) designed to allow AI agents (or automated scripts) to interact with websites the way a human using a browser would.

## Prerequisites

- Python `3.11` or higher

## Step-by-step setup

### Create a virtual environment

<Tabs groupId="uv2pip">
  <TabItem value="uv" label="uv">
    ```bash
    uv venv --python 3.12
    ```
  </TabItem>

  <TabItem value="pip" label="pip">
    ```bash
    python3.12 -m venv .venv
    ```
  </TabItem>
</Tabs>

### Activate environment

<Tabs groupId="uv2pip">
  <TabItem value="mac-linux" label="Mac/Linux">
    ```bash
    source .venv/bin/activate
    ```
  </TabItem>

  <TabItem value="windows" label="Windows">
    ```bash
    .venv\Scripts\activate
    ```
  </TabItem>
</Tabs>

### Install browser-use

<Tabs groupId="uv2pip">
  <TabItem value="uv" label="uv">
    ```bash
    uv add browser-use python-dotenv
    ```
  </TabItem>

  <TabItem value="pip" label="pip">
    ```bash
    pip install browser-use python-dotenv
    ```
  </TabItem>
</Tabs>

### Usage

<Tabs>
  <TabItem value="google" label="Google">
    <CodeBlock language="python">
      {dedent`
        from browser_use import Browser, Agent, ChatGoogle
        from dotenv import load_dotenv
        import asyncio

        load_dotenv()

        async def main():
          llm = ChatGoogle(model="gemini-flash-latest")

          browser = Browser(
            cdp_url="${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>"
          )

          agent = Agent(
              task="Your task here",
              llm=llm,
              browser=browser,
          )

        if __name__ == "__main__":
          asyncio.run(main())
      `}
    </CodeBlock>
  </TabItem>

  <TabItem value="openai" label="OpenAI">
    <CodeBlock language="python">
      {dedent`
        from browser_use import Browser, Agent, ChatOpenAI
        from dotenv import load_dotenv
        import asyncio

        load_dotenv()

        async def main():
          llm = ChatOpenAI(model="gpt-4.1-mini")

          browser = Browser(
            cdp_url="${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>"
          )

          agent = Agent(
              task="Your task here",
              llm=llm,
              browser=browser,
          )

        if __name__ == "__main__":
          asyncio.run(main())
      `}
    </CodeBlock>
  </TabItem>

  <TabItem value="anthropic" label="Anthropic">
    <CodeBlock language="python">
      {dedent`
        from browser_use import Browser, Agent, ChatOpenAI
        from dotenv import load_dotenv
        import asyncio

        load_dotenv()

        async def main():
          llm = ChatAnthropic(model='claude-sonnet-4-0', temperature=0.0)

          browser = Browser(
            cdp_url="${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>"
          )

          agent = Agent(
              task="Your task here",
              llm=llm,
              browser=browser,
          )

        if __name__ == "__main__":
          asyncio.run(main())
      `}
    </CodeBlock>
  </TabItem>
</Tabs>