---
sidebar_position: 3
sidebar_label: Deploy to Serverpod Cloud
sidebar_class_name: sidebar-icon-cloud
slug: /deploy
description: Deploy an app you built in App Studio to Serverpod Cloud, share it at a public web address, and publish updates when you change the app.
---

# Deploy to Serverpod Cloud

Now that you've built your app, you can share it publicly for anyone to use. Deploying it to [Serverpod Cloud](/cloud) gives your app a public web address that you can share.

## Before you start

You need:

- A project that runs in App Studio.
- A Serverpod Cloud account. Create one in the [Serverpod Cloud console](https://console.serverpod.dev/). Your first project includes a one-month [free trial](/cloud/concepts/plans-and-billing#free-trial).

## Ship your app to production

1. In the App Studio toolbar, click **Publish to Cloud**. The **Publish to Serverpod Cloud** window opens and runs `serverpod cloud launch` for you.
2. In the browser window that opens, select your account. When you see _Login successful_, return to App Studio.
3. When the **Publish to Serverpod Cloud** window asks whether to open the browser and create a new project, press **Enter**. If it lists your existing projects instead, use the arrow keys to select the option to create a new one, then press **Enter**.
4. In the browser, enter a **Project ID** and click **Launch Project**. The ID becomes part of your app's web address.
5. Return to App Studio and wait for the deployment to finish.

When the deployment finishes, your app is live at `https://<project-id>.serverpod.space`. The window shows a link that opens it. If the deployment fails, see [Recover from a failed deploy](/cloud/guides/recover-from-a-failed-deploy).

Whenever you make changes to your app, click **Publish to Cloud** again to deploy the updates.

## Manage your live app

After you deploy, you manage your app in the [Serverpod Cloud console](https://console.serverpod.dev/). There you can:

- View your app's [logs and sessions](/cloud/concepts/logs) and [metrics](/cloud/concepts/metrics).
- Follow your [deployments](/cloud/concepts/deployments).
- Set [passwords and environment variables](/cloud/concepts/passwords-secrets-env-vars).
- Add a [custom domain](/cloud/concepts/custom-domains), if your plan includes it.
