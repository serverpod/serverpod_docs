---
description: Offline sync setup covers the packages to add, the synced table models, the local database on the device, and the sync with the server.
---

# Set up offline sync

To set up offline sync, you add the offline sync packages, mark the tables to sync, open a local database on the device, and start the sync. Your app then reads and writes synced data on the device, and the sync keeps it up to date with the server.

## Before you start

- Your app signs users in with the [authentication module](../../../authentication/get-started). Offline sync doesn't work with the legacy auth module.

## Add the packages

Offline sync is a [module](../../../server-fundamentals/modules) with two packages, one for your server and one for your app. Add the server package to your server project, and the client package to your client project and your Flutter app. Also add `serverpod_database` to your client project, because the generated code for synced tables uses it. Run these commands from your project's root folder:

```bash
cd my_project_server
dart pub add serverpod_offline_sync_server

cd ../my_project_client
dart pub add serverpod_offline_sync_client
dart pub add serverpod_database

cd ../my_project_flutter
flutter pub add serverpod_offline_sync_client
```

The `pub add` command picks the newest version that works with your project's Serverpod version.

## Mark the tables to sync

Offline sync only syncs the tables you mark. Mark each one, then regenerate the code and migrate the database:

1. Set `database: sync` on each table model whose data should sync:

   ```yaml
   class: Task
   table: task
   database: sync
   fields:
     title: String
     done: bool, default=false
   ```

2. Save the file. With `serverpod start` running, Serverpod regenerates the code. If a model breaks one of the [rules for synced tables](modeling#rules-for-synced-tables) that code generation checks, the terminal shows the error.
3. In the `serverpod start` terminal, press **M** to create and apply the migration. If you don't use `serverpod start`, follow [Migrations](../migrations) instead.

The generated `Task` class differs from a normal table's class in two ways:

- **UUID ids instead of numbers:** Devices create rows while offline, so each row needs an id that no other device will make.
- **An extra `spaceId` field:** It records who the row is shared with. Offline sync sets it, so don't set it yourself.

:::note
Your server needs no code of its own to sync. If your server code reads or writes synced tables, follow [Read and write on the server](spaces#read-and-write-on-the-server).
:::

## Open the local database

After the user signs in, open the local database with `createSyncSession`, not `createSession`. Pass the user's id as `persistentUserId`:

```dart
import 'package:serverpod_offline_sync_client/serverpod_offline_sync_client.dart';

final userId = client.auth.authInfo!.authUserId;
final session = await client.createSyncSession(
  await resolveDatabasePath('tasks_$userId.db'),
  isDebugMode: kDebugMode,
  persistentUserId: userId,
);
```

The `resolveDatabasePath` helper comes from [Create a session](../client-side-database#create-a-session).

The session works like any [client-side database](../client-side-database) session, including device migrations and the extra files web apps need. These points are specific to offline sync:

- **Writes go to the user's [personal space](spaces#personal-and-shared-spaces) by default.** Reads include every space the user belongs to. To write to a shared space, see [Share data with spaces](spaces).
- **One file per user keeps accounts apart.** A file named after the user, like `tasks_$userId.db`, gives each account on the device its own data.
- **The database opens offline.** Only syncing needs the server.
- **The session type is `OfflineSyncDatabaseSession`.** Use that type, not `ClientDatabaseSession`, for fields and parameters that hold the session.
- **A watch updates when a sync brings in changes.** To keep a widget up to date, [watch](../crud#watching-rows) a query.

## Start the sync

Call `syncOnce` to sync once, for example on pull-to-refresh, or `syncContinuously` to keep syncing while the app runs:

```dart
// Sync once. Throws if the sync fails.
await client.offlineSync.syncOnce(session);

// Or keep syncing until you cancel.
final subscription = client.offlineSync.syncContinuously(session);
```

A continuous sync sends and receives changes as they happen, until you cancel it or the connection drops.

## Check that sync works

To confirm sync works, make a change on one device and check that it reaches another:

1. Sign in as the same user on two devices, such as two simulators.
2. Start the sync on both devices.
3. Add a task on one device. It appears on the other device after both have synced.

## Restart after the connection drops

A continuous sync stops when the connection drops, and it doesn't restart by itself. To find out when it stops, await `subscription.done`. The `await` throws if the sync failed. Start a new sync after a short pause:

```dart
var _syncing = false;
OfflineSyncSubscription? _subscription;

Future<void> keepSyncing() async {
  _syncing = true;
  while (_syncing) {
    _subscription = client.offlineSync.syncContinuously(session);
    try {
      await _subscription!.done;
    } on OfflineSyncTablesHashMismatchException {
      // The app and the server have different synced schemas.
      // Retrying won't help, so ask the user to update the app.
      _syncing = false;
    } catch (_) {
      // The connection dropped or the sync failed. Try again after a pause.
    }
    if (_syncing) await Future<void>.delayed(const Duration(seconds: 5));
  }
}

Future<void> stopSync() async {
  _syncing = false;
  await _subscription?.cancel();
}
```

Call `keepSyncing` after the user signs in.

## Close the database

When the user signs out, stop the sync before you close the session:

```dart
await stopSync();
await session.close();
```

## Troubleshooting

- **Sync fails with `ServerpodClientUnauthorized`.** The user isn't signed in, and sync only works for a signed-in user. Start the sync after the user signs in.
- **Sync fails with `OfflineSyncTablesHashMismatchException`.** The app and the server have different versions of the synced tables, because one of them is out of date. Update the one that's behind. See [Change a synced schema](schema-changes).
- **Sync throws `This database session is not wrapped with OfflineSyncDatabaseSession`.** The session came from `createSession`, which opens a local database without sync. Open the database with `createSyncSession` instead.
- **A server write throws `No user clock found for transaction or persistent user ID`.** Your server code wrote to a synced table outside `transactionForUser`. Run the write inside `transactionForUser`, as [Read and write on the server](spaces#read-and-write-on-the-server) shows.

## Related

- [Offline sync](../offline-sync): how merges behave and the rules every write follows.
- [Model synced data](modeling): the rules for synced tables, and patterns that keep edits from being lost, mixed, or duplicated.
- [Share data with spaces](spaces): shared spaces, and how server code reads and writes synced tables.
- [Test offline sync](testing): offline sync in `withServerpod` tests.
