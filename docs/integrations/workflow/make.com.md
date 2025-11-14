---
sidebar_position: 2
---

# Make.com

Make.com (formerly called Integromat) is a cloud-based automation and workflow orchestration platform. It allows users to visually connect apps and services to automate tasks—without needing to write code (though scripting is possible for more advanced logic).

## Prerequisites

- Make.com account

## Step-by-step setup

### Navigate to Scenarios

After logging in to your Make.com account, navigate to the "Scenarios" page.

![Navigate to Scenarios](./images/make-com/make-com-scenarios.png)

### Create a new scenario

Click the "Create Scenario" button to create a new scenario.

![Create Scenario](./images/make-com/make-com-create.png)

### Add HTTP Module

Search for and add the HTTP module to your scenario. This will allow you to make requests to Headless Service APIs.

![Add HTTP Module](./images/make-com/make-com-http.png)

### Select Make a Request

Select the "Make a Request" action to make a request to the Headless Service API.

![Make a Request](./images/make-com/make-com-request.png)

### Configure the request

Configure the request by entering the URL of the Headless Service API and add your token as a query parameter.

![Configure Request](./images/make-com/make-com-http-request-configure.png)

:::note
Remember to replace `HEADLESS_SERVICE_URL` with the URL of your Headless Service instance and `HEADLESS_SERVICE_TOKEN` with your Headless Service token.
:::

## Available Endpoints

You can find the full list of available endpoints in the [API Reference](/api-reference#tag/rest-apis).