---
sidebar_position: 1
sidebar_label: Installation
sidebar_class_name: sidebar-installation-icon
slug: /installation
description: Install App Studio on your computer, then let it set up Flutter, Serverpod, and the other tools you need to build and run full-stack apps.
---

# Installation

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

App Studio sets up your development environment for you. Download and open it, and it installs Flutter, Serverpod, and the other tools you need to start building apps.

## Before you start

You need:

- A Mac with Apple silicon, a Windows PC, or a Linux PC.
- An AI coding editor (Antigravity, Claude Code, Codex, Cursor, OpenCode, or VS Code).

## Install App Studio

Download App Studio for your operating system.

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

## Set up your tools

<div className="steps">

1. **Review the required tools**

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

2. **Install the tools**

   Click **Install** to add the tools you don't have yet. The download can take several minutes.

   If your computer asks for permission during setup, approve it.

   When setup finishes, the home screen opens, where you can create a new project or open an existing one.

   ![The App Studio home screen with the New Project and Open Project buttons and the list of recent projects.](/img/app-studio/home-screen.webp)

</div>

## Uninstall App Studio

<Tabs>
<TabItem value="macos" label="macOS" default>

<div className="steps">

1. **Start the uninstall**

   Open the **App Studio** menu in the menu bar and click **Uninstall**.

2. **Choose the tools to remove**

   The window lists the tools App Studio installed, and all of them are selected. Deselect any tool you want to keep, then click **Uninstall**.

3. **Remove the app**

   When you see that App Studio has been uninstalled, quit it, then drag the app to the Trash.

</div>

</TabItem>
<TabItem value="windows" label="Windows">

<div className="steps">

1. **Start the uninstall**

   Open the **Help** menu and click **Uninstall App Studio**.

2. **Choose the tools to remove**

   The window lists the tools App Studio installed, and all of them are selected except Developer Mode. Deselect any tool you want to keep, then click **Uninstall**.

3. **Remove the app**

   When you see that App Studio has been uninstalled, quit it, then remove the app from **Settings** > **Apps** > **Installed apps**.

</div>

</TabItem>
<TabItem value="linux" label="Linux">

App Studio doesn't remove the tools it installed on Linux. To remove App Studio itself, open the **Help** menu and click **Remove from Applications**, which takes it out of your app launcher, then delete the AppImage file. If you added App Studio to your launcher with another tool, such as Gear Lever or AppImageLauncher, remove it with that tool instead.

</TabItem>
</Tabs>

Your projects stay in the folders where you saved them.

## Next steps

To start building your app, [create a project](/appstudio/build#create-a-project).
