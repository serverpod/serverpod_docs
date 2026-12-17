---
sidebar_position: 3
slug: /preview-and-test
description: Preview and test your app in App Studio in its phone, tablet, and desktop versions, in light and dark mode, and restart it to load your latest changes.
---

# Preview and test your app

import ButtonIcon from '@site/src/components/ButtonIcon';

The preview runs your app inside App Studio, which lets you test it as you build. Use the controls in the panel on the left to change how your app is displayed or to restart it.

![The App Studio preview with a CRM app in the desktop view. The panel on the left shows the restart, device, and theme controls.](/img/app-studio/app-in-preview-desktop.webp)

## Switch between phone, tablet, and desktop

Use the device buttons at the bottom of the panel to check each version of your app:

- <ButtonIcon name="mobile" /> **Phone** shows your app on a phone.
- <ButtonIcon name="tablet" /> **Tablet** shows your app on a tablet.
- <ButtonIcon name="desktop" /> **Desktop** shows the desktop version of your app.

To turn the phone or tablet sideways, click **Rotate Device**.

To give your app more room, click <ButtonIcon name="panel" /> **Minimize panel**. The panel shrinks to a strip of icons. To open it again, click the same button at the top of the strip.

## Switch between light and dark mode

Use the theme buttons to check how your app looks in each mode:

- <ButtonIcon name="light" /> **Light** shows your app in light mode.
- <ButtonIcon name="dark" /> **Dark** shows your app in dark mode.

If your app looks the same in both, ask your AI agent to add the missing mode.

## Restart your app

App Studio updates the preview as your agent makes changes. If a change doesn't show up or your app stops working, use one of the restart buttons:

- <ButtonIcon name="hot-restart" /> **Hot restart** quickly restarts your app and server with the latest code.
- <ButtonIcon name="full-restart" /> **Full restart** stops your app and server, then builds and starts them again.

When the server, the database, and the app show **Running**, your app is ready to use again.

If your app still doesn't work, click <ButtonIcon name="logs" /> **Show logs** to see what went wrong.

## Next steps

When your app is ready to share, [publish it to Serverpod Cloud](/appstudio/deploy).
