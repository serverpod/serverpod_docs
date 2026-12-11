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

Install App Studio on your computer, then let it set up the development tools required to build and run your apps.

## Before you start

You need:

- A Mac with Apple silicon, a Windows PC, or a Linux PC.
- An AI coding editor (Antigravity, Claude Code, Codex, Cursor, OpenCode, or VS Code).

## Install App Studio

<div className="steps">

1. **Download and open App Studio**

   <Tabs>
   <TabItem value="macos" label="macOS" default>

   <div className="button-links">

   [Download for macOS](https://serverpod.dev/appstudio-download/macos)

   </div>

   Unzip the download, move App Studio to the **Applications** folder, and open it.

   </TabItem>
   <TabItem value="windows" label="Windows">

   <div className="button-links">

   [Download for Windows](https://serverpod.dev/appstudio-download/windows)

   </div>

   Run the installer and open App Studio.

   </TabItem>
   <TabItem value="linux" label="Linux">

   <div className="button-links">

   [Download for Linux](https://serverpod.dev/appstudio-download/linux)

   </div>

   - Right-click the AppImage you downloaded and select **Properties**.
   - Turn on **Executable as Program** or **Allow executing file as program**.
   - Open App Studio.

   If Git or curl isn't installed, App Studio shows a command to install them. Copy the command, run it in a terminal, then click **Check again**.

   </TabItem>
   </Tabs>

</div>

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

   ![The App Studio home screen with the New Project and Open Project buttons.](/img/app-studio/home-screen.webp)

</div>

## Uninstall App Studio

<div className="steps">

1. **Start the uninstall**

   On macOS, open the **App Studio** menu in the menu bar and click **Uninstall**.

   On Windows, open the **Help** menu and click **Uninstall App Studio**.

2. **Choose the tools to remove**

   The window lists the tools App Studio installed, and all of them are selected except Developer Mode. Deselect any tool you want to keep, then click **Uninstall**.

3. **Remove the app**

   When you see that App Studio has been uninstalled, quit it.

   On macOS, drag App Studio to the Trash.

   On Windows, uninstall it from **Settings** > **Apps** > **Installed apps**.

</div>

Your projects stay in the folders where you saved them.

## Next steps

To start building your app, [create a project](/app-studio/build#create-a-project).
