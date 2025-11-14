---
sidebar_position: 2
---

import CodeBlock from '@theme/CodeBlock';
import dedent from 'dedent';
import { useConfigFields } from '@site/src/hooks';

# Magnitude

Magnitude is an open source AI browser automation framework. It uses vision AI to enable you to control your browser with natural language.

## Prerequisites

- Node.js `20.0` or higher

## Step-by-step setup

### Install magnitude-core

```bash npm2yarn
npm install magnitude-core
```

### Usage

<CodeBlock language="typescript">
  {dedent.withOptions({ escapeSpecialCharacters: false })`
    import { Magnitude } from 'magnitude-core';

    async function main() {
      const agent = await startBrowserAgent({
        browser: {
          cdp: '${useConfigFields('customFields', 'HEADLESS_SERVICE_WS_URL')}/?token=<token>'
        },
        // Starting URL for agent
        url: 'https://docs.magnitude.run/getting-started/quickstart',
        // Show thoughts and actions
        narrate: true,
        // LLM configuration
        llm: {
          provider: 'claude-code',
          options: {
              model: 'claude-sonnet-4-20250514'
          }
        },
      });

      // Intelligently extract data based on the DOM content matching a provided zod schema
      const gettingStarted = await agent.extract('Extract how to get started with Magnitude', z.object({
        // Agent can extract existing data or new insights
        difficulty: z.enum(['easy', 'medium', 'hard']),
        steps: z.array(z.string()),
      }));

      // Navigate to a new URL
      await agent.nav('https://magnitasks.com');

      // Magnitude can handle high-level tasks
      await agent.act('Create a task', { 
        // Optionally pass data that the agent will use where appropriate
        data: { 
          title: 'Get started with Magnitude', 
          description: gettingStarted.steps.map(step => ('• ' + step)).join('\n'),
        }
      });

      // It can also handle low-level actions
      await agent.act('Drag "Get started with Magnitude" to the top of the in progress column');

      // Stop agent and browser
      await agent.stop();
    }

    main().catch(console.error);
  `}
</CodeBlock>