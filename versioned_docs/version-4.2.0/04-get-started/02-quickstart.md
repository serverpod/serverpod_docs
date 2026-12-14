---
sidebar_label: Quickstart
sidebar_class_name: sidebar-icon-quickstart
slug: /quickstart
---

<!-- markdownlint-disable MD041 -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Quickstart

Build and deploy a full-stack Flutter and Serverpod app, hosted on the web, in 10–15 minutes.

## Prerequisites

- [Flutter](https://docs.flutter.dev/get-started/install) 3.44.4 or later (which includes Dart 3.12.2 or later). To check your version, run `flutter doctor`.
- An AI coding editor, such as Claude Code, Cursor, or Antigravity.

## Install Serverpod

:::tip One-command setup
On macOS (Apple silicon) and Linux (x86_64), one command installs Flutter if you have none and the Serverpod CLI, then sets up your PATH:

```bash
curl -fsSL https://serverpod.dev/install.sh | sh
```

Open a new terminal afterwards and continue with [Create your project](#create-your-project). See [Installation](./01-installation.md) for details.
:::

:::warning
If you installed an earlier version of Serverpod with `dart pub global activate`, remove it before you install:

```bash
$ dart pub global deactivate serverpod_cli
```

:::

1. Install the Serverpod CLI:

    ```bash
    $ dart install serverpod_cli
    ```

    The install ends with a warning that its folder is not on your `PATH`. The next step fixes that.

2. To make the `serverpod` command available in new terminals, add the Dart install directory to your `PATH`:

    <Tabs groupId="os">
      <TabItem value="macos" label="macOS" default>
    Run this in your terminal:

    ```bash
    $ echo 'export PATH="$PATH:$HOME/Library/Application Support/Dart/install/bin"' >> ~/.zshrc
    ```

      </TabItem>
      <TabItem value="linux" label="Linux">

    If your shell is bash, run:

    ```bash
    $ echo 'export PATH="$PATH:${XDG_STATE_HOME:-$HOME/.local/state}/Dart/install/bin"' >> ~/.bashrc
    ```

    If your shell is zsh, run:

    ```bash
    $ echo 'export PATH="$PATH:${XDG_STATE_HOME:-$HOME/.local/state}/Dart/install/bin"' >> ~/.zshrc
    ```

    If your shell is fish, run:

    ```bash
    $ fish_add_path ~/.local/state/Dart/install/bin
    ```

      </TabItem>
      <TabItem value="windows" label="Windows">

   Run this in PowerShell:

   ```powershell
   [Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path", "User") + ";$env:LOCALAPPDATA\Dart\install\bin", "User")
   ```

      </TabItem>
    </Tabs>

3. Open a new terminal and verify the installation:

    ```bash
    $ serverpod
    ```

    You'll see a list of Serverpod commands. On the first run, Serverpod also opens a welcome page in your browser.

## Create your project

1. Create a new Serverpod project:

    ```bash
    $ serverpod quickstart my_project
    ```

2. On the interactive screen, use the arrow keys to move to your editor or agent, press **Space** to select it, then press **Enter** to create the project.

3. Open the project's root folder, `my_project`, in your editor.

:::important
**If you use Cursor**, turn on the Serverpod and Dart MCP servers. Open **Customize** in the sidebar, click **MCPs**, and turn on both servers.
:::

## Start your server and app

In your terminal, go to the project folder and run [`serverpod start`](./concepts/server-fundamentals/running-your-server):

```bash
$ cd my_project
$ serverpod start
```

This starts your backend server, Flutter app, and database. When startup is finished, the sample app opens in your browser. Type your name and press **Enter**. The server responds with a personalized greeting, `Hello [your_name]`.
Keep this terminal running. It watches your files and reloads your app whenever you save a change.

## Build your app

Instruct your agent to build your app. Here are a few prompts that you can try:

<Tabs>
  <TabItem value="jobs" label="Job board" default>

> _Build a professional job marketplace where employers post openings and manage applications, while job seekers browse listings. Use an editorial-inspired design with bold typography._

  </TabItem>
  <TabItem value="crm" label="CRM">

> _Build a modern CRM for a B2B sales team. Users can manage companies, contacts, and deals. Use a sleek dark theme with vibrant accent colors, compact layouts, and data-rich dashboards._

  </TabItem>
  <TabItem value="social" label="Social network">

> _Build a modern social network where users share posts, follow each other, comment, and react. Give it a bold consumer-app style with colorful gradients, large avatars, and playful animations._

  </TabItem>
</Tabs>

The agent will start building your app. It will manage your database and perform a hot reload when the app is complete.

:::tip

- If your app uses authentication, the verification code appears as an alert in the terminal running `serverpod start` and as a [desktop notification](./concepts/server-fundamentals/running-your-server#show-alerts-as-desktop-notifications). Press the `C` key in the terminal to copy the code.
- If the agent fails to reload the app, press the `R` key in the terminal running `serverpod start` to force a restart of the server and the app.

:::

## Deploy your app to Serverpod Cloud

Deploy your app to [Serverpod Cloud](/cloud), the hosting platform run by the Serverpod team, to make it publicly accessible. Your first project can start with a one-month [free trial](/cloud/concepts/plans-and-billing#free-trial) with no credit card required.

1. Create an account in the [Serverpod Cloud console](https://console.serverpod.dev/).

2. Open a second terminal. From the project folder, run:

   ```bash
   $ serverpod cloud launch
   ```

3. Select your account from the browser window that opens, then return to your terminal once you see _Login successful_.
4. When the terminal asks _Open the browser and create a new Serverpod Cloud project?_, press **Enter**. Your browser opens the project creation page.
5. The console suggests a **Project ID**, which becomes your public URL. Change it if the console says the name is taken, keep the **Starter** plan, and click **Launch Project**.
6. Return to your terminal while the CLI packages and deploys your app.

When rollout finishes, your web app is live at `https://<project-id>.serverpod.space`. To deploy updates later, run `serverpod cloud launch` again from your project folder.

## Next steps

- [Learn how Serverpod works](./03-how-it-works.md): See how your agent builds with Serverpod, and how endpoints, data models, and the database fit together.
- [Monitor your app](/cloud): Use the Logs, Sessions, and Metrics tabs in the [Serverpod Cloud console](https://console.serverpod.dev/).
- Have feedback or questions? Tell us on [Discord](https://serverpod.dev/discord) or open an issue on [GitHub](https://github.com/serverpod/serverpod). Pull requests are welcome.

Happy building with Serverpod 4!
