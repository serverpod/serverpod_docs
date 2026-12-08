---
sidebar_position: 3
slug: /preview-and-test
description: Test your app in the App Studio preview. Switch between mobile and desktop screens, try light and dark mode, and restart the app and its server.
---

# Preview and test your app

import ButtonIcon from '@site/src/components/ButtonIcon';

The preview runs the web version of your app inside App Studio, which lets you try it out as you build. Use the controls at the top right to change how your app is displayed or to restart it.

![The App Studio preview with the sample app in the mobile view. The preview and restart controls are at the top right.](/img/app-studio/preview.png)

## Change the screen size

Use the device buttons to check how your app looks on different screens:

- <ButtonIcon name="mobile" /> **Mobile** shows your app on a mobile screen.
- <ButtonIcon name="mobile-landscape" /> **Mobile landscape** shows your app on a mobile screen turned sideways.
- <ButtonIcon name="desktop" /> **Desktop** shows your app on a desktop screen.

To hide the App Studio toolbar and see only your app, click <ButtonIcon name="minimize" /> **Minimize preview**.

## Switch between light and dark mode

Use the theme buttons to check how your app looks in each mode:

- <ButtonIcon name="light" /> **Light** shows your app in light mode.
- <ButtonIcon name="dark" /> **Dark** shows your app in dark mode.

If your app looks the same in both, ask your AI agent to add the missing mode.

## Restart your app

App Studio updates the preview as your agent makes changes. If a change doesn't show up or your app stops working, use one of the restart buttons:

- <ButtonIcon name="hot-restart" /> **Hot restart** quickly restarts your app and server with the latest code.
- <ButtonIcon name="full-restart" /> **Full restart** stops your app and server, then builds and starts them again.

When the status shows **Running**, your app is ready to use again.
