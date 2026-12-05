---
description: Every option withServerpod accepts, including run mode, database rollback behavior, server output, timeouts, and test tags.
---

# Configuration

The `withServerpod` helper takes optional named arguments that control how the test server starts and how tests are isolated from each other.

Some of the values below, such as `ServerpodRunMode` and `Constant`, come from `package:serverpod/serverpod.dart` rather than the generated test tools, so import it when you use them. The `serverDirectory` option takes a `Directory` from `dart:io`.

```dart
withServerpod(
  'Given Products endpoint',
  (sessionBuilder, endpoints) {
    /* test code */
  },
  rollbackDatabase: RollbackDatabase.afterAll,
);
```

## Options

| Option | What it does | Default |
| --- | --- | --- |
| `applyMigrations` | Whether pending migrations are applied when the test server starts. | `true` |
| `configOverride` | A function that changes values in the loaded config before the server starts. | `null` |
| `databaseInterceptor` | A [database interceptor](../data-and-the-database/database/database-interceptors) for the test server to use. [Test offline sync](../data-and-the-database/database/offline-sync/testing) shows the one offline sync needs. | `null` |
| `enableSessionLogging` | Whether session logging is on. | `false` |
| `ephemeralDatabase` | Whether the group gets its own empty database. See [below](#ephemeraldatabase). | `true` |
| `experimentalFeatures` | Experimental features to enable, such as [diagnostic event handlers](../operations/exception-monitoring). | `null` |
| `rollbackDatabase` | When database changes are rolled back. See [below](#rollbackdatabase). | `RollbackDatabase.afterEach` |
| `runMode` | The run mode the server starts in. | `test` |
| `runtimeParametersBuilder` | Runtime parameters to apply before startup. See [runtime parameters](../data-and-the-database/database/runtime-parameters). | `null` |
| `serverDirectory` | The directory that `config/<runMode>.yaml`, `config/passwords.yaml`, and `migrations/` are resolved against. | The directory the test process runs in |
| `serverpodLoggingMode` | The logging mode used when creating Serverpod. | `ServerpodLoggingMode.normal` |
| `serverpodStartTimeout` | How long to wait for the server to start. | 120 seconds |
| `testGroupTagsOverride` | The tags applied to the generated test group. See [below](#test-tags). | `['integration']` |
| `testServerOutputMode` | How much server output reaches your terminal. See [below](#server-output). | `TestServerOutputMode.normal` |

:::note
When the run mode files configure no database, for example in a project created with `--no-database`, the generated `withServerpod` has no `applyMigrations`, `databaseInterceptor`, `ephemeralDatabase`, `rollbackDatabase`, or `runtimeParametersBuilder` parameter, so passing one is a compile error. Rollback is off in that case and there is nothing to migrate.
:::

Set `serverDirectory` when tests run from somewhere other than the server package, such as the workspace root. Without it the server resolves those paths against the current directory, misses your config, and falls over later on whatever it needed from it.

## Run mode

Tests run in the `test` run mode, so the server reads `config/test.yaml`. Point them at a different mode when you need its configuration instead:

```dart
withServerpod(
  'Given Products endpoint',
  (sessionBuilder, endpoints) {
    /* test code */
  },
  runMode: ServerpodRunMode.development,
);
```

## Use an existing database {#ephemeraldatabase}

Each `withServerpod` group runs against its own empty database, created when the group starts and dropped when it finishes. To run against the database configured for the run mode instead, for example one you seeded beforehand, pass `ephemeralDatabase: false`:

```dart
withServerpod(
  'Given a seeded database',
  (sessionBuilder, endpoints) {
    /* test code */
  },
  ephemeralDatabase: false,
);
```

Serverpod then neither creates nor drops that database, and [`rollbackDatabase`](#rollbackdatabase) still decides whether the group's writes are rolled back. Groups that share the database can't run in parallel, so run their test files one at a time with `dart test --concurrency=1`.

## Database rollback {#rollbackdatabase}

By default each test runs inside a transaction that is rolled back when that test ends, so tests cannot see each other's data. Three values control this:

| Value | Rolls back |
| --- | --- |
| `RollbackDatabase.afterEach` | After every test. The default. |
| `RollbackDatabase.afterAll` | Once the whole `withServerpod` group finishes. |
| `RollbackDatabase.disabled` | Never. Data stays until the group finishes and its database is dropped. |

Four situations call for changing it. In the last three, the test tools behave differently from production.

**Tests that build on each other.** When one test depends on what the previous one left behind, `afterAll` keeps state across the group and still rolls everything back at the end. Tests that share state are usually worth avoiding, but this helps when the setup is expensive.

**Transactions inside transactions, or in parallel.** The rollback wraps each test in one transaction, and only one transaction can run inside it at a time. Starting a second transaction while one is open throws `InvalidConfigurationException`, whether the second runs in parallel or inside the first. Verifying a registration code and signing in with email both do this, because the email provider records each attempt in a transaction of its own. Database calls run in parallel throw the same exception. The same code works in production, where each transaction gets its own connection. Pass `RollbackDatabase.disabled` to test code like this:

```dart
Future<void> concurrentTransactionCalls(Session session) async {
  await Future.wait([
    session.db.transaction((tx) => /*...*/),
    // Throws InvalidConfigurationException unless rollbackDatabase
    // is RollbackDatabase.disabled.
    session.db.transaction((tx) => /*...*/),
  ]);
}
```

**Watching queries.** The [`watch`](../data-and-the-database/database/crud#watching-rows) and [`unsafeWatch`](../data-and-the-database/database/raw-access#unsafewatch) streams only see committed data, so they cannot observe writes inside the rollback transaction. Both throw `InvalidConfigurationException` unless you pass `RollbackDatabase.disabled`.

With rollback disabled, later tests in the same group see what earlier tests committed. To start each test from a clean state, clean up in `tearDown`:

```dart
withServerpod(
  'Given ProductsEndpoint when calling concurrentTransactionCalls',
  (sessionBuilder, endpoints) {
    tearDown(() async {
      var session = sessionBuilder.build();
      await Product.db.deleteWhere(session, where: (_) => Constant.bool(true));
    });

    test('then it commits all transactions', () async {
      var result =
          await endpoints.products.concurrentTransactionCalls(sessionBuilder);
      // ...
    });
  },
  rollbackDatabase: RollbackDatabase.disabled,
);
```

**Caught database exceptions.** Code that catches a database exception inside a transaction passes under the test tools but fails in production:

```dart
var transactionFuture = session.db.transaction((tx) async {
  var data = UniqueData(number: 1, email: 'test@test.com');
  try {
    await UniqueData.db.insertRow(session, data, transaction: tx);
    await UniqueData.db.insertRow(session, data, transaction: tx);
  } on DatabaseException catch (_) {
    // Ignored.
  }
});

// Throws in production, but not under the test tools.
await transactionFuture;
```

In production a transaction fails if any database exception happened inside it, even one your code caught. The test tools emulate nested transactions and do not, so code that swallows database exceptions passes a test it would fail in production. Set `RollbackDatabase.disabled` to get production behavior.

## Server output

The `testServerOutputMode` option controls what the test server prints, which is the setting to reach for when you cannot see why a server failed:

| Value | Shows |
| --- | --- |
| `TestServerOutputMode.normal` | Errors only. The default. |
| `TestServerOutputMode.verbose` | Everything the server prints. |
| `TestServerOutputMode.silent` | Nothing. |

## Test tags

Test groups created by `withServerpod` are tagged `integration`, which is what lets you run integration and unit tests separately. Change the tag with `testGroupTagsOverride`. See [running tests separately](advanced-examples#run-unit-and-integration-tests-separately).

## Related

- [Writing tests](writing-tests): the pieces every test uses.
- [Advanced examples](advanced-examples): the options above put to work.
- [Server configuration](../server-fundamentals/configuration): the config files the test server reads.
