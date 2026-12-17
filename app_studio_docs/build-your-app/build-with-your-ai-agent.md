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

   ![The App Studio home screen with the New Project and Open Project buttons and the list of recent projects.](/img/app-studio/home-screen.webp)

2. **Enter the project details**

   Enter a **Project name**. Use lowercase letters, numbers, and underscores, starting with a letter.

   Under **Location**, keep the suggested folder or click **Choose** to select another one.

   Under **External AI editor**, select your AI coding editor. App Studio sets up the project with the skills and MCP servers that the editor's AI agent needs to build your app.

   Click **Create**.

   ![The New Project screen with fields for the project name, the location, and the external AI editor.](/img/app-studio/new-project.webp)

3. **Wait for the project to start**

   App Studio builds and starts the sample app and its server. The first run takes a minute or two.

   While you wait, you can click **Prompt Generator** to turn your idea into a prompt, or click **Dismiss** to continue.

   When the project has started, the server, the database, and the app show **Running** in the panel on the left, and the sample app appears in the preview.

   A **Your project has started** dialog also opens. Click **Dismiss** to try the sample app first, and open the project in your editor in the next section.

   ![App Studio with the server, the database, and the sample app running, and the sample app in the phone preview.](/img/app-studio/sample-app-running.webp)

4. **Try the sample app**

   In the sample app, enter your name and click the **Send** icon or press **Enter**.

   The server responds with `Hello [your_name]`, which confirms that the app and its server are running.

</div>

## Prompt your agent

<div className="steps">

1. **Open the project in your editor**

   At the top of the App Studio panel, click the button for the editor you selected. For example, if you selected Claude Code, click **Open in Claude Code**.

2. **Describe what you want to build**

   Enter your prompt to instruct the AI agent to build your app. If you don't have a prompt yet, try this example:

   ```text
   Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek theme with vibrant accent colors, compact layouts, and data-rich dashboards.
   ```

3. **Review the result and keep prompting**

   As your agent builds, App Studio recompiles the app and updates the live preview with each change.

   Keep prompting your agent to make changes or add features. If a change doesn't show up in the preview, [restart your app](/appstudio/preview-and-test#restart-your-app).

</div>

## Continue an existing project

On the home screen, you can continue a project in two ways:

- Click **Open Project** and select a project folder on your computer. This can be a Serverpod project that you didn't create in App Studio.
- Choose one of your recent projects, which App Studio lists on the home screen.

App Studio starts the app and its server. When the server, the database, and the app show **Running**, you can continue building.

:::note

A project copied with Git or as a zip file has no `config/passwords.yaml` in its server folder, because Git ignores that file. Without it, the server fails to start. Add the file before you open the project, as described in [Manage secrets](/concepts/server-fundamentals/configuration#manage-secrets).

:::

## Next steps

To test the phone, tablet, and desktop versions of your app, see [Preview and test your app](/appstudio/preview-and-test).
