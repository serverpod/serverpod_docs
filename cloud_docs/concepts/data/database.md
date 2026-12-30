---
sidebar_position: 1
slug: /concepts/database
title: Database
description: How Serverpod Cloud's managed PostgreSQL works, including provisioning, automatic server credentials, migrations on deploy, backups, user access, and resetting the database.
---

# Database

Most Serverpod apps need to persist data (user accounts, orders, session state). Serverpod Cloud can provision and run a managed PostgreSQL database alongside your project, so you don't have to set up or maintain Postgres yourself. When the database is enabled, Cloud handles provisioning, connection details for your server, migrations on every deploy, and backups if your plan includes them. Direct access from tools like `psql` or a GUI client is opt-in and requires a database user that you create yourself.

The managed database runs on PostgreSQL 17 with TLS required, connection pooling, and autoscaling compute.

## Enable the database

The database is opt-in. You choose whether to enable it when you create the project, in one of two ways:

- **With `serverpod cloud launch`.** It checks your server config for a `database` section and presets the database switch on the console's **New project** page. You can change it there before you create the project.
- **With `serverpod cloud project create`.** Pass `--enable-db`, or `--no-enable-db` if your project doesn't use a database. The flag is **required** and has no default, so you must pass one.

Once a project is created with the database enabled, the database is provisioned automatically and made available to your server on the next deploy.

## How your server connects

When the database is enabled, your deployed Serverpod server receives its connection details as environment variables, injected by Cloud:

| Variable                         | What it holds                          |
| -------------------------------- | -------------------------------------- |
| `SERVERPOD_DATABASE_HOST`        | The database host                      |
| `SERVERPOD_DATABASE_PORT`        | The port (5432 by default)             |
| `SERVERPOD_DATABASE_NAME`        | The database name                      |
| `SERVERPOD_DATABASE_USER`        | The server's database user             |
| `SERVERPOD_DATABASE_REQUIRE_SSL` | Always `true`, because TLS is required |
| `SERVERPOD_PASSWORD_database`    | The server's database password         |

Your server reads these through Serverpod's standard configuration. You don't need to add them to `config/production.yaml` or `passwords.yaml`, because Cloud supplies them at runtime. The server's password is managed by the platform and never exposed to you.

Your server always connects through Serverpod Cloud's connection pool, which reuses open database connections. There is no option to connect without this pool, and you can't change its settings, such as `max_prepared_statements` (how many prepared statements it keeps per connection).

Your server also has its own pool. To change its size, [set the environment variable](/cloud/concepts/passwords-secrets-env-vars#manage-environment-variables) `SERVERPOD_DATABASE_MAX_CONNECTION_COUNT`, then [restart your server](/cloud/concepts/deployments#restart-your-server). By default, Cloud doesn't upload your config files, so setting [`maxConnectionCount`](/concepts/data-and-the-database/database/connection#configure-connection-pool-size) in `config/production.yaml` has no effect.

## Migrations run on every deploy

Cloud applies pending migrations from your project's `migrations/` directory when it deploys your server.

If a migration fails to apply, the server logs `Failed to apply database migrations.` Check the server logs with `serverpod cloud log`, then fix the migration in your project and redeploy. For a step-by-step walkthrough, see [Recover from a failed deploy](/cloud/guides/recover-from-a-failed-deploy).

To undo a migration that already applied, create a forward migration that reverses it. Revert the model change, run `serverpod create-migration`, and redeploy. If the command stops because data would be lost, add `--force`. The forward migration changes the schema only. It does not restore data.

## Backups

Cloud can back up the managed database on demand or on a schedule, and restore it to any snapshot in one step. Backups need the [**Growth** plan](/cloud/concepts/plans-and-billing). See [Database backups](/cloud/concepts/database-backups) for how to set up scheduled backups, take manual snapshots, and restore.

## Access the database directly

You can connect to the managed database from your machine, a GUI client, or `psql` for inspection and debugging. You connect as your own database user, not as your server's, but still go through Serverpod Cloud's connection pool.

The steps:

1. Run `serverpod cloud db connection` to print the host, port, and database name.
2. Run `serverpod cloud db user create <username>` to create a database user. It can read and write data, but it can't create or change tables. The password is shown **once**, so save it.
3. Connect from your client with the host, port, database, your username, and the saved password.

Both commands need to know which project you're working with. From a project directory that's been linked (any project created with `serverpod cloud launch` is linked automatically), the project ID is picked up from `scloud.yaml`. From anywhere else, pass `-p your-project-id`.

If you lose the password, run `serverpod cloud db user reset-password <username>` to reset it. The new password is also shown only once.

Any PostgreSQL-compatible client works. A few popular options:

- [Postico](https://eggerapps.at/postico/), a focused PostgreSQL client for macOS
- [pgAdmin](https://www.pgadmin.org/), the official open-source admin tool
- [DBeaver](https://dbeaver.io/), cross-platform and free for personal use
- [DataGrip](https://www.jetbrains.com/datagrip/), JetBrains' database IDE
- `psql`, the standard PostgreSQL command-line client
- A PostgreSQL VS Code extension if you prefer to stay in your editor

:::warning

Session settings can carry over between direct connections, because they go through the connection pool. A `SET` from one connection, such as a change to `search_path`, can still apply the next time you connect as the same user. Use `SET LOCAL` inside a transaction, so the setting ends with the transaction.

:::

## Reset the database

The `serverpod cloud db wipe` command deletes all tables, all data, and all applied migrations from the managed database. It asks for confirmation by default.

```bash
serverpod cloud db wipe
```

After a wipe, requests that use the database fail, because its tables are gone. Your server applies migrations when it starts, so [restart your server](/cloud/concepts/deployments#restart-your-server) to recreate the tables.

Use this when you want to start clean during development. **Do not wipe a production database.**

## Security

The managed database is built so you don't have to think about credentials in your code or your repo:

- **TLS is required for all connections.** Cloud sets `SERVERPOD_DATABASE_REQUIRE_SSL` to `true` for your server, and the same applies to direct connections from `psql` or a GUI client.
- **The server's password is managed by the platform.** It's never written into your repo and never shown to you. Your server reads it from the injected environment at runtime.
- **Direct access uses separate database users that you create.** The server connects as its own user, not as one you create with `serverpod cloud db user create`. Revoking or rotating a direct-access password doesn't affect the server.

## Performance

The managed database includes infrastructure features you'd otherwise wire up yourself:

- **Connections are pooled.** Your server and any tool that uses the details from `serverpod cloud db connection` connect through Serverpod Cloud's connection pool, so short-lived connections from many clients don't exhaust Postgres connection slots.
- **Compute autoscales.** The database scales compute up and down within bounds set by your plan, so you don't need to provision for peak traffic up front.

## Related

- [CLI reference: `db` command](/cloud/reference/cli/commands/db) for all `db` subcommands and options.
- [Deployments](/cloud/concepts/deployments) for the deploy lifecycle.
