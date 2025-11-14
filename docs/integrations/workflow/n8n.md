---
sidebar_position: 1
---

# n8n

n8n is a workflow automation platform that allows users to connect different applications and services to automate repetitive tasks without extensive coding. This guide will show you how to connect Headless Service with n8n to automate your workflows.

## Prerequisites

- n8n account

## Step-by-step setup

### Create a new workflow

After logging in to your n8n account, create a new workflow by clicking the "Create Workflow" button.

![Create Workflow](./images/n8n/n8n-create.png)

### Add a manual trigger

In the workflow editor, click the "Add Trigger" button and select the "Manual Trigger" node.

![Add Manual Trigger](./images/n8n/n8n-manual-trigger.png)

### Add a HTTP Request node

In the workflow editor, click the "Add Node" button and select the "HTTP Request" node.

![Add HTTP Request Node](./images/n8n/n8n-http-request.png)

### Configure the endpoint

Configure the endpoint by entering the URL of the Headless Service API and add your token as a query parameter.

![Configure HTTP Request Node](./images/n8n/n8n-http-request-configure.png)

:::note
Remember to replace `HEADLESS_SERVICE_URL` with the URL of your Headless Service instance and `HEADLESS_SERVICE_TOKEN` with your Headless Service token.
:::

## Available Endpoints

You can find the full list of available endpoints in the [API Reference](/api-reference#tag/rest-apis).