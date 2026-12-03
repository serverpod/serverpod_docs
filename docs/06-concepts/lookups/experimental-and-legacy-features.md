---
description: The Serverpod features that are experimental or legacy, what each status means for a project, and the page that documents each one.
---

# Experimental and legacy features

Most Serverpod features are stable. An experimental feature can change in a breaking way, or be removed, in a future version. A legacy feature keeps working, and new projects use its replacement.

Each feature below links to the page that documents it:

| Feature                                                                                            | Status       | What it does                                                                                                                       |
| -------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| [Offline sync](../data-and-the-database/database/client-side-database#sync-tables-with-the-server) | Experimental | Syncs tables marked `database: sync` between the device and the server, including changes made offline.                            |
| [Anonymous sign-in](../authentication/providers/anonymous/setup)                                   | Experimental | Creates accounts without any credentials, so people can try an app before they register.                                           |
| [Passkey sign-in](../authentication/providers/passkey/setup)                                       | Experimental | Signs people in with passkeys instead of passwords.                                                                                |
| [Exception monitoring](../operations/exception-monitoring)                                         | Experimental | Sends exceptions to a monitoring service as they happen.                                                                           |
| [Shutdown tasks](../server-fundamentals/running-your-server#run-code-on-shutdown)                  | Experimental | Runs code when the server shuts down.                                                                                              |
| [Legacy auth migration packages](../../upgrading/migrate-from-legacy-auth)                         | Experimental | Moves an app from the legacy auth module to the current one, with `serverpod_auth_bridge` and `serverpod_auth_migration`.          |
| [Legacy auth module](../authentication/legacy/setup)                                               | Legacy       | Adds sign-in through the `serverpod_auth` packages. New projects use the [current authentication module](../authentication/setup). |

## Related

- [Breaking changes in 4.0](../../upgrading/breaking-changes-in-four): the features removed in Serverpod 4, such as legacy streaming endpoints, and what replaces each one.
- [Configuration](../server-fundamentals/configuration#experimental-features): the experimental runtime APIs, and the removed `experimental_features` switch.
