---
sidebar_position: 3
slug: /preview-and-test
description: Preview and test your app in App Studio in its mobile and desktop versions, in light and dark mode, and restart it to load your latest changes.
---

# Preview and test your app

import ButtonIcon from '@site/src/components/ButtonIcon';

The preview runs your app inside App Studio, which allows you to test it out as you build. Use the controls at the top right to change how your app is displayed or to restart it.

![The App Studio preview with a CRM app in the desktop view. The preview and restart controls are at the top right.](/img/app-studio/app-in-preview-desktop.webp)

## Switch between mobile and desktop

Use the device buttons to check each version of your app:

- <ButtonIcon name="mobile" /> **Mobile** shows the mobile version of your app.
- <ButtonIcon name="mobile-landscape" /> **Mobile landscape** shows the mobile version turned sideways.
- <ButtonIcon name="desktop" /> **Desktop** shows the desktop version of your app.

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

## Next steps

When your app is ready to share, [publish it to Serverpod Cloud](/app-studio/deploy).
