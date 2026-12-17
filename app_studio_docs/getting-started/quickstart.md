---
sidebar_position: 2
sidebar_label: Quickstart
sidebar_class_name: sidebar-icon-quickstart
slug: /quickstart
description: Build a full-stack Flutter and Serverpod app with App Studio and your AI coding editor, then publish it to Serverpod Cloud and share it on the web.
---

# App Studio quickstart

import ButtonIcon from '@site/src/components/ButtonIcon';

Build your idea into a full-stack app with App Studio and your AI coding editor, then share it publicly. You finish with an app that anyone can use on the web.

## Before you start

You need:

- A Mac with Apple silicon, a Windows PC, or a Linux PC.
- An AI coding editor (Antigravity, Claude Code, Codex, Cursor, OpenCode, or VS Code).

## Set up App Studio

<div className="steps">

1. **Download and open App Studio**

   <div className="button-links">

   [Download for macOS](https://serverpod.dev/appstudio-download/macos)
   [Download for Windows](https://serverpod.dev/appstudio-download/windows)
   [Download for Linux](https://serverpod.dev/appstudio-download/linux)

   </div>

   On macOS, unzip the download, move App Studio to the **Applications** folder, and open it.

   On Windows, run the installer and open App Studio.

   On Linux, right-click the AppImage you downloaded and select **Properties**. Turn on **Executable as Program** or **Allow executing file as program**, then open App Studio.

   :::note

   If Git or curl isn't installed on Linux, App Studio shows a command to install them. Copy the command, run it in a terminal, then click **Check again**.

   :::

2. **Review the required tools**

   When App Studio opens, the **Set up your tools** window appears. It checks your computer for the tools required to build apps and marks the ones you already have as **Installed**.

   <div className="info-cards">
   <div>

   **macOS**

   Apple's command line tools, Flutter, and Serverpod

   </div>
   <div>

   **Windows**

   Developer Mode, Git for Windows, Flutter, and Serverpod

   </div>
   <div>

   **Linux**

   System packages, Flutter, and Serverpod

   </div>
   </div>

3. **Install the tools**

   Click **Install** to add the tools you don't have yet. The download can take several minutes.

   When setup finishes, the home screen opens, where you can create a new project or open an existing one.

</div>

## Create a project

<div className="steps">

1. **Start a new project**

   On the home screen, click **New Project**.

   ![The App Studio home screen with the New Project and Open Project buttons and the list of recent projects.](/img/app-studio/home-screen.webp)

2. **Enter the project details**

   Enter a **Project name**. Use lowercase letters, numbers, and underscores, starting with a letter.

   Under **Location**, keep the suggested folder or click **Choose** to select another one.

   Under **External AI editor**, select your AI coding editor.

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

## Build your app

<div className="steps">

1. **Open the project in your editor**

   At the top of the App Studio panel, click the button for the editor you selected. For example, if you selected Claude Code, click **Open in Claude Code**.

2. **Prompt your agent**

   Enter your prompt to instruct the AI agent to build your app. If you don't have a prompt yet, try this example:

   ```text
   Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek theme with vibrant accent colors, compact layouts, and data-rich dashboards.
   ```

   As your agent builds, App Studio recompiles the app and updates the live preview with each change. Keep prompting your agent to make changes or add features.

</div>

## Preview and test your app

Use the controls in the App Studio panel to test your app.

<img src="/img/app-studio/view-controls.webp" alt="The Phone, Tablet, Desktop, Rotate Device, and theme buttons at the bottom of the App Studio panel." width="341" height="121" className="framed-image" />

At the bottom of the panel, these buttons change how your app is displayed:

- <ButtonIcon name="mobile" /> <ButtonIcon name="tablet" /> <ButtonIcon name="desktop" /> **Device buttons** switch between the phone, tablet, and desktop versions of your app.
- **Rotate Device** turns the phone or tablet sideways.
- <ButtonIcon name="light" /> <ButtonIcon name="dark" /> **Theme buttons** switch between light and dark mode.

<img src="/img/app-studio/restart-controls.webp" alt="The Hot restart, Full restart, and Show logs buttons and Open in Claude Code at the top of the App Studio panel." width="359" height="55" className="framed-image" />

At the top of the panel, these buttons restart your app or show its logs:

- <ButtonIcon name="hot-restart" /> **Hot restart** quickly restarts your app and server with the latest code.
- <ButtonIcon name="full-restart" /> **Full restart** stops your app and server, then builds and starts them again.
- <ButtonIcon name="logs" /> **Show logs** opens the logs of your app and server, so you can see what went wrong.

To learn more, see [Preview and test your app](/appstudio/preview-and-test).

## Share your app publicly

Your app is now running on your computer. To share it with other people, publish it to [Serverpod Cloud](/cloud), which hosts it at a public web address.

<div className="steps">

1. **Create a Serverpod Cloud account**

   [Sign up for Serverpod Cloud](https://console.serverpod.dev/). Your first Starter project includes a one-month [free trial](/cloud/concepts/plans-and-billing#free-trial), with no credit card required.

   If you already have an account, skip this step.

2. **Start publishing**

   In the App Studio panel, click **Publish to Cloud**.

   The **Publish to Serverpod Cloud** window opens, and your browser opens the Serverpod Cloud sign-in page.

   ![The Publish to Serverpod Cloud window, waiting for you to sign in to Serverpod Cloud in the browser.](/img/app-studio/publish-to-cloud.webp)

3. **Sign in and create a Serverpod Cloud project**

   In the browser, select your account.

   Enter a **Project ID**, which becomes part of your app's web address. The **Starter** plan is selected by default.

   Click **Launch Project**, then return to App Studio.

4. **Wait for the deployment to finish**

   The **Publish to Serverpod Cloud** window shows the deployment's progress.

   When it finishes, the window shows **Published to Serverpod Cloud**. Your app is live at the **Web** address, `https://<project-id>.serverpod.space`.

   ![The Published to Serverpod Cloud window with the Web, API, and Insights addresses of the deployed app.](/img/app-studio/published-to-cloud.webp)

</div>

You built a full-stack Flutter and Serverpod app with App Studio and published it on the web. To view logs and metrics or add a custom domain, see [Manage your live app](/appstudio/deploy#manage-your-live-app).
