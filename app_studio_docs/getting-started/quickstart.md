---
sidebar_position: 2
sidebar_label: Quickstart
sidebar_class_name: sidebar-icon-quickstart
slug: /quickstart
description: Build a full-stack Flutter and Serverpod app with App Studio and your AI coding editor, then deploy it to Serverpod Cloud and share it on the web.
---

# App Studio quickstart

Build a full-stack Flutter and Serverpod app with App Studio and your AI coding editor, then deploy it to Serverpod Cloud. You finish with an app that is live on the web.

## Before you start

You need:

- A Mac with Apple silicon or a Windows PC.
- An AI coding editor (Antigravity, Claude Code, Codex, Cursor, OpenCode, or VS Code).
- A Serverpod Cloud account. Create one in the [Serverpod Cloud console](https://console.serverpod.dev/). Your first project includes a one-month [free trial](/cloud/concepts/plans-and-billing#free-trial).

## Set up App Studio

1. Download App Studio for your operating system, then open it:
   - [Download for macOS](https://asdl.serverpod.dev/releases/macos/0.4.1/b25/AppStudio-0.4.1-arm64.zip)
   - [Download for Windows](https://asdl.serverpod.dev/releases/windows/0.4.1/b4/AppStudio-0.4.1-x64-setup.exe)
2. In the **Set up your tools** window, review the required tools for your operating system:
   - **macOS:** Apple Command Line Tools, Flutter, and Serverpod
   - **Windows:** Developer Mode, Git, Flutter, and Serverpod
3. Click **Install**.

App Studio checks which tools you already have and installs the rest. When setup finishes, the home screen shows **New Project** and **Open Project**.

## Create a project

1. Click **New Project**.
2. Enter a **Project name**, such as `my_crm`.
3. Under **Location**, click **Choose** and select the folder to save the project in.
4. Under **External AI editor**, select your AI coding editor.
5. Click **Create**.

Initial setup takes 1–2 minutes. While you wait, App Studio offers a prompt generator to help you draft your app idea.

When the project has started, the status shows **Running** and the sample app appears in the preview.

:::note Try it out

In the sample app, enter your name and click **Send** or press **Enter**. The server responds with `Hello [your_name]`, which confirms that the app and its server are running.

:::

## Build your app

1. In the App Studio toolbar, open the project in the editor you selected. For example, if you selected Cursor, click **Open in Cursor**.
2. In the editor, instruct the AI agent to build your app. Use the prompt you generated, or try this example:

   ```text
   Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek dark theme with vibrant accent colors, compact layouts, and data-rich dashboards.
   ```

As your agent builds, App Studio recompiles the app and updates the live preview with each change. Keep prompting your agent to make changes or add features.

## Preview and test your app

Use the controls at the top right of App Studio to test your app:

- **Device buttons** switch between mobile and desktop views.
- **Theme buttons** switch between light and dark mode.
- **Hot restart** quickly restarts your app and server with the latest code.
- **Full restart** stops your app and server, then builds and starts them again.

## Deploy to Serverpod Cloud

Deploy your app to [Serverpod Cloud](/cloud) to make it available at a public web address.

1. In the App Studio toolbar, click **Publish to Cloud**. The **Publish to Serverpod Cloud** window opens and runs `serverpod cloud launch` for you.
2. In the browser window that opens, select your account. When you see _Login successful_, return to App Studio.
3. When the **Publish to Serverpod Cloud** window asks whether to open the browser and create a new project, press **Enter**. If it lists your existing projects instead, use the arrow keys to select the option to create a new one, then press **Enter**.
4. In the browser, enter a **Project ID** and click **Launch Project**. The ID becomes part of your app's web address.
5. Return to App Studio and wait for the deployment to finish.

When the deployment finishes, your app is live at `https://<project-id>.serverpod.space`. The window shows a link that opens it.

## What you've done

You built a full-stack Flutter and Serverpod app with your AI agent and deployed it to the web. Keep prompting your agent, review each change in the preview, and click **Publish to Cloud** again to [deploy an update](/app-studio/deploy#ship-your-app-to-production).

To view logs and metrics, set environment variables, or add a custom domain, see [Manage your live app](/app-studio/deploy#manage-your-live-app).
