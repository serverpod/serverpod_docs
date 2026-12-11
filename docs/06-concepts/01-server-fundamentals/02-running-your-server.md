---
description: The serverpod start command runs your project in development, with code generation, hot reload, the database, migrations, and the Flutter app in one terminal.
---

# Running your server

As you build, one command runs your server, database, and app together. When you save a file, it regenerates code and hot reloads your running server and app. The `serverpod start` command generates the latest code first, then runs everything inside a single interactive terminal.

Run it from your project's root folder or one of its package folders:

```bash
serverpod start
```

The interactive terminal shows a tab for the server and for each running app, with the most common actions along the bottom. Shortcuts are unshifted key presses: **M** means typing a lowercase `m`, while **Shift+M** produces the capital and triggers the variant. Press **H** for the full list of shortcuts, and **Q** to stop the session. If a session is already running for the project, `serverpod start` attaches to it instead of starting a second one. See [Run the stack in the background](#run-the-stack-in-the-background). While the session runs, it also exposes an MCP endpoint that AI agents can use to drive it. See the [`serverpod mcp-server` reference](../cli/commands/mcp-server).

New projects use an embedded PostgreSQL database that the server manages for you, so there is nothing else to start. See [Database backends](./configuration#database-backends) for how it is configured and how to use an external database instead.

Use `serverpod start` for local development only. To run your server in production, deploy it instead. See [Deploy to Serverpod Cloud](../../deployments/deploy-to-serverpod-cloud) or [Custom hosting](../../deployments/custom-hosting/choosing-a-strategy).

## Save a file to hot reload

By default, `serverpod start` watches your project. What happens when you save depends on the file:

- **Server code:** hot reloads, and restarts the server if the reload fails.
- **New endpoints:** regenerates the client and hot reloads, but the running app keeps the client it created at startup. Press **R** to hot restart the app before calling the new endpoint. New methods and signature changes on an existing endpoint need no extra step.
- **Models:** regenerates code and hot reloads. The database does not change until you [apply a migration](#manage-migrations-from-the-terminal).
- **Flutter app code:** hot reloads the running apps.
- **Static web files:** refreshes the browser.
- **Dependencies:** loads them in place. The server restarts only for native assets. Flutter apps hot restart for pure Dart packages and relaunch for native ones.
- **Flutter assets and fonts:** relaunches the app.
- **Configuration:** not watched, so press **R** after editing `config/`.

The **R** key adapts to the situation. In watch mode, where saves already hot reload, **R** performs a hot restart: use it when a change cannot be hot reloaded, such as code that only runs at startup. If the project has errors instead, the session stays open and tells you what failed; the server boots automatically once a save fixes the errors, or press **R** to retry the build and start.

If the session keeps reporting compilation errors you already fixed, stop it, run [`serverpod clean`](../cli/commands/clean) to delete the cached server build, and start it again.

To start without watching, pass `--no-watch`. Nothing reloads on save; there, **R** hot reloads on demand, and **Shift+R** restarts the server.

## Manage migrations from the terminal

Every time `serverpod start` boots the server, including restarts, it applies any pending migrations. While it runs, you handle further schema changes from the terminal without leaving the session:

- **M** creates a migration from your current model changes and applies it.
- **P** creates a repair migration to reconcile a database that has drifted from your migrations, and applies it. This shortcut is not shown in the bottom bar; press **H** to see it listed.
- **A** applies pending migrations. Use it to retry after a failed apply.

Hold **Shift** with **M** or **P** to force the migration past Serverpod's data-loss warning. A forced migration is applied immediately and **can permanently delete data**, so use it carefully. **Shift+M** still creates nothing when your models have no changes. For an empty migration, run [`serverpod create-migration --empty`](../cli/commands/create-migration). **Shift+P** creates a repair migration even when the database has not drifted. For how migrations work, see [Migrations](../data-and-the-database/database/migrations).

## Choose a run mode

By default, `serverpod start` runs in the `development` run mode. To start in another mode, forward a `--mode` argument to the server after `--`:

```bash
serverpod start -- --mode staging
```

The run mode selects which configuration and passwords the server loads. See [Run modes](./configuration#run-modes) for what each mode reads. Flutter apps only launch in the `development` run mode.

## Choose the server entry point

By default, `serverpod start` runs `bin/main.dart` in the server package. To run another entry point, pass its path relative to the server package with `--target`:

```bash
serverpod start --target bin/main_enterprise.dart
```

See [The server entry point](./your-serverpod-project#the-server-entry-point) for what `bin/main.dart` does.

## Choose which Flutter apps start

The `serverpod: flutter_apps:` block in the server's `pubspec.yaml` lists the Flutter apps that `serverpod start` can run. Each one has its own entry, keyed by an id you choose. New projects with a Flutter app include this block:

```yaml
serverpod:
  flutter_apps:
    my_project:
      path: ../my_project_flutter
      displayName: "My project app"
      auto_launch: true
      target: lib/driver.dart
```

Each entry accepts these keys:

| Key | Description |
| --- | --- |
| `path` | Required. The Flutter package folder, relative to the server package. |
| `displayName` | The name on the app's tab. Defaults to the app id. |
| `auto_launch` | Set to `true` to launch the app when the session starts. Defaults to `false`. |
| `device` | The `flutter run -d` device, for example `chrome` or `macos`. Without it, the app runs on Flutter's web server and opens in your browser. |
| Any other key | Passed to `flutter run` as a flag. For example, `target: lib/driver.dart` becomes `--target=lib/driver.dart`, and `release: true` becomes `--release`. |

Apps without `auto_launch: true` stay stopped when the session begins. To run one, press **Ctrl+R** in the `serverpod start` terminal and pick it from the app launch panel.

Without a `flutter_apps` block, `serverpod start` launches the `<project>_flutter` package beside your server, when that package exists.

In watch mode, adding or removing an app takes effect when you save. A running app keeps its old settings until you restart it from the same panel.

## Run the server on its own

By default, `serverpod start` also runs the Flutter apps [set to launch automatically](#choose-which-flutter-apps-start). To start only the server, disable that:

```bash
serverpod start --no-flutter
```

You can still launch an app on demand: press **Ctrl+R** in the terminal to open the app launch panel.

If your project has a Docker Compose file (`docker-compose.yaml`, `compose.yaml`, or another standard name), `serverpod start` brings it up automatically when your database is a Postgres on `localhost` with no `dataPath`, and stops the services it started when the session ends. When that does not apply, for example an embedded or remote database with [Redis](../operations/redis) in Compose, pass `--docker` to start the stack anyway, or `--no-docker` to keep it off.

To run without the interactive terminal, pass `--no-tui`. When the output is not a terminal, for example in CI, `serverpod start` falls back to plain output on its own.

## Run the stack in the background

The server, database, and Flutter apps run in a background process called the runner. The `serverpod start` terminal attaches to it. To start the runner without a terminal, for example from a script or an AI agent, run this from your project's root folder or one of its package folders:

```bash
serverpod runner start
```

The command returns once the server is up and prints its addresses. It takes the same options as `serverpod start`, such as `--no-watch` and `--target`. Flutter apps [set to launch automatically](#choose-which-flutter-apps-start) wait until a terminal attaches.

Manage the running stack with these commands:

| Command | What it does |
| --- | --- |
| `serverpod start` or `serverpod runner attach` | Opens the interactive terminal on the running stack. |
| `serverpod runner status` | Prints the stack's state, the API, Insights, web, and database addresses, and the path to its log file. |
| `serverpod runner stop` | Stops the stack. |

In a terminal that attached to a stack it did not start, **Q** asks before stopping it: press **Q** again to leave the stack running, or **Shift+Q** to stop it.

Each server package runs one stack. A `serverpod start` with options that differ from the running stack's, such as `--no-watch`, fails and names the differences, so stop the stack first to change them. When another stack on the machine, for example in another worktree, holds the configured ports, the new stack moves to free ones. Check `serverpod runner status` for the addresses in use.

## Show alerts as desktop notifications

Alerts, such as the email verification codes your server logs in development, appear in the `serverpod start` terminal. When you can't see that terminal, for example while an AI agent runs the stack, `serverpod start` can also show each alert as a desktop notification. New projects turn this on in the server's `pubspec.yaml`:

```yaml
serverpod:
  enable_development_notifications: true
```

To turn notifications on in an existing project, add this key, then press **R** to restart the server, or **Shift+R** if you started with `--no-watch`. To turn them off, set the key to `false` or remove it.

Notifications only appear in the `development` run mode, and never in CI or over SSH. On macOS, Windows, and WSL, they need no setup. On Linux, they need the `notify-send` command and a running notification service. Your operating system's notification settings can still hide them.

To raise an alert from your own server code, call `session.alert`. In the terminal, **C** copies the part in angle brackets:

```dart
session.alert('Invite code for $email: <$code>');
```

## Run the server directly

Outside `serverpod start`, the server is a plain Dart program you can run yourself from the server package directory:

```bash
dart run bin/main.dart --apply-migrations
```

The server accepts arguments that control how it starts: `--mode` selects the run mode, `--role` selects the [server role](#choose-a-server-role), and `--apply-migrations` applies pending migrations during startup. Without `--apply-migrations`, the server still checks the database schema at startup. On a mismatch, it logs a warning and keeps running. See the [run options reference](../lookups/configuration-reference#run-options) for the full list, and the [Deploy](../../deployments/deploy-to-serverpod-cloud) section for running in production.

## Choose a server role

In production, the `--role` argument controls which parts of the server run:

- **`monolith`** (default) runs everything: the API, Insights, and web servers, plus [future calls](../scheduling/overview) and [health checks](../operations/health-checks).
- **`serverless`** serves requests only. Future calls and [health metric collection](../operations/health-checks#health-metrics) are disabled, which fits platforms that start and stop instances on demand. The health probes still answer.
- **`maintenance`** starts no servers. It performs one-shot work and exits, which fits CI jobs and scheduled maintenance tasks. With `--apply-migrations` or `--apply-repair-migration`, it applies the migrations and does nothing else. Without those flags, it runs any due future calls and one round of health checks. If a migration fails, or the database doesn't match the latest migration afterward, the process exits with code 1 in every run mode.

## Run code on shutdown

Register a shutdown task to do cleanup work when the server stops, such as flushing state or releasing an external resource. Tasks run after the server stops accepting requests but before the database and Redis connections close, so they can still use them.

:::warning
Shutdown tasks are an experimental API and can change in a breaking way in any minor release.
:::

Register them on the `Serverpod` instance in `lib/server.dart`, where you create it:

```dart
pod.experimental.shutdownTasks.addTask(#taskIdentifier, () async {
  // Your shutdown logic here.
});
```

Each task is registered under an identifier you choose, used in log messages and to remove the task again. Any object works; `#taskIdentifier` above is a Dart symbol, which is a convenient way to write a constant name.

```dart
pod.experimental.shutdownTasks.removeTask(#taskIdentifier);
```

Registering two tasks under the same identifier throws a `StateError`. All tasks run concurrently, and the server waits for them all before shutting down. A task that throws does not stop the shutdown, but the error is logged and the process exits with a non-zero code, which a host reading exit status will treat as a failed shutdown.

## Related

- [`serverpod start` reference](../cli/commands/start): every command-line option.
- [Configuration](./configuration): the run modes and files the server loads on start.
- [Migrations](../data-and-the-database/database/migrations): how schema changes reach the database.
- [Deploy to Serverpod Cloud](../../deployments/deploy-to-serverpod-cloud): run your server in production instead of locally.
