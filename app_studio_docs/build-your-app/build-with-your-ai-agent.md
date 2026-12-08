---
sidebar_position: 1
slug: /build
description: Create a project in App Studio, open it in your AI coding editor, and prompt its AI agent to build the app while the preview updates.
---

# Build with your AI agent

Create a project in App Studio, then prompt your AI agent to build your app. The agent writes the code, and App Studio updates the live preview as it works.

## Create a project

Each app you build has its own project, a folder on your computer that holds the app and its server.

1. On the home screen, click **New Project**.
2. Enter a **Project name**.
3. Under **Location**, click **Choose** and select where to save the project.
4. Under **External AI editor**, select your AI coding editor.
5. Click **Create**.

App Studio creates the project and builds a sample app, which usually takes 1–2 minutes. While you wait, App Studio offers a prompt generator to help you draft your app idea.

When the project has started, the status shows **Running** and the sample app appears in the preview.

:::note Try it out

In the sample app, enter your name and click **Send** or press **Enter**. The server responds with `Hello [your_name]`, which confirms that the app and its server are running.

:::

## Prompt your agent

1. In the App Studio toolbar, open the project in the editor you selected. For example, if you selected Cursor, click **Open in Cursor**.
2. In the editor, instruct the AI agent to build your app. You can use the [prompt generator](https://serverpod.dev/start-prompt) to draft your idea. Here's an example prompt to try out:

   ```text
   Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek dark theme with vibrant accent colors, compact layouts, and data-rich dashboards.
   ```

As your agent builds, App Studio recompiles the app and updates the live preview with each change. Keep prompting your agent to make changes or add features.

If a change doesn't show up in the preview, [restart your app](/app-studio/preview-and-test#restart-your-app).

## Continue an existing project

On the home screen, click **Open Project** and select the project folder, or choose a project under **Recent projects**.

App Studio starts the app and its server. When the status shows **Running**, you can continue building.
