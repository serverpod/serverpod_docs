---
sidebar_position: 3
sidebar_label: Publish your app
sidebar_class_name: sidebar-icon-cloud
slug: /deploy
description: Publish an app you built in App Studio to Serverpod Cloud, share it at a public web address, and update it whenever you change the app.
---

# Publish your app

To share your app with other people, publish it to [Serverpod Cloud](/cloud), a managed hosting platform for Serverpod apps. It hosts your web app, server, and database, and gives your app a public web address.

## Before you start

You need:

- A project that runs in App Studio.
- A [Serverpod Cloud account](https://console.serverpod.dev/). Your first Starter project includes a one-month [free trial](/cloud/concepts/plans-and-billing#free-trial), with no credit card required.

## Publish to Serverpod Cloud

<div className="steps">

1. **Start publishing**

   In the App Studio toolbar, click **Publish to Cloud**.

   The **Publish to Serverpod Cloud** window opens, and your browser opens the Serverpod Cloud sign-in page.

   ![The Publish to Serverpod Cloud window, waiting for you to sign in to Serverpod Cloud in the browser.](/img/app-studio/publish-to-cloud.webp)

2. **Sign in and create a Serverpod Cloud project**

   In the browser, select your account.

   Enter a **Project ID**, which becomes part of your app's web address. The **Starter** plan is selected by default.

   Click **Launch Project**, then return to App Studio.

   If you're already signed in to Serverpod Cloud, no sign-in page opens. Instead, the window's terminal asks whether to create a new project, or lists the projects you already have. Choose to create a new project, and the browser opens the page to create it.

3. **Wait for the deployment to finish**

   The **Publish to Serverpod Cloud** window shows the deployment's progress. If the deployment fails, see [Recover from a failed deploy](/cloud/guides/recover-from-a-failed-deploy).

   When it finishes, the window shows **Published to Serverpod Cloud**. Your app is live at the **Web** address, `https://<project-id>.serverpod.space`.

   The window also shows the **API** address of your app's server and the **Insights** address that [Serverpod Insights](/tools/insights) connects to.

   ![The Published to Serverpod Cloud window with the Web, API, and Insights addresses of the deployed app.](/img/app-studio/published-to-cloud.webp)

</div>

## Publish an update

Whenever you change your app, click **Publish to Cloud** again. App Studio publishes your latest code to the same Serverpod Cloud project.

## Manage your live app

After you publish, you manage your app in the [Serverpod Cloud console](https://console.serverpod.dev/). There you can:

- View your app's [logs and sessions](/cloud/concepts/logs) and [metrics](/cloud/concepts/metrics).
- Follow your [deployments](/cloud/concepts/deployments).
- Set [passwords and environment variables](/cloud/concepts/passwords-secrets-env-vars).
- Add a [custom domain](/cloud/concepts/custom-domains), if your plan includes it.
- [Set up billing](/cloud/concepts/plans-and-billing#set-up-billing) to keep your app running after the free trial.
