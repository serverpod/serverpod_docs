---
description: Upgrading from serverpod_auth_server to the new modular auth stack while email users keep their passwords and existing sessions keep working.
sidebar_label: Migrate from legacy auth
---

# Migrate from legacy serverpod_auth

This guide is for apps still running `serverpod_auth_server` on Serverpod 3.4 or later. At the end, your server runs the new modular auth stack. Email users sign in with their old passwords, and existing sessions keep working. Plan for about an hour, plus migration runtime.

Two limits apply:

- **Google, Apple, and Firebase accounts** aren't linked automatically. Read the warning in [Wire up sign-in for migrated users](#wire-up-sign-in-for-migrated-users) before you begin.
- **Old client builds** can still sign in by email. The end of [Configure the server](#configure-the-server) lists the limits on their other auth calls.

:::warning
The `serverpod_auth_bridge` and `serverpod_auth_migration` packages are experimental. They may receive breaking changes and are not yet production-ready.
:::

## Before you start

- A Serverpod 4 project. If you are on an earlier version, follow [Upgrade to 4.0](./upgrade-to-four) first.
- Dart SDK 3.12.2 or later.
- Flutter SDK 3.44.4 or later (only if you are migrating the Flutter app).
- Postgres 16 or later, or SQLite3.
- Back up your production database.
- Commit your current state on a clean branch.
- Restore a copy of production data into a staging environment and rehearse this guide against it before running it for real.

## Add the new auth packages

Add the new packages to each of your server, client, and Flutter `pubspec.yaml` files. Keep the legacy `serverpod_auth_*` packages installed. You will remove them after the migration completes.

Use the version of your project's `serverpod` package on every line, because the packages only work together at the same version.

In `<project>_server/pubspec.yaml`:

```yaml
dependencies:
  serverpod: 4.2.0
  serverpod_auth_server: 4.2.0            # legacy, keep during migration
  serverpod_auth_core_server: 4.2.0
  serverpod_auth_idp_server: 4.2.0
  serverpod_auth_bridge_server: 4.2.0
  serverpod_auth_migration_server: 4.2.0
```

In `<project>_client/pubspec.yaml`:

```yaml
dependencies:
  serverpod_client: 4.2.0
  serverpod_auth_core_client: 4.2.0
  serverpod_auth_idp_client: 4.2.0
  serverpod_auth_bridge_client: 4.2.0
  serverpod_auth_migration_client: 4.2.0
```

In `<project>_flutter/pubspec.yaml`:

```yaml
dependencies:
  serverpod_flutter: 4.2.0
  serverpod_auth_core_flutter: 4.2.0
  serverpod_auth_idp_flutter: 4.2.0
  serverpod_auth_bridge_flutter: 4.2.0
```

`serverpod_auth_bridge_client` and `serverpod_auth_bridge_flutter` are required for the session import covered later under [Update the Flutter app](#update-the-flutter-app). The client also needs `serverpod_auth_migration_client`, because `serverpod generate` imports the client of every module the server depends on.

From each package directory, run:

```bash
dart pub upgrade
serverpod generate
```

The project now builds with the new packages installed alongside the legacy ones.

## Configure the server

In `<project>_server/lib/server.dart`, call `pod.initializeAuthServices` before `pod.start` with the modular identity providers, register `LegacySessionTokenManager` so existing tokens keep validating, and enable legacy client forwarding so old client builds keep working.

If `server.dart` already calls `pod.initializeAuthServices`, edit that call instead of adding a second one, because the second call replaces the first. Keep the email provider it already has.

`serverpod_auth_bridge_server` exports its own `Endpoints` and `Protocol` classes from its generated code, which clash with your project's. Use a `show` clause to bring only the symbols you need into scope:

```dart
import 'package:serverpod_auth_bridge_server/serverpod_auth_bridge_server.dart'
    show LegacySessionTokenManager, LegacyClientSupport;
import 'package:serverpod_auth_idp_server/core.dart';
import 'package:serverpod_auth_idp_server/providers/email.dart';
import 'package:serverpod_auth_idp_server/providers/google.dart';

import 'src/generated/serverpod.dart';

void run(List<String> args) async {
  final pod = Serverpod(args);

  pod.initializeAuthServices(
    tokenManagerBuilders: [
      JwtConfigFromPasswords(),
      ServerSideSessionsConfigFromPasswords(),
      const LegacySessionTokenManager(),
    ],
    identityProviderBuilders: [
      EmailIdpConfigFromPasswords(
        sendRegistrationVerificationCode: _sendRegistrationCode,
        sendPasswordResetVerificationCode: _sendPasswordResetCode,
      ),
      GoogleIdpConfigFromPasswords(),
    ],
  );

  pod.enableLegacyClientSupport();

  await pod.start();
}
```

The two callbacks send the codes for sign-up and password reset. If your project uses `ServerpodCloudEmailIdpConfig` and runs on Serverpod Cloud, you don't need them, because Serverpod Cloud sends the codes. Otherwise, use `EmailIdpConfigFromPasswords` as in the example, copy both functions from [Use your own email provider](../concepts/authentication/providers/email/setup#use-your-own-email-provider) into `server.dart`, and fill them in with the email-sending code from your legacy `AuthConfig`. Without them, requests for a code succeed, but no email is sent.

Put the password-importing email endpoint in its own file under `<project>_server/lib/src/endpoints/`. Importing the full bridge package alongside the project's `Endpoints` and `Protocol` from the same file confuses the `serverpod generate` endpoint scanner, so keep it isolated:

```dart
// lib/src/endpoints/password_importing_email_idp_endpoint.dart
import 'package:serverpod/serverpod.dart';
import 'package:serverpod_auth_bridge_server/serverpod_auth_bridge_server.dart';
import 'package:serverpod_auth_idp_server/providers/email.dart';

class PasswordImportingEmailIdpEndpoint extends EmailIdpBaseEndpoint {
  @override
  Future<AuthSuccess> login(
    Session session, {
    required String email,
    required String password,
  }) async {
    try {
      return await super.login(session, email: email, password: password);
    } on EmailAccountLoginException catch (e) {
      if (e.reason != EmailAccountLoginExceptionReason.invalidCredentials) {
        rethrow;
      }
      final account = await emailIdp.admin.findAccount(session, email: email);
      if (account == null || account.hasPassword) {
        rethrow;
      }
    }

    await AuthBackwardsCompatibility.importLegacyPasswordIfNeeded(
      session,
      email: email,
      password: password,
    );
    return super.login(session, email: email, password: password);
  }
}
```

If your project already has an endpoint that extends `EmailIdpBaseEndpoint` or `EmailOtpIdpBaseEndpoint`, such as `lib/src/auth/email_idp_endpoint.dart` from the project template, delete it. With two such endpoints, the Flutter email sign-in UI throws `ServerpodClientMultipleEndpointsFound`. If released apps already use the endpoint you delete, give the new class the same name and base class, so those apps can still sign in.

The app also needs an endpoint that renews its access tokens. Without it, users can sign in, but every call after that fails with `ServerpodClientEndpointNotFound`. If your project already has an endpoint that extends `RefreshJwtTokensEndpoint`, such as `lib/src/auth/jwt_refresh_endpoint.dart` from the project template, keep it. Otherwise, add one:

```dart
// lib/src/endpoints/refresh_jwt_tokens_endpoint.dart
import 'package:serverpod_auth_idp_server/core.dart' as core;

class RefreshJwtTokensEndpoint extends core.RefreshJwtTokensEndpoint {}
```

Run `serverpod generate`, so the app can call both endpoints.

Add the required entries to `<project>_server/config/passwords.yaml` under the `development:` section. Staging and production need the same entries with different values. If a key is already there, keep its value and don't add it again:

```yaml
development:
  # ... existing keys (database, redis, serviceSecret) ...
  jwtRefreshTokenHashPepper: 'your-jwt-refresh-pepper'
  jwtHmacSha512PrivateKey: 'your-hmac-private-key-at-least-64-bytes'
  serverSideSessionKeyHashPepper: 'your-session-pepper'
  emailSecretHashPepper: 'your-email-pepper'
  googleClientSecret: |
    {"web": {"client_id": "your-client-id", "client_secret": "your-client-secret", "redirect_uris": []}}
```

If your legacy project set `email_password_salt` or `emailPasswordPepper`, keep those keys, because the password import reads them to check legacy passwords.

See [Storing secrets](../concepts/authentication/setup#storing-secrets) for production handling and additional provider-specific secrets. For the `googleClientSecret` format, see [Store your credentials](../concepts/authentication/providers/google/setup#store-your-credentials).

The server now starts with both legacy and modular endpoints mounted. `enableLegacyClientSupport` forwards the legacy `email`, `status`, and `user` endpoints to the bridge. For old clients, this means:

- **Email sign-in** works through the bridge.
- **Account creation, password changes, and password resets** are stubs that return `false` or `null`.
- **Apple, Firebase, and Google sign-in** still reach the legacy module, like every other legacy endpoint that isn't forwarded.

## Run the migration

Create the schema migration for the new modular tables:

```bash
serverpod create-migration --tag modular-auth
```

On your own computer, run `serverpod start` to apply the migration. If it is already running, stop it first. Serverpod Cloud applies the migration when you deploy, but the deployed server doesn't accept old sessions or passwords until the user migration below has also run. For a staging or production database that you host yourself, run this command from the server package:

```bash
dart run bin/main.dart --mode staging --role maintenance --apply-migrations
```

The `--mode` flag picks the database, so use `--mode production` for the real run. The `--role maintenance` flag makes the server exit once the migrations are applied.

Then run the user migration once. The example below migrates every legacy user, but you can pass `maxUsers` to process in batches if your dataset is large. The `userMigration` callback fires once per migrated user so you can remap your own foreign keys from the legacy `int` user ID to the new `UuidValue` auth user ID inside the same transaction.

Put this helper in its own file so its imports do not collide with `server.dart`. `serverpod_auth_migration_server` exports its own `Endpoints` and `Protocol` classes, so use a `hide` clause when adding it elsewhere:

```dart
// lib/src/auth_migration.dart
import 'package:serverpod/serverpod.dart';
import 'package:serverpod_auth_idp_server/core.dart';
import 'package:serverpod_auth_idp_server/providers/email.dart';
import 'package:serverpod_auth_migration_server/serverpod_auth_migration_server.dart'
    hide Endpoints, Protocol;

Future<void> runMigration(Serverpod pod) async {
  AuthMigrations.config = AuthMigrationConfig(
    emailIdp: AuthServices.instance.emailIdp,
  );

  final session = await pod.createSession();
  try {
    final migrated = await AuthMigrations.migrateUsers(
      session,
      userMigration: (
        session, {
        required int oldUserId,
        required UuidValue newAuthUserId,
        Transaction? transaction,
      }) async {
        // Remap your own tables from oldUserId to newAuthUserId using transaction.
      },
    );
    session.log('Migrated $migrated users.', level: LogLevel.info);
  } finally {
    await session.close();
  }
}
```

Call the helper from its own script, not from an endpoint or a future call. Replace `your_server` with the name of your server package:

```dart
// bin/migrate.dart
import 'package:serverpod_auth_idp_server/core.dart';
import 'package:serverpod_auth_idp_server/providers/email.dart';
import 'package:your_server/src/auth_migration.dart';
import 'package:your_server/src/generated/serverpod.dart';

Future<void> main(List<String> args) async {
  final pod = Serverpod(args);

  pod.initializeAuthServices(
    tokenManagerBuilders: [JwtConfigFromPasswords()],
    identityProviderBuilders: [EmailIdpConfigFromPasswords()],
  );

  await pod.start();
  await runMigration(pod);
  await pod.shutdown();
}
```

The script sets up auth itself, because it doesn't run `server.dart`. It needs only the email provider, even if your server has others. If `server.dart` calls `pod.addCloudStorage`, make the same calls here before `pod.start()`, because the migration copies profile photos to your `public` storage.

The script uses the same ports as your server. If the server is running on the same computer, including through `serverpod start`, stop it first. If your database runs in Docker, start it again with `docker compose up -d`. Then run the script from the server package:

```bash
dart run bin/migrate.dart
```

When you migrate a production server that you host yourself, stop the old server first, run the script, and then start the new server. A session created on the old server after the script has run isn't imported, and the new server doesn't accept old sessions or passwords from users who aren't migrated yet.

By default, your server delivers the profile photos itself, and the script downloads each one through your public API address. Unless you set up other file storage, run the script on the machine behind that address. A photo that can't be downloaded is skipped, and running the script again doesn't retry it.

For staging and production, add the same `--mode` as for the schema migration. Don't add `--role maintenance`, because a maintenance process exits on its own and can cut the migration short.

The migration is idempotent. Re-running `migrateUsers` skips users that already have a row in `serverpod_auth_migration_migrated_user`. The returned count is "users selected this run," not "new users created."

## Wire up sign-in for migrated users

For email accounts, the `PasswordImportingEmailIdpEndpoint` from the server step runs the base login first. If the login fails with `invalidCredentials` and the account has no password yet, the endpoint imports the legacy password and retries. The bridge upgrades the password hash and removes the `LegacyEmailPassword` row. A rate-limited login fails with `tooManyAttempts` and never reaches the import.

Password import only works with the default legacy hashing. If your legacy `AuthConfig` set `extraSaltyHash: false`, a custom `passwordHashGenerator`, or a custom `passwordHashValidator`, the bridge can't import those passwords, and those users must reset their password.

:::warning
Google, Apple, and Firebase accounts aren't linked automatically:

- **Google:** the legacy Google sign-in stored the user's email as the identifier, and `migrateUsers` copies it unchanged. `AuthBackwardsCompatibility.importGoogleAccount` matches only the Google user ID, so it never finds those rows. On first sign-in, a legacy Google user gets a new, empty account. To keep their data, link the account by email in a [Google endpoint](../concepts/authentication/providers/google/setup#create-the-endpoint) that extends `GoogleIdpBaseEndpoint`.
- **Apple and Firebase:** the bridge has no import helper for these users, so they get no automatic linking.

:::

A migrated email user can now sign in with their old password.

## Update the Flutter app

Where your app creates the `Client` (`lib/client.dart` in projects created with Serverpod 4, otherwise `lib/main.dart`), swap the auth setup to use `FlutterAuthSessionManager` and call `initAndImportLegacySessionIfNeeded` before any sign-in UI renders. This exchanges any old auth key stored on the device for a new modular session so existing installs do not have to sign in again.

```dart
import 'package:serverpod_auth_bridge_flutter/serverpod_auth_bridge_flutter.dart';
import 'package:serverpod_auth_core_flutter/serverpod_auth_core_flutter.dart';
import 'package:your_client/your_client.dart';

late Client client;

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  client = Client('https://api.example.com/')
    ..authSessionManager = FlutterAuthSessionManager();

  await client.authSessionManager.initAndImportLegacySessionIfNeeded(
    client.modules.serverpod_auth_bridge,
  );

  runApp(const MyApp());
}
```

If your app creates the client in `lib/client.dart`, add the `serverpod_auth_bridge_flutter` import there. Inside `initializeClient()`, replace `unawaited(client.auth.initialize());` with this call, which runs `initialize()` itself:

```dart
await client.authSessionManager.initAndImportLegacySessionIfNeeded(
  client.modules.serverpod_auth_bridge,
);
```

Flutter clients that used the default legacy session storage carry the legacy session forward on first launch after the upgrade. If your project customized session storage, pass a `legacyStringGetter` to `initAndImportLegacySessionIfNeeded` that reads from your custom location.

## Verify and clean up

### Verify

- Query `SELECT count(*) FROM serverpod_auth_migration_migrated_user` and confirm it matches your legacy user count.
- Sign in with a known migrated account through the new IdP and confirm the `LegacyEmailPassword` row for that user is gone afterwards.
- Over the following days, watch the `serverpod_auth_bridge_email_password` row count drop as email users sign in, and check whether requests still reach `serverpod_auth.*` endpoints. Don't track the other bridge tables' row counts, because they don't reliably shrink as users move.

### While clients catch up

`LegacySessionTokenManager` validates legacy session tokens against the bridge's stored sessions. The legacy endpoints that `enableLegacyClientSupport` doesn't forward still answer only because the legacy module is still installed.

Once no client signs in through the legacy Apple, Firebase, or Google endpoints, refuse the unforwarded endpoints, because those sign-ins issue legacy session keys the new stack doesn't know:

```dart
pod.enableLegacyClientSupport(blockUnbridgedAuthEndpoints: true);
```

The legacy database tables stay untouched, so you can still roll back to the legacy stack. A rollback needs your own tables to resolve legacy `int` user IDs again. Either keep the legacy ID next to the new one in `userMigration`, or reverse the remap with the `serverpod_auth_migration_migrated_user` table. A rollback also loses everything created only in the new stack, such as new accounts, password changes, and linked Google accounts.

### When you are ready to remove legacy

Remove the legacy packages once your clients have moved to the new stack. Work through these steps in order:

1. Remap your own fields and relations off the legacy integer user IDs, and drop the columns that still reference `userInfoId`.
2. In the Flutter app, replace the `initAndImportLegacySessionIfNeeded` call with `await client.auth.initialize();`, so the app still restores saved sessions. Also delete the `serverpod_auth_bridge_flutter` import. Release this app update, and wait until your users have it before you continue. Older builds can fail at startup once the server has no bridge.
3. Remove the code that uses the bridge and migration symbols (`LegacySessionTokenManager`, `enableLegacyClientSupport`, and the `runMigration` helper), and delete `bin/migrate.dart`. In the password-importing endpoint, delete the `login` override, along with the `serverpod.dart` and bridge imports, but keep the class name, because released apps call the endpoint by that name.
4. Remove the legacy, bridge, and migration packages from the server `pubspec.yaml`, then from the client, then from the Flutter app. Then run `dart pub upgrade` in each package, and `serverpod generate` in the server package.
5. Create a migration. It drops the legacy, bridge, and migration tables, so `serverpod create-migration` aborts with a warning until you pass `--force`. See [Force create migration](../concepts/data-and-the-database/database/migrations#force-create-migration).

Once that migration is applied, users still on a legacy session must sign in again. Email users who never signed in after the migration have no password, so they must reset it.

## Troubleshooting

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| `migrateUsers` throws or rolls back | Migrations not applied, or the wrong `emailIdp` instance on `AuthMigrationConfig` | Apply all module migrations. Set `AuthMigrations.config = AuthMigrationConfig(emailIdp: AuthServices.instance.emailIdp)` after `pod.initializeAuthServices`. |
| Migrated email user cannot log in with their old password | `importLegacyPasswordIfNeeded` is not on the login path | Confirm your email endpoint subclasses `EmailIdpBaseEndpoint` and catches `EmailAccountLoginException` with reason `invalidCredentials`. For an account without a password, it must call `AuthBackwardsCompatibility.importLegacyPasswordIfNeeded` and then `super.login` again. |
| Flutter app prompts the user to sign in again after upgrade | `initAndImportLegacySessionIfNeeded` didn't run before the sign-in UI, `migrateUsers` hasn't run, or the app stores its session in a custom location | Call `initAndImportLegacySessionIfNeeded` before any sign-in UI renders. Run `migrateUsers`, so the bridge holds the old sessions. For custom session storage, pass a `legacyStringGetter` that reads from it. |
| Duplicate Google `AuthUser` created on first sign-in | Legacy Google rows store the email, and `importGoogleAccount` matches only the Google user ID | Link legacy Google accounts by email before the base login. Re-running `migrateUsers` does not help, because it skips users who are already migrated. |
| Authentication handler rejects modular tokens | `pod.initializeAuthServices` was not called, or token managers list is missing | Call `pod.initializeAuthServices(...)` before `pod.start()`. Include `JwtConfigFromPasswords` (or `ServerSideSessionsConfigFromPasswords`) plus `LegacySessionTokenManager` in `tokenManagerBuilders`. |
| `serverpod generate` fails with "Endpoint analysis skipped due to invalid Dart syntax" or "The function 'Protocol' isn't defined" | The bridge or migration package exports its own `Endpoints` and `Protocol` classes that clash with your project's | Import the bridge with a `show` clause (`show LegacySessionTokenManager, LegacyClientSupport`) in `server.dart`, move the email endpoint subclass into its own file under `lib/src/endpoints/`, and use `hide Endpoints, Protocol` when importing the migration package in a helper file. |
| Users can sign in, but every call after that fails with `No endpoint of type "EndpointRefreshJwtTokens" found.` (`ServerpodClientEndpointNotFound`) | The server has no endpoint that renews access tokens, or `serverpod generate` hasn't run since you added it | Add the `RefreshJwtTokensEndpoint` class from [Configure the server](#configure-the-server), run `serverpod generate`, and restart the server and the app. If you have already released the app, deploy the server and then release an app update, because the error comes from the client code in the released app. |
| `PasswordNotFoundException: jwtRefreshTokenHashPepper was not found` on startup | `JwtConfigFromPasswords` requires `jwtRefreshTokenHashPepper` and `jwtHmacSha512PrivateKey` in `passwords.yaml` | Add both keys to each environment section. The same error for another key means another builder is missing its key, for example `googleClientSecret` for `GoogleIdpConfigFromPasswords`. |

## Still stuck?

Reach out on the [community page](../support).

## Related

- [Upgrade to 4.0](./upgrade-to-four): do this first.
- [Authentication setup](../concepts/authentication/setup): modular configuration reference.
- [Database migrations](../concepts/data-and-the-database/database/migrations): creating and applying schema changes safely.
