---
description: Offline sync tests that use withServerpod need offline sync turned on in the test group, a server session for synced writes, and rollbacks turned off.
---

# Test offline sync

The [`withServerpod`](../../../testing/get-started) test helper starts a test server without offline sync, which your real server gets from its generated code. Turn offline sync on in each test group that uses synced tables.

## Turn on offline sync in a test group

Pass the offline sync [database interceptor](../database-interceptors) to `withServerpod`, initialize offline sync on the test server, and create a server session for synced reads and writes:

```dart
import 'package:my_project_server/src/generated/protocol.dart';
import 'package:serverpod/serverpod.dart';
import 'package:serverpod_offline_sync_server/serverpod_offline_sync_server.dart';
import 'package:test/test.dart';

import 'test_tools/serverpod_test_tools.dart';

void main() {
  withServerpod(
    'Given synced tasks',
    rollbackDatabase: RollbackDatabase.disabled,
    databaseInterceptor: offlineSyncDatabaseInterceptor,
    (sessionBuilder, endpoints) {
      late Session session;

      setUpAll(() async {
        final pod = sessionBuilder.build().serverpod
          ..initializeOfflineSync(syncTables: syncTables);
        session = await pod.createSession(enableLogging: false);
      });

      tearDownAll(() async => session.close());

      test('when a user adds a task, then they can read it', () async {
        final userId = const Uuid().v7obj();
        final tasks = await session.offlineSyncDb.transactionForUser(
          userId,
          (transaction) async {
            await Task.db.insertRow(
              session,
              Task(title: 'Buy milk'),
              transaction: transaction,
            );
            return Task.db.find(session, transaction: transaction);
          },
        );
        expect(tasks.map((task) => task.title), ['Buy milk']);
      });
    },
  );
}
```

Three details make this setup work:

- **Initialize before you create sessions.** The interceptor only adds offline sync to sessions created after `initializeOfflineSync` runs.
- **Use the session from `pod.createSession` for synced tables.** On a session from `sessionBuilder`, `session.offlineSyncDb` throws.
- **Turn off rollbacks, and give each test its own user.** The test's [rollback](../../../testing/configuration#rollbackdatabase) doesn't undo writes made through the session from `pod.createSession`. Reads inside `transactionForUser` return only rows from that user's spaces.

:::note
If your server also has its own database interceptor, call it inside offline sync's interceptor, as the generated server does:

```dart
databaseInterceptor: (session, inner) =>
    offlineSyncDatabaseInterceptor(session, yourInterceptor(session, inner)),
```

:::

## Test endpoints that use synced tables

The generated test tools call your endpoints with the same kind of session as `sessionBuilder`, so an endpoint that uses `session.offlineSyncDb` throws in a test. To test the endpoint's synced code, move it into a function that both the endpoint and the test call:

1. In your server code, put the synced reads and writes in a function that takes a `Session`:

   ```dart
   Future<List<Task>> tasksFor(Session session, UuidValue userId) {
     return session.offlineSyncDb.transactionForUser(
       userId,
       (transaction) => Task.db.find(session, transaction: transaction),
     );
   }
   ```

2. In your endpoint, call the function:

   ```dart
   Future<List<Task>> myTasks(Session session) =>
       tasksFor(session, session.authenticated!.authUserId);
   ```

3. In your test, call the function with the session from `pod.createSession`:

   ```dart
   final tasks = await tasksFor(session, userId);
   ```

:::note
Endpoint methods that only use `session.offlineSync.spaces` to manage spaces still work through the test tools.
:::

## Test the device side

Code that runs on the device needs no server to test. Open a sync session on a temporary file with the generated client, then test your local reads and writes:

```dart
final userId = const Uuid().v7obj();
final session = await Client('http://localhost:8080/').createSyncSession(
  p.join(Directory.systemTemp.path, 'test_$userId.db'),
  persistentUserId: userId,
);
```

Close the session in `tearDown`, and delete the file along with its `-wal` and `-shm` files.

## Related

- [Testing configuration](../../../testing/configuration): every `withServerpod` option, including rollbacks.
- [Share data with spaces](spaces): the server code these tests cover.
