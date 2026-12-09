---
sidebar_position: 1
slug: /build
description: Create a project in App Studio, open it in your AI coding editor, and prompt its AI agent to build the app while the preview updates.
---

# Build with your AI agent

Create a project in App Studio, then prompt your AI agent to build your app. The agent writes the code, and App Studio updates the live preview as it works.

## Create a project

Each app you build has its own project, a folder on your computer that holds the app and its server.

<div className="steps">

1. **Start a new project**

   On the home screen, click **New Project**.

   ![The App Studio home screen with the New Project and Open Project buttons.](/img/app-studio/home-screen.webp)

2. **Enter the project details**

   Enter a **Project name**. The name can't contain spaces.

   Under **Location**, click **Choose** and select the folder to save the project in.

   Under **External AI editor**, select your AI coding editor. App Studio sets up the project with the skills and MCP servers that the editor's AI agent needs to build your app.

   Click **Create**.

   ![The New Project window with a project name, a location, and Claude Code selected as the external AI editor.](/img/app-studio/new-project.webp)

3. **Wait for the project to start**

   App Studio builds and starts the sample app and its server. The first run takes a minute or two.

   While you wait, you can use the [prompt generator](https://serverpod.dev/start-prompt) to draft your app idea, or click **Dismiss** to continue.

   When the project has started, the status shows **Running** and the sample app appears in the preview.

   ![App Studio with the status Running and the sample app in the preview.](/img/app-studio/sample-app-running.webp)

4. **Try the sample app**

   In the sample app, enter your name and click the **Send** icon or press **Enter**.

   The server responds with `Hello [your_name]`, which confirms that the app and its server are running.

</div>

## Prompt your agent

<div className="steps">

1. **Open the project in your editor**

   In the App Studio toolbar, click the button for the editor you selected. For example, if you selected Claude Code, click **Open in Claude Code**.

2. **Describe what you want to build**

   Instruct the AI agent to build your app. Here is an example prompt you can try:

   ```text
   Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek dark theme with vibrant accent colors, compact layouts, and data-rich dashboards.
   ```

   You can also use the [prompt generator](https://serverpod.dev/start-prompt) to draft a detailed prompt from your idea.

3. **Review the result and keep prompting**

   As your agent builds, App Studio recompiles the app and updates the live preview with each change.

   Keep prompting your agent to make changes or add features. If a change doesn't show up in the preview, [restart your app](/app-studio/preview-and-test#restart-your-app).

</div>

## Continue an existing project

On the home screen, you can continue a project in two ways:

- Click **Open Project** and select a project folder on your computer. This can be a Serverpod project that you didn't create in App Studio.
- Choose a project under **Recent projects**, which lists the App Studio projects you worked on before.

App Studio starts the app and its server. When the status shows **Running**, you can continue building.

## Next steps

To test the mobile and desktop versions of your app, see [Preview and test your app](/app-studio/preview-and-test).
